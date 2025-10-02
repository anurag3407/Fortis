import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Report from '@/models/Report';

// Input sanitization function
function sanitizeInput(input: string): string {
  if (typeof input !== 'string') return '';
  
  // Remove potential script tags and harmful content
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '') // Remove all HTML tags
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim()
    .substring(0, 2000); // Limit length
}

// Rate limiting (simple in-memory store - use Redis in production)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

function isRateLimited(identifier: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxRequests = 5; // 5 requests per 15 minutes

  const current = rateLimitStore.get(identifier);
  
  if (!current || now > current.resetTime) {
    rateLimitStore.set(identifier, { count: 1, resetTime: now + windowMs });
    return false;
  }
  
  if (current.count >= maxRequests) {
    return true;
  }
  
  current.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    // Get a generic identifier for rate limiting (we don't store IPs)
    const identifier = 'anonymous-user';
    
    // Rate limiting
    if (isRateLimited(identifier)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const { branch, department, title, details, category, timestamp } = body;

    // Input validation
    if (!branch || !department || !title || !details) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Sanitize all inputs
    const sanitizedData = {
      branch: sanitizeInput(branch),
      department: sanitizeInput(department),
      title: sanitizeInput(title),
      details: sanitizeInput(details),
      category: category ? sanitizeInput(category) : '',
      timestamp: timestamp || new Date().toISOString(),
    };

    // Validate sanitized data lengths
    if (sanitizedData.title.length < 5 || sanitizedData.details.length < 20) {
      return NextResponse.json(
        { error: 'Title or details too short after sanitization' },
        { status: 400 }
      );
    }

    // Connect to MongoDB
    await connectDB();

    // Generate a unique anonymous ID (not traceable)
    const reportId = 'RPT-' + Math.random().toString(36).substr(2, 9).toUpperCase();

    // Create new report in MongoDB
    const report = await Report.create({
      reportId,
      branch: sanitizedData.branch,
      department: sanitizedData.department,
      category: sanitizedData.category,
      title: sanitizedData.title,
      details: sanitizedData.details,
      status: 'Pending',
      timestamp: new Date(sanitizedData.timestamp),
    });

    // Success response (no sensitive data returned)
    return NextResponse.json(
      { 
        success: true, 
        message: 'Report submitted successfully',
        reportId: report.reportId // Only return the anonymous report ID
      },
      { 
        status: 200,
        headers: {
          // Security headers
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY',
          'X-XSS-Protection': '1; mode=block',
          'Referrer-Policy': 'no-referrer',
          'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
        }
      }
    );

  } catch (error) {
    console.error('Error submitting report:', error);
    
    // Generic error response (don't expose internal details)
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}

// Disable other HTTP methods
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}

export async function PUT() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}

export async function DELETE() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}

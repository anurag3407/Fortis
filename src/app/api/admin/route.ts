import { NextRequest, NextResponse } from 'next/server';
import { config } from '@/lib/config';

const ADMIN_PASSKEY = config.adminPasskey;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { passkey } = body;

    if (!passkey) {
      return NextResponse.json(
        { error: 'Passkey is required' },
        { status: 400 }
      );
    }

    // Simple passkey validation
    if (passkey !== ADMIN_PASSKEY) {
      return NextResponse.json(
        { error: 'Invalid passkey' },
        { status: 401 }
      );
    }

    // Generate a simple session token (in production, use JWT)
    const token = Buffer.from(`admin:${Date.now()}`).toString('base64');

    return NextResponse.json(
      { 
        success: true,
        token,
        message: 'Authentication successful'
      },
      { 
        status: 200,
        headers: {
          'Set-Cookie': `admin_token=${token}; HttpOnly; Path=/; Max-Age=86400; SameSite=Strict`,
        }
      }
    );

  } catch (error) {
    console.error('Authentication error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}

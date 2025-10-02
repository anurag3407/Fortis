// Script to seed dummy data into MongoDB
const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

// Decode the FORTIS_CONFIG environment variable
function getConfig() {
  const configString = process.env.FORTIS_CONFIG;
  
  if (!configString) {
    throw new Error('FORTIS_CONFIG environment variable is not set');
  }

  const decoded = Buffer.from(configString, 'base64').toString('utf-8');
  const [mongodbUri] = decoded.split('|');
  return { mongodbUri };
}

const { mongodbUri: MONGODB_URI } = getConfig();

const ReportSchema = new mongoose.Schema(
  {
    reportId: String,
    branch: String,
    department: String,
    category: String,
    title: String,
    details: String,
    status: String,
    timestamp: Date,
  },
  { timestamps: true }
);

const Report = mongoose.models.Report || mongoose.model('Report', ReportSchema);

const dummyReports = [
  {
    reportId: 'RPT-A1B2C3D4',
    branch: 'Computer Science Engineering (CSE)',
    department: 'Academic Affairs',
    category: 'academic',
    title: 'Unfair grading practices in Database Systems course',
    details: 'Students who paid extra fees received higher grades regardless of their performance. The instructor demanded additional payments for grade improvements. Several students witnessed this practice throughout the semester.',
    status: 'Investigating',
    timestamp: new Date('2025-09-15T10:30:00Z'),
  },
  {
    reportId: 'RPT-E5F6G7H8',
    branch: 'Mechanical Engineering (ME)',
    department: 'Finance & Accounts',
    category: 'finance',
    title: 'Scholarship fund misappropriation',
    details: 'Deserving students from economically weaker sections were denied scholarships while funds were allegedly diverted to non-eligible candidates with connections to staff members. Documents show discrepancies in beneficiary lists.',
    status: 'Pending',
    timestamp: new Date('2025-09-18T14:15:00Z'),
  },
  {
    reportId: 'RPT-I9J0K1L2',
    branch: 'Electronics and Communication Engineering (ECE)',
    department: 'Hostel Management',
    category: 'campus',
    title: 'Biased room allocation system',
    details: 'Premium hostel rooms are being allocated based on favoritism and bribes rather than merit or seniority. Students complained that hostel warden demands payment for better room assignments.',
    status: 'Resolved',
    timestamp: new Date('2025-08-25T09:00:00Z'),
  },
  {
    reportId: 'RPT-M3N4O5P6',
    branch: 'Civil Engineering (CE)',
    department: 'Administration',
    category: 'services',
    title: 'Document processing delays for payments',
    details: 'Administrative staff deliberately delay processing student documents unless additional "processing fees" are paid under the table. This has affected scholarship disbursements and certificate issuance.',
    status: 'Investigating',
    timestamp: new Date('2025-09-20T16:45:00Z'),
  },
  {
    reportId: 'RPT-Q7R8S9T0',
    branch: 'Information Technology (IT)',
    department: 'Examination Department',
    category: 'academic',
    title: 'Question paper leak in semester exams',
    details: 'Multiple students had prior access to exam questions. Evidence suggests that examination staff sold question papers to certain students before the exam date. This compromised the integrity of the examination process.',
    status: 'Resolved',
    timestamp: new Date('2025-09-10T11:20:00Z'),
  },
  {
    reportId: 'RPT-U1V2W3X4',
    branch: 'Computer Science Engineering (CSE)',
    department: 'Library',
    category: 'services',
    title: 'Library resource access restrictions',
    details: 'Librarian restricts access to certain journals and books unless students pay unofficial fees. Digital resources that should be freely available are being monetized illegally.',
    status: 'Pending',
    timestamp: new Date('2025-09-22T08:30:00Z'),
  },
  {
    reportId: 'RPT-Y5Z6A7B8',
    branch: 'Electrical Engineering (EE)',
    department: 'Placement Cell',
    category: 'academic',
    title: 'Pay-to-place scheme in campus recruitment',
    details: 'Placement coordinator demands money from students to recommend them to recruiters. Students who paid received preferential treatment including interview coaching and direct recommendations.',
    status: 'Investigating',
    timestamp: new Date('2025-09-12T13:00:00Z'),
  },
  {
    reportId: 'RPT-C9D0E1F2',
    branch: 'Biotechnology (BT)',
    department: 'Campus Services',
    category: 'finance',
    title: 'Canteen pricing manipulation',
    details: 'Canteen contractor is overcharging students while providing substandard food. The quality control committee allegedly receives kickbacks to ignore complaints. Price lists do not match actual charges.',
    status: 'Pending',
    timestamp: new Date('2025-09-25T12:15:00Z'),
  },
  {
    reportId: 'RPT-G3H4I5J6',
    branch: 'Chemical Engineering (CHE)',
    department: 'Academic Affairs',
    category: 'academic',
    title: 'Mandatory paid coaching classes by faculty',
    details: 'Faculty members are forcing students to attend their private paid coaching classes with threats of failing grades. Course content is deliberately not covered properly in regular classes to push paid sessions.',
    status: 'Resolved',
    timestamp: new Date('2025-08-30T10:00:00Z'),
  },
  {
    reportId: 'RPT-K7L8M9N0',
    branch: 'Mechanical Engineering (ME)',
    department: 'Hostel Management',
    category: 'campus',
    title: 'Mess food quality and quantity issues',
    details: 'Hostel mess contractor is serving inadequate portions and low-quality food despite students paying full mess fees. Mess committee members allegedly receive bribes to approve substandard service.',
    status: 'Investigating',
    timestamp: new Date('2025-09-16T18:30:00Z'),
  },
  {
    reportId: 'RPT-O1P2Q3R4',
    branch: 'Electronics and Communication Engineering (ECE)',
    department: 'Finance & Accounts',
    category: 'finance',
    title: 'Duplicate fee collection without receipts',
    details: 'Accounts department staff collecting fees multiple times for the same purpose without issuing proper receipts. Students are being asked to pay fees that were already paid in previous semesters.',
    status: 'Pending',
    timestamp: new Date('2025-09-28T09:45:00Z'),
  },
  {
    reportId: 'RPT-S5T6U7V8',
    branch: 'Civil Engineering (CE)',
    department: 'Administration',
    category: 'services',
    title: 'Infrastructure project fund diversion',
    details: 'Funds allocated for hostel renovations and laboratory upgrades appear to have been misused. Work quality is poor despite high budget allocation. Contractors have close ties with administrative staff.',
    status: 'Investigating',
    timestamp: new Date('2025-09-05T15:20:00Z'),
  },
];

async function seedDatabase() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🗑️  Clearing existing reports...');
    await Report.deleteMany({});
    console.log('✅ Cleared existing data');

    // Insert dummy data
    console.log('📝 Inserting dummy reports...');
    await Report.insertMany(dummyReports);
    console.log('✅ Successfully inserted', dummyReports.length, 'dummy reports');

    // Display stats
    const stats = await Report.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    console.log('\n📊 Database Statistics:');
    stats.forEach((stat) => {
      console.log(`   ${stat._id}: ${stat.count} reports`);
    });

    console.log('\n🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

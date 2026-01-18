
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './database';
import Admin from './Admin.model';
import Staff from './Staff.model';
import LoanApplication from './LoanApplication.model';
import Contact from './Contact.model';
import AuditLog from './AuditLog.model';
import Testimonial from './Testimonial.model';

dotenv.config();

const seedData = async () => {
  try {
    console.log('🚀 Starting Database Seeding...');
    await connectDB();

    // 1. Clear existing data
    console.log('🧹 Clearing existing collections...');
    await Promise.all([
      Admin.deleteMany({}),
      Staff.deleteMany({}),
      LoanApplication.deleteMany({}),
      Contact.deleteMany({}),
      AuditLog.deleteMany({}),
      Testimonial.deleteMany({})
    ]);

    // 2. Seed Admin
    console.log('👤 Seeding Super Admin...');
    const admin = await Admin.create({
      username: 'admin',
      password: 'admin123'
    });

    // 3. Seed Staff
    console.log('👥 Seeding Staff Member...');
    const staff = await Staff.create({
      name: 'Anita Sharma',
      email: 'anita.sharma@anyloans.com',
      role: 'Loan Officer',
      status: 'Active'
    });

    // 4. Seed Loan Application
    console.log('📄 Seeding Sample Application...');
    const application = await LoanApplication.create({
      name: 'Vikram Malhotra',
      email: 'vikram.m@example.com',
      age: 32,
      salary: 85000,
      requestedAmount: 500000,
      pan: 'ABCDE1234F',
      aadhar: '223344556677',
      loanType: 'Personal Loan',
      status: 'Pending',
      notes: 'Digital verification pending. Credit score check requested.'
    });

    // 5. Seed Contact Enquiry
    console.log('✉️ Seeding Customer Enquiry...');
    await Contact.create({
      name: 'Suresh Raina',
      email: 'suresh.r@outlook.com',
      subject: 'Enquiry',
      message: 'I am interested in a home loan for a property in Pune. What is the maximum tenure?',
      status: 'New'
    });

    // 6. Seed Testimonials
    console.log('🌟 Seeding Testimonials...');
    await Testimonial.create([
      {
        name: 'Rajesh Kumar',
        role: 'Small Business Owner',
        text: 'Any Loans helped me get my small business running within a week. The process was incredibly smooth and transparent.',
        rating: 5
      },
      {
        name: 'Priya Singh',
        role: 'New Homeowner',
        text: 'The home loan rates were very competitive. Truly a support system for my family when we needed it most.',
        rating: 5
      },
      {
        name: 'Amit Verma',
        role: 'Tech Professional',
        text: 'Minimal documentation and lightning-fast approval. The best digital lending experience in India.',
        rating: 4
      }
    ]);

    // 7. Seed Audit Log
    console.log('📜 Seeding Initial Audit Log...');
    await AuditLog.create({
      admin: 'system',
      action: 'Database Initialized',
      targetType: 'Staff',
      targetId: staff._id,
      details: 'System-wide seed data successfully deployed including default testimonials.'
    });

    console.log('\n✅ Seeding Completed Successfully!');
    console.log('----------------------------------');
    console.log('Admin Username: admin');
    console.log('Admin Password: admin123');
    console.log('----------------------------------');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Failed:', error);
    process.exit(1);
  }
};

seedData();

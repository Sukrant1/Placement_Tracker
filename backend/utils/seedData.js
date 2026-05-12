/**
 * Seed script - populates the database with sample data for testing.
 * 
 * Usage: node utils/seedData.js
 * 
 * Creates a test user and sample job applications.
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Application = require('../models/Application');
const Reminder = require('../models/Reminder');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Application.deleteMany({});
    await Reminder.deleteMany({});
    console.log('Cleared existing data');

    // Create test user
    const user = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'user'
    });
    console.log('Created test user: john@example.com / password123');

    // Sample applications
    const applications = [
      {
        user: user._id,
        company: 'Google',
        role: 'Software Engineer',
        status: 'Interview',
        dateApplied: new Date('2024-12-15'),
        notes: 'Had phone screen with recruiter. Technical interview scheduled for next week. Focus on system design and algorithms.',
        salary: '$150,000 - $200,000',
        location: 'Mountain View, CA',
        jobUrl: 'https://careers.google.com',
        order: 0
      },
      {
        user: user._id,
        company: 'Microsoft',
        role: 'Full Stack Developer',
        status: 'Applied',
        dateApplied: new Date('2025-01-05'),
        notes: 'Applied through referral from college alumni. Position in Azure team.',
        salary: '$130,000 - $170,000',
        location: 'Redmond, WA',
        jobUrl: 'https://careers.microsoft.com',
        order: 0
      },
      {
        user: user._id,
        company: 'Amazon',
        role: 'SDE II',
        status: 'OA',
        dateApplied: new Date('2025-01-10'),
        notes: 'Online assessment received. 2 coding problems + work simulation. Deadline in 5 days.',
        salary: '$140,000 - $185,000',
        location: 'Seattle, WA',
        jobUrl: 'https://amazon.jobs',
        order: 0
      },
      {
        user: user._id,
        company: 'Meta',
        role: 'Frontend Engineer',
        status: 'Offer',
        dateApplied: new Date('2024-11-20'),
        notes: 'Received offer! Base: $160k, RSU: $200k/4yr, Signing: $50k. Need to respond by Jan 20.',
        salary: '$160,000 + equity',
        location: 'Menlo Park, CA',
        jobUrl: 'https://metacareers.com',
        order: 0
      },
      {
        user: user._id,
        company: 'Netflix',
        role: 'Senior UI Engineer',
        status: 'Rejected',
        dateApplied: new Date('2024-11-01'),
        notes: 'Rejected after final round. Feedback: need more experience with large-scale streaming architectures.',
        salary: '$200,000 - $350,000',
        location: 'Los Gatos, CA',
        jobUrl: 'https://jobs.netflix.com',
        order: 0
      },
      {
        user: user._id,
        company: 'Apple',
        role: 'iOS Developer',
        status: 'Interview',
        dateApplied: new Date('2025-01-02'),
        notes: 'Passed phone screen. On-site interview scheduled for Jan 25. 4 rounds: 2 coding, 1 system design, 1 behavioral.',
        salary: '$145,000 - $190,000',
        location: 'Cupertino, CA',
        jobUrl: 'https://jobs.apple.com',
        order: 1
      },
      {
        user: user._id,
        company: 'Stripe',
        role: 'Backend Engineer',
        status: 'Applied',
        dateApplied: new Date('2025-01-12'),
        notes: 'Applied for payments infrastructure team. Strong interest in fintech.',
        salary: '$140,000 - $180,000',
        location: 'San Francisco, CA',
        jobUrl: 'https://stripe.com/jobs',
        order: 1
      },
      {
        user: user._id,
        company: 'Spotify',
        role: 'Data Engineer',
        status: 'OA',
        dateApplied: new Date('2025-01-08'),
        notes: 'Online coding challenge completed. Waiting for results. Problems were about data pipeline design.',
        salary: '$120,000 - $160,000',
        location: 'New York, NY',
        jobUrl: 'https://lifeatspotify.com',
        order: 1
      },
      {
        user: user._id,
        company: 'Uber',
        role: 'Platform Engineer',
        status: 'Rejected',
        dateApplied: new Date('2024-10-15'),
        notes: 'Rejected after OA stage. Need to improve dynamic programming skills.',
        salary: '$135,000 - $175,000',
        location: 'San Francisco, CA',
        jobUrl: 'https://uber.com/careers',
        order: 1
      },
      {
        user: user._id,
        company: 'Airbnb',
        role: 'Frontend Developer',
        status: 'Applied',
        dateApplied: new Date('2025-01-14'),
        notes: 'Applied for the guest experience team. Portfolio submitted with application.',
        salary: '$130,000 - $170,000',
        location: 'San Francisco, CA',
        jobUrl: 'https://careers.airbnb.com',
        order: 2
      },
      {
        user: user._id,
        company: 'Salesforce',
        role: 'Software Engineer',
        status: 'Interview',
        dateApplied: new Date('2024-12-28'),
        notes: 'Technical phone screen passed. Virtual on-site scheduled. Focus on React and Node.js.',
        salary: '$125,000 - $165,000',
        location: 'San Francisco, CA',
        jobUrl: 'https://salesforce.com/careers',
        order: 2
      },
      {
        user: user._id,
        company: 'Twitter/X',
        role: 'Full Stack Engineer',
        status: 'Offer',
        dateApplied: new Date('2024-11-10'),
        notes: 'Offer received. Competitive package but lower than Meta. Considering for backup.',
        salary: '$145,000 + equity',
        location: 'San Francisco, CA',
        jobUrl: 'https://careers.twitter.com',
        order: 1
      }
    ];

    await Application.insertMany(applications);
    console.log(`Created ${applications.length} sample applications`);

    // Create sample reminders
    const apps = await Application.find({ user: user._id });
    const googleApp = apps.find(a => a.company === 'Google');
    const appleApp = apps.find(a => a.company === 'Apple');
    const metaApp = apps.find(a => a.company === 'Meta');

    const reminders = [
      {
        user: user._id,
        application: googleApp._id,
        title: 'Google Technical Interview',
        description: 'Prepare system design and algorithms. Review Google-specific interview prep.',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        type: 'interview',
        isCompleted: false
      },
      {
        user: user._id,
        application: appleApp._id,
        title: 'Apple On-site Interview',
        description: '4 rounds: 2 coding, 1 system design, 1 behavioral. Review Swift basics.',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        type: 'interview',
        isCompleted: false
      },
      {
        user: user._id,
        application: metaApp._id,
        title: 'Meta Offer Deadline',
        description: 'Need to respond to Meta offer. Compare with other pending offers.',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        type: 'deadline',
        isCompleted: false
      },
      {
        user: user._id,
        application: null,
        title: 'Update Resume',
        description: 'Add recent projects and update skills section.',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        type: 'other',
        isCompleted: false
      },
      {
        user: user._id,
        application: null,
        title: 'LeetCode Practice - DP Problems',
        description: 'Complete 10 medium-level dynamic programming problems.',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
        type: 'other',
        isCompleted: true
      }
    ];

    await Reminder.insertMany(reminders);
    console.log(`Created ${reminders.length} sample reminders`);

    console.log('\n✅ Database seeded successfully!');
    console.log('Test credentials: john@example.com / password123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedData();

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

// Load env vars
dotenv.config();

const createSuperAdmin = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Check if super admin already exists
    const existingSuperAdmin = await User.findOne({ role: 'superadmin' });
    
    if (existingSuperAdmin) {
      console.log('Super Admin already exists!');
      console.log('Email:', existingSuperAdmin.email);
      process.exit(0);
    }

    // Create super admin
    const superAdmin = await User.create({
      name: 'Super Admin',
      email: 'superadmin@clutchproperties.com',
      password: 'SuperAdmin@123',
      role: 'superadmin',
      phone: '+1 (555) 000-0001',
      status: 'active'
    });

    console.log('✅ Super Admin created successfully!');
    console.log('=====================================');
    console.log('Email:', superAdmin.email);
    console.log('Password: SuperAdmin@123');
    console.log('Role:', superAdmin.role);
    console.log('=====================================');
    console.log('IMPORTANT: Change the password after first login!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

createSuperAdmin();


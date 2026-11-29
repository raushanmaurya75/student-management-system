// Adds demo users and students so the app has some data to show.
// Run with: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Student = require('./models/Student');

async function seed() {
  await connectDB();

  await User.deleteMany({});
  await Student.deleteMany({});

  await User.create([
    { name: 'Admin Sir', email: 'admin@example.com', password: 'admin123', role: 'admin' },
    { name: 'Rahul Kumar', email: 'student@example.com', password: 'student123', role: 'student' }
  ]);

  await Student.create([
    { name: 'Rahul Kumar', email: 'rahul@example.com', age: 20, marks: 85, city: 'Delhi', department: 'CSE' },
    { name: 'Priya Sharma', email: 'priya@example.com', age: 21, marks: 92, city: 'Mumbai', department: 'ECE' },
    { name: 'Aman Verma', email: 'aman@example.com', age: 19, marks: 67, city: 'Delhi', department: 'CSE' },
    { name: 'Neha Singh', email: 'neha@example.com', age: 22, marks: 74, city: 'Patna', department: 'IT' },
    { name: 'Vikas Gupta', email: 'vikas@example.com', age: 20, marks: 58, city: 'Mumbai', department: 'ME' },
    { name: 'Sneha Patel', email: 'sneha@example.com', age: 23, marks: 88, city: 'Patna', department: 'CSE' },
    { name: 'Rohit Yadav', email: 'rohit@example.com', age: 21, marks: 45, city: 'Delhi', department: 'ECE' },
    { name: 'Anjali Mishra', email: 'anjali@example.com', age: 20, marks: 79, city: 'Jaipur', department: 'IT' }
  ]);

  console.log('Seed data added');
  console.log('Admin login:   admin@example.com / admin123');
  console.log('Student login: student@example.com / student123');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

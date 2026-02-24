require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const DEMO_PASSWORD = 'password123';

const demoUsers = [
  { name: 'Admin User', email: 'admin@demo.com', password: DEMO_PASSWORD, role: 'admin' },
  { name: 'Moderator User', email: 'moderator@demo.com', password: DEMO_PASSWORD, role: 'moderator' },
  { name: 'Demo User', email: 'user@demo.com', password: DEMO_PASSWORD, role: 'user' },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  for (const u of demoUsers) {
    const exists = await User.findOne({ email: u.email });
    if (exists) {
      console.log('User already exists:', u.email);
      continue;
    }
    await User.create({ name: u.name, email: u.email, password: u.password, role: u.role });
    console.log('Created:', u.email, '(', u.role, ')');
  }
  console.log('Seed users done. Login with any email above and password:', DEMO_PASSWORD);
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

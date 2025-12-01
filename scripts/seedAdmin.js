// node scripts/seedAdmin.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');

async function run(){
  if(!process.env.MONGO_URI){ console.error('MONGO_URI required'); process.exit(1); }
  await mongoose.connect(process.env.MONGO_URI);
  const email = process.argv[2] || process.env.ADMIN_EMAIL || 'admin@example.com';
  const password = process.argv[3] || 'ChangeMe123!';
  const hash = await bcrypt.hash(password, 10);
  const u = new User({ email, passwordHash: hash, role: 'admin' });
  await u.save();
  console.log('Admin user created:', email);
  process.exit(0);
}
run().catch(err=>{ console.error(err); process.exit(1); });

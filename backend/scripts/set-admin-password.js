import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';
import { connectDB, query } from '../src/config/db.js';
import User from '../src/models/User.js';

const create = process.argv.includes('--create');
const { email, password } = process.stdin.isTTY ? await readCredentials() : JSON.parse(readFileSync(0, 'utf8').replace(/^\uFEFF/, ''));
if (typeof email !== 'string' || email.trim().length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
  throw new Error('Enter a valid admin email.');
}
if (typeof password !== 'string' || password.length < 8 ||
    Buffer.byteLength(password) > 72 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
  throw new Error('Use at least 8 characters, including an uppercase letter and a number (up to 72 UTF-8 bytes).');
}

const pool = await connectDB();
try {
  if (create) {
    if (await User.findOne({ email })) {
      throw new Error('An account already uses this email.');
    }
    const name = email.trim().split('@')[0];
    await User.create({ name, email, password, role: 'admin' });
    console.log('Admin account created.');
  } else {
    await resetExistingAdmin();
  }
} finally {
  await pool.close();
}

async function resetExistingAdmin() {
  const updated = await query(`
    UPDATE dbo.Users SET passwordHash = @hash, resetTokenHash = NULL, resetExpiresAt = NULL
    OUTPUT inserted.id WHERE email = @email AND role = 'admin'
  `, { email: email.trim().toLowerCase(), hash: await bcrypt.hash(password, 10) });
  if (!updated.length) throw new Error('No existing admin matches that email.');
  console.log('Admin password updated.');
}

async function readCredentials() {
  const output = new Writable({
    write(chunk, _encoding, done) {
      if (!hidden) process.stdout.write(chunk);
      done();
    },
  });
  let hidden = false;
  const terminal = createInterface({ input: process.stdin, output, terminal: true });
  try {
    const email = await terminal.question(create ? 'New admin email: ' : 'Existing admin email: ');
    async function askPassword(prompt) {
      process.stdout.write(prompt);
      hidden = true;
      try {
        return await terminal.question('');
      } finally {
        hidden = false;
        process.stdout.write('\n');
      }
    }
    const password = await askPassword('New admin password (hidden): ');
    const confirmation = await askPassword('Confirm new admin password (hidden): ');
    if (password !== confirmation) throw new Error('The passwords do not match.');
    return { email, password };
  } finally {
    terminal.close();
  }
}

import bcrypt from 'bcryptjs';
import { createHash, randomBytes } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import nodemailer from 'nodemailer';
import { query } from '../config/db.js';

const digest = token => createHash('sha256').update(token).digest('hex');

async function deliverResetLink(email, token) {
  const url = new URL('/reset-password', process.env.FRONTEND_URL || 'http://127.0.0.1:5173/');
  url.hash = 'reset-password=' + token;
  const message = url.href;

  if (process.env.SMTP_HOST) {
    const port = Number(process.env.SMTP_PORT || 587);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: process.env.SMTP_USER ? {
        user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD,
      } : undefined,
    });
    await transport.sendMail({
      from: process.env.SMTP_FROM, to: email, subject: 'Reset your ChitroKona password', text: message,
    });
    return;
  }

  if (process.env.NODE_ENV === 'production') throw new Error('SMTP must be configured in production.');
  const outbox = new URL('../../.env.reset-outbox/', import.meta.url);
  await mkdir(outbox, { recursive: true, mode: 0o700 });
  await writeFile(new URL(Date.now() + '-' + randomBytes(6).toString('hex') + '.txt', outbox),
    `To: ${email}\n\n${message}\n`, { flag: 'wx', mode: 0o600 });
}

export async function forgotPassword(req, res, next) {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
  }

  const token = randomBytes(32).toString('hex');
  const resetTokenHash = digest(token);
  try {
    const [user] = await query(`
      UPDATE dbo.Users
      SET resetTokenHash = @resetTokenHash, resetExpiresAt = DATEADD(minute, 15, SYSUTCDATETIME())
      OUTPUT inserted.email WHERE email = @email
    `, { email, resetTokenHash });
    if (user) {
      void deliverResetLink(user.email, token).catch(error => {
        console.error('Password reset delivery failed:', error.code || error.name);
      });
    }
    res.status(202).json({ success: true });
  } catch (error) {
    next(error);
  }
}

export async function resetPassword(req, res, next) {
  const { token, password } = req.body ?? {};
  if (typeof token !== 'string' || !/^[0-9a-f]{64}$/.test(token)) {
    return res.status(400).json({ success: false, message: 'This reset link is invalid or expired.' });
  }
  if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ success: false, message: 'Use at least 8 characters and at most 72 UTF-8 bytes.' });
  }
  try {
    const [user] = await query(`
      UPDATE dbo.Users
      SET passwordHash = @passwordHash, resetTokenHash = NULL, resetExpiresAt = NULL
      OUTPUT inserted.id
      WHERE resetTokenHash = @resetTokenHash AND resetExpiresAt > SYSUTCDATETIME()
    `, { passwordHash: await bcrypt.hash(password, 10), resetTokenHash: digest(token) });
    if (!user) return res.status(400).json({ success: false, message: 'This reset link is invalid or expired.' });
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
}

import { randomBytes } from 'node:crypto';
import express from 'express';
import { query } from '../config/db.js';
import { admin, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, admin, async (_req, res, next) => {
  try {
    const reports = await query(`
      SELECT r.id, r.subject, r.message, r.status, r.createdAt, u.name AS author, u.email
      FROM dbo.Reports AS r INNER JOIN dbo.Users AS u ON u.id = r.userId
      ORDER BY r.createdAt DESC, r.id DESC
    `);
    res.json({ reports });
  } catch (error) {
    next(error);
  }
});

router.post('/', protect, async (req, res, next) => {
  const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  if (!subject || subject.length > 120 || !message || message.length > 2000) {
    return res.status(400).json({ message: 'Enter a subject and a message (up to 120 and 2,000 characters).' });
  }
  try {
    await query(`
      INSERT INTO dbo.Reports (id, userId, subject, message)
      VALUES (@id, @userId, @subject, @message)
    `, { id: randomBytes(12).toString('hex'), userId: req.user._id, subject, message });
    res.status(201).json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', protect, admin, async (req, res, next) => {
  const { status } = req.body;
  if (!['Open', 'Reviewed', 'Resolved'].includes(status)) return res.status(400).json({ message: 'Invalid report status.' });
  try {
    const [row] = await query('UPDATE dbo.Reports SET status=@status OUTPUT inserted.id WHERE id=@id', { id: req.params.id, status });
    return row ? res.json({ success: true }) : res.sendStatus(404);
  } catch (error) { next(error); }
});

export default router;

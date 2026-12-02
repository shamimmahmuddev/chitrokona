import { randomBytes } from 'node:crypto';
import multer from 'multer';
import { query } from '../config/db.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 3 * 1024 * 1024, fieldSize: 8 * 1024, files: 1, fields: 1 },
}).single('image');

export function uploadReviewImage(req, res, next) {
  upload(req, res, error => {
    if (!error) return next();
    const message = error.code === 'LIMIT_FILE_SIZE'
      ? 'Review images must be 3 MB or smaller.'
      : 'Upload a single review image and a text review.';
    res.status(400).json({ success: false, message });
  });
}

function imageType(buffer) {
  if (buffer.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) return 'image/png';
  if (buffer.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex'))) return 'image/jpeg';
  if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

export async function listReviews(req, res, next) {
  try {
    const reviews = await query(`
      SELECT r.id, r.body, r.createdAt, u.name AS author,
        CAST(CASE WHEN r.imageType IS NULL THEN 0 ELSE 1 END AS bit) AS hasImage
      FROM dbo.Reviews AS r INNER JOIN dbo.Users AS u ON u.id = r.userId
      WHERE r.stickerId = @stickerId
      ORDER BY r.createdAt DESC, r.id DESC
    `, { stickerId: req.params.id });
    res.json({ reviews });
  } catch (error) {
    next(error);
  }
}

export async function createReview(req, res, next) {
  const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
  if (!body || body.length > 2000) {
    return res.status(400).json({ success: false, message: 'Write a review of 1 to 2,000 characters.' });
  }

  const image = req.file?.buffer;
  const mime = image ? imageType(image) : null;
  if (image && !mime) {
    return res.status(400).json({ success: false, message: 'Choose a JPG, PNG, or WebP image.' });
  }

  try {
    // Omit the binary column for text-only reviews so the driver never has to infer a binary type from null.
    const insert = image ? '(id, stickerId, userId, body, imageType, imageData)' : '(id, stickerId, userId, body)';
    const values = image ? '@id, s.id, @userId, @body, @mime, @image' : '@id, s.id, @userId, @body';
    const [row] = await query(`
      INSERT INTO dbo.Reviews ${insert}
      OUTPUT inserted.id, inserted.body, inserted.createdAt
      SELECT ${values} FROM dbo.Stickers AS s WHERE s.id = @stickerId
    `, {
      id: randomBytes(12).toString('hex'), stickerId: req.params.id, userId: req.user._id, body,
      ...(image ? { mime, image } : {}),
    });
    if (!row) return res.status(404).json({ success: false, message: 'Product not found.' });
    res.status(201).json({ review: { ...row, author: req.user.name, hasImage: Boolean(image) } });
  } catch (error) {
    next(error);
  }
}

export async function getReviewImage(req, res, next) {
  try {
    const [image] = await query(`
      SELECT imageType, imageData FROM dbo.Reviews
      WHERE stickerId = @stickerId AND id = @reviewId AND imageType IS NOT NULL
    `, { stickerId: req.params.id, reviewId: req.params.reviewId });
    if (!image) return res.sendStatus(404);
    res.set('X-Content-Type-Options', 'nosniff').type(image.imageType).send(image.imageData);
  } catch (error) {
    next(error);
  }
}

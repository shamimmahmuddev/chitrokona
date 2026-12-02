import 'dotenv/config';
import { listFrames, printSizes } from './src/config/frameCatalog.js';
import express from 'express';
import cors from 'cors';
import { mkdir } from 'node:fs/promises';
import { connectDB, initializeSchema, query } from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import stickerRoutes from './src/routes/stickerRoutes.js';
import orderRoutes from './src/routes/orderRoutes.js';
import aiRoutes from './src/routes/aiRoutes.js';
import adminRoutes from './src/routes/adminRoutes.js';
import reportRoutes from './src/routes/reportRoutes.js';

const app = express();
await connectDB();
await initializeSchema();
await mkdir('uploads', { recursive: true });

app.use(cors({ origin: process.env.FRONTEND_URL || ['http://localhost:5173', 'http://127.0.0.1:5173'], credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => res.json({ success: true, message: 'ChitroKona API is running...' }));
app.get('/api/frames', async (_req, res, next) => {
  try {
    res.json({ frames: await listFrames(), printSizes });
  } catch (error) {
    next(error);
  }
});
app.get('/api/frames/:id/image', async (req, res, next) => {
  try {
    const [image] = await query(
      'SELECT imageData, imageType FROM dbo.Frame WHERE id = @id AND imageData IS NOT NULL',
      { id: req.params.id },
    );
    if (!image) return res.sendStatus(404);
    res.set('X-Content-Type-Options', 'nosniff').set('Cache-Control', 'public, max-age=3600')
      .type(image.imageType).send(image.imageData);
  } catch (error) {
    next(error);
  }
});
app.use('/api/auth', authRoutes);
app.use('/api/stickers', stickerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5001;
app.listen(Number(PORT), process.env.HOST || '127.0.0.1', () => console.log(`Server running on http://localhost:${PORT}`));

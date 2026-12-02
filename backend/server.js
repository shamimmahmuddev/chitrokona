import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { mkdir } from 'node:fs/promises';
import { connectDB, initializeSchema } from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import stickerRoutes from './src/routes/stickerRoutes.js';
import orderRoutes from './src/routes/orderRoutes.js';
import aiRoutes from './src/routes/aiRoutes.js';

const app = express();
await connectDB();
await initializeSchema();
await mkdir('uploads', { recursive: true });

app.use(cors({ origin: process.env.FRONTEND_URL || ['http://localhost:5173', 'http://127.0.0.1:5173'], credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => res.json({ success: true, message: 'ChitroKona API is running...' }));
app.use('/api/auth', authRoutes);
app.use('/api/stickers', stickerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/ai', aiRoutes);

const PORT = process.env.PORT || 5001;
app.listen(Number(PORT), process.env.HOST || '127.0.0.1', () => console.log(`Server running on http://localhost:${PORT}`));

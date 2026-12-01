import express from 'express';
import { getStickers, createSticker, updateStickerPhoto, deleteSticker } from '../controllers/stickerController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getStickers);
router.post('/', protect, adminOnly, upload.single('image'), createSticker);
router.put('/:id/photo', protect, adminOnly, upload.single('image'), updateStickerPhoto);
router.delete('/:id', protect, adminOnly, deleteSticker);

export default router;

import express from 'express';
import { listReviews, createReview, uploadReviewImage, getReviewImage } from '../controllers/reviewController.js';
import { getStickers, createSticker, updateStickerPhoto, deleteSticker } from '../controllers/stickerController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getStickers);
router.get('/:id/reviews', listReviews);
router.post('/:id/reviews', protect, uploadReviewImage, createReview);
router.get('/:id/reviews/:reviewId/image', getReviewImage);
router.post('/', protect, adminOnly, upload.single('image'), createSticker);
router.put('/:id/photo', protect, adminOnly, upload.single('image'), updateStickerPhoto);
router.delete('/:id', protect, adminOnly, deleteSticker);

export default router;

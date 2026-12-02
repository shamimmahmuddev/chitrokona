import express from 'express';
import rateLimit from 'express-rate-limit';
import { forgotPassword, resetPassword } from '../controllers/passwordResetController.js';
import { register, login, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
const resetLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false });

router.post('/forgot-password', resetLimit, forgotPassword);
router.post('/reset-password', resetLimit, resetPassword);

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);

export default router;

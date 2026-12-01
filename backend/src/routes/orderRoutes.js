import express from 'express';
import {
  createOrder,
  uploadCustomDesign,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/upload-custom', upload.single('image'), uploadCustomDesign);
router.route('/').post(upload.single('screenshot'), createOrder).get(protect, admin, getAllOrders);
router.get('/my-orders', protect, getMyOrders);
router.put('/:id/status', protect, admin, updateOrderStatus);

export default router;

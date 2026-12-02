import express from 'express';
import { deliveryDistricts } from '../config/deliveryDistricts.js';
import {
  createOrder,
  previewCoupon,
  uploadCustomDesign,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  confirmOrder,
} from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/delivery-districts', (_req, res) => res.json({ divisions: deliveryDistricts }));
router.post('/upload-custom', upload.single('image'), uploadCustomDesign);
const optionalAuth = (req, res, next) => req.headers.authorization ? protect(req, res, next) : next();

router.post('/coupon', optionalAuth, previewCoupon);
router.route('/').post(optionalAuth, upload.single('screenshot'), createOrder).get(protect, admin, getAllOrders);
router.get('/my-orders', protect, getMyOrders);
router.put('/:id/confirmation', protect, admin, confirmOrder);
router.put('/:id/status', protect, admin, updateOrderStatus);

export default router;

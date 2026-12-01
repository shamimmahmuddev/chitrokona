import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  try {
    const customerInfo = typeof req.body.customerInfo === 'string' ? JSON.parse(req.body.customerInfo) : req.body.customerInfo;
    const items = typeof req.body.items === 'string' ? JSON.parse(req.body.items) : req.body.items;
    const paymentInfo = typeof req.body.paymentInfo === 'string' ? JSON.parse(req.body.paymentInfo) : req.body.paymentInfo || { method: 'COD' };

    if (!customerInfo?.name || !customerInfo?.phone || !customerInfo?.address) {
      return res.status(400).json({ success: false, message: 'Please provide complete delivery information' });
    }
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    if (req.file) {
      paymentInfo.screenshotUrl = req.file.path;
      if (paymentInfo.method !== 'COD') paymentInfo.paymentStatus = 'Pending Verification';
    } else if (paymentInfo.method !== 'COD' && paymentInfo.transactionId) {
      paymentInfo.paymentStatus = 'Pending Verification';
    }

    const subtotal = Number(req.body.subtotal) || items.reduce((acc, i) => acc + i.price * i.quantity, 0);
    const discount = Number(req.body.discount || 0);
    const deliveryCharge = Number(req.body.deliveryCharge ?? (customerInfo.city?.toLowerCase() === 'dhaka' ? 60 : 120));
    const totalAmount = Number(req.body.totalAmount) || subtotal - discount + deliveryCharge;

    const order = await Order.create({
      user: req.user ? req.user._id : undefined,
      orderType: req.body.orderType || 'Retail',
      customerInfo,
      items,
      paymentInfo,
      subtotal,
      discount,
      deliveryCharge,
      totalAmount,
    });

    res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const uploadCustomDesign = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'Please select an image file' });
    res.status(200).json({ success: true, url: req.file.path, public_id: req.file.filename });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email phone').sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentInfo.paymentStatus = paymentStatus;
    await order.save();
    res.status(200).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

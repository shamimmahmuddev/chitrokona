import Order from '../models/Order.js';
import { findDeliveryDistrict } from '../config/deliveryDistricts.js';

const demoReferences = new Map([
  ['bKash', 'DEMO-BKASH-01'],
  ['Nagad', 'DEMO-NAGAD-01'],
  ['Card', 'DEMO-CARD'],
]);

export const createOrder = async (req, res) => {
  try {
    const customerInfo = typeof req.body.customerInfo === 'string' ? JSON.parse(req.body.customerInfo) : req.body.customerInfo;
    const items = typeof req.body.items === 'string' ? JSON.parse(req.body.items) : req.body.items;
    let paymentInfo = typeof req.body.paymentInfo === 'string' ? JSON.parse(req.body.paymentInfo) : req.body.paymentInfo || { method: 'COD' };

    if (!customerInfo?.name || !customerInfo?.phone || !customerInfo?.address) {
      return res.status(400).json({ success: false, message: 'Please provide complete delivery information' });
    }
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    const district = findDeliveryDistrict(customerInfo.city);
    if (!district) {
      return res.status(400).json({ success: false, message: 'Select a valid delivery district in Bangladesh.' });
    }

    if (paymentInfo.isDemo === true) {
      const reference = demoReferences.get(paymentInfo.method);
      if (process.env.NODE_ENV === 'production' || !reference || paymentInfo.transactionId !== reference) {
        return res.status(400).json({ success: false, message: 'Use a valid demo payment method and reference.' });
      }
      paymentInfo = {
        method: paymentInfo.method, transactionId: reference, paymentStatus: 'Unpaid', isDemo: true,
      };
    } else if (paymentInfo.method === 'Card') {
      return res.status(400).json({ success: false, message: 'Only demo card payment is available.' });
    } else if (req.file) {
      paymentInfo.screenshotUrl = req.file.path;
      if (paymentInfo.method !== 'COD') paymentInfo.paymentStatus = 'Pending Verification';
    } else if (paymentInfo.method !== 'COD' && paymentInfo.transactionId) {
      paymentInfo.paymentStatus = 'Pending Verification';
    }

    const subtotal = Number(req.body.subtotal) || items.reduce((acc, i) => acc + i.price * i.quantity, 0);
    const discount = Number(req.body.discount || 0);
    const { deliveryCharge } = district;
    const totalAmount = subtotal - discount + deliveryCharge;

    const order = await Order.create({
      user: req.user ? req.user._id : undefined,
      orderType: req.body.orderType || 'Retail',
      customerInfo: { ...customerInfo, city: district.name },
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
    const orders = await Order.listForUser(req.user._id);
    res.status(200).json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.listAll();
    res.status(200).json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;
    const order = await Order.updateStatus(req.params.id, { orderStatus, paymentStatus });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.status(200).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

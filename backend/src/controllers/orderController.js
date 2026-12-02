import { query } from '../config/db.js';
import Order from '../models/Order.js';
import { normalizeCoupon, quoteCoupon } from '../models/Coupon.js';
import { priceConfiguredItems } from '../config/frameCatalog.js';
import { findDeliveryDistrict } from '../config/deliveryDistricts.js';

const legacySizes = new Map([['3x3',75], ['4x4',95], ['3.5x2.5',85], ['original',75]]);
const totalItems = items => Math.round(items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100;

async function checkoutPricing(input) {
  if (!Array.isArray(input) || !input.length || input.length > 100 ||
      input.some(item => !item || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 999)) {
    throw new Error('Choose valid items and quantities.');
  }
  const catalog = new Map((await query(
    "SELECT RTRIM(id) AS id, title, JSON_VALUE(details, '$.price') AS price FROM dbo.Stickers"
  )).map(row => [row.id, row]));
  const items = await priceConfiguredItems(input.map(item => {
    const selection = item.configuration;
    if (selection?.mode === 'frame-only') return item;
    const product = item.isCustom ? undefined : catalog.get(item.sticker) ?? [...catalog.values()].find(row => row.title === item.title);
    if (!product && !item.isCustom) throw new Error('A product is no longer available.');
    const price = legacySizes.get(selection?.sizeId) ?? (product ? Number(product.price) : 75);
    return { ...item, price, ...(product ? { title: product.title, sticker: product.id, isCustom: false } : {}) };
  }));
  return { items, subtotal: totalItems(items) };
}

export async function previewCoupon(req, res) {
  try {
    const { subtotal } = await checkoutPricing(req.body.items);
    res.json(await quoteCoupon(normalizeCoupon(req.body.code), subtotal));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

const demoReferences = new Map([
  ['bKash', 'DEMO-BKASH-01'],
  ['Nagad', 'DEMO-NAGAD-01'],
  ['Card', 'DEMO-CARD'],
]);

export const createOrder = async (req, res) => {
  try {
    const customerInfo = typeof req.body.customerInfo === 'string' ? JSON.parse(req.body.customerInfo) : req.body.customerInfo;
    let items = typeof req.body.items === 'string' ? JSON.parse(req.body.items) : req.body.items;
    let paymentInfo = typeof req.body.paymentInfo === 'string' ? JSON.parse(req.body.paymentInfo) : req.body.paymentInfo || { method: 'COD' };

    if (!['name', 'phone', 'email', 'address'].every(field =>
      typeof customerInfo?.[field] === 'string' && customerInfo[field].trim()
    )) {
      return res.status(400).json({ success: false, message: 'Please provide complete delivery information' });
    }
    if (!/^01[0-9]{9}$/.test(customerInfo.phone.trim())) {
      return res.status(400).json({ success: false, message: 'Enter an 11-digit Bangladesh mobile number starting with 01.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerInfo.email.trim())) {
      return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    const district = findDeliveryDistrict(customerInfo.city);
    if (!district) {
      return res.status(400).json({ success: false, message: 'Select a valid delivery district in Bangladesh.' });
    }

    paymentInfo.paymentStatus = 'Unpaid';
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


    try {
      ({ items } = await checkoutPricing(items));
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
    const subtotal = totalItems(items);
    const { deliveryCharge } = district;
    const couponCode = normalizeCoupon(req.body.couponCode);
    if (req.body.couponCode && !couponCode) return res.status(400).json({ message: 'Enter a valid coupon code.' });

    const order = await Order.create({
      user: req.user ? req.user._id : undefined,
      orderType: req.body.orderType || 'Retail',
      customerInfo: { ...customerInfo, city: district.name },
      items,
      paymentInfo,
      subtotal,
      deliveryCharge,
      couponCode,
    });

    res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(error.status ?? 500).json({ success: false, message: error.message });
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

export const confirmOrder = async (req, res, next) => {
  try {
    const order = await Order.updateStatus(req.params.id, { orderStatus: 'Confirmed' }, 'Pending');
    if (!order) return res.status(409).json({ message: 'This order is no longer pending. Refresh the order list.' });
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

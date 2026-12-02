import { randomBytes } from 'node:crypto';
import { inTransaction, query } from '../config/db.js';

const orderStatuses = ['Pending', 'Confirmed', 'Printing', 'Shipped', 'Out for delivery', 'Delivered', 'Cancelled'];
const paymentStatuses = ['Unpaid', 'Pending Verification', 'Paid', 'Failed'];

function toOrder({ id, userId, details, createdAt, updatedAt, userName, userEmail, userPhone }) {
  const user = userName === undefined ? userId :
    userId ? { _id: userId, name: userName, email: userEmail, phone: userPhone } : null;
  return { _id: id, ...(user === null && userName === undefined ? {} : { user }), ...JSON.parse(details), createdAt, updatedAt };
}

import { redeemCoupon } from './Coupon.js';

export default {
  async create({ user, orderType, customerInfo, items, paymentInfo, subtotal, deliveryCharge, couponCode }) {
    const customer = {
      name: customerInfo.name.trim(), phone: customerInfo.phone.trim(), address: customerInfo.address,
      city: customerInfo.city ?? 'Dhaka', email: customerInfo.email?.trim() ?? '', note: customerInfo.note ?? '',
    };
    const payment = {
      method: paymentInfo.method ?? 'COD', transactionId: paymentInfo.transactionId ?? '',
      senderNumber: paymentInfo.senderNumber ?? '', screenshotUrl: paymentInfo.screenshotUrl ?? '',
      paymentStatus: paymentInfo.paymentStatus ?? 'Unpaid',
      ...(paymentInfo.isDemo === true ? { isDemo: true } : {}),
    };
    if (!['Retail', 'Custom', 'Bulk'].includes(orderType) ||
        !['bKash', 'Nagad', 'Rocket', 'COD', 'Card'].includes(payment.method) ||
        !paymentStatuses.includes(payment.paymentStatus) ||
        !customer.name || !customer.phone || typeof customer.address !== 'string' || !customer.address ||
        ![subtotal, deliveryCharge].every(Number.isFinite) ||
        !Array.isArray(items) || !items.length) {
      throw new Error('Invalid order details');
    }
    const orderItems = items.map(({ sticker, title, image, price, quantity = 1, size = '3x3 inch', finish = 'Matte', isCustom = false, configuration }) => {
      price = price == null ? NaN : Number(price);
      quantity = Number(quantity);
      if (typeof title !== 'string' || !title || typeof image !== 'string' || !image ||
          !Number.isFinite(price) || !Number.isFinite(quantity) || quantity < 1) {
        throw new Error('Invalid order item');
      }
      return {
        _id: randomBytes(12).toString('hex'), sticker, title, image, price, quantity, size, finish, isCustom,
        ...(configuration ? { configuration } : {}),
      };
    });
    return inTransaction(async run => {
    const discount = couponCode ? await redeemCoupon(run, couponCode, subtotal) : 0;
    const totalAmount = Math.round((subtotal - discount + deliveryCharge) * 100) / 100;
    const [row] = await run(`
      INSERT INTO dbo.Orders (id, userId, details) OUTPUT inserted.*
      VALUES (@id, @userId, @details)
    `, {
      id: randomBytes(12).toString('hex'), userId: user ?? null,
      details: JSON.stringify({
        orderType, customerInfo: customer, items: orderItems, paymentInfo: payment,
        subtotal, discount, deliveryCharge, totalAmount, orderStatus: 'Pending',
        ...(couponCode ? { couponCode } : {}),
      }),
    });
    return toOrder(row);
    });
  },

  async listForUser(userId) {
    const rows = await query('SELECT * FROM dbo.Orders WHERE userId = @userId ORDER BY createdAt DESC', { userId });
    return rows.map(toOrder);
  },

  async listAll() {
    const rows = await query(`
      SELECT o.*, u.name AS userName, u.email AS userEmail, u.phone AS userPhone
      FROM dbo.Orders AS o LEFT JOIN dbo.Users AS u ON u.id = o.userId
      ORDER BY o.createdAt DESC
    `);
    return rows.map(toOrder);
  },

  async updateStatus(id, { orderStatus, paymentStatus }, expectedStatus = null) {
    if ((orderStatus && !orderStatuses.includes(orderStatus)) ||
        (paymentStatus && !paymentStatuses.includes(paymentStatus))) {
      throw new Error('Invalid order or payment status');
    }
    const [row] = await query(`
      UPDATE dbo.Orders
      SET details = JSON_MODIFY(
          JSON_MODIFY(details, '$.orderStatus', COALESCE(@orderStatus, JSON_VALUE(details, '$.orderStatus'))),
          '$.paymentInfo.paymentStatus', COALESCE(@paymentStatus, JSON_VALUE(details, '$.paymentInfo.paymentStatus'))
        ), updatedAt = SYSUTCDATETIME()
      OUTPUT inserted.* WHERE id = @id
        AND (@expectedStatus IS NULL OR JSON_VALUE(details, '$.orderStatus') = @expectedStatus)
    `, { id, orderStatus: orderStatus || null, paymentStatus: paymentStatus || null, expectedStatus });
    return row && toOrder(row);
  },
};

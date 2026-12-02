import express from 'express';
import { basename, resolve } from 'node:path';
import { query } from '../config/db.js';
import { admin, protect } from '../middleware/authMiddleware.js';
import Order from '../models/Order.js';
import { normalizeCoupon } from '../models/Coupon.js';
import { listFrames } from '../config/frameCatalog.js';

const router = express.Router();
router.use(protect, admin);
const handle = fn => async (req, res, next) => {
  try { await fn(req, res); } catch (error) { next(error); }
};

router.get('/overview', handle(async (_req, res) => {
  const [{ customers }] = await query("SELECT COUNT(*) AS customers FROM dbo.Users WHERE role = 'user'");
  const [overview] = await query(`
    SELECT COUNT(*) AS orders,
      COALESCE(SUM(CASE WHEN JSON_VALUE(details, '$.orderStatus') = 'Pending' THEN 1 ELSE 0 END),0) AS pending,
      COALESCE(SUM(CASE WHEN JSON_VALUE(details, '$.orderStatus') = 'Delivered' THEN 1 ELSE 0 END),0) AS delivered,
      COALESCE(SUM(CASE WHEN JSON_VALUE(details, '$.paymentInfo.paymentStatus') = 'Paid'
        AND JSON_VALUE(details, '$.orderStatus') <> 'Cancelled'
        THEN TRY_CONVERT(decimal(18,2), JSON_VALUE(details, '$.totalAmount')) ELSE 0 END),0) AS revenue
    FROM dbo.Orders
  `);
  const sales = await query(`
    SELECT CONVERT(char(10), DATEADD(hour, 6, createdAt), 23) AS day,
      SUM(TRY_CONVERT(decimal(18,2), JSON_VALUE(details, '$.totalAmount'))) AS amount
    FROM dbo.Orders
    WHERE JSON_VALUE(details, '$.paymentInfo.paymentStatus') = 'Paid'
      AND JSON_VALUE(details, '$.orderStatus') <> 'Cancelled'
      AND DATEADD(hour, 6, createdAt) >= DATEADD(day, -29, CONVERT(date, DATEADD(hour, 6, SYSUTCDATETIME())))
    GROUP BY CONVERT(char(10), DATEADD(hour, 6, createdAt), 23) ORDER BY day
  `);
  res.json({ overview: { ...overview, customers, sales } });
}));

router.get('/customers', handle(async (_req, res) => {
  const customers = await query(`
    SELECT RTRIM(u.id) AS id, u.name, u.email, u.phone, u.isBlocked, COUNT(o.id) AS orderCount,
      COALESCE(SUM(CASE WHEN JSON_VALUE(o.details, '$.orderStatus') <> 'Cancelled'
        THEN TRY_CONVERT(decimal(18,2), JSON_VALUE(o.details, '$.totalAmount')) ELSE 0 END),0) AS purchaseTotal
    FROM dbo.Users u LEFT JOIN dbo.Orders o ON o.userId = u.id
    WHERE u.role = 'user'
    GROUP BY u.id, u.name, u.email, u.phone, u.isBlocked ORDER BY u.name, u.id
  `);
  res.json({ customers });
}));
router.get('/customers/:id/orders', handle(async (req, res) => {
  res.json({ orders: await Order.listForUser(req.params.id) });
}));
router.patch('/customers/:id', handle(async (req, res) => {
  if (typeof req.body.blocked !== 'boolean') return res.status(400).json({ message: 'Choose an account status.' });
  const [customer] = await query(
    "UPDATE dbo.Users SET isBlocked=@blocked OUTPUT inserted.id WHERE id=@id AND role='user'",
    { id: req.params.id, blocked: req.body.blocked },
  );
  return customer ? res.json({ success: true }) : res.sendStatus(404);
}));

router.get('/custom-prints', handle(async (_req, res) => {
  const orders = await Order.listAll();
  res.json({ prints: orders.flatMap(order => order.items.filter(item => item.isCustom).map(item => ({
    ...item, orderId: order._id, customerName: order.customerInfo.name,
  }))) });
}));
router.get('/custom-prints/:orderId/:itemId/image', handle(async (req, res) => {
  const [image] = await query(`
    SELECT JSON_VALUE(item.value,'$.image') AS url FROM dbo.Orders o
    CROSS APPLY OPENJSON(o.details,'$.items') item
    WHERE o.id=@orderId AND JSON_VALUE(item.value,'$._id')=@itemId AND JSON_VALUE(item.value,'$.isCustom')='true'
  `, req.params);
  if (!image?.url) return res.sendStatus(404);
  const stored = image.url.replaceAll('\\', '/');
  const pathname = /^https?:\/\//i.test(stored) ? new URL(stored).pathname : '/' + stored.replace(/^\//, '');
  const filename = basename(pathname);
  if (pathname !== '/uploads/' + filename || !/^sticker-\d+\.(jpe?g|png|webp)$/i.test(filename)) {
    return res.status(404).json({ message: 'This image is stored outside the local uploads folder.' });
  }
  res.set('X-Content-Type-Options','nosniff');
  if (req.query.download === '1') return res.download(resolve('uploads', filename));
  res.sendFile(resolve('uploads', filename));
}));
router.patch('/custom-prints/:orderId/:itemId', handle(async (req, res) => {
  const { size, paper, frameId, status } = req.body;
  if (typeof size !== 'string' || !size.trim() || size.length > 50 || !['Glossy','Matte'].includes(paper) ||
      !['Queued','Printing','Ready'].includes(status) || typeof frameId !== 'string') {
    return res.status(400).json({ message: 'Choose valid print specifications and status.' });
  }
  const frame = frameId ? (await listFrames()).find(entry => entry.id === frameId) : null;
  if (frameId && !frame) return res.status(400).json({ message: 'Choose a valid frame.' });
  const [row] = await query(`
    UPDATE o SET details = JSON_MODIFY(o.details, CONCAT('$.items[', item.[key], '].production'), JSON_QUERY(@production)),
      updatedAt=SYSUTCDATETIME()
    OUTPUT inserted.id
    FROM dbo.Orders o CROSS APPLY OPENJSON(o.details,'$.items') item
    WHERE o.id=@orderId AND JSON_VALUE(item.value,'$._id')=@itemId AND JSON_VALUE(item.value,'$.isCustom')='true'
  `, { ...req.params, production: JSON.stringify({ size: size.trim(), paper, frameId, frameName: frame?.name ?? '', status }) });
  return row ? res.json({ success: true }) : res.sendStatus(404);
}));

router.get('/coupons', handle(async (_req, res) => {
  const coupons = await query('SELECT *, CONVERT(char(10),expiresOn,23) AS expiry FROM dbo.Coupons WHERE active=1 ORDER BY code');
  res.json({ coupons });
}));
const saveCoupon = handle(async (req, res) => {
  const code = normalizeCoupon(req.params.code ?? req.body.code);
  const { kind, expiresOn } = req.body;
  const amount = Number(req.body.amount), minimum = Number(req.body.minimum);
  const usageLimit = req.body.usageLimit ? Number(req.body.usageLimit) : null;
  const expiry = expiresOn ? new Date(expiresOn + 'T00:00:00Z') : null;
  if (!code || !['fixed','percent'].includes(kind) || !Number.isFinite(amount) || amount <= 0 ||
      amount > (kind === 'percent' ? 100 : 9999999999) || !Number.isFinite(minimum) || minimum < 0 || minimum > 9999999999 ||
      (usageLimit !== null && (!Number.isInteger(usageLimit) || usageLimit < 1 || usageLimit > 2147483647)) ||
      (expiry && (!/^\d{4}-\d{2}-\d{2}$/.test(expiresOn) || !Number.isFinite(+expiry) || expiry.toISOString().slice(0,10) !== expiresOn))) {
    return res.status(400).json({ message: 'Enter valid coupon settings.' });
  }
  const params = { code, kind, amount: amount.toFixed(2), minimum: minimum.toFixed(2), usageLimit, expiresOn: expiresOn || null };
  if (req.params.code) {
    const [row] = await query(`
      UPDATE dbo.Coupons SET kind=@kind,amount=@amount,minimum=@minimum,usageLimit=@usageLimit,expiresOn=@expiresOn
      OUTPUT inserted.code WHERE code=@code AND active=1
    `, params);
    return row ? res.json({ success: true }) : res.sendStatus(404);
  }
  try {
    await query(`
      INSERT dbo.Coupons(code,kind,amount,minimum,usageLimit,expiresOn)
      VALUES(@code,@kind,@amount,@minimum,@usageLimit,@expiresOn)
    `, params);
  } catch (error) {
    if ([2601,2627].includes(error.number)) return res.status(409).json({ message: 'That coupon code already exists.' });
    throw error;
  }
  res.status(201).json({ success: true });
});
router.post('/coupons', saveCoupon);
router.patch('/coupons/:code', saveCoupon);
router.delete('/coupons/:code', handle(async (req,res) => {
  const [row] = await query('UPDATE dbo.Coupons SET active=0 OUTPUT inserted.code WHERE code=@code AND active=1', {code: normalizeCoupon(req.params.code)});
  return row ? res.json({ success: true }) : res.sendStatus(404);
}));

export default router;

import { query } from '../config/db.js';

export function normalizeCoupon(value) {
  const code = typeof value === 'string' ? value.trim().toUpperCase() : '';
  return /^[A-Z0-9_-]{2,32}$/.test(code) ? code : '';
}

async function calculate(run, code, subtotal, redeem = false) {
  const [coupon] = await run(`
    SELECT code, kind, amount, minimum, usageLimit, usedCount
    FROM dbo.Coupons ${redeem ? 'WITH (UPDLOCK, HOLDLOCK)' : ''}
    WHERE code = @code AND active = 1
      AND (expiresOn IS NULL OR expiresOn >= CONVERT(date, DATEADD(hour, 6, SYSUTCDATETIME())))
  `, { code });
  if (!coupon || (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit)) {
    throw Object.assign(new Error('This coupon is unavailable, expired, or fully used.'), { status: 400 });
  }
  if (subtotal < coupon.minimum) {
    throw Object.assign(new Error(`This coupon requires a product subtotal of ৳${coupon.minimum}.`), { status: 400 });
  }
  const value = coupon.kind === 'percent' ? subtotal * coupon.amount / 100 : coupon.amount;
  return Math.round(Math.min(subtotal, value) * 100) / 100;
}

export async function quoteCoupon(code, subtotal) {
  return { code, subtotal, discount: await calculate(query, code, subtotal) };
}

export async function redeemCoupon(run, code, subtotal) {
  const discount = await calculate(run, code, subtotal, true);
  await run('UPDATE dbo.Coupons SET usedCount = usedCount + 1 WHERE code = @code', { code });
  return discount;
}

import { useState } from 'react';
import { CreditCard } from 'lucide-react';
import bkashIcon from '../assets/payment-bkash.svg';
import nagadIcon from '../assets/payment-nagad.png';

const brandIcons = { bKash: bkashIcon, Nagad: nagadIcon };

export const paymentLabels = {
  bKash: 'bKash',
  Nagad: 'Nagad',
  Card: 'Bank card',
};

const demoValues = {
  bKash: { transactionId: 'DEMO-BKASH-01' },
  Nagad: { transactionId: 'DEMO-NAGAD-01' },
  Card: { cardNumber: '4242 4242 4242 4242', expiry: '12/30', code: '123' },
};

function DemoPaymentFields({ method, bn }) {
  const [values, setValues] = useState({});
  const example = demoValues[method];
  const labels = bn
    ? { transactionId: 'ট্রানজ্যাকশন আইডি', cardNumber: 'কার্ড নম্বর', expiry: 'মেয়াদ', code: 'সিকিউরিটি কোড' }
    : { transactionId: 'Transaction ID', cardNumber: 'Card number', expiry: 'Expiry', code: 'Security code' };

  return (
    <div className="mt-3 space-y-3 rounded-lg bg-slate-50 p-3">
      <p className="text-xs text-slate-700">
        {bn ? 'শুধু ডেমো তথ্য ব্যবহার করুন। কোনো টাকা কাটা হবে না।' : 'Use the demo details below. No money will be charged.'}
      </p>
      <button type="button" onClick={() => setValues(example)}
        className="rounded border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50">
        {bn ? 'ডেমো তথ্য বসান' : 'Use demo details'}
      </button>
      {Object.entries(example).map(([field, value]) => (
        <label key={field} className="block text-xs font-semibold">
          {labels[field]}
          <input form="checkout-delivery" name={field === 'transactionId' ? field : undefined}
            required inputMode={field === 'cardNumber' || field === 'code' ? 'numeric' : undefined}
            pattern={field === 'cardNumber' ? '4242 ?4242 ?4242 ?4242' : value}
            title={value} placeholder={value} autoComplete="off" value={values[field] ?? ''}
            onChange={event => setValues(current => ({ ...current, [field]: event.target.value }))}
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm" />
        </label>
      ))}
    </div>
  );
}

export default function PaymentOptions({ lang, t, panelClass }) {
  const [method, setMethod] = useState('COD');
  const bn = lang === 'bn';
  const options = { COD: t.cod, ...paymentLabels, Card: bn ? 'ব্যাংক কার্ড' : paymentLabels.Card };

  return (
    <fieldset className={panelClass}>
      <h2 className="mb-4 text-lg font-bold">{t.payment}</h2>
      <div className="space-y-2" role="radiogroup" aria-label={t.payment}>
        {Object.entries(options).map(([value, label]) => (
          <label key={value}
            className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm has-checked:border-emerald-500 has-checked:bg-emerald-50">
            <span className="flex items-center gap-2 font-semibold">
              <input form="checkout-delivery" type="radio" name="paymentMethod" value={value}
                checked={method === value} onChange={() => setMethod(value)} className="accent-emerald-700" />
              {value === 'Card' && (
                <CreditCard aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-700" strokeWidth={1.8} />
              )}
              {brandIcons[value] && (
                <img src={brandIcons[value]} alt="" className="h-5 w-5 shrink-0 object-contain" />
              )}
              {label}
            </span>
            {value !== 'COD' && <span className="text-xs text-slate-600">{bn ? 'ডেমো' : 'Demo'}</span>}
          </label>
        ))}
      </div>
      {method === 'COD' ? <p className="mt-3 text-xs text-slate-600">{t.codInfo}</p>
        : <DemoPaymentFields key={method} method={method} bn={bn} />}
    </fieldset>
  );
}

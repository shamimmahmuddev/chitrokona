import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import API from '../api';
import { configurationDetails } from './FrameConfigurator';
import PaymentOptions, { paymentLabels } from './PaymentOptions';

const copy = {
  en: {
    added: 'Added to your cart', close: 'Close cart preview', viewCart: 'View cart', shop: 'Continue shopping',
    cart: 'Cart', checkout: 'Checkout', info: 'Delivery details', confirmed: 'Order confirmation',
    empty: 'Your cart is empty.', summary: 'Order summary', subtotal: 'Subtotal', shipping: 'Delivery charge',
    calculated: 'Select a district', total: 'Total', payment: 'Payment method',
    cod: 'Cash on delivery', codInfo: 'Pay when your order arrives.',
    name: 'Full name', phone: 'Phone number', email: 'Email (optional)', address: 'Delivery address',
    city: 'Delivery district', chooseDistrict: 'Choose a district', loadingDistricts: 'Loading districts…', districtError: 'Could not load districts.', retry: 'Try again', quantity: 'Quantity', remove: 'Remove', place: 'Place order',
    saving: 'Placing order…', thanks: 'Order placed successfully', number: 'Order number',
    status: 'Status', pending: 'Pending', missing: 'No order confirmation in this tab.',
    items: 'Items',
  },
  bn: {
    added: 'কার্টে যোগ হয়েছে', close: 'কার্ট প্রিভিউ বন্ধ করুন', viewCart: 'কার্ট দেখুন', shop: 'কেনাকাটা চালিয়ে যান',
    cart: 'কার্ট', checkout: 'চেকআউট', info: 'ডেলিভারির তথ্য', confirmed: 'অর্ডার নিশ্চিতকরণ',
    empty: 'আপনার কার্ট খালি।', summary: 'অর্ডারের সারাংশ', subtotal: 'পণ্যের মোট', shipping: 'ডেলিভারি চার্জ',
    calculated: 'জেলা বেছে নিন', total: 'সর্বমোট', payment: 'পেমেন্টের পদ্ধতি',
    cod: 'ক্যাশ অন ডেলিভারি', codInfo: 'পণ্য হাতে পেয়ে টাকা দিন।',
    name: 'পুরো নাম', phone: 'ফোন নম্বর', email: 'ইমেইল (ঐচ্ছিক)', address: 'ডেলিভারির ঠিকানা',
    city: 'ডেলিভারির জেলা', chooseDistrict: 'জেলা বেছে নিন', loadingDistricts: 'জেলার তালিকা লোড হচ্ছে…', districtError: 'জেলার তালিকা লোড করা যায়নি।', retry: 'আবার চেষ্টা করুন', quantity: 'পরিমাণ', remove: 'সরান', place: 'অর্ডার দিন',
    saving: 'অর্ডার হচ্ছে…', thanks: 'অর্ডার সফলভাবে দেওয়া হয়েছে', number: 'অর্ডার নম্বর',
    status: 'স্ট্যাটাস', pending: 'অপেক্ষমাণ', missing: 'এই ট্যাবে কোনো অর্ডার নিশ্চিতকরণ নেই।',
    items: 'পণ্য',
  },
};

const money = amount => '৳' + new Intl.NumberFormat('en-BD', { maximumFractionDigits: 2 }).format(amount);
const primary = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60';
const card = 'rounded-xl border border-slate-200 bg-white p-5 sm:p-6';

export function CartPreview({ items, count, lang, close }) {
  const t = copy[lang] || copy.en;
  const panel = useRef(null);
  useEffect(() => {
    function dismiss(event) {
      if (event.type === 'keydown' ? event.key === 'Escape' : !panel.current?.contains(event.target)) close();
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', dismiss);
    };
  }, [close]);

  return (
    <aside ref={panel} aria-label={t.added}
      className="fixed right-3 top-24 z-[100] sm:top-20 w-[calc(100%-1.5rem)] max-w-[18rem] rounded-xl border border-slate-200 bg-white p-3 text-slate-900 shadow-xl sm:right-6">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1">
        <p role="status" className="text-sm font-bold text-emerald-800">{t.added}</p>
        <button type="button" onClick={close} aria-label={t.close} className="grid h-8 w-8 place-items-center rounded hover:bg-slate-100">✕</button>
      </div>
      <ul className="max-h-[min(12rem,35dvh)] divide-y divide-slate-100 overflow-y-auto overscroll-contain py-1" aria-label={t.items}>
        {[...items].reverse().map(item => (
          <li key={item.cartId} className="flex items-start gap-2 px-1 py-2">
            {item.configuration?.mode === 'frame-only' && item.image === '/favicon.svg'
              ? <span aria-hidden="true" className="h-9 w-9 shrink-0 rounded border-4 border-slate-700 bg-slate-100" />
              : <img src={item.image} alt="" className="h-9 w-9 shrink-0 rounded-md bg-slate-100 object-cover" />}
            <div className="min-w-0 flex-1">
              <p className="break-words text-xs font-bold leading-tight">{item.name}</p>
              <p className="mt-0.5 text-[11px] leading-tight text-slate-600">{item.size} · {configurationDetails(item)} · {t.quantity} {item.qty}</p>
            </div>
            <span className="shrink-0 text-xs font-bold">{money(item.price * item.qty)}</span>
          </li>
        ))}
      </ul>
      <a href="#/cart" onClick={close}
        className="mt-1 flex min-h-9 w-full items-center justify-center rounded-md bg-emerald-700 px-3 text-xs font-bold text-white hover:bg-emerald-800">
        {t.viewCart} ({count})
      </a>
      <button type="button" onClick={close} className="mt-1 w-full py-1.5 text-xs font-semibold text-slate-700 underline">{t.shop}</button>
    </aside>
  );
}

function ProductList({ items, editable, setQuantity, removeItem, t }) {
  return (
    <ul className="divide-y divide-slate-200">
      {items.map((item, index) => (
        <li key={item.cartId || item._id || index} className="flex items-start gap-3 py-4">
          {item.configuration?.mode === 'frame-only' && item.image === '/favicon.svg'
            ? <span aria-hidden="true" className="h-16 w-16 shrink-0 rounded-lg border-8 border-slate-700 bg-slate-100" />
            : <img src={item.image} alt="" className="h-16 w-16 shrink-0 rounded-lg bg-slate-100 object-cover" />}
          <div className="min-w-0 flex-1">
            <p className="break-words font-bold">{item.name || item.title}</p>
            <p className="mt-1 text-sm text-slate-600">{item.size} · {configurationDetails(item)}</p>
            {editable ? (
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <label className="text-xs text-slate-700">{t.quantity}
                  <input type="number" min="1" max="999" value={item.qty}
                    onChange={event => setQuantity(item.cartId, event.target.valueAsNumber)}
                    className="ml-2 w-16 rounded border border-slate-300 px-2 py-1" />
                </label>
                <button type="button" onClick={() => removeItem(item.cartId)}
                  className="text-xs font-semibold text-rose-700 underline">{t.remove}</button>
              </div>
            ) : <p className="mt-1 text-xs text-slate-600">{t.quantity} {item.qty ?? item.quantity}</p>}
          </div>
          <p className="shrink-0 text-sm font-bold">{money(item.price * (item.qty ?? item.quantity))}</p>
        </li>
      ))}
    </ul>
  );
}

function Summary({ t, subtotal, deliveryCharge, total, children }) {
  return (
    <aside className={card + ' self-start'}>
      <h2 className="mb-4 text-lg font-bold">{t.summary}</h2>
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between gap-4"><dt>{t.subtotal}</dt><dd>{money(subtotal)}</dd></div>
        <div className="flex justify-between gap-4"><dt>{t.shipping}</dt><dd>{deliveryCharge == null ? t.calculated : money(deliveryCharge)}</dd></div>
        <div className="flex justify-between gap-4 border-t border-slate-200 pt-3 font-bold"><dt>{t.total}</dt><dd>{total == null ? '—' : money(total)}</dd></div>
      </dl>
      {children}
    </aside>
  );
}

export default function CommercePages({
  page, lang, cart, checkout, delivery, receipt, pending, error,
  setQuantity, removeItem, beginCheckout, changeDelivery, submitOrder,
}) {
  const t = copy[lang] || copy.en;
  const receiptMethod = receipt?.paymentInfo?.method;
  const receiptLabel = receiptMethod === 'Card' && lang === 'bn'
    ? 'ব্যাংক কার্ড' : paymentLabels[receiptMethod] || t.cod;
  const isCart = page === 'cart';
  const isCheckout = page === 'checkout';
  const isConfirmation = page === 'order-confirmation';
  const title = isCart ? t.cart : isCheckout ? t.checkout : t.confirmed;
  const items = isCart ? cart : checkout?.items ?? [];
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const [districts, setDistricts] = useState(null);
  const [districtError, setDistrictError] = useState(false);
  const [districtRequest, setDistrictRequest] = useState(0);
  useEffect(() => {
    if (!isCheckout) return;
    const controller = new AbortController();
    API.get('/orders/delivery-districts', { signal: controller.signal })
      .then(({ data }) => setDistricts(data.divisions))
      .catch(() => {
        if (!controller.signal.aborted) setDistrictError(true);
      });
    return () => controller.abort();
  }, [isCheckout, districtRequest]);

  const city = delivery.city.trim().normalize('NFC').toLowerCase();
  const district = districts?.flatMap(division => division.districts)
    .find(entry => entry.name.toLowerCase() === city || entry.nameBn.normalize('NFC') === city);
  const deliveryCharge = isCheckout ? district?.deliveryCharge ?? null : null;

  const fields = [
    ['name', 'text', 'name'], ['phone', 'tel', 'tel'], ['email', 'email', 'email'],
    ['address', 'text', 'street-address'],
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-700 bg-[#0b192c] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="#/" className="text-lg font-extrabold tracking-wide">CHITROKONA</a>
          <a href="#/"
            className="group inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3.5 py-2 text-xs font-semibold text-emerald-100 transition-colors hover:border-emerald-200/70 hover:bg-emerald-200 hover:text-[#0b192c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-200 sm:px-4 sm:text-sm">
            <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5" />
            <span>{t.shop}</span>
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <nav aria-label={t.checkout} className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
          {[[t.cart, 'cart'], [t.checkout, 'checkout'], [t.confirmed, 'order-confirmation']].map(([label, step]) => (
            <span key={step} aria-current={page === step ? 'step' : undefined}
              className={page === step ? 'rounded-full bg-emerald-100 px-3 py-1 text-emerald-900' : 'px-2 py-1'}>{label}</span>
          ))}
        </nav>
        <h1 className="mb-6 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>

        {isConfirmation ? (
          <section className={card + ' max-w-2xl'}>
            {receipt ? (
              <>
                <p role="status" className="text-lg font-bold text-emerald-800">{t.thanks}</p>
                <dl className="my-5 grid gap-3 text-sm sm:grid-cols-2">
                  <div><dt className="text-slate-600">{t.number}</dt><dd className="break-all font-mono font-semibold">{receipt._id}</dd></div>
                  <div><dt className="text-slate-600">{t.status}</dt><dd className="font-semibold">{receipt.orderStatus === 'Pending' ? t.pending : receipt.orderStatus}</dd></div>
                  <div><dt className="text-slate-600">{t.payment}</dt><dd className="font-semibold">{receiptLabel}
                    {receipt.paymentInfo?.isDemo && <span className="ml-2 text-xs text-slate-600">{lang === 'bn' ? 'ডেমো' : 'Demo'}</span>}
                  </dd></div>
                  {receipt.subtotal != null && (
                    <div><dt className="text-slate-600">{t.subtotal}</dt><dd className="font-semibold">{money(receipt.subtotal)}</dd></div>
                  )}
                  {receipt.deliveryCharge != null && (
                    <div><dt className="text-slate-600">{t.shipping}</dt><dd className="font-semibold">{money(receipt.deliveryCharge)}</dd></div>
                  )}
                  <div><dt className="text-slate-600">{t.total}</dt><dd className="font-semibold">{money(receipt.totalAmount)}</dd></div>
                </dl>
                <ProductList items={receipt.items} t={t} />
              </>
            ) : <p className="mb-5 text-sm text-slate-600">{t.missing}</p>}
            <a href="#/" className={primary}>{t.shop}</a>
          </section>
        ) : !items.length ? (
          <section className={card}>
            <p className="mb-5 text-slate-600">{t.empty}</p>
            <a href="#/" className={primary}>{t.shop}</a>
          </section>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
            <div className="space-y-6">
              <section className={card}>
                <h2 className="text-lg font-bold">{t.items}</h2>
                <ProductList items={items} editable={isCart} setQuantity={setQuantity} removeItem={removeItem} t={t} />
              </section>
              {isCheckout && (
                <section className={card}>
                  <h2 className="mb-4 text-lg font-bold">{t.info}</h2>
                  <form id="checkout-delivery" onSubmit={submitOrder} className="space-y-4">
                    {fields.map(([name, type, autoComplete]) => (
                      <label key={name} className="block text-sm font-semibold">
                        {t[name]}
                        <input required={name !== 'email'} type={type} value={delivery[name]}
                          autoComplete={autoComplete} maxLength={name === 'email' ? 320 : 250}
                          onChange={event => changeDelivery(name, event.target.value)}
                          className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2" />
                      </label>
                    ))}
                    <label className="block text-sm font-semibold">
                      {t.city}
                      <select required disabled={!districts} value={district?.name ?? ''} autoComplete="address-level2"
                        onChange={event => changeDelivery('city', event.target.value)}
                        className="mt-1.5 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 disabled:bg-slate-100">
                        <option value="">{t.chooseDistrict}</option>
                        {districts?.map(division => (
                          <optgroup key={division.name} label={lang === 'bn' ? division.nameBn : division.name}>
                            {division.districts.map(entry => (
                              <option key={entry.name} value={entry.name}>{lang === 'bn' ? entry.nameBn : entry.name}</option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </label>
                    {districtError ? (
                      <p role="alert" className="text-sm text-rose-700">
                        {t.districtError}{' '}
                        <button type="button" className="font-semibold underline" onClick={() => {
                          setDistrictError(false);
                          setDistrictRequest(request => request + 1);
                        }}>{t.retry}</button>
                      </p>
                    ) : !districts && <p role="status" className="text-sm text-slate-600">{t.loadingDistricts}</p>}
                  </form>
                </section>
              )}
            </div>
            <div className="space-y-4">
              <Summary t={t} subtotal={subtotal} deliveryCharge={deliveryCharge} total={isCheckout && deliveryCharge == null ? null : subtotal + (deliveryCharge ?? 0)}>
                {isCart && <button type="button" onClick={beginCheckout} className={primary + ' mt-5 w-full'}>{t.checkout}</button>}
                {isCheckout && (
                  <>
                    {error && <p role="alert" className="mt-4 text-sm font-medium text-rose-700">{error}</p>}
                    <button type="submit" form="checkout-delivery" disabled={pending || !districts} className={primary + ' mt-5 w-full'}>
                      {pending ? t.saving : t.place}
                    </button>
                    <a href="#/cart" className="mt-3 block text-center text-sm font-semibold text-slate-700 underline">{t.viewCart}</a>
                  </>
                )}
              </Summary>
              {isCheckout && <PaymentOptions lang={lang} t={t} panelClass={card} />}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

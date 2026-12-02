import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import ProductReviews from './ProductReviews';

export default function ProductPage({
  item, loading, failed, lang, t, sizes, getSizePrice, goBack, addToCart, orderNow, editPhoto, user, onLogin,
}) {
  const [size, setSize] = useState(item?.size || sizes[0].label);
  const [quantity, setQuantity] = useState('1');
  const bn = lang === 'bn';
  const back = (
    <a href="/#/" onClick={goBack}
      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
      <ArrowLeft aria-hidden="true" className="h-4 w-4" />
      {t.backToStore}
    </a>
  );

  if (!item) {
    const message = loading ? (bn ? 'পণ্য লোড হচ্ছে…' : 'Loading product…')
      : failed ? (bn ? 'পণ্য লোড করা যায়নি।' : 'Could not load the product.')
        : (bn ? 'পণ্যটি পাওয়া যায়নি।' : 'Product not found.');
    return (
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        {back}
        <h1 className="mt-6 text-2xl font-bold">{message}</h1>
      </main>
    );
  }

  const priceFor = label => label === item.size ? Number(item.price) : getSizePrice(label, Number(item.price));
  const unitPrice = priceFor(size);
  const qty = Number(quantity);
  const validQuantity = Number.isInteger(qty) && qty >= 1 && qty <= 999;
  const options = !item.size || sizes.some(option => option.label === item.size)
    ? sizes : [{ id: 'product-size', label: item.size }, ...sizes];
  const formatPrice = amount => '৳' + new Intl.NumberFormat('en-BD').format(amount);
  const selection = { ...item, size, qty, price: unitPrice };

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      {back}
      <div className="mt-5 grid items-start gap-7 md:grid-cols-2 lg:gap-12">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
          {editPhoto && (
            <button type="button" onClick={editPhoto}
              className="absolute right-3 top-3 rounded-lg bg-[#0b192c] px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700">
              {t.changePhotoTitle}
            </button>
          )}
        </div>

        <section className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">{item.category}</p>
          <h1 className="mt-2 break-words text-3xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl">{item.name}</h1>
          <p className="mt-3 text-2xl font-bold text-emerald-800">{formatPrice(unitPrice)}</p>
          <p className="mt-1 text-sm text-slate-600">
            {bn ? 'ডেলিভারি চার্জ চেকআউটে হিসাব হবে।' : 'Delivery charge is calculated at checkout.'}
          </p>

          <div className="mt-7 grid grid-cols-[minmax(0,1fr)_7rem] gap-3">
            <label className="text-sm font-semibold text-slate-800">
              {t.selectSizeLabel}
              <select value={size} onChange={event => setSize(event.target.value)}
                className="mt-1.5 block min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
                {options.map(option => (
                  <option key={option.id} value={option.label}>{option.label} — {formatPrice(priceFor(option.label))}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-semibold text-slate-800">
              {t.qtyLabel}
              <input type="number" min="1" max="999" step="1" value={quantity}
                onChange={event => setQuantity(event.target.value)}
                className="mt-1.5 block min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </label>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-bold">
            <span>{t.totalPriceLabel}</span>
            <span aria-live="polite">{validQuantity ? formatPrice(unitPrice * qty) : '—'}</span>
          </div>
          <div className="mt-4 grid gap-2">
            <button type="button" disabled={!validQuantity} onClick={() => addToCart(selection)}
              className="min-h-11 rounded-lg border border-emerald-700 px-4 py-2.5 text-sm font-bold text-emerald-800 hover:bg-emerald-50 disabled:opacity-50">
              {t.addToCart}
            </button>
            <button type="button" disabled={!validQuantity} onClick={() => orderNow(selection)}
              className="min-h-11 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50">
              {t.orderNow}
            </button>
          </div>

          {(item.description || item.finish) && (
            <div className="mt-7 space-y-2 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-700">
              {item.description && <p>{item.description}</p>}
              {item.finish && <p><strong>{bn ? 'ফিনিশ' : 'Finish'}</strong> {item.finish}</p>}
            </div>
          )}
        </section>
      </div>
      {!item._id.startsWith('custom-') && (
        <ProductReviews productId={item._id} user={user} onLogin={onLogin} lang={lang} />
      )}
    </main>
  );
}

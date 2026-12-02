import FrameConfigurator from './FrameConfigurator';
import { ArrowLeft } from 'lucide-react';
import ProductReviews from './ProductReviews';

export default function ProductPage({
  item, loading, failed, lang, t, sizes, catalog, getSizePrice, goBack, addToCart, orderNow, editPhoto, user, onLogin,
}) {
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

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      {back}
      <div className="mt-5">
        <FrameConfigurator item={item} catalog={catalog} lang={lang} labels={t} sizes={sizes} getSizePrice={getSizePrice}
          addToCart={addToCart} orderNow={orderNow} editPhoto={editPhoto}
          heading={<>
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">{item.category}</p>
            <h1 className="mt-2 break-words text-3xl font-extrabold tracking-tight text-[#0b192c] sm:text-4xl">{item.name}</h1>
            {item.description && <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>}
          </>} />
      </div>
      {!item._id.startsWith('custom-') && (
        <ProductReviews productId={item._id} user={user} onLogin={onLogin} lang={lang} />
      )}
    </main>
  );
}

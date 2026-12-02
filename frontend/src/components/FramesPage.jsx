import { useRef, useState } from 'react';
import FrameConfigurator, { FramePreview, frameImageUrl, taka } from './FrameConfigurator';

export default function FramesPage({ catalog, catalogError, lang, labels, sizes, getSizePrice, addToCart, orderNow }) {
  const bn = lang === 'bn';
  const [category, setCategory] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [photo, setPhoto] = useState('');
  const [photoError, setPhotoError] = useState('');
  const target = useRef(null);
  const selected = catalog?.frames.find(frame => frame.id === selectedId);
  const categories = [...new Set(catalog?.frames.flatMap(frame => frame.categories))].sort();
  const visible = catalog?.frames.filter(frame => !category || frame.categories.includes(category)) ?? [];

  function selectFrame(frame) {
    setSelectedId(frame.id);
    setPhoto('');
    setPhotoError('');
    requestAnimationFrame(() => {
      target.current?.focus({ preventScroll: true });
      target.current?.scrollIntoView({ block: 'start' });
    });
  }

  function upload(event) {
    const file = event.target.files[0];
    if (!file) return;
    setPhoto('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setPhotoError(bn ? '৫ MB-এর মধ্যে JPG, PNG বা WebP ছবি বাছুন।' : 'Choose a JPG, PNG or WebP image up to 5 MB.');
      return;
    }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result));
    reader.onerror = () => setPhotoError(bn ? 'ছবি পড়া যায়নি।' : 'Could not open the image.');
    reader.readAsDataURL(file);
  }

  return (
    <main className="flex-1">
      <header className="border-b border-slate-200 bg-[#f4f7fb]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0b192c] sm:text-5xl">{bn ? 'ফটো ফ্রেম' : 'Photo frames'}</h1>
          <p className="mt-3 max-w-xl text-slate-700">
            {bn ? 'খালি ফ্রেম কিনুন অথবা নিজের ছবিটি আপলোড করে ফ্রেমসহ অর্ডার করুন।' : 'Find a frame for your space, or upload a photo to order it printed and framed.'}
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-7xl space-y-9 px-4 py-7 sm:px-8 sm:py-10">
        {catalogError ? <p role="alert">{bn ? 'ফ্রেমের তালিকা লোড করা যায়নি।' : 'Could not load frames.'}</p>
          : !catalog ? <p role="status">{bn ? 'ফ্রেম লোড হচ্ছে…' : 'Loading frames…'}</p>
          : (
            <>
              <label className="inline-flex flex-wrap items-center gap-3 text-sm font-bold">
                {bn ? 'ফ্রেম ক্যাটাগরি' : 'Frame category'}
                <select value={category} onChange={event => setCategory(event.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-medium">
                  <option value="">{bn ? 'সব ফ্রেম' : 'All frames'}</option>
                  {categories.map(value => <option key={value}>{value}</option>)}
                </select>
              </label>
              {selected && (
                <section ref={target} tabIndex={-1} className="scroll-mt-36 rounded-2xl border border-slate-200 p-4 sm:p-7">
                  <FrameConfigurator key={selected.id} item={{ name: selected.name, category: 'Custom Photo', image: photo, finish: 'Photo print' }}
                    frame={selected} catalog={catalog} lang={lang} labels={labels} sizes={sizes} getSizePrice={getSizePrice}
                    addToCart={addToCart} orderNow={orderNow} requiresUpload
                    heading={<h2 className="text-2xl font-extrabold text-[#0b192c]">{selected.name}</h2>}>
                    <label className="mt-4 block text-sm font-semibold">
                      {bn ? 'আপনার ছবি আপলোড করুন' : 'Upload your photo'}
                      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload}
                        className="mt-2 block w-full cursor-pointer text-sm file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:text-emerald-800 hover:file:bg-emerald-100" />
                    </label>
                    {photoError && <p role="alert" className="mt-2 text-sm text-rose-700">{photoError}</p>}
                  </FrameConfigurator>
                </section>
              )}
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {visible.map(frame => (
                  <li key={frame.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4">
                    <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-[#f4f7fb]">
                      {frame.hasImage ? (
                        <img src={frameImageUrl(frame)} alt={frame.name} loading="lazy"
                          className="h-full w-full object-contain p-3" />
                      ) : <FramePreview frameStyle={frame.style} color={frame.colors[0]} compact />}
                    </div>
                    <h2 className="mt-4 font-bold text-[#0b192c]">{frame.name}</h2>
                    {bn && <p className="mt-1 text-sm text-slate-600">{frame.descriptionBn}</p>}
                    <p className="mt-2 text-sm font-semibold text-emerald-800">
                      {bn ? 'শুরু' : 'From'} {taka(Math.min(...Object.values(frame.prices)))}
                    </p>
                    <button type="button" onClick={() => selectFrame(frame)}
                      className="mt-3 rounded-lg border border-emerald-700 px-3 py-2 text-sm font-bold text-emerald-800 hover:bg-emerald-50">
                      {bn ? 'ফ্রেম বাছুন' : 'Choose frame'}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
      </div>
    </main>
  );
}

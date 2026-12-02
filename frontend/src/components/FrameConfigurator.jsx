import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import API from '../api';

export const taka = amount => '৳' + new Intl.NumberFormat('en-BD').format(amount);

export function frameImageUrl(frame) {
  if (!frame?.hasImage) return undefined;
  const base = new URL(API.defaults.baseURL.replace(/\/$/, '') + '/', window.location.origin);
  return new URL('frames/' + encodeURIComponent(frame.id) + '/image', base).href;
}

const colors = { Black: '#182022', White: '#ffffff', Brown: '#724931', Natural: '#bd8752', Gold: '#bd933c', Clear: '#d6edec' };

// Photo openings measured against each catalog image on a 300 × 300 grid.
const photoOpenings = {
  'classic-black': [[69, 35, 162, 230]],
  'classic-white': [[53, 28, 194, 245]],
  'natural-wood': [[88, 62, 127, 179]],
  'premium-wood': [[88, 62, 127, 179]],
  acrylic: [[105, 50, 95, 205, 'polygon(0 10%, 100% 0, 96% 85%, 4% 100%)']],
  golden: [[72, 53, 156, 196]],
  floating: [[160.5, 60, 87, 117, 'polygon(0 0, 100% 8%, 97% 100%, 1% 91%)']],
  collage: [
    [66, 57, 46, 66], [124, 12, 47, 66], [182, 22, 66, 47],
    [124, 90, 66, 46], [202, 80, 66, 47], [66, 148, 66, 47],
    [144, 158, 46, 66], [202, 138, 46, 66],
  ],
  led: [[96, 156, 131, 88, 'polygon(4% 0, 100% 7%, 95% 100%, 0 87%)']],
  'gallery-set': [
    [98, 109, 39, 27], [163, 109, 39, 27], [69, 177, 33, 45],
    [127, 177, 46, 32], [198, 177, 33, 45],
  ],
};

function printAspectRatio(size, orientation) {
  const sizeId = size?.id;
  const dimensions = /([0-9.]+)\s*[x×]\s*([0-9.]+)/i.exec(sizeId === 'original-product' ? size.label : sizeId ?? '');
  const ratio = dimensions ? Math.max(Number(dimensions[1]), Number(dimensions[2])) / Math.min(Number(dimensions[1]), Number(dimensions[2]))
    : sizeId === 'a4' || sizeId === 'a3' ? Math.SQRT2 : 5 / 4;
  return orientation === 'Portrait' ? 1 / ratio : ratio;
}

function CatalogFramePreview({ frame, image, alt, ratio }) {
  const openings = photoOpenings[frame.id];
  const source = frameImageUrl(frame);
  if (!openings || !image) {
    return <img src={source} alt={frame.name} className="mx-auto block w-full max-w-[30rem] rounded-lg" />;
  }

  const percent = value => value / 3 + '%';
  return (
    <div className="relative mx-auto w-full max-w-[30rem] overflow-hidden rounded-lg">
      <img src={source} alt={frame.name} className="block w-full" />
      {openings.map(([left, top, width, height, clipPath], index) => (
        <div key={left + ':' + top} className="absolute grid place-items-center [container-type:size]"
          style={{ left: percent(left), top: percent(top), width: percent(width), height: percent(height), clipPath }}>
          <img src={image} alt={index === 0 ? alt : ''} className="block object-contain"
            style={{
              // Leave room around the print where the opening narrows in perspective.
              width: clipPath ? `min(78cqw, ${70 * ratio}cqh)` : `min(100cqw, ${100 * ratio}cqh)`,
              height: 'auto',
              aspectRatio: ratio,
            }} />
        </div>
      ))}
    </div>
  );
}

export function FramePreview({ image, alt = '', frameStyle, color, ratio = 5 / 4, compact = false }) {
  const style = {
    '--frame-color': colors[color] ?? '#182022',
    aspectRatio: ratio,
  };
  const styles = {
    solid: 'border-[var(--frame-color)] shadow-lg',
    wood: 'border-[var(--frame-color)] shadow-lg [border-style:ridge]',
    acrylic: 'border-[#d6edec]/65 ring-1 ring-[#bfd9d9] shadow-md',
    gold: 'border-[#bd933c] [border-style:ridge] shadow-lg',
    floating: 'border-[var(--frame-color)] bg-white p-3 shadow-md',
    collage: 'border-[var(--frame-color)] bg-white shadow-lg',
    led: 'border-[var(--frame-color)] shadow-[0_0_18px_#ffd98a] ring-2 ring-[#f3d795]',
    gallery: 'border-[var(--frame-color)] bg-white shadow-lg',
  };
  const multiple = frameStyle === 'collage' || frameStyle === 'gallery';
  return (
    <div style={style} className={`relative mx-auto grid w-full overflow-hidden rounded-sm bg-slate-100
      ${compact ? 'max-w-44' : 'max-w-[30rem]'} ${frameStyle ? (compact ? 'border-[7px]' : 'border-[12px]') + ' ' + styles[frameStyle] : ''}
      ${multiple ? 'grid-cols-2 gap-1.5 p-1.5' : ''}`}>
      <div className="relative grid min-h-0 place-items-center overflow-hidden bg-[#f7f5ef]">
        {image ? <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-contain" />
          : <ImageIcon aria-hidden="true" className="h-7 w-7 text-slate-400" strokeWidth={1.3} />}
      </div>
      {multiple && <div aria-hidden="true" className="grid grid-rows-2 gap-1.5"><span className="bg-[#ede8dd]" /><span className="bg-[#e4ece8]" /></div>}
    </div>
  );
}

export default function FrameConfigurator({
  item, catalog, lang, sizes, getSizePrice, addToCart, orderNow, frame, heading, children,
  requiresUpload = false, editPhoto, labels,
}) {
  const bn = lang === 'bn';
  const [mode, setMode] = useState(frame ? 'frame-only' : 'print-only');
  const [sizeId, setSizeId] = useState(frame ? '4x6' : 'original-product');
  const [paper, setPaper] = useState('Glossy');
  const [frameId, setFrameId] = useState(frame?.id ?? '');
  const [color, setColor] = useState('');
  const [orientation, setOrientation] = useState('Landscape');
  const [quantity, setQuantity] = useState('1');

  const printSizes = catalog?.printSizes ?? [];
  const standardIds = new Set(printSizes.map(size => size.id));
  const originalSize = item.size || sizes[0]?.label || 'Original Size';
  const legacySizes = [
    { id: 'original-product', label: originalSize, price: Number(item.price ?? 75) },
    ...sizes.filter(size => size.label !== originalSize && !standardIds.has(size.id))
      .map(size => ({ ...size, price: getSizePrice(size.label, Number(item.price ?? 75)) })),
  ];
  const validSizes = mode === 'print-only' ? [...legacySizes, ...printSizes] : printSizes;
  const selectedSize = validSizes.find(size => size.id === sizeId) ?? validSizes[0];
  const previewRatio = printAspectRatio(selectedSize, orientation);
  const selectedFrame = frame ?? catalog?.frames.find(option => option.id === frameId) ?? catalog?.frames[0];
  const selectedColor = selectedFrame?.colors.includes(color) ? color : selectedFrame?.colors[0];
  const showFrame = mode !== 'print-only';
  const needsPhoto = mode !== 'frame-only' && requiresUpload;
  const canPrice = Boolean(selectedSize && (!showFrame || selectedFrame?.prices[selectedSize.id] != null));
  const printPrice = mode === 'frame-only' ? 0 : selectedSize?.price ?? 0;
  const framePrice = showFrame ? selectedFrame?.prices[selectedSize?.id] ?? 0 : 0;
  const unitPrice = printPrice + framePrice;
  const qty = Number(quantity);
  const showPrice = canPrice && Number.isInteger(qty) && qty >= 1 && qty <= 999;
  const validSelection = showPrice && (!needsPhoto || Boolean(item.image));

  function setPurchaseMode(nextMode) {
    if (nextMode !== 'print-only' && !standardIds.has(sizeId)) setSizeId('4x6');
    setMode(nextMode);
  }

  function purchase(action) {
    if (!validSelection) return;
    action({
      ...item,
      _id: mode === 'frame-only' ? 'frame-' + selectedFrame.id : item._id,
      category: mode === 'frame-only' ? 'Frames' : item.category,
      name: mode === 'frame-only' ? selectedFrame.name : item.name,
      image: mode === 'frame-only' ? (frameImageUrl(selectedFrame) || '/favicon.svg') : item.image,
      size: selectedSize.label,
      price: unitPrice,
      qty,
      configuration: {
        mode, orientation, sizeId: selectedSize.id,
        ...(mode !== 'frame-only' ? { paper } : {}),
        ...(showFrame ? { frameId: selectedFrame.id, frameName: selectedFrame.name, color: selectedColor, frameStyle: selectedFrame.style } : {}),
        ...(item.note ? { note: item.note } : {}),
      },
    });
  }

  const field = 'mt-1.5 block min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900';
  const modes = [
    ['print-only', bn ? 'শুধু প্রিন্ট' : 'Print only'],
    ['print-with-frame', bn ? 'প্রিন্ট ও ফ্রেম' : 'Print with frame'],
    ['frame-only', bn ? 'শুধু ফ্রেম' : 'Frame only'],
  ];

  return (
    <div className="grid items-start gap-6 md:grid-cols-[1fr_1fr] lg:gap-12">
      <div className="relative rounded-2xl border border-slate-200 bg-[#f4f7fb] p-5 sm:p-8">
        {showFrame && selectedFrame?.hasImage ? (
          <CatalogFramePreview frame={selectedFrame} image={mode === 'frame-only' ? '' : item.image}
            alt={item.previewAlt || item.name} ratio={previewRatio} />
        ) : (
          <FramePreview image={mode === 'frame-only' ? '' : item.image}
            alt={item.previewAlt || item.name} frameStyle={showFrame ? selectedFrame?.style : null} color={selectedColor} ratio={previewRatio} />
        )}
        {editPhoto && <button type="button" onClick={editPhoto}
          className="absolute right-3 top-3 rounded-lg bg-[#0b192c] px-3 py-2 text-xs font-semibold text-white">{labels.changePhotoTitle}</button>}
        <p className="mt-4 text-center text-sm font-medium text-slate-600">{bn ? 'লাইভ প্রিভিউ' : 'Live preview'}</p>
        {showFrame && selectedFrame?.hasImage && (
          <div className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-4">
            <img src={frameImageUrl(selectedFrame)} alt="" className="h-14 w-14 rounded-lg bg-white object-contain p-1" />
            <div className="min-w-0">
              <p className="text-sm font-semibold">{selectedFrame.name}</p>
              <a href={selectedFrame.imageSource} target="_blank" rel="noreferrer"
                className="text-xs font-medium text-emerald-800 hover:underline">
                {bn ? 'ফ্রেমের রেফারেন্স ছবি' : 'Frame reference photo'}
              </a>
            </div>
          </div>
        )}
      </div>

      <section className="min-w-0">
        {heading}
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold">{bn ? 'কেনার ধরন' : 'Purchase type'}</legend>
          <div className={`mt-2 grid gap-2 ${frame ? 'grid-cols-2' : 'grid-cols-3'}`}>
            {modes.filter(([value]) => !frame || value !== 'print-only').map(([value, label]) => (
              <label key={value} className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-2 py-2 text-xs font-semibold has-checked:border-emerald-600 has-checked:bg-emerald-50 sm:px-3 sm:text-sm">
                <input type="radio" name="purchaseMode" value={value} checked={mode === value}
                  onChange={() => setPurchaseMode(value)} className="accent-emerald-700" />{label}
              </label>
            ))}
          </div>
        </fieldset>
        {(mode !== 'frame-only') && children}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <label className="text-sm font-semibold">{labels.selectSizeLabel}
            <select value={selectedSize?.id ?? ''} onChange={event => setSizeId(event.target.value)} className={field}>
              {validSizes.map(size => <option key={size.id} value={size.id}>{size.label}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">{labels.qtyLabel}
            <input type="number" min="1" max="999" step="1" value={quantity} onChange={event => setQuantity(event.target.value)} className={field} />
          </label>
          {mode !== 'frame-only' && <label className="text-sm font-semibold">{bn ? 'কাগজের ধরন' : 'Paper type'}
            <select value={paper} onChange={event => setPaper(event.target.value)} className={field}>
              <option>Glossy</option><option>Matte</option>
            </select>
          </label>}
          <label className="text-sm font-semibold">{bn ? 'ওরিয়েন্টেশন' : 'Orientation'}
            <select value={orientation} onChange={event => setOrientation(event.target.value)} className={field}>
              <option>Landscape</option><option>Portrait</option>
            </select>
          </label>
          {showFrame && !frame && <label className="text-sm font-semibold">{bn ? 'ফ্রেমের ধরন' : 'Frame type'}
            <select value={selectedFrame?.id ?? ''} onChange={event => setFrameId(event.target.value)} className={field}>
              {catalog?.frames.map(option => <option key={option.id} value={option.id}>{option.name}</option>)}
            </select>
          </label>}
          {showFrame && <label className="text-sm font-semibold">{bn ? 'ফ্রেমের রঙ' : 'Frame color'}
            <select value={selectedColor ?? ''} onChange={event => setColor(event.target.value)} className={field}>
              {selectedFrame?.colors.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>}
        </div>
        {!catalog && showFrame && <p className="mt-3 text-sm text-slate-600">{bn ? 'ফ্রেমের দাম পাওয়া যায়নি।' : 'Frame prices are unavailable.'}</p>}
        <dl className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm tabular-nums">
          {mode !== 'frame-only' && (
            <div className="flex items-center justify-between gap-3 text-slate-700">
              <dt>{bn ? 'প্রিন্টের দাম' : 'Print price'}</dt>
              <dd>{showPrice ? taka(printPrice * qty) : '—'}</dd>
            </div>
          )}
          {showFrame && (
            <div className="flex items-center justify-between gap-3 text-slate-700">
              <dt>{bn ? 'ফ্রেমের দাম' : 'Frame price'}</dt>
              <dd>{showPrice ? taka(framePrice * qty) : '—'}</dd>
            </div>
          )}
          <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-3 text-base font-bold">
            <dt>{labels.totalPriceLabel}</dt>
            <dd aria-live="polite">{showPrice ? taka(unitPrice * qty) : '—'}</dd>
          </div>
        </dl>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button type="button" disabled={!validSelection} onClick={() => purchase(addToCart)}
            className="min-h-11 rounded-lg border border-emerald-700 px-4 py-2 text-sm font-bold text-emerald-800 hover:bg-emerald-50 disabled:opacity-50">{labels.addToCart}</button>
          <button type="button" disabled={!validSelection} onClick={() => purchase(orderNow)}
            className="min-h-11 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50">{labels.orderNow}</button>
        </div>
      </section>
    </div>
  );
}

export function configurationDetails(item) {
  const config = item.configuration;
  if (!config) return item.finish;
  return [config.frameName, config.color, config.paper, config.orientation, config.note].filter(Boolean).join(' · ');
}

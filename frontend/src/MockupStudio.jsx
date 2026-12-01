import React, { useState } from 'react';
import { Upload, Laptop, Smartphone, Shield, Sparkles, Layers, Ruler, Truck, MapPin } from 'lucide-react';
import API from './api';

const BD_SIZES = [
  { id: '2x2 inch', label: '2×2"', w: 2, h: 2, base: 40, tag: 'Phone / Mini' },
  { id: '3x3 inch', label: '3×3"', w: 3, h: 3, base: 60, tag: 'Laptop / Diary' },
  { id: '4x4 inch', label: '4×4"', w: 4, h: 4, base: 90, tag: 'Helmet / Bike' },
  { id: '6x4 inch', label: '6×4"', w: 6, h: 4, base: 130, tag: 'Car / Bumper' },
  { id: '8x11 inch (A4)', label: 'A4 Sheet', w: 8, h: 11, base: 250, tag: 'Full Sheet' },
  { id: 'custom', label: 'Custom Size', w: 5, h: 5, base: 0, tag: 'Any W×H inch' },
];

const BD_DISTRICTS = [
  'Dhaka Metro', 'Gazipur', 'Narayanganj', 'Savar', 'Chattogram', 'Sylhet',
  'Rajshahi', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh', 'Cumilla',
  'Bogura', 'Coxs Bazar', 'Jashore', 'Noakhali', 'All 64 Districts (Bangladesh)'
];

export default function MockupStudio({ onAddToCart, notify }) {
  const [studioMode, setStudioMode] = useState('single');
  const [surface, setSurface] = useState('laptop');
  const [previewUrl, setPreviewUrl] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [selectedSizeId, setSelectedSizeId] = useState('3x3 inch');
  const [customW, setCustomW] = useState(5);
  const [customH, setCustomH] = useState(4);
  const [district, setDistrict] = useState('Dhaka Metro');

  const [form, setForm] = useState({ title: 'My Custom Vinyl Sticker', finish: 'Matte', quantity: 1 });

  const activeSizeObj = BD_SIZES.find((s) => s.id === selectedSizeId) || BD_SIZES[1];
  const activeW = selectedSizeId === 'custom' ? Math.max(1, Math.min(24, Number(customW) || 1)) : activeSizeObj.w;
  const activeH = selectedSizeId === 'custom' ? Math.max(1, Math.min(24, Number(customH) || 1)) : activeSizeObj.h;
  const finalSizeLabel = selectedSizeId === 'custom' ? `${activeW}x${activeH} inch (Custom)` : activeSizeObj.id;

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  };

  const switchMode = (mode) => {
    setStudioMode(mode);
    setForm((prev) => ({ ...prev, quantity: mode === 'bulk' ? 50 : 1 }));
  };

  const getUnitPrice = () => {
    const base = selectedSizeId === 'custom' ? Math.max(45, Math.round(activeW * activeH * 6.5)) : activeSizeObj.base;
    const qty = Number(form.quantity) || 1;
    if (qty >= 100) return Math.round(base * 0.65);
    if (qty >= 50) return Math.round(base * 0.75);
    return base;
  };

  const previewPxW = Math.min(185, Math.max(58, activeW * 24));
  const previewPxH = Math.min(165, Math.max(58, activeH * 24));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return notify('Please upload your artwork first!', 'error');
    try {
      setUploading(true);
      const fd = new FormData();
      fd.append('image', file);
      const { data } = await API.post('/orders/upload-custom', fd);
      onAddToCart({
        title: `${form.title} [${district}]`,
        image: data.url,
        price: getUnitPrice(),
        quantity: Number(form.quantity),
        size: finalSizeLabel,
        finish: form.finish,
        isCustom: true,
        orderType: studioMode === 'bulk' ? 'Bulk' : 'Custom',
      });
      notify(`Added ${finalSizeLabel} custom sticker to bag!`);
    } catch (err) {
      notify(err.response?.data?.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="border-b border-slate-100 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-50/70">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" /> All Bangladesh Custom Print Studio
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              <Truck className="w-3.5 h-3.5" /> 64 Districts Delivery Available
            </span>
          </div>
          <h2 className="text-2xl font-black text-slate-900">Custom Size & Bulk Sticker Studio</h2>
        </div>

        <div className="inline-flex bg-slate-200/70 p-1 rounded-xl self-start">
          <button type="button" onClick={() => switchMode('single')} className={`px-4 py-2 rounded-lg text-xs font-bold transition ${studioMode === 'single' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600'}`}>
            Single Custom (1–49 pcs)
          </button>
          <button type="button" onClick={() => switchMode('bulk')} className={`px-4 py-2 rounded-lg text-xs font-bold transition ${studioMode === 'bulk' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600'}`}>
            Bulk / Brand B2B (50+ pcs)
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 p-6 sm:p-8">
        <div className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">1. Live Surface & Scale Preview</span>
              <div className="flex gap-1.5">
                {[{ id: 'laptop', label: 'Laptop', icon: Laptop }, { id: 'helmet', label: 'Helmet', icon: Shield }, { id: 'phone', label: 'Phone', icon: Smartphone }].map((s) => (
                  <button key={s.id} type="button" onClick={() => setSurface(s.id)} className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${surface === s.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}>
                    <s.icon className="w-3.5 h-3.5" /> {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative min-h-[260px] rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex items-center justify-center p-6 overflow-hidden">
              <div className={`relative flex items-center justify-center transition-all duration-300 border-2 border-white/15 bg-white/5 backdrop-blur-sm shadow-2xl ${surface === 'laptop' ? 'w-80 h-48 rounded-xl' : surface === 'helmet' ? 'w-56 h-56 rounded-full' : 'w-40 h-68 rounded-3xl'}`}>
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" style={{ width: `${previewPxW}px`, height: `${previewPxH}px` }} className={`object-contain drop-shadow-[0_6px_12px_rgba(255,255,255,0.35)] transition-all duration-300 ${form.finish === 'Holographic' ? 'hue-rotate-30 contrast-125' : ''}`} />
                ) : (
                  <div style={{ width: `${previewPxW}px`, height: `${previewPxH}px` }} className="border-2 border-dashed border-amber-300/70 bg-amber-300/10 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300">
                    <Layers className="w-5 h-5 text-amber-300 mb-1" />
                    <span className="text-[11px] font-black text-amber-200">{activeW}" × {activeH}"</span>
                    <span className="text-[9px] text-white/60">Live Size Box</span>
                  </div>
                )}
                <span className="absolute bottom-2 right-3 text-[10px] font-semibold text-white/50 uppercase">{form.finish} • {finalSizeLabel}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-black text-slate-800 flex items-center gap-1.5"><Ruler className="w-4 h-4 text-indigo-600" /> Visual Size Scale Demo</span>
              <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">Selected: {activeW} × {activeH} inch</span>
            </div>
            <div className="flex items-end justify-around gap-2 pt-3 pb-1 border-b border-slate-200">
              {[
                { name: '2×2"', w: 30, h: 30, desc: 'Phone' },
                { name: '3×3"', w: 44, h: 44, desc: 'Laptop' },
                { name: '4×4"', w: 58, h: 58, desc: 'Helmet' },
                { name: '6×4"', w: 80, h: 54, desc: 'Bike/Car' },
                { name: 'Yours', w: Math.min(92, Math.max(26, activeW * 12)), h: Math.min(76, Math.max(26, activeH * 12)), desc: `${activeW}×${activeH}"`, active: true },
              ].map((box, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div style={{ width: `${box.w}px`, height: `${box.h}px` }} className={`rounded-lg flex items-center justify-center text-[9px] font-black transition-all ${box.active ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300' : 'bg-white border border-slate-300 text-slate-600'}`}>
                    {box.name}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 mt-1.5">{box.desc}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-2">* Reference: NID/Bank card is <strong>3.3 × 2.1 inch</strong>. Your selected size is <strong>{activeW}×{activeH} inch</strong>.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">1. Upload Artwork (PNG / JPG / SVG)</label>
            <input type="file" accept="image/*" onChange={handleFileChange} required className="w-full border border-slate-200 rounded-xl p-2.5 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-600" />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">2. Select Any Size (Standard or Custom Inch)</label>
            <div className="grid grid-cols-3 gap-2">
              {BD_SIZES.map((sz) => (
                <button key={sz.id} type="button" onClick={() => setSelectedSizeId(sz.id)} className={`p-2.5 rounded-xl border text-left transition ${selectedSizeId === sz.id ? 'border-indigo-600 bg-indigo-50/80 ring-1 ring-indigo-600' : 'border-slate-200 hover:bg-slate-50'}`}>
                  <div className="font-black text-xs text-slate-900">{sz.label}</div>
                  <div className="text-[10px] text-slate-500">{sz.tag}</div>
                  <div className="text-[11px] font-bold text-indigo-600 mt-0.5">{sz.base > 0 ? `৳${sz.base}/pc` : 'Custom ৳'}</div>
                </button>
              ))}
            </div>

            {selectedSizeId === 'custom' && (
              <div className="mt-3 p-3.5 bg-amber-50/80 border border-amber-200 rounded-2xl grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-amber-900 mb-1">Custom Width (Inch)</label>
                  <input type="number" min="1" max="24" step="0.5" value={customW} onChange={(e) => setCustomW(e.target.value)} className="w-full bg-white border border-amber-300 rounded-xl px-3 py-2 text-sm font-bold" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-amber-900 mb-1">Custom Height (Inch)</label>
                  <input type="number" min="1" max="24" step="0.5" value={customH} onChange={(e) => setCustomH(e.target.value)} className="w-full bg-white border border-amber-300 rounded-xl px-3 py-2 text-sm font-bold" />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">3. Vinyl Finish</label>
              <select value={form.finish} onChange={(e) => setForm({ ...form, finish: e.target.value })} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm">
                <option value="Matte">Matte Waterproof</option>
                <option value="Glossy">Glossy UV-Shield</option>
                <option value="Holographic">Holographic Rainbow</option>
                <option value="Transparent">Clear Transparent</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">4. Quantity (Pcs)</label>
              <input type="number" min={studioMode === 'bulk' ? 50 : 1} value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">Design Title</label>
              <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-indigo-600" /> District (All BD)</label>
              <select value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm">
                {BD_DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <div className="bg-indigo-50/80 border border-indigo-100 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-600">Size: <strong>{finalSizeLabel}</strong> • <strong>৳{getUnitPrice()}/pc</strong></p>
              <p className="text-[11px] text-emerald-700 font-bold mt-0.5">{Number(form.quantity) >= 50 ? 'Bulk B2B Discount Applied!' : `Nationwide Delivery to ${district}`}</p>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-slate-500 block">Total</span>
              <span className="text-2xl font-black text-indigo-600">৳{getUnitPrice() * (Number(form.quantity) || 1)}</span>
            </div>
          </div>

          <button type="submit" disabled={uploading} className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20">
            <Upload className="w-4 h-4" />
            {uploading ? 'Uploading Design...' : `Order Custom ${finalSizeLabel} Sticker`}
          </button>
        </form>
      </div>
    </div>
  );
}

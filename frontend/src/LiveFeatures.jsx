import React from 'react';
import { MapPin, Navigation, Clock, Radio, CheckCircle2 } from 'lucide-react';

const STEPS = ['Pending', 'Confirmed', 'Printing', 'Shipped', 'Delivered'];

export function OrderProgressBar({ status }) {
  if (status === 'Cancelled') {
    return <span className="inline-block text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full">Order Cancelled</span>;
  }
  const activeIdx = Math.max(0, STEPS.indexOf(status));
  return (
    <div className="mt-3 pt-3 border-t border-slate-100">
      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 mb-1.5">
        {STEPS.map((st, idx) => (
          <span key={st} className={idx <= activeIdx ? 'text-indigo-600' : ''}>{st}</span>
        ))}
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
        <div
          className="bg-gradient-to-r from-indigo-600 to-emerald-500 h-full transition-all duration-500 rounded-full"
          style={{ width: `${((activeIdx + 1) / STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

export function LiveStudioPulse() {
  const updates = [
    { tag: 'NEW DROP', text: 'Holographic Bike & Helmet Pack just restocked in Dhaka Studio' },
    { tag: 'EXPRESS', text: 'Same-day dispatch active for Dhaka Metro orders before 4 PM' },
    { tag: 'B2B OFFER', text: '35% OFF on 100+ custom die-cut brand logo stickers' },
  ];
  return (
    <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-3.5 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-xs">
      <div className="flex items-center gap-2 text-xs font-black text-slate-800 shrink-0">
        <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
        <span>LIVE STUDIO FEED:</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {updates.map((u, i) => (
          <div key={i} className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200/70 px-3 py-1 rounded-xl text-[11px]">
            <span className="font-black text-indigo-600">{u.tag}</span>
            <span className="text-slate-600">{u.text}</span>
          </div>
        ))}
      </div>
      <a
        href="https://maps.google.com/?q=Dhaka,Bangladesh"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:underline shrink-0"
      >
        <Navigation className="w-3.5 h-3.5" /> Dhaka Print Hub Map
      </a>
    </div>
  );
}

export function GpsDeliveryBadge({ city, onDetectGps, detecting }) {
  return (
    <div className="bg-slate-900 text-white p-3.5 rounded-2xl space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-indigo-300 flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5" /> Smart Delivery Radar
        </span>
        <button
          type="button"
          onClick={onDetectGps}
          disabled={detecting}
          className="text-[11px] bg-indigo-600 hover:bg-indigo-500 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1"
        >
          <Navigation className="w-3 h-3" /> {detecting ? 'Locating...' : 'Use Live GPS'}
        </button>
      </div>
      <div className="flex items-center justify-between text-[11px] text-slate-300">
        <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Zone: <strong>{city}</strong></span>
        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-amber-300" /> ETA: <strong>{city === 'Dhaka' ? '24–48 hrs' : '2–3 days'}</strong></span>
      </div>
    </div>
  );
}

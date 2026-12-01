import React from 'react';

export function ChitroKonaLogo({ size = 'md' }) {
  const iconSize = size === 'sm' ? 'w-7 h-7' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl sm:text-2xl';
  return (
    <div className="flex items-center gap-2.5 select-none group">
      <div className={`${iconSize} relative flex items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-fuchsia-500 p-1.5 shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform`}>
        <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
          <path d="M8 6H22L30 14V28C30 29.1 29.1 30 28 30H8C6.9 30 6 29.1 6 28V8C6 6.9 6.9 6 8 6Z" fill="white" fillOpacity="0.95" />
          <path d="M22 6L30 14H23.5C22.67 14 22 13.33 22 12.5V6Z" fill="#C7D2FE" />
          <circle cx="15" cy="19" r="4.5" fill="url(#ckGrad)" />
          <defs>
            <linearGradient id="ckGrad" x1="10" y1="14" x2="20" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4F46E5" />
              <stop offset="1" stopColor="#EC4899" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${textSize} font-black tracking-tight bg-gradient-to-r from-slate-900 via-indigo-900 to-violet-800 bg-clip-text text-transparent`}>
          Chitro<span className="text-indigo-600">Kona</span>
        </span>
        <span className="text-[10px] font-semibold tracking-widest uppercase text-slate-400">
          Art & Sticker Studio
        </span>
      </div>
    </div>
  );
}

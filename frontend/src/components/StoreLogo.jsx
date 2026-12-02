export default function StoreLogo({ subText }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="h-9 px-2 rounded-lg bg-[#f8fafc] border border-amber-400/70 flex items-center justify-center shadow-xs overflow-hidden">
        <svg aria-hidden="true" className="w-7 h-7" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 24V12H24M96 12H108V24M12 56V68H24M96 68H108V56" stroke="#0c261b" strokeWidth="4.5" strokeLinecap="square" />
          <path d="M12 24V12H24M96 12H108V24M12 56V68H24M96 68H108V56" stroke="#d4a024" strokeWidth="1.5" strokeLinecap="square" />
          <circle cx="60" cy="40" r="24" fill="#0c261b" stroke="#d4a024" strokeWidth="2.5" />
          <circle cx="60" cy="40" r="9" fill="#f8fafc" />
          <path d="M84 52c8-2 16-9 22-18-3 8-9 15-17 19l5 6-10-1z" fill="#0c261b" stroke="#d4a024" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="leading-tight text-left">
        <div className="font-extrabold text-sm sm:text-base tracking-wide text-white">CHITROKONA</div>
        <div className="hidden sm:block text-[9px] font-bold uppercase tracking-wider text-amber-300/90">
          {subText}
        </div>
      </div>
    </div>
  );
}

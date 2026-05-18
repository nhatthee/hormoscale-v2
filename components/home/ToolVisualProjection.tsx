export default function ToolVisualProjection() {
  return (
    <div className="lux-biotech-glass mt-6 rounded-2xl p-5 shadow-[0_12px_44px_rgba(124,58,237,0.07),0_2px_10px_rgba(255,255,255,0.78)_inset]">
      <p className="text-xs font-semibold text-[#0F172A]">Projected Weight Change</p>
      <div className="mt-4 h-44 rounded-xl border border-[rgba(139,92,246,0.1)] bg-gradient-to-b from-white via-[#faf8ff] to-[#f3ecff]/95 p-2.5 shadow-[0_6px_28px_rgba(124,58,237,0.05),inset_0_1px_0_rgba(255,255,255,0.92)]">
        <svg viewBox="0 0 420 190" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="home-proj-main" x1="0" x2="1">
              <stop offset="0" stopColor="#DDD6FE" />
              <stop offset="0.4" stopColor="#A78BFA" />
              <stop offset="1" stopColor="#7C3AED" />
            </linearGradient>
            <filter id="home-proj-glow">
              <feGaussianBlur stdDeviation="3.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {[30, 70, 110, 150].map((y) => (
            <line key={y} x1="20" x2="400" y1={y} y2={y} stroke="#EDE9FE" strokeDasharray="3 4" />
          ))}
          <path
            d="M20 28 C90 48 145 70 210 105 S320 138 400 148"
            fill="none"
            stroke="#C4B5FD"
            strokeWidth="3"
            strokeDasharray="4 5"
          />
          <path
            d="M20 28 C95 56 160 88 220 125 S330 154 400 164"
            fill="none"
            stroke="url(#home-proj-main)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#home-proj-glow)"
          />
          <path d="M20 28 C100 64 160 105 225 148 S325 176 400 184" fill="none" stroke="#DDD6FE" strokeWidth="2.5" />
          <path
            d="M20 28 C95 56 160 88 220 125 S330 154 400 164 L400 184 C325 176 225 148 160 105 S100 64 20 28"
            fill="#7C3AED"
            opacity="0.07"
          />
        </svg>
      </div>
      <div className="mt-3 flex justify-between text-[11px] font-medium text-[#64748B]">
        <span>Conservative</span>
        <span>Average</span>
        <span>Optimized</span>
      </div>
    </div>
  );
}

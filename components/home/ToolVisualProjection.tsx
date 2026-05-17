export default function ToolVisualProjection() {
  return (
    <div className="mt-6 rounded-2xl border border-[rgb(120,90,220,0.14)] bg-white p-5 shadow-inner">
      <p className="text-xs font-semibold text-[#15104A]">Projected Weight Change</p>
      <div className="mt-4 h-44 rounded-xl bg-gradient-to-b from-white to-[#faf8ff] p-2.5">
        <svg viewBox="0 0 420 190" className="h-full w-full">
          {[30, 70, 110, 150].map((y) => (
            <line key={y} x1="20" x2="400" y1={y} y2={y} stroke="#ece7fb" strokeDasharray="3 4" />
          ))}
          <path
            d="M20 28 C90 48 145 70 210 105 S320 138 400 148"
            fill="none"
            stroke="#b9a6f5"
            strokeWidth="3"
            strokeDasharray="4 5"
          />
          <path d="M20 28 C95 56 160 88 220 125 S330 154 400 164" fill="none" stroke="#6C3BFF" strokeWidth="3.5" />
          <path d="M20 28 C100 64 160 105 225 148 S325 176 400 184" fill="none" stroke="#c8b9ff" strokeWidth="2.5" />
          <path
            d="M20 28 C95 56 160 88 220 125 S330 154 400 164 L400 184 C325 176 225 148 160 105 S100 64 20 28"
            fill="#6C3BFF"
            opacity="0.07"
          />
        </svg>
      </div>
      <div className="mt-3 flex justify-between text-[11px] font-medium text-[#15104A]/55">
        <span>Conservative</span>
        <span>Average</span>
        <span>Optimized</span>
      </div>
    </div>
  );
}

export default function ToolVisualTimeline() {
  return (
    <div className="mt-6 rounded-2xl border border-[rgb(120,90,220,0.14)] bg-gradient-to-b from-white to-[#f7f2ff] p-5 shadow-inner">
      <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-semibold text-[#15104A] sm:gap-3 sm:text-[11px]">
        {["Phase 1", "Phase 2", "Phase 3", "Phase 4"].map((phase, index) => (
          <div key={phase}>
            <p className="text-[#6C3BFF]">{phase}</p>
            <p className="mt-1 text-[#15104A]/55">
              Weeks {index * 4 + 1}–{index * 4 + 4}
            </p>
          </div>
        ))}
      </div>
      <div className="relative mt-8 h-32 overflow-hidden rounded-xl bg-white sm:h-36">
        <svg viewBox="0 0 400 140" className="h-full w-full">
          <path d="M0 120 C60 60 100 75 145 55 S220 40 270 25 S345 14 400 8" fill="none" stroke="#6C3BFF" strokeWidth="3.5" strokeLinecap="round" />
          {[80, 170, 260, 345].map((x, i) => (
            <circle key={x} cx={x} cy={[72, 48, 28, 16][i]} r="6.5" fill="white" stroke="#6C3BFF" strokeWidth="3" />
          ))}
        </svg>
      </div>
    </div>
  );
}

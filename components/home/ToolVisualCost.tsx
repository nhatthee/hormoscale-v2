export default function ToolVisualCost() {
  return (
    <div className="mt-6 grid grid-cols-[1fr_120px] gap-4 rounded-2xl border border-[rgb(120,90,220,0.14)] bg-white p-5 shadow-inner sm:grid-cols-[1fr_130px] sm:gap-5">
      <div className="space-y-4 text-sm">
        <div>
          <p className="text-[11px] text-[#15104A]/55">Estimated Total Cost</p>
          <p className="mt-0.5 text-base font-semibold text-[#15104A]">$4,480 – $7,560</p>
        </div>
        <div>
          <p className="text-[11px] text-[#15104A]/55">Estimated Cost per lb Lost</p>
          <p className="mt-0.5 text-base font-semibold text-[#15104A]">$12.40 – $23.10</p>
        </div>
        <div>
          <p className="text-[11px] text-[#15104A]/55">Timeline</p>
          <p className="mt-0.5 text-base font-semibold text-[#15104A]">14–20 Months</p>
        </div>
      </div>
      <div className="grid place-items-center">
        <div className="relative size-24 rounded-full bg-[conic-gradient(#35108C_0_62%,#8b6cf0_62%_82%,#e4dafb_82%_100%)] p-4 sm:size-28 sm:p-5">
          <div className="grid h-full w-full place-items-center rounded-full bg-white text-center text-[9px] font-bold leading-tight text-[#15104A] sm:text-[10px]">
            Total
            <br />
            14–20
            <br />
            Months
          </div>
        </div>
      </div>
    </div>
  );
}

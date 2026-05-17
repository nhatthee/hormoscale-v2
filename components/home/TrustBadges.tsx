import { trustItems } from "@/data/home";
import { trustIconMap } from "@/components/home/home-icons";

export function TrustBadges() {
  return (
    <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4" role="list">
      {trustItems.map((item) => {
        const Icon = trustIconMap[item.icon];
        return (
          <div key={item.title} className="flex min-w-0 items-center gap-2" role="listitem">
            <div className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/60 bg-white/50 text-[#6C3BFF] shadow-sm backdrop-blur-sm sm:size-9">
              <Icon className="size-[15px] sm:size-[17px]" strokeWidth={1.5} />
            </div>
            <div className="min-w-0 leading-tight">
              <p className="text-[10px] font-bold text-[#17104b] sm:text-[11px]">{item.title}</p>
              <p className="mt-0.5 line-clamp-2 text-[9px] text-[#17104b]/55 sm:text-[10px]">{item.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

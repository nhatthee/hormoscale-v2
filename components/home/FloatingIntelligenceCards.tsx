import { ChevronRight } from "lucide-react";
import { floatingCards } from "@/data/home";
import { floatingIconMap } from "@/components/home/home-icons";
import { cn } from "@/lib/utils";

type FloatingIntelligenceCardsProps = {
  className?: string;
};

export function FloatingIntelligenceCards({ className }: FloatingIntelligenceCardsProps) {
  return (
    <div className={cn("flex w-full flex-col gap-5", className)}>
      {floatingCards.map((card) => {
        const Icon = floatingIconMap[card.icon];
        return (
          <div
            key={card.label}
            className="group flex h-[104px] items-center gap-3 rounded-[18px] border border-white/70 bg-white/55 p-[22px] shadow-[0_24px_70px_rgba(70,40,150,0.12)] backdrop-blur-xl transition hover:bg-white/70"
          >
            <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#6C3BFF]/12 text-[#6C3BFF]">
              <Icon className="size-6" strokeWidth={1.5} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium leading-tight text-[#526078]">{card.label}</p>
              <p className="mt-0.5 truncate text-2xl font-semibold tracking-[-0.03em] text-[#0B1026]">{card.value}</p>
              <p className="text-[12px] font-medium leading-[1.45] text-[#59657A]">{card.helper}</p>
            </div>
            <ChevronRight
              className="size-5 shrink-0 text-[#6C3BFF]/65 transition group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </div>
        );
      })}
    </div>
  );
}

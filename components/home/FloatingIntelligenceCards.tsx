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
            className="group relative flex h-[104px] items-center gap-3 overflow-hidden rounded-[18px] border border-white/85 bg-gradient-to-br from-white/88 to-[#f8f4ff]/75 p-[22px] shadow-[0_28px_80px_rgba(91,33,182,0.1),0_0_40px_rgba(34,211,198,0.06),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-[16px] transition duration-300 hover:border-violet-200/90 hover:shadow-[0_32px_88px_rgba(91,33,182,0.14)]"
          >
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.18),transparent_72%)] opacity-70 blur-xl transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden
            />
            <div className="grid size-12 shrink-0 place-items-center rounded-xl border border-violet-100/70 bg-[#6C3BFF]/10 text-[#6C3BFF] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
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

import { ArrowRight } from "lucide-react";
import type { ToolVisualType } from "@/data/home";
import ToolVisualProjection from "@/components/home/ToolVisualProjection";
import ToolVisualTimeline from "@/components/home/ToolVisualTimeline";
import ToolVisualCost from "@/components/home/ToolVisualCost";

export type ToolCardModel = {
  badge: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  type: ToolVisualType;
};

const cardBorder = "border-[rgb(120,90,220,0.14)]";

function ToolVisual({ type }: { type: ToolVisualType }) {
  if (type === "timeline") return <ToolVisualTimeline />;
  if (type === "cost") return <ToolVisualCost />;
  return <ToolVisualProjection />;
}

type ToolCardProps = {
  tool: ToolCardModel;
};

export function ToolCard({ tool }: ToolCardProps) {
  const metaLabel = `${tool.eyebrow} — ${tool.badge}`;

  return (
    <article
      className={`flex h-full flex-col rounded-[22px] border ${cardBorder} bg-white p-6 shadow-[0_20px_60px_rgba(53,16,140,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_72px_rgba(53,16,140,0.1)] sm:p-7`}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[rgba(109,40,217,0.75)]">
        {metaLabel}
      </p>
      <h3 className="mt-5 font-serif text-xl font-semibold tracking-[-0.02em] text-[#0B1026] sm:text-[1.35rem]">
        {tool.title}
      </h3>
      <p className="mt-3 min-h-[3.25rem] max-w-[52ch] text-[15px] font-medium leading-[1.65] text-[#59657A] sm:text-[15.5px]">
        {tool.description}
      </p>
      <div className="mt-2 flex-1">
        <ToolVisual type={tool.type} />
      </div>
      <a
        href="#"
        className={`mt-6 flex w-full items-center justify-between rounded-xl border-t ${cardBorder} bg-white/90 px-5 py-3.5 text-sm font-bold tracking-[-0.01em] text-[#35108C] transition hover:bg-[#faf8ff]`}
      >
        {tool.cta} <ArrowRight className="size-4 text-[#6C3BFF]" strokeWidth={2} />
      </a>
    </article>
  );
}

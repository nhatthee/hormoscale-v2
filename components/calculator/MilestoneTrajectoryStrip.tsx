"use client";

import {
  formatReconciledLossFromStart,
  formatReconciledProjectedWeight,
} from "@/components/calculator/report-format";
import type { Glp1ProjectionResult } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

type Props = {
  result: Glp1ProjectionResult;
  variant?: "default" | "timeline";
};

export default function MilestoneTrajectoryStrip({
  result,
  variant = "default",
}: Props) {
  const milestones = result.scenarios.average.milestones;
  const startingWeightKg = result.inputSummary.currentWeightKg;

  return (
    <div className={cn(variant === "default" && "border-t border-[#F1F5F9] pt-5")}>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 className="text-[13px] font-bold text-[#0F172A]">Milestone Trajectory</h3>
          <p className="mt-0.5 text-[11px] text-[#94A3B8]">
            Average scenario · month-by-month educational view
          </p>
        </div>
        <span className="rounded-full border border-[#E0E7FF] bg-[#F5F3FF] px-2.5 py-1 text-[10px] font-semibold text-[#6366F1]">
          Average response
        </span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible md:grid-cols-3 lg:flex lg:flex-nowrap">
        {milestones.map((m, index) => {
          const isHighlight = m.month === 12;
          return (
            <article
              key={m.month}
              className={cn(
                "hub-reveal-stagger min-w-[132px] flex-1 snap-start rounded-xl border px-3.5 py-3 backdrop-blur-sm",
                "bg-white/85 shadow-[0_2px_14px_rgba(99,102,241,0.07)]",
                isHighlight
                  ? "hub-milestone-highlight border-[#A5B4FC] bg-gradient-to-b from-[#F5F3FF] to-white ring-1 ring-[#C7D2FE]/60"
                  : "border-[#E0E7FF]/90",
              )}
              style={{ "--hub-stagger": index } as CSSProperties}
            >
              <p
                className={cn(
                  "text-[11px] font-bold uppercase tracking-wider",
                  isHighlight ? "text-[#4338CA]" : "text-[#6366F1]",
                )}
              >
                Month {m.month}
              </p>
              <p className="mt-1 text-[12px] font-semibold leading-snug text-[#0F172A]">
                {m.statusLabel}
              </p>
              <p className="mt-2 text-[14px] font-bold text-[#4338CA]">
                {formatReconciledLossFromStart(
                  startingWeightKg,
                  m.projectedWeightKg,
                  m.percentLoss,
                )}
              </p>
              <p className="mt-0.5 text-[12px] font-medium text-[#475569]">
                {formatReconciledProjectedWeight(startingWeightKg, m.projectedWeightKg)} projected
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import {
  scenarioMetricsAtMonth,
  timeframeHorizonPhrase,
} from "@/components/calculator/chart-utils";
import { getScenarioConfidence } from "@/components/calculator/projection-insights";
import {
  formatReconciledLossFromStart,
  formatReconciledProjectedWeight,
} from "@/components/calculator/report-format";
import type { TimeframeKey } from "@/components/calculator/types";
import type { ResponseScenario } from "@/lib/glp1-projection";
import type { Glp1ProjectionResult } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

const ORDER: ResponseScenario[] = ["conservative", "average", "optimized"];

type Props = {
  result: Glp1ProjectionResult;
  highlighted?: ResponseScenario;
  variant?: "default" | "overview";
  maxMonth?: number;
  timeframe?: TimeframeKey;
};

export default function ResponseRangeCards({
  result,
  highlighted = "average",
  variant = "default",
  maxMonth = 12,
  timeframe = "12",
}: Props) {
  const startingWeightKg = result.inputSummary.currentWeightKg;
  const isOverview = variant === "overview";
  const horizon = timeframeHorizonPhrase(timeframe);

  return (
    <div className={cn(!isOverview && "border-t border-[#F1F5F9] pt-5")}>
      <div className={cn("mb-3", isOverview && "mb-4")}>
        <h3 className="text-[13px] font-bold text-[#0F172A]">Response range</h3>
        <p className="mt-0.5 text-[11px] text-[#94A3B8]">
          {isOverview
            ? `Conservative, average, and optimized ${horizon} scenarios`
            : "12-month scenario comparison · educational modeling"}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {ORDER.map((key, index) => {
          const s = result.scenarios[key];
          const atHorizon = scenarioMetricsAtMonth(s, startingWeightKg, maxMonth);
          const meta = getScenarioConfidence(key);
          const isAdherenceMatch = key === highlighted;
          return (
            <article
              key={key}
              className={cn(
                "hub-reveal-stagger rounded-xl border px-4 py-3.5",
                key === "average"
                  ? "hub-milestone-highlight border-[#A5B4FC] bg-gradient-to-b from-[#F5F3FF] to-white shadow-[0_4px_20px_rgba(99,102,241,0.1)]"
                  : isAdherenceMatch
                    ? "border-[#C7D2FE] bg-[#FAFAFF]"
                    : "border-[#E8ECF4] bg-white/90",
              )}
              style={{ "--hub-stagger": index + (isOverview ? 2 : 3) } as CSSProperties}
            >
              <p className="text-[12px] font-bold text-[#0F172A]">{meta.title}</p>
              <p className="mt-0.5 text-[10px] font-medium text-[#6366F1]">{meta.subtitle}</p>
              <p className="mt-3 text-[18px] font-bold tracking-tight text-[#4338CA]">
                {formatReconciledProjectedWeight(startingWeightKg, atHorizon.weightKg)}
              </p>
              <p className="mt-1 text-[12px] font-semibold text-[#475569]">
                {formatReconciledLossFromStart(
                  startingWeightKg,
                  atHorizon.weightKg,
                  atHorizon.percentLoss,
                )}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#94A3B8]">
                {atHorizon.percentLoss}% body weight @ {atHorizon.month} mo
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

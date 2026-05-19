"use client";

import {
  scenarioMetricsAtMonth,
  timeframePeriodLabel,
} from "@/components/calculator/chart-utils";
import { hubCard } from "@/components/calculator/hub-styles";
import {
  formatReconciledLossFromStart,
  formatReconciledProjectedWeight,
  formatWeightLbs,
  reconcileWeightDisplay,
} from "@/components/calculator/report-format";
import type { TimeframeKey } from "@/components/calculator/types";
import type { Glp1ProjectionResult } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

type Props = {
  result: Glp1ProjectionResult;
  maxMonth: number;
  timeframe: TimeframeKey;
};

export default function OverviewSummaryCards({ result, maxMonth, timeframe }: Props) {
  const startingKg = result.inputSummary.currentWeightKg;
  const period = timeframePeriodLabel(timeframe);

  const average = scenarioMetricsAtMonth(
    result.scenarios.average,
    startingKg,
    maxMonth,
  );
  const conservative = scenarioMetricsAtMonth(
    result.scenarios.conservative,
    startingKg,
    maxMonth,
  );
  const optimized = scenarioMetricsAtMonth(
    result.scenarios.optimized,
    startingKg,
    maxMonth,
  );

  const conservativeLbs = reconcileWeightDisplay(startingKg, conservative.weightKg)
    .displayProjectedWeightLbs;
  const optimizedLbs = reconcileWeightDisplay(startingKg, optimized.weightKg)
    .displayProjectedWeightLbs;
  const rangeLow = Math.min(conservativeLbs, optimizedLbs);
  const rangeHigh = Math.max(conservativeLbs, optimizedLbs);

  const cards = [
    {
      label: "Starting weight",
      value: formatWeightLbs(startingKg),
      accent: false,
    },
    {
      label: `Projected ${period} weight`,
      value: formatReconciledProjectedWeight(startingKg, average.weightKg),
      accent: true,
    },
    {
      label: `${period} total loss`,
      value: formatReconciledLossFromStart(
        startingKg,
        average.weightKg,
        average.percentLoss,
      ),
      accent: false,
    },
    {
      label: `${period} expected range`,
      value: `${rangeLow}–${rangeHigh} lbs`,
      sub: "Conservative to optimized",
      accent: false,
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <article
          key={card.label}
          className={cn(
            hubCard,
            "hub-reveal-stagger px-4 py-4",
            card.accent
              ? "border-[#C7D2FE] bg-gradient-to-b from-[#F5F3FF]/90 to-white shadow-[0_4px_20px_rgba(99,102,241,0.08)]"
              : "border-[#E8ECF4]/90 bg-white/90",
          )}
          style={{ "--hub-stagger": index + 1 } as CSSProperties}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
            {card.label}
          </p>
          <p
            className={cn(
              "mt-2 text-[20px] font-bold tracking-tight sm:text-[22px]",
              card.accent ? "text-[#4338CA]" : "text-[#0F172A]",
            )}
          >
            {card.value}
          </p>
          {card.sub ? (
            <p className="mt-1 text-[11px] font-medium text-[#64748B]">{card.sub}</p>
          ) : null}
        </article>
      ))}
    </div>
  );
}

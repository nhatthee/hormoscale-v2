"use client";

import {
  SCENARIO_STROKE,
  TIMEFRAME_OPTIONS,
  timeframeHorizonPhrase,
  timeframeMaxMonth,
  type ScenarioKey,
} from "@/components/calculator/chart-utils";
import OverviewReportCta from "@/components/calculator/OverviewReportCta";
import OverviewSummaryCards from "@/components/calculator/OverviewSummaryCards";
import ProjectedTrajectorySummary from "@/components/calculator/ProjectedTrajectorySummary";
import ProjectionChart from "@/components/calculator/ProjectionChart";
import ResponseRangeCards from "@/components/calculator/ResponseRangeCards";
import { hubCard, hubCardPadding, hubSectionTitle } from "@/components/calculator/hub-styles";
import {
  adherenceLevelToScenario,
  type CalculatorFormState,
  type TimeframeKey,
} from "@/components/calculator/types";
import type { Glp1ProjectionResult } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import { useState } from "react";

const scenarioKeys: ScenarioKey[] = ["conservative", "average", "optimized"];

function ChartLegend() {
  return (
    <div className="flex flex-wrap gap-3 text-[12px] font-semibold text-[#64748B] sm:gap-4 lg:text-[11px]">
      {scenarioKeys.map((key) => (
        <span key={key} className="inline-flex items-center gap-2">
          <svg width={28} height={8} aria-hidden>
            <line
              x1={0}
              y1={4}
              x2={28}
              y2={4}
              stroke={SCENARIO_STROKE[key].color}
              strokeWidth={key === "average" ? 3 : 1.5}
              strokeDasharray={SCENARIO_STROKE[key].dasharray}
              strokeLinecap="round"
              opacity={SCENARIO_STROKE[key].opacity ?? 1}
            />
          </svg>
          {SCENARIO_STROKE[key].legend}
        </span>
      ))}
    </div>
  );
}

type Props = {
  result: Glp1ProjectionResult;
  form: CalculatorFormState;
  revealKey?: number;
};

export default function ProjectionOverview({ result, form, revealKey = 0 }: Props) {
  const [timeframe, setTimeframe] = useState<TimeframeKey>("12");
  const maxMonth = timeframeMaxMonth(timeframe);
  const highlighted = adherenceLevelToScenario(form.adherenceLevel);

  return (
    <div key={revealKey} className="hub-reveal space-y-5">
      <section className={cn(hubCard, "p-4 sm:p-5 lg:p-6 xl:p-7")}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6366F1]">
              Your projection
            </p>
            <h2 className={cn(hubSectionTitle, "mt-1 text-[17px] sm:text-[18px]")}>
              Projected weight trajectory
            </h2>
            <p className="mt-1 max-w-lg text-[13px] text-[#64748B]">
              {result.inputSummary.trialModel} · educational {timeframeHorizonPhrase(timeframe)}{" "}
              modeling
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <ChartLegend />
            <div
              className="flex rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-0.5"
              role="group"
              aria-label="Chart timeframe"
            >
              {TIMEFRAME_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setTimeframe(opt.key)}
                  className={cn(
                    "rounded-md px-2.5 py-1.5 text-[11px] font-bold transition-colors",
                    timeframe === opt.key
                      ? "bg-white text-[#4338CA] shadow-sm"
                      : "text-[#64748B] hover:text-[#4338CA]",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 overflow-visible rounded-xl bg-gradient-to-b from-[#FAFAFF]/90 to-transparent lg:mt-5 lg:px-1 lg:pt-1">
          <ProjectionChart
            result={result}
            maxMonth={maxMonth}
            timeframe={timeframe}
            compact
          />
        </div>
      </section>

      <OverviewSummaryCards result={result} maxMonth={maxMonth} timeframe={timeframe} />

      <section className={cn(hubCard, hubCardPadding)}>
        <ResponseRangeCards
          result={result}
          highlighted={highlighted}
          variant="overview"
          maxMonth={maxMonth}
          timeframe={timeframe}
        />
      </section>

      <ProjectedTrajectorySummary result={result} variant="overview" maxMonth={maxMonth} />

      <OverviewReportCta />
    </div>
  );
}

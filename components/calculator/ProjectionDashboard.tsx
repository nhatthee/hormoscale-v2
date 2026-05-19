"use client";

import {
  SCENARIO_STROKE,
  TIMEFRAME_OPTIONS,
  timeframeMaxMonth,
  type ScenarioKey,
} from "@/components/calculator/chart-utils";
import ClinicalReportPreviewSection from "@/components/calculator/ClinicalReportPreviewSection";
import MilestoneTrajectoryStrip from "@/components/calculator/MilestoneTrajectoryStrip";
import ProjectedTrajectorySummary from "@/components/calculator/ProjectedTrajectorySummary";
import ProjectionChart from "@/components/calculator/ProjectionChart";
import ResponseRangeCards from "@/components/calculator/ResponseRangeCards";
import { hubCard, hubCardPadding, hubSectionTitle } from "@/components/calculator/hub-styles";
import ReportPreviewPanel from "@/components/calculator/ReportPreviewPanel";
import {
  EDUCATIONAL_MODEL_NOTE,
  formatReconciledLossFromStart,
  formatReconciledProjectedWeight,
  formatWeightLbs,
} from "@/components/calculator/report-format";
import {
  adherenceLevelToScenario,
  type CalculatorFormState,
  type TimeframeKey,
} from "@/components/calculator/types";
import {
  PROJECTION_METHODOLOGY_NOTE,
  type Glp1ProjectionResult,
} from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import { Info, Sparkles } from "lucide-react";
import { useState, type CSSProperties } from "react";

const scenarioKeys: ScenarioKey[] = ["conservative", "average", "optimized"];

function ChartLegend() {
  return (
    <div className="flex flex-wrap gap-4 text-[11px] font-semibold text-[#64748B]">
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

export default function ProjectionDashboard({ result, form, revealKey = 0 }: Props) {
  const [timeframe, setTimeframe] = useState<TimeframeKey>("12");
  const maxMonth = timeframeMaxMonth(timeframe);
  const highlighted = adherenceLevelToScenario(form.adherenceLevel);
  const startingWeightKg = result.inputSummary.currentWeightKg;

  return (
    <div key={revealKey} className="hub-reveal space-y-4">
      <div className="flex flex-col gap-4 xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(260px,300px)] xl:items-start xl:gap-5">
        <section className={cn(hubCard, hubCardPadding)}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className={hubSectionTitle}>Projected Weight Change</h2>
                <Info className="size-4 text-[#94A3B8]" aria-hidden />
              </div>
              <p className="mt-1 text-[12px] text-[#64748B]">
                {result.inputSummary.trialModel} · 12-month trial-informed trajectories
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

          <div className="mt-6 overflow-x-auto rounded-xl bg-gradient-to-b from-[#FAFAFF]/80 to-transparent px-1 pt-1">
            <ProjectionChart result={result} maxMonth={maxMonth} />
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-[#94A3B8]">{EDUCATIONAL_MODEL_NOTE}</p>

          <MilestoneTrajectoryStrip result={result} />
          <ResponseRangeCards result={result} highlighted={highlighted} />
          <div className="mt-4">
            <ProjectedTrajectorySummary result={result} />
          </div>
        </section>

        <div className="xl:sticky xl:top-6">
          <ReportPreviewPanel result={result} form={form} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className={cn(hubCard, hubCardPadding, "hub-reveal-stagger")} style={{ "--hub-stagger": 6 } as CSSProperties}>
          <h3 className="text-[13px] font-bold text-[#0F172A]">Projection Summary</h3>
          <p className="mt-0.5 text-[11px] text-[#94A3B8]">12-month scenarios (modifiers applied)</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[260px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#E5E7EB] text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                  <th className="pb-2 pr-3">Scenario</th>
                  <th className="pb-2 pr-3">Total loss</th>
                  <th className="pb-2 pr-3">% body weight</th>
                  <th className="pb-2">Final weight</th>
                </tr>
              </thead>
              <tbody>
                {scenarioKeys.map((key) => {
                  const s = result.scenarios[key];
                  return (
                    <tr
                      key={key}
                      className={cn(
                        "border-b border-[#F1F5F9] last:border-0",
                        highlighted === key && "bg-[#EEF2FF]",
                      )}
                    >
                      <td className="py-2.5 pr-3 font-semibold text-[#0F172A]">
                        {SCENARIO_STROKE[key].legend}
                      </td>
                      <td className="py-2.5 pr-3 font-medium text-[#475569]">
                        {formatReconciledLossFromStart(
                          startingWeightKg,
                          s.projectedWeightKg,
                          s.percentLoss12Month,
                        )}
                      </td>
                      <td className="py-2.5 pr-3 text-[#475569]">{s.percentLoss12Month}%</td>
                      <td className="py-2.5 text-[#475569]">
                        {formatReconciledProjectedWeight(startingWeightKg, s.projectedWeightKg)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className={cn(hubCard, hubCardPadding, "hub-reveal-stagger")} style={{ "--hub-stagger": 7 } as CSSProperties}>
          <h3 className="text-[13px] font-bold text-[#0F172A]">Key Milestones</h3>
          <p className="mt-0.5 text-[11px] text-[#94A3B8]">Average scenario · time-to-% estimates</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[240px] text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#E5E7EB] text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                  <th className="pb-2 pr-3">Milestone</th>
                  <th className="pb-2 pr-3">Est. timeframe</th>
                  <th className="pb-2">Est. weight</th>
                </tr>
              </thead>
              <tbody>
                {result.keyMilestones.map((row) => (
                  <tr key={row.targetPercent} className="border-b border-[#F1F5F9] last:border-0">
                    <td className="py-2.5 pr-3 font-medium text-[#0F172A]">{row.label}</td>
                    <td className="py-2.5 pr-3 text-[#64748B]">{row.estimatedMonth}</td>
                    <td className="py-2.5 font-medium text-[#475569]">
                      {row.estimatedWeightKg != null
                        ? formatWeightLbs(row.estimatedWeightKg)
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={cn(hubCard, hubCardPadding, "hub-reveal-stagger")} style={{ "--hub-stagger": 8 } as CSSProperties}>
          <div className="flex gap-3">
            <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#EEF2FF] text-[#6366F1]">
              <Sparkles className="size-4" aria-hidden />
            </div>
            <div>
              <h3 className="text-[13px] font-bold text-[#0F172A]">Intelligence Note</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-[#475569]">
                {result.intelligenceNote}
              </p>
            </div>
          </div>
        </section>
      </div>

      <ClinicalReportPreviewSection result={result} form={form} />

      <div className="space-y-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 text-[11px] leading-relaxed text-[#64748B]">
        <p>{PROJECTION_METHODOLOGY_NOTE}</p>
        <p>{EDUCATIONAL_MODEL_NOTE}</p>
        <p>{result.disclaimer}</p>
      </div>
    </div>
  );
}

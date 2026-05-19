"use client";

import { interpretationFromProjectionResult } from "@/lib/generate-projection-interpretation";
import { hubCard, hubSectionTitle } from "@/components/calculator/hub-styles";
import {
  formatReconciledProjectedWeight,
  reconcileWeightDisplay,
} from "@/components/calculator/report-format";
import type { Glp1ProjectionResult, ProjectionMilestone } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import { Activity, Calendar, Target, TrendingDown } from "lucide-react";
import type { CSSProperties } from "react";

const MILESTONE_MONTHS = [1, 3, 6, 9, 12] as const;

type Props = {
  result: Glp1ProjectionResult;
};

function MonthMilestoneCard({
  milestone,
  startingWeightKg,
  index,
}: {
  milestone: ProjectionMilestone;
  startingWeightKg: number;
  index: number;
}) {
  const isMonth12 = milestone.month === 12;
  const { displayLossLbs } = reconcileWeightDisplay(
    startingWeightKg,
    milestone.projectedWeightKg,
  );

  return (
    <article
      className={cn(
        "hub-reveal-stagger relative min-w-[140px] flex-1 snap-center rounded-xl border px-3.5 py-3.5 sm:min-w-[150px]",
        "bg-white/95 shadow-[0_2px_12px_rgba(99,102,241,0.06)] backdrop-blur-sm",
        isMonth12
          ? "hub-milestone-highlight border-[#A5B4FC] bg-gradient-to-b from-[#F5F3FF] to-white ring-1 ring-[#C7D2FE]/50"
          : "border-[#E0E7FF]/90",
      )}
      style={{ "--hub-stagger": index } as CSSProperties}
    >
      <p
        className={cn(
          "text-[10px] font-bold uppercase tracking-[0.14em]",
          isMonth12 ? "text-[#4338CA]" : "text-[#6366F1]",
        )}
      >
        Month {milestone.month}
      </p>
      <p className="mt-2 text-[20px] font-bold tracking-tight text-[#0F172A]">
        {formatReconciledProjectedWeight(startingWeightKg, milestone.projectedWeightKg)}
      </p>
      <p className="mt-1 text-[12px] font-semibold text-[#6366F1]">
        −{displayLossLbs} lbs ({milestone.percentLoss}%)
      </p>
      {milestone.bmi != null ? (
        <p className="mt-1.5 text-[11px] font-medium text-[#94A3B8]">BMI {milestone.bmi}</p>
      ) : null}
      <p className="mt-2 border-t border-[#F1F5F9] pt-2 text-[11px] font-semibold leading-snug text-[#475569]">
        {milestone.statusLabel}
      </p>
    </article>
  );
}

function BodyWeightMilestoneRow({
  label,
  timeframe,
  weightKg,
  startingWeightKg,
}: {
  label: string;
  timeframe: string;
  weightKg: number | null;
  startingWeightKg: number;
}) {
  const notReached = timeframe.toLowerCase().includes("not projected");

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[#E8ECF4]/90 bg-white/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-[13px] font-bold text-[#0F172A]">{label}</p>
        <p className="mt-0.5 text-[12px] text-[#64748B]">{timeframe}</p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
        {weightKg != null ? (
          <span className="text-[13px] font-bold text-[#4338CA]">
            {formatReconciledProjectedWeight(startingWeightKg, weightKg)}
          </span>
        ) : null}
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide",
            notReached
              ? "bg-[#F1F5F9] text-[#64748B]"
              : "bg-[#EEF2FF] text-[#4338CA]",
          )}
        >
          {notReached ? "Not within 12 mo" : "Reached"}
        </span>
      </div>
    </div>
  );
}

export default function TimelineMilestonesTab({ result }: Props) {
  const average = result.scenarios.average;
  const startingWeightKg = result.inputSummary.currentWeightKg;
  const interpretation = interpretationFromProjectionResult(result, {
    scenario: "average",
  });
  const isPlateauWatch = average.plateauLabel.toLowerCase().includes("plateau");

  const milestonesByMonth = MILESTONE_MONTHS.map(
    (month) => average.milestones.find((m) => m.month === month)!,
  );

  return (
    <div className="space-y-6">
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6366F1]">
          Average scenario
        </p>
        <h2 className={cn(hubSectionTitle, "mt-1 text-[17px] sm:text-[18px]")}>
          Timeline & milestones
        </h2>
        <p className="mt-1 max-w-2xl text-[13px] text-[#64748B]">
          Month-by-month progression and body-weight milestones from your trial-informed model.
        </p>
      </header>

      <section>
        <div className="mb-3 flex items-center gap-2">
          <Calendar className="size-4 text-[#6366F1]" strokeWidth={2} aria-hidden />
          <h3 className="text-[13px] font-bold text-[#0F172A]">Month milestones</h3>
        </div>

        <div className="relative">
          <div
            className="pointer-events-none absolute left-4 right-4 top-[52px] hidden h-px bg-gradient-to-r from-transparent via-[#C7D2FE] to-transparent lg:block"
            aria-hidden
          />
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
            {milestonesByMonth.map((m, index) => (
              <MonthMilestoneCard
                key={m.month}
                milestone={m}
                startingWeightKg={startingWeightKg}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className={cn(
          hubCard,
          "flex gap-3 border-[#E0E7FF]/80 bg-gradient-to-r from-[#FAFAFF] to-white px-4 py-4 sm:px-5",
        )}
      >
        <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#EEF2FF] bg-[#F5F3FF] text-[#6366F1]">
          <TrendingDown className="size-4" strokeWidth={2} aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6366F1]">
            {interpretation.title}
          </p>
          <h3 className="mt-1 text-[12px] font-bold uppercase tracking-wider text-[#64748B]">
            Progression interpretation
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">
            {interpretation.trajectoryInterpretation}
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-[#94A3B8]">
            {interpretation.educationalNote}
          </p>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-center gap-2">
          <Target className="size-4 text-[#6366F1]" strokeWidth={2} aria-hidden />
          <h3 className="text-[13px] font-bold text-[#0F172A]">Body weight milestones</h3>
        </div>
        <p className="mb-3 text-[11px] text-[#94A3B8]">
          When you may reach common %-of-body-weight targets (average scenario)
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {result.keyMilestones.map((row) => (
            <BodyWeightMilestoneRow
              key={row.targetPercent}
              label={row.label}
              timeframe={row.estimatedMonth}
              weightKg={row.estimatedWeightKg}
              startingWeightKg={startingWeightKg}
            />
          ))}
        </div>
      </section>

      <section
        className={cn(
          hubCard,
          "border px-4 py-4 sm:px-5",
          isPlateauWatch
            ? "border-amber-200/80 bg-gradient-to-r from-amber-50/40 to-white"
            : "border-[#C7D2FE]/70 bg-gradient-to-r from-[#F5F3FF]/50 to-white",
        )}
      >
        <div className="flex gap-3">
          <div
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-lg",
              isPlateauWatch ? "bg-amber-100/80 text-amber-700" : "bg-[#EEF2FF] text-[#6366F1]",
            )}
          >
            <Activity className="size-4" strokeWidth={2} aria-hidden />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
              Plateau signal
            </p>
            <p className="mt-1 text-[15px] font-bold text-[#0F172A]">{average.plateauLabel}</p>
            <p className="mt-2 text-[12px] leading-relaxed text-[#64748B]">
              {interpretation.plateauInterpretation}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

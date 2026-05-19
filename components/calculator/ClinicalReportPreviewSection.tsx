"use client";

import {
  hubCard,
  hubCardPadding,
  hubSectionTitle,
} from "@/components/calculator/hub-styles";
import {
  formatMedicationProfile,
  formatReconciledLossFromStart,
  formatReconciledProjectedWeight,
  formatWeightLbs,
} from "@/components/calculator/report-format";
import type { CalculatorFormState } from "@/components/calculator/types";
import { MEDICATION_BRANDS } from "@/components/calculator/types";
import type { Glp1ProjectionResult } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useRef } from "react";

const REPORT_PAGES = [
  { id: "cover", label: "Cover & Summary", accent: "from-[#EEF2FF] to-white" },
  { id: "overview", label: "Projection Overview", accent: "from-[#F5F3FF] to-white" },
  { id: "timeline", label: "Milestone Timeline", accent: "from-[#EDE9FE] to-white" },
  { id: "dose", label: "Dose & Assumptions", accent: "from-[#E0E7FF] to-white" },
  { id: "tracking", label: "Tracking Sheet", accent: "from-[#F8FAFC] to-white" },
] as const;

const textActionClass =
  "inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6366F1] transition hover:text-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A5B4FC] focus-visible:ring-offset-2 rounded-sm";

function ReportPageMock({ label, accent }: { label: string; accent: string }) {
  return (
    <figure className="w-[152px] shrink-0 snap-center sm:w-[168px]">
      <div
        className={cn(
          "aspect-[3/4] overflow-hidden rounded-xl border border-[#C7D2FE]/60 bg-gradient-to-b shadow-[0_8px_24px_rgba(99,102,241,0.08)]",
          accent,
        )}
      >
        <div className="border-b border-[#E0E7FF]/80 px-3 py-2.5">
          <div className="h-1 w-2/3 rounded-full bg-[#C7D2FE]/50" />
          <div className="mt-1.5 h-1 w-1/2 rounded-full bg-[#E0E7FF]" />
        </div>
        <div className="space-y-2 p-3">
          <div className="h-9 rounded-md bg-[#EEF2FF]/90" />
          <div className="h-1 rounded-full bg-[#E0E7FF]" />
          <div className="h-1 w-[90%] rounded-full bg-[#F1F5F9]" />
          <div className="h-1 w-[75%] rounded-full bg-[#F1F5F9]" />
          <div className="mt-2.5 flex gap-1.5">
            <div className="h-11 flex-1 rounded-md bg-white/90" />
            <div className="h-11 w-7 rounded-md bg-[#EEF2FF]" />
          </div>
        </div>
      </div>
      <figcaption className="mt-2.5 text-center text-[11px] font-semibold tracking-tight text-[#64748B]">
        {label}
      </figcaption>
    </figure>
  );
}

function getKeyMilestoneReached(result: Glp1ProjectionResult): string {
  const reached = [...result.keyMilestones]
    .reverse()
    .find(
      (m) =>
        m.estimatedWeightKg != null &&
        !m.estimatedMonth.toLowerCase().includes("not projected"),
    );
  return reached?.label ?? "—";
}

type Props = {
  result: Glp1ProjectionResult;
  form: CalculatorFormState;
};

export default function ClinicalReportPreviewSection({ result, form }: Props) {
  const pagesRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const summary = result.inputSummary;
  const average = result.scenarios.average;
  const month12 = average.milestones.find((m) => m.month === 12);
  const brand = MEDICATION_BRANDS.find((b) => b.id === form.medicationBrand);
  const medicationProfile = brand
    ? `${brand.label}${brand.subtitle ? ` · ${brand.subtitle}` : ""}`
    : formatMedicationProfile(summary.medicationProfile);

  const startingWeightKg = summary.currentWeightKg;
  const projected12Kg = month12?.projectedWeightKg ?? average.projectedWeightKg;

  const summaryRows = [
    ["Starting weight", formatWeightLbs(summary.currentWeightKg)],
    [
      "Projected 12-month weight",
      formatReconciledProjectedWeight(startingWeightKg, projected12Kg),
    ],
    [
      "Estimated total loss",
      formatReconciledLossFromStart(
        startingWeightKg,
        projected12Kg,
        average.percentLoss12Month,
      ),
    ],
    ["Medication profile", medicationProfile],
    [
      "Average scenario",
      `${average.percentLoss12Month}% · ${formatReconciledProjectedWeight(startingWeightKg, average.projectedWeightKg)}`,
    ],
    ["Key milestone reached", getKeyMilestoneReached(result)],
  ];

  const scrollToPages = () => {
    pagesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToSummary = () => {
    summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className={cn(
        hubCard,
        hubCardPadding,
        "overflow-hidden border-[#C7D2FE]/50 bg-gradient-to-b from-white via-white to-[#FAFAFF]/80",
      )}
    >
      <header className="border-b border-[#EEF2FF] pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E0E7FF] bg-[#F5F3FF] px-3 py-1">
          <span className="size-1.5 rounded-full bg-[#6366F1]" aria-hidden />
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4338CA]">
            Report preview
          </span>
        </div>
        <h2 className={cn(hubSectionTitle, "mt-3 text-[17px] sm:text-[18px]")}>
          Clinical-Style Projection Report Preview
        </h2>
        <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[#64748B]">
          Your personalized educational report — built from your inputs and trial-informed response
          modeling.
        </p>
        <button type="button" onClick={scrollToPages} className={cn(textActionClass, "mt-4")}>
          See Included Pages
          <ArrowRight className="size-3.5" aria-hidden />
        </button>
      </header>

      <div ref={pagesRef} className="mt-8 scroll-mt-6" aria-label="Report page previews">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
            Included in your report
          </p>
          <button type="button" onClick={scrollToSummary} className={textActionClass}>
            Preview Sample Report
            <ArrowRight className="size-3.5" aria-hidden />
          </button>
        </div>
        <div className="mt-4 flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-5">
          {REPORT_PAGES.map((page) => (
            <ReportPageMock key={page.id} label={page.label} accent={page.accent} />
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-2 border-t border-[#F1F5F9] pt-6">
        <button type="button" onClick={scrollToSummary} className={textActionClass}>
          View report summary
          <ArrowDown className="size-3.5" aria-hidden />
        </button>
        <p className="max-w-md text-center text-[11px] leading-relaxed text-[#94A3B8]">
          Free educational report. Not medical advice — for planning and discussion with your care
          team.
        </p>
      </div>

      <div
        ref={summaryRef}
        className="mt-8 scroll-mt-6 rounded-2xl border border-[#EEF2FF] bg-white/90 p-5 shadow-sm sm:p-7"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
            Report summary
          </h3>
          <button type="button" onClick={scrollToPages} className={cn(textActionClass, "text-[12px] sm:text-right")}>
            Back to page previews
            <ArrowRight className="size-3.5 rotate-180" aria-hidden />
          </button>
        </div>
        <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {summaryRows.map(([label, value]) => (
            <div key={label} className="border-b border-[#F8FAFC] pb-4 last:border-0 sm:last:pb-0">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                {label}
              </dt>
              <dd className="mt-1.5 text-[15px] font-bold tracking-tight text-[#0F172A]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

"use client";

import {
  EDUCATIONAL_MODEL_NOTE,
  formatReconciledLossFromStart,
  formatReconciledProjectedWeight,
  formatScenarioLabel,
  formatWeightLbs,
} from "@/components/calculator/report-format";
import type { CalculatorFormState } from "@/components/calculator/types";
import { MEDICATION_BRANDS } from "@/components/calculator/types";
import type { Glp1ProjectionResult } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import { FileText } from "lucide-react";

type Props = {
  result: Glp1ProjectionResult;
  form: CalculatorFormState;
};

/** Compact right-rail summary after projection is generated. */
export default function ReportPreviewPanel({ result, form }: Props) {
  const summary = result.inputSummary;
  const average = result.scenarios.average;
  const month12 = average.milestones.find((m) => m.month === 12);
  const brand = MEDICATION_BRANDS.find((b) => b.id === form.medicationBrand);

  const medicationProfile = brand
    ? `${brand.label}${brand.subtitle ? ` · ${brand.subtitle}` : ""}`
    : summary.medicationType;

  const startingWeightKg = summary.currentWeightKg;
  const projected12Kg = month12?.projectedWeightKg ?? average.projectedWeightKg;

  return (
    <article
      className={cn(
        "overflow-hidden rounded-2xl border border-[#C7D2FE]/80 bg-white",
        "shadow-[0_4px_24px_rgba(99,102,241,0.08),0_1px_2px_rgba(15,23,42,0.04)]",
      )}
      aria-label="Projection report summary"
    >
      <div
        className="border-b border-[#E0E7FF] bg-gradient-to-r from-[#F5F3FF] to-white px-4 py-3"
        aria-hidden
      >
        <div className="flex items-center gap-2">
          <div className="grid size-8 place-items-center rounded-md border border-[#E0E7FF] bg-white shadow-sm">
            <FileText className="size-4 text-[#6366F1]" strokeWidth={1.75} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
              Projection ready
            </p>
            <p className="text-[13px] font-bold text-[#0F172A]">At-a-glance summary</p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <dl className="space-y-3">
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Starting weight
            </dt>
            <dd className="mt-0.5 text-[16px] font-bold text-[#0F172A]">
              {formatWeightLbs(summary.currentWeightKg)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Projected 12-mo
            </dt>
            <dd className="mt-0.5 text-[16px] font-bold text-[#4338CA]">
              {formatReconciledProjectedWeight(startingWeightKg, projected12Kg)}
            </dd>
          </div>
          <div className="rounded-xl border border-[#EEF2FF] bg-[#FAFAFF] px-3 py-2.5">
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Estimated loss
            </dt>
            <dd className="mt-0.5 text-[15px] font-bold text-[#0F172A]">
              {formatReconciledLossFromStart(
                startingWeightKg,
                projected12Kg,
                average.percentLoss12Month,
              )}
              <span className="block text-[11px] font-semibold text-[#6366F1]">
                {formatScenarioLabel("average")} scenario
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
              Medication
            </dt>
            <dd className="mt-0.5 text-[13px] font-semibold text-[#0F172A]">{medicationProfile}</dd>
          </div>
        </dl>

        <p className="mt-4 border-t border-[#F1F5F9] pt-3 text-[10px] leading-relaxed text-[#94A3B8]">
          {EDUCATIONAL_MODEL_NOTE}
        </p>
        <p className="mt-2 text-[10px] leading-relaxed text-[#94A3B8]">
          Scroll to preview included report pages below.
        </p>
      </div>
    </article>
  );
}

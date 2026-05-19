"use client";

import { interpretationFromProjectionResult } from "@/lib/generate-projection-interpretation";
import { hubCard } from "@/components/calculator/hub-styles";
import type { Glp1ProjectionResult } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import { TrendingDown } from "lucide-react";
import type { CSSProperties } from "react";
import MaintenancePhaseBadge from "@/components/calculator/MaintenancePhaseBadge";
import { isMaintenanceHorizon } from "@/components/calculator/chart-utils";

type Props = {
  result: Glp1ProjectionResult;
  variant?: "default" | "overview";
  maxMonth?: number;
};

export default function ProjectedTrajectorySummary({
  result,
  variant = "default",
  maxMonth = 12,
}: Props) {
  const interpretation = interpretationFromProjectionResult(result, { maxMonth });
  const isOverview = variant === "overview";
  const showMaintenance = isMaintenanceHorizon(maxMonth);

  return (
    <div
      className={cn(
        "hub-reveal-stagger rounded-xl border border-[#E0E7FF]/80 bg-gradient-to-r from-[#FAFAFF] to-white px-4 py-3.5 sm:px-5",
        isOverview && cn(hubCard, "shadow-sm"),
      )}
      style={{ "--hub-stagger": isOverview ? 6 : 5 } as CSSProperties}
    >
      <div className="flex gap-3">
        <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#EEF2FF] bg-[#F5F3FF] text-[#6366F1]">
          <TrendingDown className="size-4" strokeWidth={2} aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#6366F1]">
            {interpretation.title}
          </p>
          <h3 className="mt-1 text-[12px] font-bold uppercase tracking-wider text-[#64748B]">
            {isOverview ? "Projection insight" : "Projected trajectory summary"}
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">
            {isOverview ? interpretation.summary : interpretation.trajectoryInterpretation}
          </p>
          {showMaintenance && interpretation.maintenanceInterpretation ? (
            <div className="mt-3 rounded-lg border border-[#E0E7FF]/80 bg-[#FAFAFF]/80 px-3 py-2.5">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <MaintenancePhaseBadge compact />
              </div>
              <p className="text-[12px] leading-relaxed text-[#475569] sm:text-[13px]">
                {interpretation.maintenanceInterpretation}
              </p>
            </div>
          ) : null}
          {!isOverview ? (
            <p className="mt-2 text-[12px] leading-relaxed text-[#94A3B8]">
              {interpretation.educationalNote}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

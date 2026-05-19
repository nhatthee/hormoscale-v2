"use client";

import { hubCard, hubPrimaryBtn } from "@/components/calculator/hub-styles";
import ReportEmailCaptureModal from "@/components/calculator/ReportEmailCaptureModal";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function OverviewReportCta() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section
        className={cn(
          hubCard,
          "overflow-hidden border-[#C7D2FE]/70 bg-gradient-to-br from-[#F5F3FF]/80 via-white to-white px-5 py-6 text-center sm:px-8 sm:py-7",
        )}
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
          Next step
        </p>
        <h3 className="mt-2 text-[17px] font-bold tracking-tight text-[#0F172A] sm:text-[18px]">
          Turn your projection into a shareable summary
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-[#64748B]">
          Get a clinical-style educational summary based on your projection.
        </p>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className={cn(
            hubPrimaryBtn,
            "mx-auto mt-5 max-w-sm shadow-[0_10px_28px_rgba(30,27,75,0.22)]",
          )}
        >
          GET FREE REPORT
        </button>
      </section>

      <ReportEmailCaptureModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

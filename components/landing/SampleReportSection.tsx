"use client";

import { FadeInView } from "@/components/motion/FadeInView";
import { primaryCtaClasses } from "@/lib/cta-styles";
import {
  resolveFadeUpVariants,
  staggerContainerSubtle,
  VIEWPORT_ONCE,
} from "@/lib/motion-variants";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, TrendingDown } from "lucide-react";
import { DM_Sans } from "next/font/google";
import { useMemo } from "react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const METRICS = [
  {
    label: "Projected Weight Range",
    value: "18–32 lbs",
    sub: "Month 6",
    accent: "purple" as const,
  },
  {
    label: "Response Confidence",
    value: "82%",
    sub: "Based on published GLP-1 trial outcomes",
    accent: "green" as const,
  },
  {
    label: "Plateau Risk",
    value: "Moderate",
    sub: "Nutrition and adherence signals may affect progress",
    accent: "purple" as const,
  },
  {
    label: "Protein Target",
    value: "126g/day",
    sub: "Supports lean mass preservation",
    accent: "green" as const,
  },
] as const;

const TIMELINE = ["Month 1", "Month 3", "Month 6", "Month 12"] as const;

const RECOMMENDATIONS = [
  "Track weekly weight",
  "Prioritize protein",
  "Review plateau risk after Month 3",
] as const;

export default function SampleReportSection() {
  const shouldReduceMotion = useReducedMotion();
  const miniCardVariants = useMemo(
    () => resolveFadeUpVariants(shouldReduceMotion, 14, 0.6),
    [shouldReduceMotion],
  );
  const listItemVariants = useMemo(
    () => resolveFadeUpVariants(shouldReduceMotion, 10, 0.55),
    [shouldReduceMotion],
  );

  return (
    <section
      id="sample-report"
      className={`${dmSans.className} relative isolate scroll-mt-28 overflow-hidden border-t border-[rgba(15,23,42,0.06)] bg-[#FAFAFF] px-5 py-14 sm:px-6 sm:py-20 lg:px-8`}
      aria-labelledby="sample-report-heading"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#FAFAFF_30%,#F5F3FF_55%,#FFFFFF_100%)]" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 72% 48% at 18% 28%, rgba(238,242,255,0.55), transparent 58%), radial-gradient(ellipse 68% 44% at 82% 72%, rgba(245,243,255,0.45), transparent 62%), radial-gradient(ellipse 80% 42% at 50% 50%, rgba(124,58,237,0.04), transparent 65%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 z-[2] h-20 bg-gradient-to-b from-white to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-b from-transparent to-white" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-7 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 xl:gap-20">
          <FadeInView y={18} className="max-w-xl lg:max-w-none">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[rgba(91,33,182,0.75)] sm:text-[11px]">
              SAMPLE REPORT
            </p>

            <h2
              id="sample-report-heading"
              className="mt-4 text-[32px] font-bold leading-[1.05] tracking-[-0.04em] text-[#0B1026] sm:mt-6 sm:text-[38px] lg:text-[42px]"
            >
              See what your free GLP-1 projection report includes.
            </h2>

            <p className="mt-4 text-[15px] font-medium leading-[1.75] text-[#4B5872] sm:mt-6 sm:text-[16px] lg:max-w-[440px]">
              A clean, personalized snapshot designed to help you understand your
              projected progress, risk signals, and next best actions.
            </p>

            <a
              href="#glp1-weight-projection"
              className={cn(primaryCtaClasses, "mt-6 sm:mt-10")}
            >
              START FREE PROJECTION
              <ArrowRight className="size-4 shrink-0" strokeWidth={2.5} aria-hidden />
            </a>
          </FadeInView>

          <FadeInView y={18} delay={0.12}>
            <div
              id="sample-report-preview"
              className="scroll-mt-28 rounded-3xl border border-[rgba(139,92,246,0.12)] bg-[rgba(255,255,255,0.78)] p-4 shadow-[0_20px_60px_rgba(91,33,182,0.08),0_2px_12px_rgba(255,255,255,0.85)_inset] backdrop-blur-[20px] sm:p-6 lg:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(15,23,42,0.06)] pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#7C3AED]">
                    Preview
                  </p>
                  <h3 className="mt-1.5 text-[17px] font-bold tracking-[-0.02em] text-[#0B1026] sm:text-[18px]">
                    Hormoscale Projection Report
                  </h3>
                </div>
                <div
                  className="grid size-10 shrink-0 place-items-center rounded-2xl border border-[rgba(124,58,237,0.12)] bg-[rgba(245,243,255,0.65)] text-[#5B21B6]"
                  aria-hidden
                >
                  <TrendingDown className="size-5" strokeWidth={2} />
                </div>
              </div>

              <motion.div
                className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5"
                variants={staggerContainerSubtle}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
              >
                {METRICS.map((metric) => (
                  <motion.div
                    key={metric.label}
                    variants={miniCardVariants}
                    className="rounded-2xl border border-[rgba(15,23,42,0.06)] bg-[rgba(255,255,255,0.72)] p-4 shadow-[0_4px_20px_rgba(91,33,182,0.04),inset_0_1px_0_rgba(255,255,255,0.9)]"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                      {metric.label}
                    </p>
                    <p
                      className={`mt-2 text-[22px] font-bold tracking-[-0.03em] sm:text-[24px] ${
                        metric.accent === "green" ? "text-[#10B981]" : "text-[#5B21B6]"
                      }`}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-[12px] font-medium leading-[1.55] text-[#59657A] sm:text-[13px]">
                      {metric.sub}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              <div className="mt-5 rounded-2xl border border-[rgba(15,23,42,0.06)] bg-[rgba(250,250,255,0.65)] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                  Timeline Preview
                </p>
                <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
                  {TIMELINE.map((month, i) => (
                    <div key={month} className="flex shrink-0 items-center gap-2">
                      <span
                        className={`inline-flex min-h-[36px] items-center rounded-xl px-3.5 text-[13px] font-semibold ${
                          i === 2
                            ? "border border-[rgba(124,58,237,0.18)] bg-[rgba(245,243,255,0.85)] text-[#5B21B6]"
                            : "border border-[rgba(15,23,42,0.06)] bg-white text-[#0B1026]"
                        }`}
                      >
                        {month}
                      </span>
                      {i < TIMELINE.length - 1 ? (
                        <span
                          className="hidden size-1.5 shrink-0 rounded-full bg-[rgba(124,58,237,0.25)] sm:block"
                          aria-hidden
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-[rgba(16,185,129,0.12)] bg-[rgba(236,253,245,0.35)] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                  Recommendation Preview
                </p>
                <motion.ul
                  className="mt-3 space-y-2.5"
                  variants={staggerContainerSubtle}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                >
                  {RECOMMENDATIONS.map((item) => (
                    <motion.li
                      key={item}
                      variants={listItemVariants}
                      className="flex items-start gap-2.5"
                    >
                      <span
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#34D399]"
                        aria-hidden
                      />
                      <span className="text-[13px] font-medium leading-[1.55] text-[#0B1026] sm:text-[14px]">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              <p className="mt-5 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B8FB8]">
                Sample data · Not personalized
              </p>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}

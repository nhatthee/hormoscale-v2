"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

const bullets = [
  "Personalized projections",
  "Metabolic & response insights",
  "Treatment guidance",
  "Progress tracking roadmap",
] as const;

function ReportGrid({ className, id = "rptGrid" }: { className?: string; id?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 80" aria-hidden>
      <defs>
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#EDE9FE" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="120" height="80" fill={`url(#${id})`} opacity="0.85" />
    </svg>
  );
}

function ReportCover() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 mx-auto mt-14 w-[70%] max-w-[268px] rounded-[26px] border border-white/85 bg-[linear-gradient(168deg,rgba(255,255,255,0.92)_0%,rgba(250,245,255,0.75)_50%,rgba(236,253,245,0.4)_100%)] px-5 py-6 shadow-[0_32px_72px_rgba(91,33,182,0.22),0_0_80px_rgba(167,139,250,0.35),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl sm:py-7"
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.35),transparent_68%)] blur-2xl"
        aria-hidden
      />
      <svg className="mx-auto h-28 w-full max-w-[140px]" viewBox="0 0 140 112" fill="none" aria-hidden>
        <circle cx="70" cy="48" r="28" fill="url(#reportMolGlow)" opacity="0.5" />
        <circle cx="70" cy="48" r="24" fill="url(#reportMolCore)" />
        <circle cx="38" cy="68" r="12" fill="#A78BFA" opacity="0.85" />
        <circle cx="104" cy="62" r="14" fill="#14E3D6" opacity="0.8" />
        <circle cx="54" cy="88" r="9" fill="#7C3AED" opacity="0.7" />
        <line x1="70" y1="48" x2="38" y2="68" stroke="#DDD6FE" strokeWidth="1" />
        <line x1="70" y1="48" x2="104" y2="62" stroke="#BFFFEF" strokeWidth="1" />
        <defs>
          <radialGradient id="reportMolGlow" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="reportMolCore" cx="38%" cy="32%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#C4B5FD" />
            <stop offset="100%" stopColor="#7C3AED" />
          </radialGradient>
        </defs>
      </svg>
      <p className="relative mt-1 text-center font-[family-name:var(--font-instrument-serif)] text-[28px] leading-[1.06] text-[#5B21B6] sm:text-[30px]">
        Clinical
        <br />
        Intelligence
        <br />
        Report
      </p>
      <div className="relative mx-auto mt-4 flex items-center justify-center gap-2">
        <span className="h-px w-8 bg-[#DDD6FE]" />
        <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-[#8B5CF6]">
          Personalized
        </span>
        <span className="h-px w-8 bg-[#DDD6FE]" />
      </div>
      <div className="mx-auto mt-3 h-0.5 w-16 rounded-full bg-[linear-gradient(90deg,#7C3AED,#14E3D6)] shadow-[0_0_12px_rgba(124,58,237,0.4)]" />
    </motion.div>
  );
}

function ReportPage({
  className,
  children,
  style,
}: {
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}

function ReportSection() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-14 lg:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 25% 50%, rgba(237,233,254,0.7) 0%, transparent 65%), radial-gradient(ellipse 45% 40% at 75% 60%, rgba(191,255,239,0.35) 0%, transparent 55%)",
        }}
      />

      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8">
        <ScrollReveal className="order-2 lg:order-1">
          <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-8 blur-[80px]"
              style={{
                background:
                  "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(196,181,253,0.55) 0%, rgba(191,255,239,0.3) 45%, transparent 72%)",
              }}
              aria-hidden
            />

            <ReportPage
              className="hi-depth-back absolute left-[2%] top-[22%] z-[0] w-[68%] rotate-[-12deg] rounded-[14px] border border-[#EDE9FE]/40 bg-white/25 p-3 shadow-[0_12px_32px_rgba(124,58,237,0.08)] backdrop-blur-sm"
            >
              <ReportGrid id="rptGridDeep" className="absolute inset-0 size-full rounded-[14px] opacity-50" />
            </ReportPage>

            <ReportPage className="hi-depth-back absolute left-[5%] top-[16%] z-[1] w-[62%] rotate-[-9deg] rounded-[16px] border border-[#EDE9FE]/50 bg-white/40 p-3 backdrop-blur-md sm:p-4">
              <ReportGrid id="rptGridBack" className="absolute inset-0 size-full rounded-[16px] opacity-55" />
            </ReportPage>

            <ReportPage className="hi-depth-mid absolute left-[10%] top-[8%] z-[2] w-[56%] rotate-[-3deg] rounded-[16px] border border-white/55 bg-[linear-gradient(160deg,rgba(255,255,255,0.7),rgba(243,232,255,0.45))] p-3 backdrop-blur-xl sm:p-4">
              <svg className="h-[72px] w-full" viewBox="0 0 140 56" aria-hidden>
                <path
                  d="M 4 42 C 36 38, 56 28, 80 22 S 120 12, 136 14"
                  stroke="url(#midChartLine)"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  className="hi-energy-glow"
                />
                <defs>
                  <linearGradient id="midChartLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#14E3D6" />
                  </linearGradient>
                </defs>
              </svg>
            </ReportPage>

            <ReportCover />

            <div className="absolute bottom-[2%] right-[2%] z-[15] rounded-[12px] border border-white/75 bg-white/75 px-3 py-2 text-[10px] font-semibold text-[#6D28D9] shadow-[0_8px_28px_rgba(124,58,237,0.15)] backdrop-blur-md">
              Week 12 outlook
            </div>

            <div className="min-h-[360px] sm:min-h-[380px]" aria-hidden />
          </div>
        </ScrollReveal>

        <ScrollReveal className="order-1 lg:order-2" delayMs={80}>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#7C3AED]/90">
            Your Clinical Intelligence Report
          </p>
          <h2 className="mt-4 text-[30px] font-normal leading-[1.12] tracking-[-0.04em] text-[#111827] sm:text-[36px] lg:text-[38px]">
            A report that reveals
            <br />
            what matters.
          </h2>
          <ul className="mt-7 space-y-3.5">
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] text-[#243047]">
                <span className="mt-1.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/50 shadow-[0_0_12px_rgba(196,181,253,0.5)] backdrop-blur-sm">
                  <span className="size-1.5 rounded-full bg-[#6D28D9]" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C4B5FD]/80 bg-white/60 px-6 py-3 text-[14px] font-semibold text-[#6D28D9] shadow-[0_8px_32px_rgba(124,58,237,0.12)] backdrop-blur-md transition-all duration-300 hover:bg-white/80"
          >
            <FileText className="size-4" strokeWidth={1.75} />
            See Sample Report
            <ArrowRight className="size-4" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function HormoscaleReportPreview() {
  return <ReportSection />;
}

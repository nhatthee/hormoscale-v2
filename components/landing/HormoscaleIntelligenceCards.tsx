"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { motion } from "framer-motion";
import { Activity, LineChart, Target, type LucideIcon } from "lucide-react";

const cards = [
  {
    title: "Projection Modeling",
    description:
      "Personalized trajectory forecasts based on your biology, treatment, and goals.",
    chart: "trajectory" as const,
    Icon: LineChart,
  },
  {
    title: "Metabolic Adaptation",
    description: "Understand how your metabolism evolves so you can stay ahead of plateaus.",
    chart: "metabolic" as const,
    Icon: Activity,
  },
  {
    title: "Response Intelligence",
    description: "Get insights into your estimated responder profile and what to expect next.",
    chart: "response" as const,
    Icon: Target,
  },
];

function CardVisual({ type }: { type: "trajectory" | "metabolic" | "response" }) {
  if (type === "trajectory") {
    return (
      <div className="relative mt-6 overflow-hidden rounded-[14px] border border-[#EDE9FE]/50 bg-[linear-gradient(180deg,rgba(243,232,255,0.55)_0%,rgba(255,255,255,0)_85%)] px-2 pt-3 pb-1">
        <svg className="h-[76px] w-full" viewBox="0 0 200 76" fill="none" aria-hidden>
          <line x1="0" y1="60" x2="200" y2="60" stroke="#EDE9FE" strokeWidth="0.5" />
          {[40, 80, 120, 160].map((x) => (
            <line key={x} x1={x} y1="12" x2={x} y2="60" stroke="#F3E8FF" strokeWidth="0.5" />
          ))}
          <defs>
            <linearGradient id="cardAreaPurple" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 4 58 C 38 54, 68 38, 98 28 S 152 14, 196 10 L 196 60 L 4 60 Z"
            fill="url(#cardAreaPurple)"
          />
          <path
            d="M 4 58 C 38 54, 68 38, 98 28 S 152 14, 196 10"
            stroke="#7C3AED"
            strokeWidth="2"
            strokeLinecap="round"
            className="hi-energy-glow"
          />
        </svg>
      </div>
    );
  }

  if (type === "metabolic") {
    const points = "M 8 52 L 42 46 L 78 38 L 112 32 L 148 24 L 192 18";
    return (
      <div className="relative mt-6 overflow-hidden rounded-[14px] border border-[#BFFFEF]/40 bg-[linear-gradient(180deg,rgba(191,255,239,0.45)_0%,rgba(255,255,255,0)_85%)] px-2 pt-3 pb-1">
        <svg className="h-[76px] w-full" viewBox="0 0 200 76" fill="none" aria-hidden>
          <line x1="0" y1="56" x2="200" y2="56" stroke="#D1FAE5" strokeWidth="0.5" opacity="0.6" />
          <defs>
            <linearGradient id="cardMintArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14E3D6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#14E3D6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${points} L 192 56 L 8 56 Z`} fill="url(#cardMintArea)" opacity="0.45" />
          <path
            d={points}
            stroke="#00D6C9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 0 6px rgba(20,227,214,0.45))" }}
          />
          {[
            [8, 52],
            [42, 46],
            [78, 38],
            [112, 32],
            [148, 24],
            [192, 18],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.5" fill="#FFFFFF" stroke="#14E3D6" strokeWidth="1.75" />
          ))}
        </svg>
      </div>
    );
  }

  const circumference = 2 * Math.PI * 38;
  return (
    <div className="relative mt-6 flex flex-col items-center rounded-[14px] border border-[#EDE9FE]/50 bg-[linear-gradient(180deg,rgba(243,232,255,0.5)_0%,rgba(236,253,245,0.3)_100%)] py-5">
      <div className="relative flex size-24 items-center justify-center">
        <motion.div
          className="absolute inset-[-8px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.25),rgba(20,227,214,0.12),transparent_70%)] blur-md"
          animate={{ opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />
        <svg className="size-24 -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="38" stroke="#EDE9FE" strokeWidth="6" fill="none" />
          <circle
            cx="48"
            cy="48"
            r="38"
            stroke="url(#cardRingGrad)"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${circumference * 0.82} ${circumference}`}
            style={{ filter: "drop-shadow(0 0 10px rgba(124,58,237,0.35))" }}
          />
          <defs>
            <linearGradient id="cardRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#14E3D6" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute text-[22px] font-bold tracking-[-0.03em] text-[#172033]">82%</span>
      </div>
      <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.15em] text-[#64748B]">
        Estimated responder
      </p>
    </div>
  );
}

function IntelligenceCards() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-14 lg:py-16">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 40%, rgba(237,233,254,0.55) 0%, transparent 60%), radial-gradient(ellipse 50% 35% at 20% 80%, rgba(191,255,239,0.3) 0%, transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.28em] text-[#7C3AED]/90">
            Intelligence That Goes Beyond the Scale
          </p>
        </ScrollReveal>

        <div className="mt-8 grid gap-5 sm:gap-6 lg:grid-cols-3">
          {cards.map((card, index) => (
            <ScrollReveal key={card.title} delayMs={index * 60}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/50 bg-[linear-gradient(158deg,rgba(255,255,255,0.55)_0%,rgba(250,245,255,0.4)_45%,rgba(236,253,245,0.25)_100%)] p-6 shadow-[0_16px_48px_rgba(124,58,237,0.1),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl sm:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.3),transparent_68%)] opacity-60 blur-2xl"
                  aria-hidden
                />
                <CardHeader Icon={card.Icon} title={card.title} description={card.description} />
                <CardVisual type={card.chart} />
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CardHeader({
  Icon,
  title,
  description,
}: {
  Icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="relative flex items-start gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/80 bg-[linear-gradient(145deg,#FAF5FF,#FFFFFF)] text-[#7C3AED] shadow-[0_4px_16px_rgba(124,58,237,0.1)]">
        <Icon className="size-[18px]" strokeWidth={1.75} />
      </span>
      <div>
        <h3 className="text-[18px] font-semibold tracking-[-0.025em] text-[#111827] sm:text-[19px]">
          {title}
        </h3>
        <p className="mt-2.5 text-[13px] leading-[1.65] text-[#64748B] sm:text-[14px]">{description}</p>
      </div>
    </div>
  );
}

export default function HormoscaleIntelligenceCards() {
  return <IntelligenceCards />;
}

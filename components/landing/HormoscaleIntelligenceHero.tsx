"use client";

import { HeroBackgroundLayers } from "@/components/landing/HeroBackgroundLayers";
import { HormoscaleFloatingParticles } from "@/components/landing/HormoscaleFloatingParticles";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CircleDollarSign,
  FileText,
  Shield,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const trustItems = [
  { label: "No hidden fees", Icon: CircleDollarSign },
  { label: "PDF report included", Icon: FileText },
  { label: "Your data stays private", Icon: Shield },
] as const;

function DNAHelix({ className }: { className?: string }) {
  return (
    <div className={`absolute right-2 top-[18%] h-[58%] w-14 opacity-55 sm:right-4 sm:w-16 ${className ?? ""}`}>
      <svg viewBox="0 0 60 200" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="heroDnaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={i}>
            <ellipse
              cx="30"
              cy={20 + i * 25}
              rx="20"
              ry="8"
              fill="none"
              stroke="url(#heroDnaGradient)"
              strokeWidth="1.75"
              transform={`rotate(${i * 15}, 30, ${20 + i * 25})`}
            />
            <circle
              cx={15 + Math.sin(i * 0.8) * 10}
              cy={20 + i * 25}
              r="2.5"
              fill="#67E8F9"
              className="animate-glow-pulse"
            />
            <circle
              cx={45 - Math.sin(i * 0.8) * 10}
              cy={20 + i * 25}
              r="2.5"
              fill="#A78BFA"
              className="animate-glow-pulse"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

function ProjectionSvg({ className }: { className?: string }) {
  return (
    <svg
      className={`absolute bottom-16 left-4 right-4 h-40 sm:bottom-20 sm:left-6 sm:right-6 sm:h-48 ${className ?? ""}`}
      viewBox="0 0 400 150"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="heroCurveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="50%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <filter id="heroCurveGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M 0 120 Q 50 110, 100 90 T 200 50 T 300 30 T 400 10"
        fill="none"
        stroke="url(#heroCurveGradient)"
        strokeWidth="3"
        filter="url(#heroCurveGlow)"
        className="hi-trajectory-draw"
      />
      {[
        { cx: 0, cy: 120, r: 6, fill: "#67E8F9" },
        { cx: 100, cy: 90, r: 5, fill: "#A78BFA" },
        { cx: 200, cy: 50, r: 5, fill: "#A78BFA" },
        { cx: 300, cy: 30, r: 5, fill: "#8B5CF6" },
        { cx: 400, cy: 10, r: 6, fill: "#8B5CF6" },
      ].map((node) => (
        <circle
          key={`${node.cx}-${node.cy}`}
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          fill={node.fill}
          className="animate-glow-pulse"
        />
      ))}
    </svg>
  );
}

type MetricCardProps = {
  label: string;
  value: string;
  sub?: string;
  className?: string;
  delay?: number;
  featured?: boolean;
  accent?: "high" | "default";
};

function MetricCard({
  label,
  value,
  sub,
  className = "",
  delay = 0,
  featured = false,
  accent,
}: MetricCardProps) {
  const isHighConfidence = accent === "high";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-xl border px-4 py-3 backdrop-blur-md ${
        featured
          ? "hi-glass-card border-violet-200/60 shadow-[0_12px_40px_rgba(124,58,237,0.18)]"
          : "border-white/70 bg-white/75 shadow-[0_8px_32px_rgba(124,58,237,0.12)]"
      } ${className}`}
    >
      <p className="text-[8px] font-bold uppercase tracking-[0.17em] text-[#8B7AAB] sm:text-[9px]">
        {label}
      </p>
      <p
        className={`mt-1 font-bold leading-tight tracking-[-0.03em] text-[#172033] ${
          featured ? "text-[16px] sm:text-[18px]" : "text-[13px] sm:text-[14px]"
        }`}
      >
        {value}
      </p>
      {sub ? (
        isHighConfidence ? (
          <div className="mt-1 flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-medium text-emerald-600">{sub}</span>
          </div>
        ) : (
          <p className="mt-0.5 text-[10px] font-medium text-[#64748B]">{sub}</p>
        )
      ) : null}
    </motion.div>
  );
}

type MiniMetricProps = {
  value: string;
  label: string;
  sub?: string;
  className?: string;
  delay?: number;
};

function MiniMetric({ value, label, sub, className = "", delay = 0 }: MiniMetricProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`text-center ${className}`}
    >
      <p className="text-[15px] font-bold text-[#172033] sm:text-[16px]">{value}</p>
      {sub ? <p className="text-[9px] font-medium text-[#64748B]">{sub}</p> : null}
      <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-[#8B7AAB]">{label}</p>
    </motion.div>
  );
}

function HeroVisual() {
  return (
    <div className="relative h-[min(440px,88vw)] w-full sm:h-[480px] lg:h-[560px]" aria-hidden>
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500/15 via-violet-400/8 to-cyan-400/15 blur-2xl" />

      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/45 bg-gradient-to-br from-white/75 via-[#F8F5FF]/55 to-[#F0FAF9]/45 p-4 shadow-[0_32px_80px_rgba(124,58,237,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md sm:p-6">
        <div className="pointer-events-none absolute top-8 right-8 h-32 w-32 rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-16 left-6 h-28 w-28 rounded-full bg-violet-400/28 blur-3xl" />

        <svg className="absolute inset-0 size-full opacity-[0.18]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="heroPanelGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(167, 139, 250, 0.35)"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroPanelGrid)" />
        </svg>

        <DNAHelix />
        <ProjectionSvg />
        <HormoscaleFloatingParticles count={8} />

        <MetricCard
          label="Projected Total Loss"
          value="31.2 lbs"
          sub="20.1% of initial weight"
          featured
          delay={0.5}
          className="absolute top-4 right-4 z-20 max-w-[152px] sm:top-5 sm:right-5"
        />
        <MetricCard
          label="Confidence Range"
          value="28.1 – 34.3 lbs"
          sub="High Confidence"
          accent="high"
          featured
          delay={0.6}
          className="absolute top-4 left-4 z-20 max-w-[148px] sm:top-5 sm:left-auto sm:right-[11.5rem]"
        />

        <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between gap-2 sm:bottom-5 sm:left-6 sm:right-6">
          <MiniMetric value="167.8 lbs" label="Current Weight" delay={0.7} />
          <MiniMetric value="1.2 lbs/week" label="Optimal Pace" sub="Weekly Avg Loss" delay={0.8} />
          <MiniMetric value="Week 4 of 12" label="Metabolic Shift" delay={0.9} />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F8F5FF] via-[#EDE9FE]/50 to-transparent pb-12 pt-8 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12">
      <HeroBackgroundLayers gridOpacity={0.03} />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 75% 45%, rgba(237,233,254,0.7) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 10% 40%, rgba(103,232,249,0.1) 0%, transparent 55%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1320px] gap-10 px-5 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-8 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200/90 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#6D28D9] shadow-sm backdrop-blur-sm sm:text-[11px]"
          >
            <Sparkles className="size-3.5 text-violet-500" strokeWidth={2} />
            Free GLP-1 Intelligence Tools
            <ArrowRight className="size-3.5 text-violet-500" />
          </motion.div>

          <h1 className="text-[40px] font-normal leading-[1.05] tracking-[-0.048em] text-[#111827] sm:text-[48px] lg:text-[56px] xl:text-[60px]">
            See the future
            <br />
            of{" "}
            <span className="font-[family-name:var(--font-instrument-serif)] text-[1.06em] italic text-[#6D28D9]">
              your progress.
            </span>
          </h1>

          <p className="mt-6 max-w-[480px] text-[16px] leading-[1.72] text-[#64748B] sm:text-[17px]">
            Advanced projection modeling, metabolic tracking, and clinical-grade insights — built to
            help you understand your long-term results.
          </p>

          <a
            href="#assessment"
            id="assessment"
            className="mt-8 inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 to-violet-700 px-8 py-3.5 text-[14px] font-semibold text-white shadow-xl shadow-violet-500/30 transition-all duration-300 hover:from-violet-700 hover:to-violet-800 hover:shadow-violet-500/40"
          >
            Start Free Assessment
            <ArrowRight className="size-4" />
          </a>

          <ul className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {trustItems.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-2 text-[13px] font-medium text-[#718096]">
                <TrustIcon Icon={Icon} />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="relative w-full lg:-mr-4"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}

function TrustIcon({ Icon }: { Icon: LucideIcon }) {
  return (
    <span className="flex size-7 items-center justify-center rounded-full bg-white/60 text-[#7C3AED] shadow-[0_0_16px_rgba(196,181,253,0.5)] backdrop-blur-sm">
      <Icon className="size-3.5" strokeWidth={1.75} />
    </span>
  );
}

export default function HormoscaleIntelligenceHero() {
  return <Hero />;
}

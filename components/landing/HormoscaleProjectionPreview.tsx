"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { motion } from "framer-motion";
import { useState } from "react";

const milestones = [
  { time: "Today", loss: "0 lbs", phase: "Start", x: 40, y: 168 },
  { time: "1 Month", loss: "-6 lbs", phase: "Early Response", x: 220, y: 138 },
  { time: "3 Months", loss: "-18 lbs", phase: "Metabolic Shift", x: 400, y: 108 },
  { time: "6 Months", loss: "-31 lbs", phase: "Stabilization", x: 580, y: 78 },
  { time: "12 Months", loss: "-40 lbs", phase: "Sustainable Phase", x: 760, y: 52 },
] as const;

const curvePath =
  "M 40 168 C 160 164, 220 128, 320 102 S 520 62, 680 50 S 800 42, 860 36";

function WaveGrid({ className }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 opacity-[0.12] ${className ?? ""}`}
      style={{
        backgroundImage:
          "linear-gradient(rgba(139, 92, 246, 0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.35) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
      aria-hidden
    />
  );
}

function ProjectionPreview() {
  const [unit, setUnit] = useState<"lbs" | "%">("lbs");

  return (
    <section className="relative overflow-hidden py-12 sm:py-14 lg:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 30%, rgba(237,233,254,0.65) 0%, transparent 60%), radial-gradient(ellipse 60% 45% at 80% 70%, rgba(191,255,239,0.35) 0%, transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.28em] text-[#7C3AED]/90">
            Your Projection Preview
          </p>
          <h2 className="mx-auto mt-4 max-w-[640px] text-center text-[28px] font-normal leading-[1.16] tracking-[-0.04em] text-[#111827] sm:text-[34px] lg:text-[38px]">
            Your journey, projected
            <br />
            with clinical intelligence.
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mt-8" delayMs={60}>
          <div className="hi-volumetric-panel relative overflow-hidden rounded-[28px] px-4 py-5 sm:px-6 sm:py-6">
            <WaveGrid />
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
              style={{
                background:
                  "radial-gradient(ellipse 90% 70% at 50% 55%, rgba(237,233,254,0.5) 0%, rgba(191,255,239,0.25) 45%, transparent 75%)",
              }}
            />

            <div className="relative mb-2 flex items-center justify-end">
              <div className="inline-flex rounded-full border border-white/60 bg-white/50 p-0.5 text-[10px] font-semibold shadow-[0_0_20px_rgba(237,233,254,0.6)] backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setUnit("lbs")}
                  className={`rounded-full px-3 py-1 uppercase tracking-[0.1em] transition-all duration-300 ${
                    unit === "lbs" ? "bg-[#6D28D9] text-white shadow-[0_0_16px_rgba(124,58,237,0.4)]" : "text-[#94A3B8]"
                  }`}
                >
                  lbs
                </button>
                <button
                  type="button"
                  onClick={() => setUnit("%")}
                  className={`rounded-full px-3 py-1 uppercase tracking-[0.1em] transition-all duration-300 ${
                    unit === "%" ? "bg-[#6D28D9] text-white shadow-[0_0_16px_rgba(124,58,237,0.4)]" : "text-[#94A3B8]"
                  }`}
                >
                  %
                </button>
              </div>
            </div>

            <div className="relative h-[168px] w-full sm:h-[180px]">
              <motion.div
                className="pointer-events-none absolute inset-x-[5%] bottom-[36%] top-[18%] rounded-[50%] blur-3xl"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(237,233,254,0.95) 0%, rgba(191,255,239,0.7) 45%, rgba(221,214,254,0.85) 100%)",
                }}
                animate={{ opacity: [0.7, 0.95, 0.7] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />

              <svg
                className="absolute inset-0 size-full overflow-visible"
                viewBox="0 0 900 200"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden
              >
                <defs>
                  <linearGradient id="projWaveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#14E3D6" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#EDE9FE" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="projCurve" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#14E3D6" />
                  </linearGradient>
                  <filter id="projEnergyBloom" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="6" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path d={`${curvePath} L 860 190 L 40 190 Z`} fill="url(#projWaveFill)" />
                <path
                  d={curvePath}
                  stroke="#A78BFA"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.25"
                  filter="url(#projEnergyBloom)"
                />
                <path
                  d={curvePath}
                  stroke="url(#projCurve)"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  className="hi-trajectory-draw hi-energy-glow"
                />
                {milestones.map((m) => (
                  <g key={m.time} className="hi-milestone-glow hi-node-mint-bloom">
                    <circle cx={m.x} cy={m.y} r="16" fill="rgba(237,233,254,0.9)" />
                    <circle cx={m.x} cy={m.y} r="8" fill="url(#projCurve)" opacity="0.9" />
                    <circle cx={m.x} cy={m.y} r="3" fill="#FFFFFF" />
                  </g>
                ))}
              </svg>

              <motion.div className="absolute inset-x-0 bottom-0 grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-5">
                {milestones.map((m, i) => (
                  <motion.div
                    key={m.time}
                    className="text-center"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
                  >
                    <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">
                      {m.time}
                    </p>
                    <p className="mt-1 text-[13px] font-bold tracking-[-0.02em] text-[#172033]">
                      {unit === "lbs" ? m.loss : m.loss.replace(" lbs", "%")}
                    </p>
                    <p className="mt-0.5 text-[9px] font-medium text-[#8B5CF6]">{m.phase}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <p className="relative mt-5 text-center text-[10px] leading-relaxed text-[#94A3B8]">
              Projections are estimates and may vary. Not a guarantee of results.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function HormoscaleProjectionPreview() {
  return <ProjectionPreview />;
}

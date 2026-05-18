"use client";

import { ArrowRight } from "lucide-react";
import { BiotechAmbientFields } from "./BiotechAmbientFields";
import { FadeIn } from "./FadeIn";
import { LandingAtmosphere } from "./LandingAtmosphere";
import { landingShellClass } from "./landingShell";

const cards = [
  {
    title: "Metabolic Health Assessment",
    body: "Deep analysis of your metabolic health and insulin sensitivity.",
    hue: "from-teal-400/35 to-cyan-300/25",
    ring: "ring-teal-400/25",
  },
  {
    title: "Biological Age Calculator",
    body: "Discover your true biological age and how to lower it.",
    hue: "from-violet-400/40 to-fuchsia-300/25",
    ring: "ring-violet-400/25",
  },
  {
    title: "Longevity Roadmap",
    body: "Personalized recommendations for longevity and vitality.",
    hue: "from-amber-400/45 to-orange-300/30",
    ring: "ring-amber-400/25",
  },
  {
    title: "Nutrition Optimizer",
    body: "AI-powered nutrition plan based on your biology.",
    hue: "from-emerald-400/35 to-teal-300/25",
    ring: "ring-emerald-400/25",
  },
] as const;

function HexIcon({ gradient, ring }: { gradient: string; ring: string }) {
  return (
    <div
      className={`grid size-[52px] place-items-center bg-gradient-to-br shadow-sm ${gradient} ring-1 ${ring}`}
      style={{
        clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
      }}
      aria-hidden
    >
      <span className="text-[13px] font-bold text-[#061F22]/45">+</span>
    </div>
  );
}

function MolecularFade() {
  return (
    <svg
      className="pointer-events-none absolute -right-[12%] top-1/2 h-[min(90vh,780px)] w-[min(70vw,520px)] -translate-y-1/2 opacity-[0.09] sm:-right-[8%]"
      viewBox="0 0 400 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <g stroke="#94a3b8" strokeWidth="0.8" opacity="0.6">
        <circle cx="120" cy="80" r="10" fill="#cbd5e1" fillOpacity="0.35" />
        <circle cx="220" cy="120" r="8" fill="#cbd5e1" fillOpacity="0.25" />
        <circle cx="280" cy="180" r="12" fill="#cbd5e1" fillOpacity="0.28" />
        <line x1="120" y1="80" x2="220" y2="120" />
        <line x1="220" y1="120" x2="280" y2="180" />
        <line x1="180" y1="200" x2="280" y2="180" />
        <circle cx="180" cy="200" r="9" fill="#cbd5e1" fillOpacity="0.2" />
        <line x1="100" y1="240" x2="180" y2="200" />
        <circle cx="100" cy="240" r="7" fill="#cbd5e1" fillOpacity="0.2" />
        <line x1="260" y1="280" x2="320" y2="340" />
        <circle cx="260" cy="280" r="11" fill="#cbd5e1" fillOpacity="0.22" />
        <circle cx="320" cy="340" r="8" fill="#cbd5e1" fillOpacity="0.22" />
        <line x1="280" y1="180" x2="260" y2="280" />
      </g>
    </svg>
  );
}

export function LandingTools() {
  return (
    <section
      id="tools"
      className="relative scroll-mt-24 overflow-hidden py-28 text-[#0B1220] sm:py-32 lg:py-40"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.97) 0%, #faf7ff 28%, #f3ecff 52%, #ecfdf7 78%, #fbf9ff 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#02070A]/35 via-[#031012]/12 to-transparent sm:h-44"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 opacity-[0.38]" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(148, 163, 184, 0.12) 0.5px, transparent 0.6px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            background:
              "radial-gradient(ellipse 100% 60% at 50% 0%, rgba(237,233,254,0.35), transparent 58%), radial-gradient(ellipse 70% 50% at 85% 40%, rgba(196,181,253,0.12), transparent 55%)",
          }}
        />
      </div>
      <LandingAtmosphere variant="hero" />
      <MolecularFade />
      <BiotechAmbientFields />

      <div className={`relative ${landingShellClass}`}>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-end lg:gap-20">
          <FadeIn>
            <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-[#00a89e]">Our tools</p>
            <h2 className="mt-5 max-w-[560px] text-[clamp(1.95rem,4.2vw,3.05rem)] font-semibold leading-[1.06] tracking-[-0.036em] text-[#020617]">
              Precision Tools for Every Aspect of Your Health
            </h2>
          </FadeIn>
          <FadeIn delay={0.06} className="max-w-lg lg:pb-1">
            <p className="text-[15px] leading-[1.84] text-[#64748B] sm:text-[16px]">
              Advanced assessments that analyze your biology, lifestyle, and environment to deliver
              actionable insights.
            </p>
            <a
              href="#tool-cards"
              className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-[#00a89e] transition hover:gap-3"
            >
              Explore all tools
              <ArrowRight className="size-4" />
            </a>
          </FadeIn>
        </div>

        <div id="tool-cards" className="mt-20 grid gap-8 sm:grid-cols-2 lg:mt-24 lg:gap-10">
          {cards.map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.05}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/70 bg-gradient-to-br from-white/92 via-[#FAFBFC]/95 to-[#f5f0ff]/88 p-7 shadow-[0_32px_88px_rgba(91,33,182,0.08),0_0_50px_rgba(0,214,201,0.06),0_1px_0_rgba(255,255,255,0.95)_inset] backdrop-blur-[12px] transition duration-500 ease-out hover:border-[#00D6C9]/35 hover:shadow-[0_40px_100px_rgba(0,168,158,0.12),0_0_72px_rgba(167,139,250,0.08)] sm:p-8">
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.14),transparent_72%)] opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_90%_70%_at_50%_100%,rgba(20,227,214,0.04),transparent_55%)] opacity-90"
                  aria-hidden
                />
                <div className="relative flex flex-col">
                <HexIcon gradient={c.hue} ring={c.ring} />
                <h3 className="mt-6 text-[18px] font-semibold tracking-[-0.018em] text-[#020617] group-hover:text-[#00a89e]">
                  {c.title}
                </h3>
                <p className="mt-3 flex-1 text-[14px] leading-[1.8] text-[#64748B]">{c.body}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-[#00a89e]">
                  Learn more
                  <ArrowRight className="size-4" />
                </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

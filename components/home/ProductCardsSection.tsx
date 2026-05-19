"use client";

import { FadeInView } from "@/components/motion/FadeInView";
import { MotionPressable } from "@/components/motion/MotionPressable";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  cardHoverTransition,
  cardRevealVariants,
  staggerContainer,
  VIEWPORT_ONCE,
} from "@/lib/motion-variants";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Leaf,
  Lock,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { DM_Sans } from "next/font/google";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

type ProductCard = {
  number: string;
  badgeLabel: string;
  BadgeIcon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  anchorId: string;
  calculatorHref?: string;
};

const products: ProductCard[] = [
  {
    number: "01",
    badgeLabel: "DATA-DRIVEN",
    BadgeIcon: Zap,
    title: "GLP-1 Weight Projection",
    subtitle: "Visualize your transformation",
    description:
      "AI models your weight loss trajectory based on your biology, dosage plan, and adherence factors.",
    image: "/images/product-projection.png",
    anchorId: "glp1-weight-projection",
    calculatorHref: "/calculator",
  },
  {
    number: "02",
    badgeLabel: "Clinical Insight",
    BadgeIcon: FlaskConical,
    title: "Plateau Risk Analysis",
    subtitle: "Stay ahead of metabolic stall",
    description:
      "Our algorithm analyzes key drivers to predict plateau risk and keep your progress on track.",
    image: "/images/product-plateau-risk.png",
    anchorId: "plateau-risk-analysis",
  },
  {
    number: "03",
    badgeLabel: "Bio-Optimized",
    BadgeIcon: Leaf,
    title: "Protein & Macro Planner",
    subtitle: "Personalize macros to your protocol",
    description:
      "Precision nutrition planning based on your lean mass, goals, and GLP-1 protocol phase.",
    image: "/images/product-nutrition.png",
    anchorId: "protein-macro-planner",
  },
];

const trustItems: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ShieldCheck,
    title: "Evidence-Based",
    description: "Grounded in STEP & SURMOUNT trials",
  },
  {
    icon: Lock,
    title: "Private & Secure",
    description: "Your data is encrypted and never shared",
  },
  {
    icon: FlaskConical,
    title: "Clinically Inspired",
    description: "Built by experts in obesity medicine & data science",
  },
  {
    icon: BadgeCheck,
    title: "Continuously Updated",
    description: "Our models learn and improve as new data emerges",
  },
];

/** Card 01 — parallax depth over projection video (mid layer, slower drift). */
const projectionVideoMidParticles: { left: number; top: number; delay: number; variant: "a" | "b" }[] = [
  { left: 14, top: 22, delay: 0, variant: "a" },
  { left: 32, top: 68, delay: 1.1, variant: "b" },
  { left: 48, top: 38, delay: 0.4, variant: "a" },
  { left: 62, top: 14, delay: 2.2, variant: "b" },
  { left: 76, top: 52, delay: 0.8, variant: "a" },
  { left: 22, top: 86, delay: 1.6, variant: "b" },
];

/** Card 01 — foreground micro-dots (slightly faster drift). */
const projectionVideoFgParticles: { left: number; top: number; delay: number; variant: "a" | "b" }[] = [
  { left: 8, top: 28, delay: 0.2, variant: "a" },
  { left: 42, top: 12, delay: 0.9, variant: "b" },
  { left: 58, top: 72, delay: 0.5, variant: "a" },
  { left: 88, top: 36, delay: 1.4, variant: "b" },
  { left: 26, top: 48, delay: 0.15, variant: "a" },
];

function ProjectionVideoMotionOverlay() {
  return (
    <div
      className="projection-video-overlay pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[24px]"
      aria-hidden
    >
      <div
        className="projection-parallax-haze pointer-events-none absolute -left-[18%] -right-[12%] top-[8%] bottom-[6%] rounded-[40%] bg-[radial-gradient(ellipse_at_58%_62%,rgba(124,58,237,0.14),transparent_68%)] blur-3xl mix-blend-soft-light"
        aria-hidden
      />
      <div
        className="projection-beam-glow pointer-events-none absolute bottom-[6%] right-[4%] z-[1] h-[48%] w-[56%] max-w-[200px] rounded-full bg-[radial-gradient(ellipse_at_40%_36%,rgba(147,112,219,0.55),rgba(196,181,253,0.12)_42%,transparent_72%)] blur-[1px] mix-blend-soft-light"
        aria-hidden
      />
      <div
        className="projection-chamber-bloom pointer-events-none absolute inset-x-[28%] top-[4%] bottom-[8%] z-[1] bg-[linear-gradient(180deg,transparent_0%,rgba(255,255,255,0.22)_42%,rgba(237,233,254,0.14)_55%,transparent_100%)] blur-3xl mix-blend-soft-light"
        aria-hidden
      />
      <div
        className="projection-trajectory-ribbon pointer-events-none absolute -left-[8%] top-[38%] z-[2] h-[42%] w-[72%] max-w-[320px] rounded-full bg-[linear-gradient(95deg,transparent_0%,rgba(255,255,255,0.12)_24%,rgba(221,214,254,0.55)_48%,rgba(196,181,253,0.22)_62%,transparent_100%)] blur-2xl mix-blend-soft-light"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-0 mix-blend-soft-light transition-opacity duration-700 group-hover/projectionVideoViz:opacity-[0.07] motion-reduce:opacity-0 motion-reduce:group-hover/projectionVideoViz:opacity-0"
        aria-hidden
      >
        <div className="absolute inset-0 rounded-[24px] bg-[radial-gradient(circle_at_70%_65%,rgba(124,58,237,0.35),transparent_62%)]" />
      </div>
      {projectionVideoMidParticles.map((p, i) => (
        <div
          key={`pm-${i}`}
          className="projection-parallax-dot projection-parallax-mid pointer-events-none absolute z-[3] size-[2.5px] rounded-full bg-[rgba(196,181,253,0.55)] shadow-[0_0_6px_rgba(124,58,237,0.35)]"
          style={{ left: `${p.left}%`, top: `${p.top}%`, animationDelay: `${p.delay}s` }}
        />
      ))}
      {projectionVideoFgParticles.map((p, i) => (
        <div
          key={`pf-${i}`}
          className="projection-parallax-dot projection-parallax-fg pointer-events-none absolute z-[4] size-[2px] rounded-full shadow-[0_0_5px_rgba(255,255,255,0.35)]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDelay: `${p.delay}s`,
            backgroundColor:
              p.variant === "a" ? "rgba(255,255,255,0.55)" : "rgba(165,243,252,0.45)",
          }}
        />
      ))}
    </div>
  );
}

/** Card 02 — micro markers; purple / cyan / white (shared particle drift keyframes). */
const stabilityMicroParticleSpecs: {
  left: number;
  top: number;
  variant: "a" | "b";
  delay: number;
  tone: "purple" | "cyan" | "white";
}[] = [
  { left: 12, top: 18, variant: "a", delay: 0, tone: "purple" },
  { left: 86, top: 22, variant: "b", delay: 0.35, tone: "cyan" },
  { left: 18, top: 78, variant: "b", delay: 0.7, tone: "white" },
  { left: 82, top: 74, variant: "a", delay: 0.2, tone: "purple" },
  { left: 48, top: 10, variant: "a", delay: 0.55, tone: "cyan" },
  { left: 52, top: 90, variant: "b", delay: 0.9, tone: "white" },
  { left: 8, top: 46, variant: "b", delay: 0.15, tone: "purple" },
  { left: 92, top: 52, variant: "a", delay: 0.45, tone: "cyan" },
  { left: 30, top: 36, variant: "a", delay: 1.2, tone: "white" },
  { left: 70, top: 30, variant: "b", delay: 0.65, tone: "purple" },
];

const stabilityParticleTone: Record<
  "purple" | "cyan" | "white",
  { bg: string; shadow: string }
> = {
  purple: {
    bg: "rgba(124,58,237,0.32)",
    shadow: "0 0 5px rgba(124,58,237,0.28)",
  },
  cyan: {
    bg: "rgba(165,243,252,0.28)",
    shadow: "0 0 5px rgba(34,211,238,0.22)",
  },
  white: {
    bg: "rgba(255,255,255,0.3)",
    shadow: "0 0 4px rgba(255,255,255,0.2)",
  },
};

function StabilityMotionOverlay() {
  return (
    <div
      className="stability-orbit-layer pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[24px] transition-transform duration-500 ease-out group-hover/stabilityViz:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover/stabilityViz:translate-y-0"
      aria-hidden
    >
      <div
        className="center-glow pointer-events-none absolute left-1/2 top-[48%] z-0 h-[34%] w-[46%] max-w-[152px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.2)_0%,rgba(196,181,253,0.08)_42%,transparent_74%)] blur-[1px] transition-[box-shadow,filter] duration-500 will-change-transform group-hover/stabilityViz:shadow-[0_0_40px_rgba(124,58,237,0.22)] motion-reduce:shadow-none motion-reduce:group-hover/stabilityViz:shadow-none"
        aria-hidden
      />

      <div
        className="orbit-ring orbit-ring-1 pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[64%] w-[82%] will-change-transform"
        aria-hidden
      >
        <div className="h-full w-full scale-y-[0.9]">
          <div className="relative h-full w-full rounded-full border border-dashed border-white/12 opacity-[0.3] shadow-[inset_0_0_18px_rgba(255,255,255,0.04)] blur-[0.35px] transition-opacity duration-500 ease-out group-hover/stabilityViz:opacity-[0.38] motion-reduce:transition-none" />
        </div>
      </div>
      <div
        className="orbit-ring orbit-ring-2 pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[52%] w-[72%] will-change-transform"
        aria-hidden
      >
        <div className="h-full w-full scale-y-[0.9]">
          <div className="relative h-full w-full rounded-full border border-white/10 opacity-[0.28] blur-[0.32px] transition-opacity duration-500 ease-out group-hover/stabilityViz:opacity-[0.36] motion-reduce:transition-none" />
        </div>
      </div>
      <div
        className="orbit-ring orbit-ring-3 pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[76%] w-[92%] will-change-transform"
        aria-hidden
      >
        <div className="h-full w-full scale-y-[0.9]">
          <div className="relative h-full w-full rounded-full border border-dashed border-white/10 opacity-[0.26] blur-[0.35px] transition-opacity duration-500 ease-out group-hover/stabilityViz:opacity-[0.34] motion-reduce:transition-none" />
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[3] overflow-hidden rounded-[24px] opacity-[0.42] transition-opacity duration-700 ease-out group-hover/stabilityViz:opacity-[0.52] motion-reduce:opacity-[0.42] motion-reduce:transition-none motion-reduce:group-hover/stabilityViz:opacity-[0.42]"
        aria-hidden
      >
        <div className="scan-shimmer pointer-events-none absolute -top-3 bottom-0 left-0 w-[55%] max-w-[220px] bg-[linear-gradient(105deg,transparent_0%,rgba(255,255,255,0.32)_40%,rgba(196,181,253,0.18)_52%,transparent_100%)] mix-blend-soft-light opacity-90" />
      </div>

      {stabilityMicroParticleSpecs.map((p, i) => {
        const colors = stabilityParticleTone[p.tone];
        return (
          <div
            key={i}
            className={`biotech-particle pointer-events-none absolute z-[4] size-[2px] rounded-full ${p.variant === "a" ? "biotech-particle--a" : "biotech-particle--b"}`}
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              animationDelay: `${p.delay}s`,
              backgroundColor: colors.bg,
              boxShadow: colors.shadow,
            }}
            aria-hidden
          />
        );
      })}
    </div>
  );
}

/** Card 03 — slow nutrient circulation accents (nutrientDrift). */
const proteinNutrientParticleSpecs: {
  left: number;
  top: number;
  delay: number;
  tone: "violet" | "emerald" | "amber" | "cyan";
}[] = [
  { left: 24, top: 30, delay: 0, tone: "violet" },
  { left: 72, top: 64, delay: 1.2, tone: "emerald" },
  { left: 54, top: 20, delay: 0.45, tone: "amber" },
  { left: 16, top: 72, delay: 0.85, tone: "cyan" },
  { left: 44, top: 56, delay: 1.65, tone: "violet" },
];

const proteinNutrientTone: Record<
  "violet" | "emerald" | "amber" | "cyan",
  { bg: string; shadow: string }
> = {
  violet: {
    bg: "rgba(124,58,237,0.42)",
    shadow: "0 0 6px rgba(124,58,237,0.35)",
  },
  emerald: {
    bg: "rgba(16,185,129,0.38)",
    shadow: "0 0 6px rgba(16,185,129,0.28)",
  },
  amber: {
    bg: "rgba(245,158,11,0.4)",
    shadow: "0 0 6px rgba(245,158,11,0.28)",
  },
  cyan: {
    bg: "rgba(34,211,238,0.36)",
    shadow: "0 0 6px rgba(34,211,238,0.26)",
  },
};

/** Shared product image / video frame — 16:9, clinical glass rim. */
const productImageFrameClass =
  "relative mt-9 aspect-[16/9] w-full min-h-0 shrink-0 overflow-hidden rounded-[24px] border border-[rgba(139,92,246,0.1)] bg-[#FFFFFF] shadow-[0_8px_36px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.88),inset_0_0_0_1px_rgba(255,255,255,0.4)]";

const productImageFrameSupportClass =
  "relative mt-5 aspect-[16/9] w-full min-h-[220px] shrink-0 overflow-hidden rounded-[24px] border border-[rgba(139,92,246,0.1)] bg-[#FFFFFF] shadow-[0_8px_36px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.88),inset_0_0_0_1px_rgba(255,255,255,0.4)] sm:mt-6 sm:min-h-[260px] lg:min-h-[280px]";

/** Mobile/tablet carousel slide — equal image frame; restores featured sizing on lg+. */
const productImageFrameCarouselClass =
  "relative mt-5 aspect-[16/9] w-full min-h-[260px] shrink-0 overflow-hidden rounded-[24px] border border-[rgba(139,92,246,0.1)] bg-[#FFFFFF] shadow-[0_8px_36px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.88),inset_0_0_0_1px_rgba(255,255,255,0.4)] sm:mt-6 lg:mt-9 lg:min-h-0";

const productImageFrameHorizontalClass =
  "relative h-full w-full min-h-[260px] overflow-hidden rounded-[26px] border border-[rgba(139,92,246,0.10)] bg-[#FFFFFF] shadow-[0_8px_36px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.88),inset_0_0_0_1px_rgba(255,255,255,0.4)] lg:min-h-[420px]";

const productImageClass = "rounded-[24px] object-cover object-center";

function ProductCardVisual({
  src,
  alt,
  animationType = "none",
  frameVariant = "featured",
}: {
  src: string;
  alt: string;
  animationType?: "projectionVideo" | "stability" | "protein" | "none";
  frameVariant?: "featured" | "support" | "horizontal" | "carousel";
}) {
  const innerShell =
    frameVariant === "horizontal"
      ? "relative h-full w-full min-h-0 min-w-0 overflow-hidden rounded-[26px]"
      : "relative h-full w-full min-h-0 min-w-0 overflow-hidden rounded-[24px]";

  const imageClassName = `z-0 block h-full w-full ${productImageClass}`;

  const isProjectionVideo = animationType === "projectionVideo";
  const isStability = animationType === "stability";
  const isProtein = animationType === "protein";
  const innerClassName = [
    innerShell,
    isProtein ? "group/proteinViz" : "",
    isProjectionVideo ? "group/projectionVideoViz" : "",
    isStability ? "group/stabilityViz" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const floatWrapClass = isProjectionVideo
    ? "biotech-projection-float relative z-0 h-full w-full min-h-0 min-w-0"
    : isStability
      ? "biotech-stability-float relative z-0 h-full w-full min-h-0 min-w-0"
      : "relative z-0 h-full w-full min-h-0 min-w-0";

  const scaleWrapClass = isProjectionVideo
    ? "relative h-full w-full min-h-0 min-w-0 origin-center transition-transform duration-700 ease-out group-hover/projectionVideoViz:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover/projectionVideoViz:scale-100"
    : isStability
      ? "relative h-full w-full min-h-0 min-w-0 origin-center transition-transform duration-500 ease-out group-hover/stabilityViz:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover/stabilityViz:scale-100"
      : "relative h-full w-full min-h-0 min-w-0";

  const proteinMediaClass =
    "protein-visual-media relative z-0 h-full w-full min-h-0 min-w-0 origin-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/proteinViz:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover/proteinViz:scale-100";

  const frameClass =
    frameVariant === "horizontal"
      ? productImageFrameHorizontalClass
      : frameVariant === "support"
        ? productImageFrameSupportClass
        : frameVariant === "carousel"
          ? productImageFrameCarouselClass
          : productImageFrameClass;

  return (
    <div className={frameClass}>
      <div className={innerClassName}>
        {isProtein ? (
          <div className={proteinMediaClass}>
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none"
              aria-label={alt}
            >
              <source src="/videos/macro-reactor-core.mp4" type="video/mp4" />
            </video>
          </div>
        ) : (
          <div className={floatWrapClass}>
            <div className={scaleWrapClass}>
              {isProjectionVideo ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="absolute inset-0 h-full w-full object-cover"
                  aria-label={alt}
                >
                  <source src="/videos/glp1-projection-loop.mp4" type="video/mp4" />
                </video>
              ) : isStability ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none"
                  aria-label={alt}
                >
                  <source src="/videos/plateau-risk-core.mp4" type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className={imageClassName}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  priority={false}
                />
              )}
            </div>
          </div>
        )}

        {isProtein ? (
          <div className="protein-orbit-layer pointer-events-none absolute inset-0 z-[1] transition-transform duration-500 ease-out group-hover/proteinViz:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover/proteinViz:translate-y-0">
            <div
              className="center-glow pointer-events-none absolute left-1/2 top-[48%] z-0 h-[38%] w-[50%] max-w-[168px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.32)_0%,rgba(196,181,253,0.12)_38%,transparent_72%)] blur-[1px] transition-[box-shadow,filter] duration-500 will-change-transform group-hover/proteinViz:shadow-[0_0_52px_rgba(124,58,237,0.35)] motion-reduce:shadow-none motion-reduce:group-hover/proteinViz:shadow-none"
              aria-hidden
            />

            <div
              className="orbit-ring orbit-ring-1 pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[64%] w-[82%] will-change-transform"
              aria-hidden
            >
              <div className="relative h-full w-full rounded-full border border-dashed border-[rgba(124,58,237,0.26)] opacity-[0.24] transition-opacity duration-300 group-hover/proteinViz:opacity-[0.32]" />
              <div className="absolute left-1/2 top-0 z-[1] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c3aed] shadow-[0_0_10px_rgba(124,58,237,0.95),0_0_18px_rgba(167,139,250,0.45)]" />
            </div>
            <div
              className="orbit-ring orbit-ring-2 pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[52%] w-[72%] will-change-transform"
              aria-hidden
            >
              <div className="relative h-full w-full rounded-full border border-[rgba(124,58,237,0.22)] opacity-[0.2] transition-opacity duration-300 group-hover/proteinViz:opacity-[0.3]" />
              <div className="absolute left-1/2 top-0 z-[1] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#10b981] shadow-[0_0_10px_rgba(16,185,129,0.85),0_0_16px_rgba(52,211,153,0.4)]" />
            </div>
            <div
              className="orbit-ring orbit-ring-3 pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[76%] w-[92%] will-change-transform"
              aria-hidden
            >
              <div className="relative h-full w-full rounded-full border border-dashed border-[rgba(124,58,237,0.2)] opacity-[0.2] transition-opacity duration-300 group-hover/proteinViz:opacity-[0.28]" />
              <div className="absolute left-1/2 top-0 z-[1] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f59e0b] shadow-[0_0_10px_rgba(245,158,11,0.9),0_0_18px_rgba(251,191,36,0.45)]" />
            </div>

            <div
              className="pointer-events-none absolute inset-0 z-[3] overflow-hidden rounded-[24px]"
              aria-hidden
            >
              <div className="scan-shimmer pointer-events-none absolute -top-3 bottom-0 left-0 w-[55%] max-w-[220px] bg-[linear-gradient(105deg,transparent_0%,rgba(255,255,255,0.42)_42%,rgba(196,181,253,0.28)_52%,transparent_100%)] mix-blend-soft-light opacity-90" />
            </div>

            {proteinNutrientParticleSpecs.map((n, i) => {
              const col = proteinNutrientTone[n.tone];
              return (
                <div
                  key={`nut-${i}`}
                  className="nutrient-particle pointer-events-none absolute z-[4] size-[2px] rounded-full"
                  style={{
                    left: `${n.left}%`,
                    top: `${n.top}%`,
                    animationDelay: `${n.delay}s`,
                    backgroundColor: col.bg,
                    boxShadow: col.shadow,
                  }}
                  aria-hidden
                />
              );
            })}
          </div>
        ) : null}
        {isProjectionVideo ? <ProjectionVideoMotionOverlay /> : null}
        {isStability ? <StabilityMotionOverlay /> : null}
      </div>
    </div>
  );
}

const glassProductCard =
  "relative overflow-hidden rounded-[32px] border border-[rgba(139,92,246,0.12)] bg-[rgba(255,255,255,0.78)] shadow-[0_10px_40px_rgba(124,58,237,0.08),0_28px_72px_rgba(91,33,182,0.04),0_2px_10px_rgba(255,255,255,0.8)_inset] backdrop-blur-[18px] backdrop-saturate-[120%] transition-all duration-[350ms] ease-out motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 hover:-translate-y-[6px] hover:border-[rgba(139,92,246,0.18)] hover:shadow-[0_14px_48px_rgba(124,58,237,0.1),0_36px_88px_rgba(91,33,182,0.06),0_2px_10px_rgba(255,255,255,0.88)_inset]";

const glassHorizontalCard =
  "relative overflow-hidden rounded-[32px] border border-[rgba(139,92,246,0.10)] bg-white/86 shadow-[0_24px_70px_rgba(91,33,182,0.08)] backdrop-blur-sm transition-all duration-[350ms] ease-out motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 hover:-translate-y-[6px] hover:border-[rgba(139,92,246,0.16)] hover:shadow-[0_28px_80px_rgba(91,33,182,0.10)]";

const glassFeatured = glassProductCard;

function FeaturedToolkitCard({
  card,
  carouselSlide = false,
}: {
  card: ProductCard;
  carouselSlide?: boolean;
}) {
  const BadgeIcon = card.BadgeIcon;
  return (
    <article
      id={card.anchorId}
      className={`group/feat relative scroll-mt-28 ${carouselSlide ? "h-full min-h-[552px] sm:min-h-[620px] lg:min-h-0" : ""}`}
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-[38px] bg-[radial-gradient(ellipse_at_50%_85%,rgba(255,247,250,0.45),rgba(255,236,240,0.08),transparent_62%)] blur-2xl"
        aria-hidden
      />
      <div className={`${glassFeatured} relative z-0 ${carouselSlide ? "h-full" : ""}`}>
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.55)_0%,transparent_48%)] opacity-70"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 z-0 h-[min(40vw,320px)] w-[min(40vw,320px)] rounded-full bg-[radial-gradient(circle,rgba(100,116,139,0.06),transparent_68%)] blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-10 top-1/3 h-48 w-32 rotate-[-12deg] rounded-2xl border border-white/50 bg-white/30 shadow-[0_6px_24px_rgba(15,23,42,0.04)] backdrop-blur-md bi-toolkit-chip opacity-[0.22]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[18%] right-[12%] h-14 w-24 rotate-[10deg] rounded-2xl border border-white/45 bg-white/25 shadow-sm backdrop-blur-sm bi-toolkit-chip opacity-[0.2]"
          style={{ animationDelay: "2.5s" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-[20%] top-[14%] h-9 w-14 rotate-[6deg] rounded-xl border border-white/40 bg-white/22 backdrop-blur-sm bi-toolkit-chip opacity-[0.18]"
          style={{ animationDelay: "4s" }}
          aria-hidden
        />

        <div
          className={`relative flex flex-col lg:min-h-[560px] lg:max-h-[640px] lg:flex-row lg:items-stretch ${
            carouselSlide ? "h-full min-h-[552px] sm:min-h-[620px] lg:min-h-0" : ""
          }`}
        >
          <div className="relative w-full lg:w-[58%] lg:flex-shrink-0 lg:self-stretch">
            <div
              className="pointer-events-none absolute inset-x-3 inset-y-3 rounded-[24px] bg-[radial-gradient(ellipse_at_50%_55%,rgba(255,247,250,0.35),rgba(255,236,240,0.06),transparent_62%)] opacity-80 blur-md lg:inset-5"
              aria-hidden
            />
            <div className="relative flex w-full min-h-[260px] justify-center p-3 sm:p-4 lg:min-h-0 lg:flex-1 lg:items-center lg:justify-center lg:self-stretch lg:p-6">
              <ProductCardVisual
                src={card.image}
                alt={card.title}
                animationType="projectionVideo"
                frameVariant={carouselSlide ? "carousel" : "featured"}
              />
            </div>
          </div>

          <div
            className={`flex flex-1 flex-col justify-center border-t border-slate-200/70 lg:w-[42%] lg:border-l lg:border-t-0 lg:px-10 lg:py-12 ${
              carouselSlide
                ? "px-5 pb-7 pt-5 sm:px-8 sm:pb-10 sm:pt-8"
                : "px-6 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-11"
            }`}
          >
            <div className="flex min-h-[36px] items-center justify-between gap-3">
              <span className="inline-flex h-9 max-w-[min(100%,280px)] items-center gap-2 rounded-full border border-[rgba(124,58,237,0.14)] bg-[rgba(124,58,237,0.06)] px-3.5 text-[11px] font-bold uppercase tracking-[0.26em] text-[#6D28D9] sm:text-xs">
                <BadgeIcon className="size-4 shrink-0" strokeWidth={2} aria-hidden />
                <span className="truncate">{card.badgeLabel}</span>
              </span>
              <span className="shrink-0 text-xl font-bold tabular-nums text-[#94A3B8]">{card.number}</span>
            </div>
            <h3 className="mt-6 text-2xl font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-[#0B1026] sm:text-3xl lg:text-[1.65rem] lg:leading-[1.12]">
              {card.title}
            </h3>
            <p className="mt-2.5 text-base font-medium leading-[1.4] text-[#5F6B82] sm:text-lg">{card.subtitle}</p>
            <p className="mt-6 max-w-[48ch] text-[15.5px] font-medium leading-[1.7] text-[#4B5872] sm:text-[16px] lg:text-[17px] lg:leading-[1.72]">
              {card.description}
            </p>
            <div className="mt-8 flex-1 lg:mt-10" aria-hidden />
            <MotionPressable
              href={card.calculatorHref ?? `#${card.anchorId}`}
              className="group inline-flex h-14 w-full shrink-0 items-center justify-center gap-2 rounded-2xl border border-[rgba(124,58,237,0.10)] bg-[rgba(124,58,237,0.08)] text-base font-bold tracking-[-0.01em] text-[#4C1D95] shadow-none transition-all duration-300 ease-out hover:bg-[rgba(124,58,237,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(124,58,237,0.28)]"
            >
              Launch Calculator
              <ArrowRight
                className="size-5 text-[#4C1D95] transition-transform duration-300 ease-out group-hover:translate-x-[4px]"
                strokeWidth={2}
                aria-hidden
              />
            </MotionPressable>
          </div>
        </div>
      </div>
    </article>
  );
}

function HorizontalToolkitCard({
  card,
  index,
  imagePosition,
  carouselSlide = false,
}: {
  card: ProductCard;
  index: number;
  imagePosition: "left" | "right";
  carouselSlide?: boolean;
}) {
  const BadgeIcon = card.BadgeIcon;
  const animationType: "projectionVideo" | "stability" | "protein" | "none" =
    index === 1 ? "stability" : index === 2 ? "protein" : "none";

  const contentPanel = (
    <div
      className={`flex flex-1 flex-col justify-center p-5 sm:p-8 lg:p-10 ${
        imagePosition === "right"
          ? "order-2 border-t border-slate-200/70 lg:order-1 lg:border-t-0 lg:border-r"
          : "order-2 border-t border-slate-200/70 lg:order-2 lg:border-l lg:border-t-0"
      }`}
    >
      <div className="flex min-h-[36px] items-center justify-between gap-3">
        <span className="inline-flex h-9 max-w-[min(100%,280px)] items-center gap-2 rounded-full border border-[rgba(124,58,237,0.14)] bg-[rgba(124,58,237,0.06)] px-3.5 text-[11px] font-bold uppercase tracking-[0.26em] text-[#6D28D9] sm:text-xs">
          <BadgeIcon className="size-4 shrink-0" strokeWidth={2} aria-hidden />
          <span className="truncate">{card.badgeLabel}</span>
        </span>
        <span className="shrink-0 text-xl font-bold tabular-nums text-[#94A3B8]">{card.number}</span>
      </div>
      <h3 className="mt-6 text-2xl font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-[#0B1026] sm:text-3xl lg:text-[1.65rem] lg:leading-[1.12]">
        {card.title}
      </h3>
      <p className="mt-2.5 text-base font-medium leading-[1.4] text-[#5F6B82] sm:text-lg">{card.subtitle}</p>
      <p className="mt-6 max-w-[48ch] text-[15.5px] font-medium leading-[1.7] text-[#4B5872] sm:text-[16px] lg:text-[17px] lg:leading-[1.72]">
        {card.description}
      </p>
      <div className="mt-8 flex-1 lg:mt-10" aria-hidden />
      <MotionPressable
        href={card.calculatorHref ?? `#${card.anchorId}`}
        className="group inline-flex h-14 w-full shrink-0 items-center justify-center gap-2 rounded-2xl border border-[rgba(124,58,237,0.10)] bg-[rgba(124,58,237,0.08)] text-base font-bold tracking-[-0.01em] text-[#4C1D95] shadow-none transition-all duration-300 ease-out hover:bg-[rgba(124,58,237,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(124,58,237,0.28)]"
      >
        Launch Calculator
        <ArrowRight
          className="size-5 text-[#4C1D95] transition-transform duration-300 ease-out group-hover:translate-x-[4px]"
          strokeWidth={2}
          aria-hidden
        />
      </MotionPressable>
    </div>
  );

  const visualPanel = (
    <div
      className={`relative order-1 flex min-h-[260px] w-full shrink-0 items-center justify-center self-stretch p-3 sm:p-4 lg:min-h-[420px] lg:p-6 ${
        imagePosition === "right" ? "lg:order-2" : "lg:order-1"
      }`}
    >
      <ProductCardVisual
        src={card.image}
        alt={card.title}
        animationType={animationType}
        frameVariant="horizontal"
      />
    </div>
  );

  return (
    <article
      id={card.anchorId}
      className={`relative w-full scroll-mt-28 ${carouselSlide ? "h-full min-h-[552px] sm:min-h-[620px] lg:min-h-0" : ""}`}
    >
      <div className={`${glassHorizontalCard} relative z-0 ${carouselSlide ? "h-full" : ""}`}>
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.55)_0%,transparent_48%)] opacity-70"
          aria-hidden
        />
        <div
          className={`relative lg:min-h-[560px] lg:max-h-[640px] lg:items-stretch ${
            carouselSlide
              ? "flex h-full min-h-[552px] flex-col sm:min-h-[620px] lg:min-h-0 lg:grid"
              : "grid grid-cols-1"
          } ${
            imagePosition === "right"
              ? "lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)]"
              : "lg:grid-cols-[minmax(0,0.52fr)_minmax(0,0.48fr)]"
          }`}
        >
          {contentPanel}
          {visualPanel}
        </div>
      </div>
    </article>
  );
}

const SLIDE_COUNT = 3;

const carouselArrowClass =
  "grid size-12 shrink-0 place-items-center rounded-full border border-[#E9D5FF] bg-white/90 text-[#5B21B6] shadow-[0_4px_16px_rgba(15,23,42,0.06)] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgba(124,58,237,0.28)]";

function ProductCardsCarousel({
  featured,
  supportA,
  supportB,
}: {
  featured: ProductCard;
  supportA: ProductCard;
  supportB: ProductCard;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const shouldReduceMotion = useReducedMotion();
  const cardVariants = useMemo(
    () => cardRevealVariants(shouldReduceMotion),
    [shouldReduceMotion],
  );

  const updateActiveIndex = useCallback(() => {
    const container = scrollRef.current;
    if (!container || window.innerWidth >= 1024) return;

    const center = container.scrollLeft + container.clientWidth / 2;
    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(center - slideCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closest = index;
      }
    });

    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    updateActiveIndex();
    container.addEventListener("scroll", updateActiveIndex, { passive: true });
    window.addEventListener("resize", updateActiveIndex);

    return () => {
      container.removeEventListener("scroll", updateActiveIndex);
      window.removeEventListener("resize", updateActiveIndex);
    };
  }, [updateActiveIndex]);

  const scrollToIndex = useCallback((index: number) => {
    const normalized = ((index % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT;
    slideRefs.current[normalized]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveIndex(normalized);
  }, []);

  useEffect(() => {
    const toolAnchorIds = [featured.anchorId, supportA.anchorId, supportB.anchorId];

    const syncCarouselFromHash = () => {
      if (window.innerWidth >= 1024) return;
      const id = window.location.hash.slice(1);
      const index = toolAnchorIds.indexOf(id);
      if (index === -1) return;
      scrollToIndex(index);
    };

    syncCarouselFromHash();
    window.addEventListener("hashchange", syncCarouselFromHash);
    return () => window.removeEventListener("hashchange", syncCarouselFromHash);
  }, [scrollToIndex, featured.anchorId, supportA.anchorId, supportB.anchorId]);

  const goToPrevious = () => scrollToIndex(activeIndex - 1);
  const goToNext = () => scrollToIndex(activeIndex + 1);

  const slides = [
    {
      key: featured.anchorId,
      content: <FeaturedToolkitCard card={featured} carouselSlide />,
    },
    {
      key: supportA.anchorId,
      content: <HorizontalToolkitCard card={supportA} index={1} imagePosition="right" carouselSlide />,
    },
    {
      key: supportB.anchorId,
      content: <HorizontalToolkitCard card={supportB} index={2} imagePosition="left" carouselSlide />,
    },
  ];

  return (
    <div className="relative -mx-5 md:-mx-8 lg:mx-0">
      <motion.div
        ref={scrollRef}
        className="flex snap-x snap-mandatory scroll-smooth gap-3.5 overflow-x-auto overscroll-x-contain px-[6vw] pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-5 sm:px-[14vw] md:px-[18vw] lg:flex-col lg:gap-14 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        {slides.map(({ key, content }, index) => (
          <div
            key={key}
            ref={(node) => {
              slideRefs.current[index] = node;
            }}
            className="w-[84vw] shrink-0 snap-center sm:w-[72vw] md:w-[64vw] lg:w-full lg:shrink"
          >
            <motion.div
              className="h-full min-h-[552px] rounded-[32px] shadow-[0_28px_80px_rgba(91,33,182,0.12)] sm:min-h-[620px] lg:min-h-0 lg:shadow-none"
              variants={cardVariants}
              whileHover={
                isDesktop && !shouldReduceMotion
                  ? { y: -4, scale: 1.005 }
                  : undefined
              }
              transition={cardHoverTransition}
            >
              {content}
            </motion.div>
          </div>
        ))}
      </motion.div>

      <div className="mt-5 flex items-center justify-center gap-4 sm:mt-8 sm:gap-5 lg:hidden">
        <button
          type="button"
          aria-label="Previous product card"
          onClick={goToPrevious}
          className={carouselArrowClass}
        >
          <ChevronLeft className="size-5" strokeWidth={2} aria-hidden />
        </button>

        <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Product cards">
          {slides.map(({ key }, index) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-label={`Go to product card ${index + 1}`}
              onClick={() => scrollToIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-7 bg-[#5B21B6]"
                  : "w-2 bg-[rgba(139,92,246,0.22)]"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Next product card"
          onClick={goToNext}
          className={carouselArrowClass}
        >
          <ChevronRight className="size-5" strokeWidth={2} aria-hidden />
        </button>
      </div>
    </div>
  );
}

export default function ProductCardsSection() {
  const [featured, supportA, supportB] = products;

  return (
    <section
      id="tools"
      className={`${dmSans.className} bi-toolkit-section relative isolate overflow-hidden scroll-mt-[88px] border-t border-[rgba(15,23,42,0.06)] bg-[#FFF8FB] px-5 py-14 sm:px-6 md:px-8 md:py-16 lg:px-10 lg:pb-20 lg:pt-16`}
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,241,246,0.92),transparent_34%),radial-gradient(circle_at_82%_30%,rgba(255,248,251,0.88),transparent_38%),radial-gradient(circle_at_50%_78%,rgba(253,242,248,0.85),transparent_42%),linear-gradient(180deg,#FFFFFF_0%,#FFF8FB_38%,#FFF4F8_72%,#FFFFFF_100%)]" />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 88% 62% at 50% 62%, rgba(255,241,246,0.55), transparent 68%), radial-gradient(ellipse 72% 48% at 22% 88%, rgba(255,244,248,0.42), transparent 62%), radial-gradient(ellipse 90% 45% at 50% 88%, rgba(255,192,203,0.10), transparent 68%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 z-[2] h-20 bg-gradient-to-b from-white to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-b from-transparent to-white" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <ProductCardsCarousel featured={featured} supportA={supportA} supportB={supportB} />

        <FadeInView y={18}>
        <div
          className="relative mt-6 rounded-2xl border border-[rgba(139,92,246,0.12)] bg-[rgba(255,255,255,0.76)] py-5 shadow-[0_10px_40px_rgba(124,58,237,0.07),0_2px_10px_rgba(255,255,255,0.75)_inset] backdrop-blur-[18px] sm:mt-12 sm:py-7 md:mt-14 md:py-8 lg:mt-16 lg:py-9"
          aria-label="Trust and quality indicators"
        >
          <div className="mx-auto flex max-w-[1080px] flex-col divide-y divide-slate-200/70 md:flex-row md:divide-x md:divide-y-0 md:px-2 lg:px-3">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex flex-1 items-start gap-2.5 px-3 py-4 transition-colors duration-300 ease-out first:pt-0 last:pb-0 hover:bg-slate-50/60 sm:gap-3 sm:px-4 sm:py-5 md:px-4 md:py-0 md:first:pl-0 md:last:pr-0"
                >
                  <div
                    className="grid size-12 shrink-0 place-items-center rounded-2xl border border-slate-200/70 bg-[rgba(255,255,255,0.75)] text-[#5B21B6] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition-[box-shadow,background-color] duration-300 group-hover:border-[rgba(124,58,237,0.12)] group-hover:bg-[rgba(124,58,237,0.05)]"
                    aria-hidden
                  >
                    <Icon className="size-6" strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-[15px] font-bold leading-snug text-[#0B1026] sm:text-base">{item.title}</p>
                    <p className="mt-1.5 text-[13px] font-medium leading-[1.48] text-[#59657A] sm:text-sm sm:leading-[1.5] md:text-[15px] md:leading-[1.52]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </FadeInView>
      </div>
    </section>
  );
}

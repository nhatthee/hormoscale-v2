"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { HormoscaleFloatingParticles } from "@/components/landing/HormoscaleFloatingParticles";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function FinalCTA() {
  return (
    <section className="relative py-12 sm:py-14 lg:py-16">
      <div
        className="pointer-events-none absolute inset-x-0 -top-16 h-32 opacity-70"
        aria-hidden
        style={{
          background: "linear-gradient(180deg, rgba(237,233,254,0.5) 0%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[32px] border border-[#7C3AED]/25 bg-[linear-gradient(128deg,#2E1065_0%,#4C1D95_30%,#5B21B6_55%,#6D28D9_82%,#7C3AED_100%)] shadow-[0_28px_72px_rgba(46,16,101,0.45),0_0_80px_rgba(124,58,237,0.25)] lg:grid lg:min-h-[280px] lg:grid-cols-[1.05fr_0.95fr]">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
              style={{
                background:
                  "radial-gradient(ellipse 100% 90% at 100% 35%, rgba(196,181,253,0.45) 0%, transparent 50%), radial-gradient(ellipse 80% 70% at 0% 55%, rgba(20,227,214,0.15) 0%, transparent 50%)",
              }}
            />

            <div className="relative z-10 px-6 py-10 sm:px-9 sm:py-11 lg:flex lg:flex-col lg:justify-center lg:px-11 lg:py-12">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#DDD6FE]">
                Your Journey Is Unique
              </p>
              <h2 className="mt-4 text-[30px] font-normal leading-[1.1] tracking-[-0.04em] text-white sm:text-[36px] lg:text-[38px]">
                Your insights
                <br />
                should be too.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-[#E9D5FF]/95">
                Start your free assessment and unlock your personalized GLP-1 intelligence.
              </p>
              <a
                href="#assessment"
                className="mt-7 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-[#5B21B6] shadow-[0_12px_40px_rgba(0,0,0,0.2)] transition-all duration-300 hover:bg-[#FAF5FF]"
              >
                Start Free Assessment
                <ArrowRight className="size-4" />
              </a>
              <p className="mt-3 text-[12px] font-medium text-[#C4B5FD]">
                Takes 2 minutes · No credit card required
              </p>
            </div>

            <div className="relative min-h-[220px] overflow-hidden lg:min-h-0">
              <CtaMolecularOrb />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function CtaMolecularOrb() {
  return (
    <div className="relative flex h-full min-h-[220px] items-center justify-center lg:min-h-full" aria-hidden>
      <div className="hi-orb-pulse absolute left-1/2 top-1/2 size-[min(130%,380px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,181,253,0.65)_0%,rgba(124,58,237,0.35)_30%,transparent_65%)] blur-[100px]" />
      <HormoscaleFloatingParticles count={12} className="opacity-70" />
      <motion.svg
        className="relative size-[min(72vw,240px)] max-w-[280px] drop-shadow-[0_0_100px_rgba(167,139,250,0.65)] lg:size-[270px]"
        viewBox="0 0 240 240"
        fill="none"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="120" cy="108" r="64" fill="url(#ctaOrbOuter)" opacity="0.45" />
        <circle cx="120" cy="108" r="50" fill="url(#ctaOrbCore)" />
        <circle cx="72" cy="138" r="22" fill="#C4B5FD" opacity="0.95" />
        <circle cx="168" cy="128" r="26" fill="#14E3D6" opacity="0.85" />
        <circle cx="98" cy="172" r="15" fill="#A78BFA" opacity="0.9" />
        <circle cx="148" cy="168" r="17" fill="#EDE9FE" opacity="0.95" />
        <circle cx="120" cy="54" r="13" fill="#FFFFFF" opacity="0.9" />
        <line x1="120" y1="108" x2="72" y2="138" stroke="#F3E8FF" strokeWidth="1.5" opacity="0.85" />
        <line x1="120" y1="108" x2="168" y2="128" stroke="#BFFFEF" strokeWidth="1.5" opacity="0.85" />
        <defs>
          <radialGradient id="ctaOrbOuter" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#EDE9FE" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ctaOrbCore" cx="38%" cy="32%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#E9D5FF" />
            <stop offset="100%" stopColor="#6D28D9" />
          </radialGradient>
        </defs>
      </motion.svg>
    </div>
  );
}

export default function HormoscaleFinalCTA() {
  return <FinalCTA />;
}

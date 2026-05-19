"use client";

import { MotionPressable } from "@/components/motion/MotionPressable";
import { resolveFadeUpVariants, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion-variants";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useMemo } from "react";

const footerParticles = [
  { left: "12%", top: "22%", size: 3 },
  { left: "78%", top: "18%", size: 2 },
  { left: "88%", top: "62%", size: 4 },
  { left: "24%", top: "72%", size: 2 },
  { left: "52%", top: "38%", size: 2 },
  { left: "66%", top: "84%", size: 3 },
] as const;

export default function FinalCTASection() {
  const shouldReduceMotion = useReducedMotion();
  const itemVariants = useMemo(
    () => resolveFadeUpVariants(shouldReduceMotion, 18, 0.7),
    [shouldReduceMotion],
  );

  return (
    <section className="relative isolate overflow-hidden border-t border-[rgba(15,23,42,0.06)] bg-[#1a1447] py-14 text-white sm:py-20">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
          <div
          className="absolute inset-0"
          style={{
            background: [
              "linear-gradient(165deg, #2e1065 0%, #312e81 38%, #1e1b4b 72%, #17143f 100%)",
              "radial-gradient(ellipse 120% 80% at 50% 100%, rgba(124, 58, 237, 0.22), transparent 55%)",
            ].join(", "),
          }}
        />
        <div className="absolute left-1/2 top-[38%] h-[min(70vw,520px)] w-[min(95vw,880px)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_50%_42%,rgba(196,181,253,0.14),rgba(167,139,250,0.06),transparent_68%)] blur-[110px] opacity-90" />
        <div className="absolute -right-[18%] bottom-[-12%] h-[min(65vw,440px)] w-[min(85vw,620px)] rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(129,140,248,0.12),rgba(91,33,182,0.08),transparent_70%)] blur-[100px] opacity-75" />
        <div className="absolute -left-[12%] top-[28%] h-[min(50vw,360px)] w-[min(70vw,500px)] rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(233,213,255,0.08),rgba(192,132,252,0.05),transparent_68%)] blur-[96px] opacity-70" />
        <div className="absolute right-[8%] top-[12%] h-[min(40vw,280px)] w-[min(55vw,380px)] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(165,243,252,0.06),transparent_72%)] blur-[88px] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_88%_at_50%_50%,transparent_42%,rgba(15,10,40,0.28)_100%)] opacity-80" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
        {footerParticles.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white/40 shadow-[0_0_14px_rgba(196,181,253,0.35)] blur-[0.5px]"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.top,
              opacity: 0.22 + (i % 3) * 0.06,
            }}
          />
        ))}
      </div>

      <div className="relative z-[2] mx-auto max-w-3xl px-5 text-center sm:px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <motion.h2
            variants={itemVariants}
            className="font-serif text-[42px] font-semibold tracking-[-0.04em] text-white"
          >
            Ready to take control of your journey?
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mt-5 text-[15px] font-medium leading-[1.65] text-white/82 sm:text-[16px]"
          >
            Start with our intelligent tools, built for clarity, designed for
            results.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-6 sm:mt-8">
            <MotionPressable
              href="#glp1-weight-projection"
              className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-[13px] font-bold tracking-[-0.01em] text-[#24105f] shadow-[0_20px_60px_rgba(255,255,255,0.14)] transition hover:-translate-y-0.5 hover:bg-[#f8f6ff] motion-reduce:hover:translate-y-0"
            >
              START FREE PROJECTION
              <ArrowRight className="size-4" />
            </MotionPressable>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

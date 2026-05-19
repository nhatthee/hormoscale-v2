"use client";

import { FadeInView } from "@/components/motion/FadeInView";
import { resolveFadeUpVariants, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion-variants";
import { motion, useReducedMotion } from "framer-motion";
import { Beaker, FlaskConical, Gauge, Sparkles } from "lucide-react";
import { DM_Sans } from "next/font/google";
import { useMemo } from "react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const trackingBenefits = [
  {
    icon: Gauge,
    title: "Stay Ahead of Plateaus",
    text: "Understand why progress slows and what to do.",
  },
  {
    icon: FlaskConical,
    title: "Optimize Your Protocol",
    text: "Make informed adjustments with data-backed insights.",
  },
  {
    icon: Beaker,
    title: "Increase Adherence",
    text: "Clear milestones keep you motivated and on track.",
  },
  {
    icon: Sparkles,
    title: "Achieve Lasting Results",
    text: "Build habits that support long-term success.",
  },
];

export default function TrackingMattersSection() {
  const shouldReduceMotion = useReducedMotion();
  const cardVariants = useMemo(
    () => resolveFadeUpVariants(shouldReduceMotion, 18),
    [shouldReduceMotion],
  );

  return (
    <section
      className={`${dmSans.className} relative isolate overflow-hidden border-t border-[rgba(15,23,42,0.06)] bg-[#F8FFFC] py-14 pb-6 sm:py-16 sm:pb-12 md:pb-20 lg:pt-16`}
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FFFC_35%,#F3FFF9_65%,#FFFFFF_100%)]" />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 72% 48% at 12% 22%, rgba(236,253,245,0.42), transparent 58%), radial-gradient(ellipse 68% 44% at 88% 78%, rgba(242,255,249,0.36), transparent 62%), radial-gradient(ellipse 80% 42% at 72% 48%, rgba(16,185,129,0.05), transparent 65%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.12] mix-blend-multiply"
          style={{
            backgroundImage:
              "linear-gradient(rgba(16,185,129,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.015) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "linear-gradient(180deg, black 0%, black 70%, transparent 100%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 z-[2] h-20 bg-gradient-to-b from-white to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-b from-transparent to-white" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-6 px-5 sm:gap-12 sm:px-6 lg:grid-cols-[0.85fr_1.65fr] lg:gap-16 lg:px-8">
        <FadeInView y={18} className="lg:pt-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[rgba(109,40,217,0.75)] sm:text-[11px]">
            Why Intelligent Tracking Matters
          </p>

          <h2 className="mt-4 text-[34px] font-bold leading-[0.95] tracking-[-0.05em] text-[#0B1026] sm:mt-7 sm:text-[38px]">
            Data-driven decisions.
            <br />
            Better long-term results.
          </h2>

          <p className="mt-4 max-w-[400px] text-[15.5px] font-medium leading-[1.75] text-[#4B5872] sm:mt-7 sm:text-[17px]">
            Tracking your journey helps you stay ahead of plateaus, adjust with
            confidence, and achieve sustainable results.
          </p>
        </FadeInView>

        <motion.div
          className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-7"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {trackingBenefits.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="group relative rounded-[28px] border border-[rgba(16,185,129,0.12)] bg-[rgba(255,255,255,0.72)] p-4 shadow-[0_10px_40px_rgba(16,185,129,0.08),0_2px_10px_rgba(255,255,255,0.82)_inset] backdrop-blur-[18px] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[rgba(16,185,129,0.18)] hover:shadow-[0_16px_52px_rgba(16,185,129,0.1),0_2px_10px_rgba(255,255,255,0.88)_inset] motion-reduce:translate-y-0 motion-reduce:hover:translate-y-0 sm:p-6"
            >
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[rgba(52,211,153,0.35)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-[28px] bg-[linear-gradient(145deg,rgba(255,255,255,0.5)_0%,transparent_45%,rgba(52,211,153,0.06)_100%)] opacity-90"
                aria-hidden
              />

              <div className="relative grid size-12 place-items-center rounded-2xl border border-white/60 bg-[linear-gradient(145deg,rgba(236,253,245,0.95),rgba(255,255,255,0.5))] text-[#6734ef] shadow-[0_8px_24px_rgba(16,185,129,0.12)] ring-1 ring-white/80 transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100">
                <item.icon className="size-6" strokeWidth={1.8} />
              </div>

              <h3 className="relative mt-6 text-[14px] font-bold leading-snug text-[#0B1026] sm:text-[15px]">
                {item.title}
              </h3>

              <p className="relative mt-3 text-[13px] font-medium leading-[1.6] text-[#59657A] sm:text-[14px]">
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

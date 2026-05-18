"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { motion } from "framer-motion";

const benefits = [
  {
    title: "See the big picture",
    text: "Understand your long-term trajectory, not just daily scale changes.",
  },
  {
    title: "Stay ahead of plateaus",
    text: "Identify metabolic shifts early and adjust your plan with confidence.",
  },
  {
    title: "Build real confidence",
    text: "Data-driven insights help you stay motivated and in control of your journey.",
  },
  {
    title: "Make smarter decisions",
    text: "Know what's working, what's not, and where to focus next.",
  },
] as const;

function TrackingMatters() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-14 lg:py-16">
      <motion.div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 70% 30%, rgba(191,255,239,0.35) 0%, transparent 55%), radial-gradient(ellipse 50% 40% at 20% 70%, rgba(237,233,254,0.4) 0%, transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.28em] text-[#6D28D9] sm:text-[11px]">
            Why Tracking Matters
          </p>
        </ScrollReveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {benefits.map((item, index) => (
            <ScrollReveal key={item.title} delayMs={index * 60}>
              <motion.article
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
              >
                <span className="text-[12px] font-semibold tabular-nums text-[#C4B5FD]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.02em] text-[#172033] sm:text-[18px]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#64748B] sm:text-[15px]">{item.text}</p>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HormoscaleTrackingMatters() {
  return <TrackingMatters />;
}

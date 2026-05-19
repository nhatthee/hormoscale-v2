"use client";

import { useEffect, useMemo, useState } from "react";
import { FadeInView } from "@/components/motion/FadeInView";
import { resolveFadeUpVariants, VIEWPORT_ONCE } from "@/lib/motion-variants";
import { motion, useReducedMotion } from "framer-motion";
import { testimonials, testimonialsIntro } from "@/data/home";

const INTERVAL_MS = 7000;

const particleSpecs = [
  { left: 8, top: 18, delay: 0 },
  { left: 88, top: 22, delay: 2.4 },
  { left: 14, top: 72, delay: 1.1 },
  { left: 76, top: 68, delay: 3.2 },
  { left: 48, top: 12, delay: 0.6 },
  { left: 32, top: 88, delay: 1.8 },
];

export default function SocialProofSection() {
  const [active, setActive] = useState(0);
  const len = testimonials.length;
  const shouldReduceMotion = useReducedMotion();
  const quoteVariants = useMemo(
    () => resolveFadeUpVariants(shouldReduceMotion, 12, 0.7),
    [shouldReduceMotion],
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % len);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [len]);

  return (
    <section
      className="relative isolate overflow-hidden border-t border-[rgba(15,23,42,0.06)] bg-[#FFFFFF] px-5 py-14 sm:px-6 sm:py-24 md:px-8 md:py-32 lg:py-40"
      aria-label="Member testimonials"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_70%_at_50%_15%,rgba(245,243,255,0.65),transparent_52%),radial-gradient(ellipse_80%_55%_at_80%_85%,rgba(237,233,254,0.35),transparent_58%)]" />
        <div className="absolute left-1/2 top-[28%] h-[min(52vmin,420px)] w-[min(92vw,820px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(196,181,253,0.08),transparent_72%)] blur-3xl" />
        <div className="absolute bottom-[12%] right-[5%] h-[min(40vmin,320px)] w-[min(70vw,520px)] rounded-full bg-[radial-gradient(circle_at_60%_50%,rgba(100,116,139,0.05),transparent_68%)] blur-3xl" />
        <div
          className="editorial-testimonial-ambient absolute left-1/2 top-[42%] h-[min(48vmin,380px)] w-[min(85vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-[48%] bg-[radial-gradient(ellipse_at_45%_45%,rgba(196,181,253,0.07),transparent_70%)] blur-3xl"
          aria-hidden
        />
        {particleSpecs.map((p, i) => (
          <div
            key={i}
            className="editorial-testimonial-particle pointer-events-none absolute size-[2.5px] rounded-full bg-[rgba(124,58,237,0.22)]"
            style={{ left: `${p.left}%`, top: `${p.top}%`, animationDelay: `${p.delay}s` }}
            aria-hidden
          />
        ))}
      </div>

      <div className="relative z-[1] mx-auto w-full max-w-[900px] text-center">
        <FadeInView y={18}>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[rgba(109,40,217,0.75)] sm:text-[11px]">
            Member voices
          </p>

          <h2 className="mx-auto mt-5 max-w-[780px] font-serif text-[clamp(1.85rem,4.2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#0B1026] sm:mt-9">
            {testimonialsIntro}
          </h2>
        </FadeInView>

        <motion.div
          className="relative mx-auto mt-8 min-h-[188px] w-full max-w-[760px] sm:mt-14 sm:min-h-[220px] lg:mt-16 lg:min-h-[200px]"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={quoteVariants}
        >
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[min(100%,340px)] w-[min(100%,720px)] -translate-x-1/2 -translate-y-1/2 rounded-[36px] border border-[rgba(139,92,246,0.1)] bg-[rgba(255,255,255,0.62)] shadow-[0_10px_40px_rgba(124,58,237,0.06),0_2px_10px_rgba(255,255,255,0.75)_inset] backdrop-blur-[18px]"
            aria-hidden
          />

          <div className="relative min-h-[196px] sm:min-h-[200px]" aria-live="polite">
            {testimonials.map((item, i) => (
              <div
                key={item.name}
                className={`flex flex-col items-center justify-center text-center transition-opacity duration-[650ms] ease-out motion-reduce:transition-none ${
                  i === active
                    ? "relative z-10 min-h-[196px] w-full opacity-100 sm:min-h-[200px]"
                    : "pointer-events-none absolute inset-0 z-0 min-h-[196px] opacity-0 sm:min-h-[200px]"
                }`}
                aria-hidden={i !== active}
              >
                <blockquote className="mx-auto w-full max-w-[820px] px-1">
                  <p className="text-[clamp(32px,4vw,56px)] font-semibold leading-[1.18] tracking-[-0.045em] text-[#0B1026] motion-reduce:opacity-100">
                    “{item.quote}”
                  </p>
                </blockquote>

                <footer className="mx-auto mt-6 max-w-[520px] sm:mt-12">
                  <p className="text-[14px] font-medium leading-snug tracking-[0.02em] text-[#667085] sm:text-[15px]">
                    — {item.name}
                  </p>
                  <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#6B7288] sm:text-[14px]">
                    {item.role}
                  </p>
                </footer>
              </div>
            ))}
          </div>
        </motion.div>

        <FadeInView y={12} delay={0.08}>
        <div className="mt-8 flex justify-center gap-2 sm:mt-14 lg:mt-16" role="group" aria-label="Testimonial slides">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-current={i === active ? "true" : undefined}
              aria-label={`Show testimonial ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ease-out motion-reduce:transition-none ${
                i === active
                  ? "w-5 bg-[rgba(124,58,237,0.55)]"
                  : "w-1 bg-slate-300/90 hover:bg-slate-400/90"
              }`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
        </FadeInView>
      </div>
    </section>
  );
}

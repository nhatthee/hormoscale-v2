"use client";

import {
  researchMethodologyHeadline,
  researchMethodologyLabel,
  researchPillars,
} from "@/data/home";
import { Activity, FlaskConical, Layers2, Leaf, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const pillarIcons: Record<(typeof researchPillars)[number]["icon"], LucideIcon> = {
  flask: FlaskConical,
  layers: Layers2,
  activity: Activity,
  leaf: Leaf,
};

export default function ResearchMethodologySection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setVisible(true);
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#FFFFFF] px-6 py-24 sm:px-8 sm:py-28 lg:py-36"
      aria-labelledby="research-methodology-heading"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-[20%] h-[min(48vmin,380px)] w-[min(90vw,780px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.04),transparent_72%)] blur-3xl" />
        <div className="research-methodology-glow absolute bottom-[8%] right-[6%] h-[min(36vmin,300px)] w-[min(65vw,480px)] rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(100,116,139,0.06),transparent_68%)] blur-3xl" />
      </div>

      <div className="relative z-[1] mx-auto max-w-[1100px] text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[rgba(109,40,217,0.75)] sm:text-[11px]">
          {researchMethodologyLabel}
        </p>

        <h2
          id="research-methodology-heading"
          className="mx-auto mt-8 max-w-[820px] font-serif text-[clamp(1.65rem,3.8vw,2.35rem)] font-medium leading-[1.15] tracking-[-0.03em] text-[#0B1026]"
        >
          {researchMethodologyHeadline}
        </h2>

        <div className="mx-auto mt-16 grid max-w-[1040px] gap-6 sm:mt-20 sm:grid-cols-2 sm:gap-7 lg:mt-24 lg:grid-cols-4 lg:gap-8">
          {researchPillars.map((pillar, i) => {
            const Icon = pillarIcons[pillar.icon];
            return (
              <article
                key={pillar.title}
                className={`research-pillar-float relative rounded-[28px] border border-[rgba(124,58,237,0.08)] bg-[rgba(255,255,255,0.65)] p-7 text-left shadow-[0_18px_60px_rgba(15,23,42,0.05)] backdrop-blur-[18px] transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none sm:p-8 ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{
                  animationDelay: `${i * 2.2}s`,
                  transitionDelay: visible ? `${80 + i * 90}ms` : "0ms",
                }}
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <Icon
                    className="size-[18px] shrink-0 text-slate-500/45 motion-reduce:opacity-100"
                    strokeWidth={1.35}
                    aria-hidden
                  />
                </div>
                <h3 className="text-[15px] font-semibold leading-snug tracking-[-0.02em] text-[#0B1026] sm:text-base">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14px] font-medium leading-[1.6] text-[#59657A] sm:text-[15px]">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

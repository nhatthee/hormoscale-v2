"use client";

import {
  Activity,
  BookOpen,
  Gauge,
  Shield,
  SlidersHorizontal,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type StripModule =
  | {
      kind: "intro";
      title: string;
      body: string;
      icon: LucideIcon;
    }
  | {
      kind: "metric";
      title: string;
      value: string;
      helper: string;
      icon: LucideIcon;
      barPct?: number;
      sparkline?: boolean;
    };

const modules: StripModule[] = [
  {
    kind: "intro",
    title: "Powered by Clinical Data",
    body: "Advanced insights from STEP & SURMOUNT trials.",
    icon: BookOpen,
  },
  {
    kind: "metric",
    title: "Estimated Loss",
    value: "−12.4 lbs",
    helper: "At 48 weeks",
    icon: TrendingDown,
    sparkline: true,
  },
  {
    kind: "metric",
    title: "Confidence Score",
    value: "92%",
    helper: "High confidence",
    icon: Gauge,
    barPct: 92,
  },
  {
    kind: "metric",
    title: "Weight Range",
    value: "11.8 – 14.9 lbs",
    helper: "Likely range",
    icon: SlidersHorizontal,
  },
  {
    kind: "metric",
    title: "Projection Accuracy",
    value: "92%",
    helper: "Model accuracy",
    icon: Activity,
    barPct: 92,
  },
  {
    kind: "metric",
    title: "Clinical Source",
    value: "STEP & SURMOUNT",
    helper: "Published trials",
    icon: Shield,
  },
];

function MiniSparkline() {
  return (
    <svg viewBox="0 0 64 20" className="mt-2 h-[18px] w-full max-w-[72px]" aria-hidden>
      <path
        d="M2 16 L12 12 L22 14 L34 8 L44 10 L54 4 L62 6"
        fill="none"
        stroke="rgba(109,40,217,0.55)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type FloatingIntelligenceStripProps = {
  embedded?: boolean;
};

export function IntelligenceStripPanel({ embedded = false }: FloatingIntelligenceStripProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setVisible(true);
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={embedded ? "relative w-full" : "relative z-[1] w-full"}>
      {!embedded ? (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(52vmin,420px)] w-[min(92vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-[40%] bg-[radial-gradient(ellipse_at_center,rgba(167,139,250,0.14),transparent_70%)] blur-3xl motion-reduce:opacity-40 intelligence-strip-ambient"
          aria-hidden
        />
      ) : null}

      <div
        className={`intelligence-strip-shell relative overflow-hidden rounded-[28px] border border-[rgba(124,58,237,0.10)] bg-[rgba(255,255,255,0.72)] shadow-[0_22px_80px_rgba(15,23,42,0.07),0_10px_30px_rgba(124,58,237,0.06)] backdrop-blur-[20px] backdrop-saturate-[130%] transition-[opacity,transform] duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 lg:rounded-[32px] ${
          visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <div className="grid grid-cols-1 divide-y divide-[rgba(124,58,237,0.08)] md:grid-cols-2 md:divide-y-0 lg:grid-cols-3 lg:divide-x lg:divide-y-0 xl:grid-cols-[minmax(0,1.32fr)_repeat(5,minmax(0,1fr))]">
          {modules.map((mod, i) => {
            const Icon = mod.icon;
            const isIntro = mod.kind === "intro";
            return (
              <div
                key={mod.title}
                className={`flex min-h-[120px] flex-col px-5 py-5 sm:px-6 sm:py-6 lg:min-h-[168px] ${i === 0 ? "xl:pr-7" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="grid size-10 shrink-0 place-items-center rounded-xl border border-[rgba(124,58,237,0.12)] bg-[rgba(124,58,237,0.06)] text-[#5B21B6]"
                    aria-hidden
                  >
                    <Icon className="size-[18px]" strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-bold leading-snug tracking-[-0.01em] text-[#0B1026] sm:text-sm">
                      {mod.title}
                    </p>
                    {isIntro ? (
                      <p className="mt-2 text-[13px] font-medium leading-[1.55] text-[#59657A] sm:text-[14px] sm:leading-[1.58]">
                        {mod.body}
                      </p>
                    ) : (
                      <>
                        <p className="mt-1.5 text-lg font-semibold tracking-[-0.03em] text-[#0B1026] sm:text-xl">
                          {mod.value}
                        </p>
                        <p className="mt-1 text-[12px] font-medium leading-snug text-[#59657A] sm:text-[13px]">
                          {mod.helper}
                        </p>
                        {"sparkline" in mod && mod.sparkline ? <MiniSparkline /> : null}
                        {"barPct" in mod && mod.barPct != null ? (
                          <div
                            className="mt-3 h-[6px] w-full max-w-[120px] overflow-hidden rounded-full bg-[rgba(148,163,184,0.28)]"
                            role="presentation"
                          >
                            <div
                              className="h-full rounded-full bg-[linear-gradient(90deg,#5B21B6,#7C3AED)]"
                              style={{ width: `${mod.barPct}%` }}
                            />
                          </div>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function FloatingIntelligenceStrip({ embedded = false }: FloatingIntelligenceStripProps) {
  if (embedded) {
    return <IntelligenceStripPanel embedded />;
  }

  return (
    <section
      className="relative z-[1] mx-auto w-full max-w-[1400px] scroll-mt-24 px-5 pb-10 pt-0 md:px-6 md:pb-12 lg:px-8 lg:pb-16 xl:px-10"
      aria-label="Clinical intelligence highlights"
    >
      <IntelligenceStripPanel />
    </section>
  );
}
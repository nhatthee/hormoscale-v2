"use client";

import { Download } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { landingShellClass } from "./landingShell";

const ACCENT = "#00EAE4";

const glass =
  "rounded-[22px] border border-white/[0.14] bg-[linear-gradient(168deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.038)_46%,rgba(237,233,254,0.045)_100%)] shadow-[0_32px_100px_rgba(0,0,0,0.46),0_0_72px_rgba(0,214,201,0.08),inset_0_1px_0_rgba(255,255,255,0.15),inset_0_-1px_0_rgba(0,0,0,0.18)] backdrop-blur-[26px] backdrop-saturate-[1.35]";
function ResultsAreaChart() {
  const w = 380;
  const h = 128;
  const pts = [18, 32, 26, 48, 40, 58, 52, 72, 65, 82, 74, 88];
  const max = Math.max(...pts);
  const step = w / (pts.length - 1);
  const topPad = 10;
  const botPad = 6;
  const innerH = h - topPad - botPad;
  const coords = pts.map((p, i) => {
    const x = i * step;
    const y = topPad + innerH * (1 - p / max);
    return [x, y] as const;
  });
  const lineD = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
  const areaD = `${lineD} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-5 w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="res-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.5" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#res-area)" />
      <path
        d={lineD}
        fill="none"
        stroke={ACCENT}
        strokeWidth="2.4"
        strokeLinecap="round"
        className="drop-shadow-[0_0_14px_rgba(0,234,228,0.55)]"
      />
    </svg>
  );
}

function MiniSpark({ values }: { values: number[] }) {
  const w = 140;
  const h = 40;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const step = w / (values.length - 1);
  const d = values
    .map((v, i) => {
      const x = i * step;
      const y = h - 5 - ((v - min) / range) * (h - 10);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 w-full" aria-hidden>
      <path
        d={d}
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.6"
        strokeLinecap="round"
        className="drop-shadow-[0_0_8px_rgba(0,234,228,0.35)]"
      />
    </svg>
  );
}

const metricCards = [
  { label: "Insulin Sensitivity", value: "4.1", tag: "Optimal", spark: [22, 28, 26, 34, 38, 42, 40, 48] },
  { label: "Inflammation Score", value: "2.3", tag: "Low", spark: [48, 44, 40, 36, 34, 30, 28, 24] },
  { label: "Metabolic Flexibility", value: "85%", tag: "Excellent", spark: [30, 38, 42, 48, 52, 62, 70, 78] },
  { label: "Cellular Health", value: "90%", tag: "Optimal", spark: [40, 48, 52, 58, 62, 68, 72, 76] },
] as const;

export function LandingResults() {
  return (
    <section
      id="science"
      className="relative isolate scroll-mt-24 overflow-hidden bg-transparent py-28 text-white sm:py-32 lg:py-40"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #031A1C 0%, #020A0D 28%, #02050A 55%, #000000 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.36] mix-blend-soft-light"
          style={{
            background:
              "linear-gradient(180deg, rgba(3,26,28,0) 0%, rgba(6,58,54,0.22) 32%, rgba(0,108,104,0.09) 52%, rgba(0,214,201,0.07) 68%, rgba(191,255,239,0.055) 84%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background: [
              "radial-gradient(ellipse 90% 50% at 50% 8%, rgba(6, 58, 54, 0.22) 0%, transparent 58%)",
              "radial-gradient(ellipse 70% 45% at 8% 40%, rgba(0, 108, 104, 0.1) 0%, transparent 55%)",
            ].join(", "),
          }}
        />
        <div
          className="absolute bottom-[-20%] left-1/2 h-[min(85vh,760px)] w-[min(145vw,1280px)] -translate-x-1/2 rounded-full blur-[125px] opacity-90"
          style={{
            background:
              "radial-gradient(ellipse 85% 55% at 50% 100%, rgba(0, 214, 201, 0.16) 0%, rgba(191, 255, 239, 0.08) 32%, rgba(0, 108, 104, 0.05) 48%, transparent 68%)",
          }}
        />
        <div
          className="absolute bottom-[5%] left-1/2 h-[min(55vh,500px)] w-[min(95vw,900px)] -translate-x-1/2 rounded-full blur-[100px] opacity-[0.52]"
          style={{
            background:
              "radial-gradient(circle at 50% 85%, rgba(0, 214, 201, 0.14) 0%, transparent 62%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-85"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, transparent 35%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.15)_0%,transparent_18%,transparent_82%,rgba(0,0,0,0.14)_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.88] mix-blend-multiply"
          style={{
            background:
              "radial-gradient(ellipse 78% 65% at 50% 52%, transparent 0%, transparent 40%, rgba(0,0,0,0.48) 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-soft-light"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 18% 35%, rgba(139,92,246,0.35), transparent 55%), radial-gradient(ellipse 60% 48% at 82% 65%, rgba(45,212,191,0.18), transparent 58%)",
          }}
          aria-hidden
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[1] mix-blend-soft-light opacity-[0.42]"
        style={{
          background: [
            "radial-gradient(ellipse 110% 85% at 52% 58%, rgba(0, 108, 104, 0.12) 0%, transparent 65%)",
            "radial-gradient(ellipse 90% 70% at 62% 40%, rgba(0, 214, 201, 0.06) 0%, transparent 62%)",
            "radial-gradient(ellipse 70% 55% at 30% 65%, rgba(0, 214, 201, 0.04) 0%, transparent 58%)",
          ].join(", "),
        }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[95%] w-[min(112vw,1280px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px] opacity-[0.22]"
        style={{
          background:
            "radial-gradient(ellipse 70% 65% at 50% 50%, rgba(0, 214, 201, 0.1) 0%, rgba(191, 255, 239, 0.03) 48%, transparent 72%)",
        }}
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.045] mix-blend-soft-light"
        aria-hidden
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute left-1/2 top-[48%] z-[1] h-[78%] w-[min(100%,1240px)] -translate-x-1/2 -translate-y-1/2 rounded-[52px] opacity-[0.65] blur-[100px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 52%, rgba(0, 108, 104, 0.14) 0%, rgba(0, 214, 201, 0.05) 35%, transparent 72%)",
        }}
        aria-hidden
      />

      <div className={`relative z-10 ${landingShellClass}`}>
        <div className="grid gap-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:items-start lg:gap-14 xl:gap-20">
          <FadeIn>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em]" style={{ color: ACCENT }}>
              Your results
            </p>
            <h2 className="mt-4 max-w-[520px] text-[clamp(1.92rem,4vw,2.95rem)] font-semibold leading-[1.07] tracking-[-0.036em] text-white">
              Intelligence from Your Unique Biology
            </h2>
            <p className="mt-5 max-w-[480px] text-[15px] leading-[1.8] text-white/53">
              Turn complex biomarkers into a clear story—longitudinal context, confidence cues, and
              clinician-ready exports.
            </p>
            <button
              type="button"
              className="mt-9 inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl border bg-transparent px-7 text-[13px] font-bold transition hover:bg-white/[0.04] sm:h-14 sm:px-8"
              style={{ borderColor: `${ACCENT}66`, color: ACCENT }}
            >
              <Download className="size-4" strokeWidth={2} aria-hidden />
              View Sample Report
            </button>
          </FadeIn>

          <div className="grid gap-5 sm:gap-6 lg:gap-5">
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
              <FadeIn delay={0.04}>
                <div className={`${glass} h-full p-6 sm:p-7`}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                    Metabolic Health Score
                  </p>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-[40px] font-semibold tabular-nums tracking-tight text-white sm:text-[44px]">
                      85
                    </span>
                    <span className="text-[15px] text-white/36">/100</span>
                  </div>
                  <ResultsAreaChart />
                </div>
              </FadeIn>
              <FadeIn delay={0.08}>
                <div className={`${glass} h-full p-6 sm:p-7`}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                    Biological Age
                  </p>
                  <p className="mt-2 text-[40px] font-semibold tabular-nums tracking-tight text-white sm:text-[44px]">
                    32
                  </p>
                  <p className="mt-2 text-[13px] font-medium" style={{ color: ACCENT }}>
                    −6.5 yrs vs chronological
                  </p>
                  <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full w-[72%] rounded-full bg-gradient-to-r from-transparent shadow-[0_0_24px_rgba(0,234,228,0.45)]"
                      style={{
                        backgroundImage: `linear-gradient(90deg, ${ACCENT}, #5afdfb)`,
                      }}
                    />
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
              {metricCards.map((m, i) => (
                <FadeIn key={m.label} delay={0.1 + i * 0.04}>
                  <div className={`${glass} h-full p-5`}>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/42">
                      {m.label}
                    </p>
                    <p className="mt-2 text-[26px] font-semibold tabular-nums text-white">{m.value}</p>
                    <p className="mt-1 text-[12px] font-semibold" style={{ color: ACCENT }}>
                      {m.tag}
                    </p>
                    <MiniSpark values={[...m.spark]} />
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

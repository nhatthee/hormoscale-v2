"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Apple,
  BarChart3,
  ChevronDown,
  LayoutGrid,
  Leaf,
  Lock,
  LogOut,
  Microscope,
  Settings,
  Shield,
  Sparkles,
} from "lucide-react";

const ACCENT = "#00EAE4";

const easePrem: [number, number, number, number] = [0.22, 1, 0.36, 1];

const glassPanel =
  "rounded-[24px] border border-white/[0.11] bg-[linear-gradient(168deg,rgba(255,255,255,0.092)_0%,rgba(255,255,255,0.034)_42%,rgba(255,255,255,0.02)_100%)] shadow-[0_40px_120px_rgba(0,0,0,0.58),0_0_140px_rgba(0,214,201,0.08),inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(0,0,0,0.22)] backdrop-blur-[24px] backdrop-saturate-150";

const glassInset =
  "rounded-[20px] border border-white/[0.09] bg-[linear-gradient(180deg,rgba(255,255,255,0.055)_0%,rgba(255,255,255,0.02)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-[16px]";

function DnaBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="helix-glow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.45" />
          <stop offset="45%" stopColor={ACCENT} stopOpacity="0.12" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0.35" />
        </linearGradient>
        <filter id="bloom" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g opacity="0.95" filter="url(#bloom)">
        <path
          d="M280 40 C 200 120, 200 200, 280 280 C 360 360, 360 440, 280 500"
          stroke="url(#helix-glow)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M120 40 C 200 120, 200 200, 120 280 C 40 360, 40 440, 120 500"
          stroke="url(#helix-glow)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
          const y = 64 + i * 48;
          const x1 = 120 + i * 16;
          const x2 = 280 - i * 16;
          return (
            <line
              key={i}
              x1={x1}
              y1={y}
              x2={x2}
              y2={y}
              stroke={ACCENT}
              strokeOpacity={0.22 - i * 0.012}
              strokeWidth="1"
            />
          );
        })}
      </g>
      <ellipse
        cx="200"
        cy="260"
        rx="160"
        ry="220"
        fill={`url(#helix-glow)`}
        opacity="0.08"
      />
    </svg>
  );
}

function MetabolicAreaChart() {
  const w = 320;
  const h = 118;
  const pts = [12, 28, 22, 42, 38, 58, 52, 72, 68, 85, 78, 88];
  const max = Math.max(...pts);
  const step = w / (pts.length - 1);
  const topPad = 8;
  const botPad = 4;
  const innerH = h - topPad - botPad;
  const coords = pts.map((p, i) => {
    const x = i * step;
    const y = topPad + innerH * (1 - p / max);
    return [x, y] as const;
  });
  const lineD = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="mt-4 w-full max-h-[120px]"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.45" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0.02" />
        </linearGradient>
        <filter id="line-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d={areaD} fill="url(#area-fill)" />
      <path
        d={lineD}
        fill="none"
        stroke={ACCENT}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#line-glow)"
        className="drop-shadow-[0_0_12px_rgba(0,234,228,0.55)]"
      />
    </svg>
  );
}

const sidebarItems: { label: string; icon: typeof LayoutGrid }[] = [
  { label: "Overview", icon: LayoutGrid },
  { label: "Biomarkers", icon: Activity },
  { label: "Metabolism", icon: BarChart3 },
  { label: "Nutrition", icon: Apple },
  { label: "Lifestyle", icon: Leaf },
  { label: "Reports", icon: Sparkles },
  { label: "Settings", icon: Settings },
  { label: "Log out", icon: LogOut },
];

export function LandingHero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate min-h-auto overflow-x-clip bg-transparent px-6 pt-28 pb-20 text-white lg:min-h-[92vh] lg:px-0 lg:pt-[96px] lg:pb-36">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background: `
    linear-gradient(
      180deg,
      #02070A 0%,
      #031012 22%,
      #041A18 48%,
      #062A25 72%,
      #083A34 100%
    )
  `,
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] opacity-45 blur-3xl"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(0,214,201,0.10) 35%, rgba(191,255,239,0.13) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.18) 52%, rgba(0,0,0,0.72) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute right-[8%] top-[20%] hidden h-[420px] w-[520px] rounded-full blur-[120px] opacity-25 lg:block"
          style={{
            background:
              "radial-gradient(circle, rgba(0,214,201,0.22) 0%, rgba(0,108,104,0.12) 38%, transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-[8%] bottom-[-8%] h-[180px] blur-[90px] opacity-25"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(191,255,239,0.22) 50%, transparent 100%)",
          }}
        />
      </div>

      <DnaBackdrop className="pointer-events-none absolute -right-2 top-[10%] z-[1] hidden h-[min(86vh,720px)] w-[min(56vw,480px)] opacity-[0.52] lg:block lg:right-[1%] lg:h-[min(90vh,760px)] lg:w-[min(50vw,440px)]" />

      <div className="pointer-events-none absolute inset-0 z-[1] opacity-[0.078] mix-blend-soft-light" aria-hidden>
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div
        className="relative z-10 mx-auto grid w-full max-w-[min(100%,91rem)] grid-cols-1 gap-14 sm:gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.18fr)] lg:items-center lg:gap-12 lg:px-14 xl:gap-16 xl:px-[4.5rem]"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: easePrem }}
          className="w-full max-w-[580px]"
        >
          <p
            className="text-[10px] font-bold uppercase tracking-[0.32em] sm:text-[11px]"
            style={{ color: ACCENT }}
          >
            AI-Powered Metabolic Intelligence
          </p>
          <h1 className="mt-5 text-[clamp(2.15rem,5.4vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.038em] text-white">
            Understand Your Biology.
            <span className="mt-1 block" style={{ color: ACCENT }}>
              Optimize Your Future.
            </span>
          </h1>
          <p className="mt-6 max-w-[460px] text-[15px] leading-[1.78] text-white/54 sm:text-[16px]">
            Hormoscale analyzes your biomarkers, lifestyle, and environment to reveal what&apos;s really
            driving your health—and how to optimize it.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <button
              type="button"
              className="inline-flex h-[52px] min-w-[200px] items-center justify-center rounded-2xl text-[14px] font-bold text-[#050A0F] shadow-[0_14px_48px_rgba(0,234,228,0.32)] transition hover:brightness-110 sm:h-14 sm:px-8"
              style={{ backgroundColor: ACCENT }}
            >
              Start Your Analysis
            </button>
            <button
              type="button"
              className="inline-flex h-[52px] items-center justify-center rounded-2xl border border-white/[0.18] bg-white/[0.04] px-7 text-[14px] font-semibold text-white/88 backdrop-blur-md transition hover:border-white/28 hover:bg-white/[0.07] sm:h-14"
            >
              Explore Tools
            </button>
          </div>

          <div className="mt-11 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-start sm:gap-x-10 sm:gap-y-4">
            {[
              { Icon: Microscope, label: "Science-backed" },
              { Icon: Lock, label: "Privacy-first" },
              { Icon: Shield, label: "Trusted by experts" },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-[13px] font-medium text-white/48">
                <Icon className="size-[18px] shrink-0" style={{ color: ACCENT }} strokeWidth={1.5} aria-hidden />
                <span className="text-white/78">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={reduce ? {} : { opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.1, ease: easePrem }}
          className="relative mx-auto mt-12 w-full max-w-full lg:mx-0 lg:mt-0 lg:max-w-none"
        >
          <div
            className="pointer-events-none absolute -inset-6 rounded-[52px] blur-[56px] lg:-inset-12"
            style={{
              background: [
                "radial-gradient(ellipse at 42% 32%, rgba(0, 214, 201, 0.2) 0%, transparent 58%)",
                "radial-gradient(ellipse at 72% 72%, rgba(191, 255, 239, 0.14) 0%, transparent 55%)",
                "radial-gradient(ellipse at 52% 100%, rgba(0, 108, 104, 0.14) 0%, transparent 60%)",
              ].join(", "),
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -inset-2 rounded-[28px] opacity-55 blur-[40px] lg:-inset-3"
            style={{
              boxShadow: "inset 0 0 100px rgba(0, 214, 201, 0.07)",
            }}
            aria-hidden
          />

          <div className="relative flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-5">
            <div className={`min-w-0 flex-1 p-6 sm:p-8 ${glassPanel}`}>
              <div className="text-left">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/42">
                  Metabolic Health Score
                </p>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-[42px] font-semibold tabular-nums leading-none tracking-tight text-white sm:text-[48px]">
                    85
                  </span>
                  <span className="text-[15px] font-medium text-white/40">/100</span>
                </div>
                <MetabolicAreaChart />
              </div>

              <div className={`mt-5 p-4 ${glassInset}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/38">
                      Biological Age
                    </p>
                    <p className="mt-1 text-[30px] font-semibold tabular-nums text-white sm:text-[34px]">32</p>
                  </div>
                  <span
                    className="rounded-full px-3 py-1.5 text-[11px] font-semibold"
                    style={{ backgroundColor: `${ACCENT}18`, color: ACCENT }}
                  >
                    −6.5 years younger
                  </span>
                </div>
              </div>

              <div className={`mt-4 p-4 ${glassInset}`}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/38">
                  Key Biomarkers
                </p>
                <ul className="mt-3 space-y-2.5">
                  {[
                    ["Fasting Insulin", "4.1 μIU/mL"],
                    ["HOMA-IR", "0.82"],
                    ["CRP", "0.92 mg/L"],
                    ["Triglycerides", "64 mg/dL"],
                  ].map(([name, val]) => (
                    <li
                      key={name}
                      className="grid grid-cols-[1fr_auto_auto] items-center gap-x-3 border-b border-white/[0.06] pb-2.5 text-[12px] last:border-0 last:pb-0 sm:text-[13px]"
                    >
                      <span className="text-white/58">{name}</span>
                      <span className="tabular-nums text-white/88">{val}</span>
                      <span className="text-right text-[11px] font-semibold" style={{ color: ACCENT }}>
                        Optimal
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <nav
              className={`hidden w-[168px] shrink-0 flex-col gap-0.5 self-stretch py-3.5 sm:flex ${glassPanel}`}
              aria-label="Dashboard preview"
            >
              {sidebarItems.map(({ label, icon: Icon }, i) => (
                <button
                  key={label}
                  type="button"
                  className={`mx-2 flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-[0.12em] transition ${
                    i === 0 ? "" : "text-white/45 hover:bg-white/[0.05] hover:text-white/75"
                  }`}
                  style={
                    i === 0
                      ? { backgroundColor: `${ACCENT}16`, color: ACCENT }
                      : undefined
                  }
                >
                  <Icon className="size-4 shrink-0 opacity-90" strokeWidth={1.5} aria-hidden />
                  <span className="truncate">{label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 sm:hidden">
            {sidebarItems.slice(0, 6).map(({ label }, i) => (
              <span
                key={label}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${
                  i === 0 ? "" : "bg-white/[0.06] text-white/48"
                }`}
                style={i === 0 ? { backgroundColor: `${ACCENT}22`, color: ACCENT } : undefined}
              >
                {label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={reduce ? {} : { opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.55, ease: easePrem }}
        className="relative z-10 mx-auto mt-20 flex w-full max-w-[min(100%,91rem)] flex-col items-center gap-2 sm:mt-24 lg:px-14 xl:px-[4.5rem]"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.38em] text-white/38">
          Scroll to discover
        </span>
        <ChevronDown className="size-4 opacity-70" style={{ color: ACCENT }} strokeWidth={2} aria-hidden />
      </motion.div>
    </section>
  );
}

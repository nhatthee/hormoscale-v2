"use client";

import HeroNavbar from "@/components/home/HeroNavbar";
import {
  ArrowRight,
  Calculator,
  CircleDollarSign,
  FileText,
  LineChart,
  Shield,
  Sparkles,
  Target,
} from "lucide-react";
import { motion } from "framer-motion";
import { DM_Sans, Instrument_Serif } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const heroSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});
const featureItems = [
  { label: "Clinical Calculations", Icon: Calculator },
  { label: "Projection Modeling", Icon: LineChart },
  { label: "Progress Tracking", Icon: Target },
  { label: "Personalized Reports", Icon: FileText },
] as const;

const microTrust = [
  { label: "No hidden fees", Icon: CircleDollarSign },
  { label: "PDF report included", Icon: FileText },
  { label: "Your data stays private", Icon: Shield },
] as const;

const metricCards = [
  { label: "Weight Range", value: "11.8–14.9 lbs" },
  { label: "Clinical Source", value: "STEP & SURMOUNT" },
  { label: "Projection Accuracy", value: "92%" },
  { label: "Estimated Response", value: "-12.4 lbs", sub: "At 48 weeks" },
  { label: "Confidence Score", value: "92%" },
] as const;

function HeroAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#FFFFFF_0%,#FFFFFF_42%,#F7F3FF_58%,#EEE7FF_74%,#DCCFFF_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_96%_42%,rgba(167,139,250,0.28),rgba(196,181,253,0.14),rgba(224,231,255,0.12),transparent_58%)]" />
      <div className="absolute -right-[22%] top-[4%] h-[min(92vh,820px)] w-[min(98vw,920px)] rounded-[50%] bg-[radial-gradient(ellipse_at_48%_42%,rgba(124,58,237,0.18),rgba(192,181,253,0.22),rgba(238,242,255,0.14),transparent_64%)] blur-[96px]" />
      <div
        className="hero-atmosphere-depth-fog absolute inset-0 bg-[radial-gradient(ellipse_72%_58%_at_82%_48%,rgba(139,92,246,0.07),transparent_52%)] mix-blend-soft-light opacity-75"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-[radial-gradient(ellipse_100%_76%_at_56%_100%,rgba(237,233,254,0.5),transparent_62%)] blur-2xl opacity-90" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-multiply [mask-image:linear-gradient(90deg,transparent_0%,transparent_38%,black_52%,black_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,92,246,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />
      <div className="hi-animate-blob absolute -left-[14%] top-[16%] h-[min(48vw,460px)] w-[min(48vw,460px)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),transparent_68%)] blur-[88px]" />
      <div className="hi-animate-blob absolute -right-[10%] bottom-[2%] h-[min(52vw,500px)] w-[min(52vw,500px)] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.2),rgba(199,210,254,0.14),transparent_72%)] blur-[100px] [animation-delay:-12s]" />
      <div className="absolute inset-x-0 top-[24%] h-[42vh] bg-[radial-gradient(ellipse_96%_72%_at_62%_48%,rgba(124,58,237,0.045),transparent_80%)] blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_70%_at_72%_42%,rgba(221,214,254,0.18),rgba(245,243,255,0.08),transparent_55%)] opacity-[0.35] blur-[100px]" aria-hidden />
      <div className="absolute inset-y-0 left-0 z-[1] w-[min(62%,860px)] bg-[linear-gradient(90deg,#FFFFFF_0%,#FFFFFF_48%,rgba(255,255,255,0.72)_56%,rgba(255,255,255,0)_100%)]" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(15,23,42,0.018)_100%)]" />
    </div>
  );
}

function HeroAmbientMotes() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/55 shadow-[0_0_16px_rgba(167,139,250,0.28)]"
          style={{
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            left: `${(i * 13 + 9) % 100}%`,
            top: `${(i * 19 + 7) % 92}%`,
          }}
          animate={{ y: [0, -7, 0], opacity: [0.18, 0.45, 0.18] }}
          transition={{
            duration: 9 + (i % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.28,
          }}
        />
      ))}
      {[...Array(5)].map((_, i) => (
        <motion.span
          key={`r-${i}`}
          className="absolute rounded-full bg-white/50 shadow-[0_0_12px_rgba(221,214,254,0.45)] blur-[2px]"
          style={{
            width: `${3 + (i % 2)}px`,
            height: `${3 + (i % 2)}px`,
            left: `${58 + ((i * 19) % 40)}%`,
            top: `${12 + ((i * 23) % 75)}%`,
          }}
          animate={{ y: [0, -6, 0], opacity: [0.12, 0.26, 0.12] }}
          transition={{
            duration: 10 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.35,
          }}
        />
      ))}
      {[...Array(8)].map((_, i) => (
        <motion.span
          key={`b-${i}`}
          className="absolute rounded-full bg-violet-100/45 shadow-[0_0_22px_rgba(167,139,250,0.35),0_0_10px_rgba(199,210,254,0.25)] blur-[1.5px]"
          style={{
            width: `${6 + (i % 3) * 4}px`,
            height: `${6 + (i % 3) * 4}px`,
            left: `${(i * 17 + 28) % 100}%`,
            top: `${(i * 23 + 10) % 88}%`,
          }}
          animate={{ y: [0, -10, 0], opacity: [0.1, 0.28, 0.1], scale: [1, 1.06, 1] }}
          transition={{
            duration: 11 + (i % 3) * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        />
      ))}
    </div>
  );
}

function HeroProjectionSweeps() {
  return (
    <svg
      className="hi-hero-projection-sweep pointer-events-none absolute -left-[12%] bottom-[3.25rem] z-[6] h-[min(28%,140px)] w-[124%] max-w-none overflow-visible opacity-[0.48] sm:bottom-[3.5rem] lg:bottom-[4.25rem]"
      viewBox="0 0 900 160"
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="hero-proj-line-a" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e9d5ff" stopOpacity="0" />
          <stop offset="40%" stopColor="#c4b5fd" stopOpacity="0.55" />
          <stop offset="72%" stopColor="#a78bfa" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ddd6fe" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hero-proj-line-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ede9fe" stopOpacity="0" />
          <stop offset="48%" stopColor="#a78bfa" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 88 C220 72 380 104 520 84 S760 60 900 96"
        stroke="url(#hero-proj-line-a)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.38"
      />
      <path
        d="M40 118 C260 96 420 130 560 108 S780 88 900 122"
        stroke="url(#hero-proj-line-b)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.28"
      />
      <path
        d="M-20 52 C200 38 360 64 500 48 S740 28 920 56"
        stroke="url(#hero-proj-line-a)"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.22"
      />
    </svg>
  );
}

function HeroUltraSoftStreaks() {
  return (
    <svg
      className="hi-hero-light-streak pointer-events-none absolute -left-[20%] bottom-[2rem] z-[5] h-[min(32%,168px)] w-[132%] max-w-none overflow-visible sm:bottom-[2.25rem] lg:bottom-[3.25rem]"
      viewBox="0 0 900 200"
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="hero-streak-soft" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="38%" stopColor="#f5f3ff" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#e9d5ff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#faf5ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M940 128 C740 98 560 158 360 118 S140 102 -20 108"
        stroke="url(#hero-streak-soft)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M920 168 C680 142 440 182 180 152 S40 138 -40 148"
        stroke="url(#hero-streak-soft)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

function HeroMetricCard({ card }: { card: (typeof metricCards)[number] }) {
  return (
    <div className="hi-hero-metric-card flex min-h-[118px] w-[158px] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] px-4 py-4">
      <p className="break-words text-[10px] font-bold uppercase leading-[1.35] tracking-[0.18em] text-[#A78BFA]">
        {card.label}
      </p>
      <p className="mt-3 break-words text-[17px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#5B21B6]">
        {card.value}
      </p>
      {"sub" in card && card.sub ? (
        <p className="mt-2 break-words text-[12px] font-medium leading-snug text-[#64748B]">{card.sub}</p>
      ) : null}
    </div>
  );
}

function HeroGlassInsightModule() {
  return (
    <div className="relative min-h-[320px] w-full flex-1 overflow-visible sm:min-h-[360px] lg:min-h-0">
      <div className="pointer-events-none absolute -inset-[10%] z-0 overflow-visible" aria-hidden>
        <div className="absolute -right-[14%] top-[2%] h-[78%] w-[min(118%,620px)] rounded-[48%] bg-[radial-gradient(ellipse_at_48%_44%,rgba(245,243,255,0.52),rgba(221,214,254,0.24),rgba(196,181,253,0.16),transparent_68%)] opacity-[0.3] blur-[min(32vw,128px)]" />
        <div className="absolute right-[0%] top-[18%] h-[64%] w-[min(95%,520px)] rounded-[50%] bg-[radial-gradient(circle_at_42%_40%,rgba(255,255,255,0.38),rgba(196,181,253,0.2),rgba(167,139,250,0.1),transparent_66%)] opacity-[0.28] blur-[110px]" />
        <div className="absolute right-[8%] bottom-[-8%] h-[52%] w-[min(100%,580px)] rounded-[50%] bg-[radial-gradient(ellipse_at_55%_35%,rgba(196,181,253,0.18),rgba(237,233,254,0.1),transparent_72%)] opacity-[0.22] blur-[115px]" />
        <div className="hi-animate-blob absolute right-[-4%] top-[32%] h-[min(45vw,340px)] w-[min(45vw,340px)] rounded-full bg-[radial-gradient(circle,rgba(221,214,254,0.2),transparent_68%)] blur-[100px] opacity-90" />
      </div>
      <div
        className="pointer-events-none absolute -right-[8%] top-[12%] z-0 hidden h-[min(80%,420px)] w-[min(92%,540px)] rounded-[3rem] bg-[radial-gradient(ellipse_at_50%_42%,rgba(196,181,253,0.28),rgba(167,139,250,0.18),rgba(233,213,255,0.1),transparent_68%)] opacity-95 blur-[80px] lg:block"
        aria-hidden
      />
      <div className="relative z-[2] overflow-hidden rounded-[28px] shadow-[0_56px_120px_rgba(124,58,237,0.11),0_0_0_1px_rgba(255,255,255,0.5),0_0_88px_rgba(196,181,253,0.22),inset_0_1px_0_rgba(255,255,255,0.65)] ring-1 ring-violet-100/50">
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_92%_78%_at_68%_12%,rgba(196,181,253,0.14),transparent_55%),radial-gradient(ellipse_48%_40%_at_18%_88%,rgba(167,139,250,0.08),transparent_50%),linear-gradient(180deg,rgba(255,255,255,0.2)_0%,transparent_40%)]"
          aria-hidden
        />
        <img
          src="/images/hero-cells.png"
          alt="GLP-1 biotech cells"
          className="relative z-0 h-[min(58vh,420px)] w-full object-cover object-[55%_45%] brightness-[1.04] contrast-[1.04] saturate-[1.06] sm:h-[min(52vh,460px)] lg:h-[min(100%,520px)] lg:min-h-[380px]"
        />
        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(255,255,255,0.35)_0%,transparent_22%,transparent_78%,rgba(238,232,255,0.35)_100%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(180deg,transparent_0%,rgba(255,255,255,0.04)_38%,rgba(245,243,255,0.65)_85%,rgba(244,242,255,0.82)_100%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[3] opacity-[0.18] mix-blend-soft-light [mask-image:linear-gradient(180deg,black_45%,black_100%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(139,92,246,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.06) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          aria-hidden
        />
      </div>

      <HeroUltraSoftStreaks />
      <HeroProjectionSweeps />

      <div
        className="absolute bottom-6 left-0 right-0 z-10 px-4 sm:bottom-7 sm:px-6 lg:px-6"
        aria-label="Projection metrics"
      >
        <div className="flex gap-3.5 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
          {metricCards.map((card) => (
            <HeroMetricCard key={card.label} card={card} />
          ))}
        </div>
        <div className="pointer-events-none hidden overflow-hidden lg:block">
          <div className="flex w-max animate-[metricMarquee_80s_linear_infinite] gap-4 motion-reduce:animate-none">
            {[...metricCards, ...metricCards].map((card, index) => (
              <HeroMetricCard key={`${card.label}-${index}`} card={card} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className={`${dmSans.className} relative min-h-0 overflow-x-hidden overflow-y-visible lg:overflow-hidden bg-transparent`}
    >
      <HeroAtmosphere />
      <HeroAmbientMotes />
      <HeroNavbar />

      <div className="relative z-[5] mx-auto mb-10 w-[calc(100%-24px)] max-w-[1480px] pt-[calc(72px+0.375rem)] sm:mb-12 md:mb-14 md:w-[calc(100%-48px)] md:pt-[calc(72px+0.875rem)] lg:mb-20 lg:pt-[calc(72px+1.5rem)] xl:pt-[calc(72px+2rem)]">
        <div className="overflow-x-visible overflow-y-visible">
          <div className="px-6 py-6 lg:px-10 lg:py-8 xl:px-12">
            <div className="grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] lg:items-stretch lg:gap-x-12 lg:gap-y-10 xl:gap-x-16">
              <div className="relative z-20 mx-auto flex w-full max-w-[640px] flex-col justify-start pt-0 lg:mx-0 lg:h-full">
                <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-start">
                <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(139,92,246,0.12)] bg-[rgba(124,58,237,0.04)] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[#7C3AED] sm:text-[11px]">
                  <Sparkles className="size-3.5 shrink-0 text-[#7C3AED]" strokeWidth={2} aria-hidden />
                  FREE GLP-1 INTELLIGENCE TOOLS
                </div>

                <h1
                  className={`${heroSerif.className} mb-6 max-w-[660px] text-[38px] font-normal leading-[1.03] tracking-[-0.024em] text-[#0F172A] sm:mb-7 sm:text-[44px] md:text-[50px] lg:text-[48px] xl:text-[54px] 2xl:text-[58px]`}
                >
                  <span className="block font-normal">See what&apos;s ahead.</span>
                  <span className="mt-1 block font-normal text-[#7C3AED]">Track what matters.</span>
                  <span className="mt-1 block font-normal">Understand your progress.</span>
                </h1>

                <p className="mb-7 max-w-[620px] text-[16px] font-medium leading-[1.65] text-[#64748B] lg:text-[17px]">
                  Built from clinical trial data to help you project results and track progress with
                  confidence.
                </p>

                <div className="mb-8 grid grid-cols-2 gap-x-10 gap-y-5">
                  {featureItems.map(({ label, Icon }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet-100/80 bg-[rgba(124,58,237,0.07)] text-[#5B21B6] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
                        <Icon className="size-[18px]" strokeWidth={1.85} aria-hidden />
                      </div>
                      <p className="text-[13px] font-semibold leading-snug text-[#0F172A] sm:text-[14px]">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                <a
                  href="#tools"
                  className="mb-7 flex h-14 w-full max-w-[650px] items-center justify-center gap-2 rounded-2xl bg-[#5B21B6] text-[15px] font-bold tracking-[-0.01em] text-white shadow-[0_20px_48px_rgba(91,33,182,0.32)] transition hover:-translate-y-0.5 hover:bg-[#6d28d9] hover:shadow-[0_24px_56px_rgba(91,33,182,0.38)] lg:h-16 lg:text-base"
                >
                  START FREE ASSESSMENT
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </a>

                <ul className="mt-auto flex max-w-[650px] flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2">
                  {microTrust.map(({ label, Icon }, i) => (
                    <li key={label} className="flex items-center gap-2">
                      <Icon className="size-4 shrink-0 text-[#7C3AED]" strokeWidth={1.85} aria-hidden />
                      <span className="text-[12px] font-medium text-[#64748B] sm:text-[13px]">
                        {label}
                      </span>
                      {i < microTrust.length - 1 ? (
                        <span className="hidden ps-1 text-[#C4B5FD] sm:inline" aria-hidden>
                          ·
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
                </div>
              </div>

              <div className="relative flex min-h-0 min-w-0 justify-center lg:flex lg:h-full lg:justify-end lg:self-stretch">
                <div
                  className="pointer-events-none absolute inset-0 -right-4 -top-6 bottom-0 z-0 overflow-visible lg:-right-12 lg:-top-12 lg:-bottom-4"
                  aria-hidden
                >
                  <div className="absolute right-[-38%] top-[-2%] h-[118%] w-[min(142%,820px)] rounded-[50%] bg-[radial-gradient(ellipse_at_46%_46%,rgba(245,243,255,0.48),rgba(221,214,254,0.2),rgba(196,181,253,0.12),transparent_66%)] opacity-[0.26] blur-[132px]" />
                  <div className="absolute right-[2%] top-[40%] h-[58%] w-[min(96%,540px)] rounded-[50%] bg-[radial-gradient(circle_at_48%_48%,rgba(255,255,255,0.32),rgba(233,213,255,0.14),transparent_72%)] opacity-[0.2] blur-[118px]" />
                  <div className="hero-atmosphere-haze-breath absolute right-[-8%] top-[22%] h-[min(70%,480px)] w-[min(88%,600px)] rounded-[45%] bg-[radial-gradient(ellipse_at_55%_45%,rgba(196,181,253,0.14),transparent_70%)] opacity-[0.22] blur-[140px]" />
                </div>
                <div
                  className="pointer-events-none absolute -right-[8%] top-[6%] z-[1] hidden h-[min(72%,420px)] w-[min(90%,480px)] rounded-[2.5rem] bg-[radial-gradient(ellipse_at_50%_45%,rgba(167,139,250,0.2),rgba(196,181,253,0.12),transparent_68%)] opacity-85 blur-[68px] lg:block"
                  aria-hidden
                />
                <div
                  className="hi-animate-blob pointer-events-none absolute right-[4%] top-[18%] z-[1] hidden h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.18),transparent_72%)] blur-3xl opacity-60 lg:block"
                  aria-hidden
                />
                <div className="relative z-[2] flex w-full max-w-[640px] flex-col items-start lg:h-full lg:max-w-none">
                  <HeroGlassInsightModule />

                  <p className="mt-4 flex shrink-0 items-center gap-2">
                    <FileText className="size-4 shrink-0 text-[#7C3AED]" strokeWidth={1.85} aria-hidden />
                    <span className="text-[12px] font-medium text-[#64748B] sm:text-[13px]">
                      Built on STEP &amp; SURMOUNT clinical trial data
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-[4] h-32 bg-gradient-to-b from-transparent via-[#FFFFFF]/25 to-[#F7F3FF] sm:h-36"
        aria-hidden
      />
    </section>
  );
}

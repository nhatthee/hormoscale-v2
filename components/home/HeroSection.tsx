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
import Image from "next/image";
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
  { label: "Clinical Source", value: "Published Clinical Outcomes" },
  { label: "Projection Accuracy", value: "92%" },
  { label: "Estimated Response", value: "-12.4 lbs", sub: "At 48 weeks" },
  { label: "Confidence Score", value: "92%" },
] as const;

function HeroAtmosphere() {
  return (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#FFFFFF_0%,#FFFFFF_62%,#FBFAFF_78%,#F6F3FF_90%,#EFE9FF_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_48%_at_100%_8%,rgba(167,139,250,0.16),rgba(196,181,253,0.07),transparent_62%)]" />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,transparent_36%,black_56%,black_100%)]"
        aria-hidden
      >
        <div className="absolute -right-[28%] top-0 h-[min(72vh,640px)] w-[min(72vw,680px)] rounded-[50%] bg-[radial-gradient(ellipse_at_52%_40%,rgba(124,58,237,0.12),rgba(192,181,253,0.1),transparent_68%)] opacity-80 blur-[72px]" />
        <div className="absolute right-[-8%] top-[8%] h-[70%] w-[58%] rounded-full bg-purple-300/25 blur-[120px]" />
        <div className="absolute right-[6%] top-[18%] h-[46%] w-[42%] rounded-full bg-violet-200/35 blur-[90px]" />
        <div className="absolute right-[-10%] top-[24%] h-[52%] w-[48%] rounded-full bg-[radial-gradient(ellipse_at_42%_44%,rgba(167,139,250,0.2),rgba(196,181,253,0.1),transparent_72%)] blur-[100px] opacity-75" />
        <div className="hi-animate-blob absolute right-[4%] top-[30%] h-[min(38vw,360px)] w-[min(38vw,360px)] rounded-full bg-[radial-gradient(circle,rgba(221,214,254,0.16),rgba(167,139,250,0.08),transparent_72%)] blur-[80px] opacity-70 [animation-delay:-8s]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-multiply [mask-image:linear-gradient(90deg,black_0%,black_34%,transparent_48%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,92,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />
      <div className="hi-animate-blob absolute -left-[18%] top-[10%] h-[min(36vw,340px)] w-[min(36vw,340px)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.55),transparent_72%)] opacity-60 blur-[56px]" />
      <div className="hi-animate-blob absolute -right-[14%] top-[38%] h-[min(28vw,260px)] w-[min(28vw,260px)] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.12),rgba(199,210,254,0.06),transparent_74%)] opacity-45 blur-[64px] [animation-delay:-12s]" />
      <div className="absolute inset-y-0 left-0 z-[1] w-[min(64%,880px)] bg-[linear-gradient(90deg,#FFFFFF_0%,#FFFFFF_54%,rgba(255,255,255,0.88)_62%,rgba(255,255,255,0)_100%)]" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(15,23,42,0.032)_100%)]" />
    </>
  );
}

function HeroAmbientMotes() {
  return (
    <>
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/40 shadow-[0_0_10px_rgba(167,139,250,0.16)]"
          style={{
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            left: `${(i * 13 + 9) % 100}%`,
            top: `${(i * 19 + 7) % 92}%`,
          }}
          animate={{ y: [0, -6, 0], opacity: [0.1, 0.22, 0.1] }}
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
          className="absolute rounded-full bg-white/35 shadow-[0_0_8px_rgba(221,214,254,0.22)] blur-[1px]"
          style={{
            width: `${3 + (i % 2)}px`,
            height: `${3 + (i % 2)}px`,
            left: `${58 + ((i * 19) % 40)}%`,
            top: `${12 + ((i * 23) % 75)}%`,
          }}
          animate={{ y: [0, -5, 0], opacity: [0.1, 0.22, 0.1] }}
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
          className="absolute rounded-full bg-violet-100/30 shadow-[0_0_12px_rgba(167,139,250,0.18)] blur-[1px]"
          style={{
            width: `${6 + (i % 3) * 4}px`,
            height: `${6 + (i % 3) * 4}px`,
            left: `${(i * 17 + 28) % 100}%`,
            top: `${(i * 23 + 10) % 88}%`,
          }}
          animate={{ y: [0, -8, 0], opacity: [0.06, 0.14, 0.06], scale: [1, 1.04, 1] }}
          transition={{
            duration: 11 + (i % 3) * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
        />
      ))}
    </>
  );
}

function HeroProjectionSweeps() {
  return (
    <svg
      className="hi-hero-projection-sweep pointer-events-none absolute -left-[12%] bottom-[3.25rem] z-[6] h-[min(28%,140px)] w-[124%] max-w-none overflow-hidden opacity-[0.38] sm:bottom-[3.5rem] lg:bottom-[4.25rem]"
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
      className="hi-hero-light-streak pointer-events-none absolute -left-[20%] bottom-[2rem] z-[5] h-[min(32%,168px)] w-[132%] max-w-none overflow-hidden opacity-85 sm:bottom-[2.25rem] lg:bottom-[3.25rem]"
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
    <div className="relative w-full min-h-[360px] flex-1 overflow-hidden lg:min-h-[520px]">
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(180deg,black_0%,black_72%,transparent_92%)]"
        aria-hidden
      >
        <div className="absolute right-[-12%] top-[2%] h-[62%] w-[min(110%,520px)] rounded-[48%] bg-[radial-gradient(ellipse_at_50%_42%,rgba(245,243,255,0.38),rgba(221,214,254,0.14),rgba(196,181,253,0.08),transparent_70%)] opacity-[0.22] blur-[96px]" />
        <div className="absolute right-[-8%] top-[8%] h-[56%] w-[58%] rounded-full bg-purple-300/16 blur-[120px]" />
        <div className="absolute right-[6%] top-[18%] h-[38%] w-[42%] rounded-full bg-violet-200/28 blur-[90px]" />
        <div className="absolute right-[-4%] top-[22%] h-[44%] w-[min(82%,440px)] rounded-[50%] bg-[radial-gradient(circle_at_42%_40%,rgba(196,181,253,0.14),rgba(167,139,250,0.08),transparent_68%)] opacity-[0.16] blur-[72px]" />
        <div className="hi-animate-blob absolute right-0 top-[24%] h-[min(34vw,260px)] w-[min(34vw,260px)] rounded-full bg-[radial-gradient(circle,rgba(221,214,254,0.16),transparent_68%)] blur-[72px] opacity-55" />
      </div>
      <div className="relative z-[2] overflow-hidden rounded-[28px] shadow-[0_0_0_1px_rgba(255,255,255,0.55),inset_0_1px_0_rgba(255,255,255,0.7)] ring-1 ring-violet-100/45">
        <div
          className="relative min-h-[360px] w-full overflow-hidden bg-[linear-gradient(165deg,#FFFFFF_0%,#FCFBFF_48%,#F7F4FF_100%)] lg:min-h-[520px]"
          aria-label="Hero visualization area"
        >
          <div className="absolute -inset-px z-10 overflow-hidden rounded-[28px] bg-[#DCCBFF]">
  <Image
    src="/images/hero-cells.png"
    alt="GLP-1 cellular visualization"
    fill
    className="object-cover object-center scale-[1.08]"
    sizes="(max-width: 1024px) 100vw, 54vw"
    priority
  />
</div>
          <div
            className="pointer-events-none absolute inset-0 z-[12] bg-[radial-gradient(ellipse_88%_72%_at_100%_0%,rgba(196,181,253,0.12),transparent_52%),linear-gradient(180deg,rgba(255,255,255,0.14)_0%,transparent_36%)]"
          aria-hidden
        />
        <div
            className="pointer-events-none absolute inset-0 z-[12] bg-[linear-gradient(90deg,rgba(255,255,255,0.18)_0%,transparent_20%,transparent_82%,rgba(238,232,255,0.12)_100%)]"
          aria-hidden
        />
        <div
            className="pointer-events-none absolute inset-0 z-[12] opacity-[0.1] mix-blend-soft-light [mask-image:linear-gradient(180deg,black_45%,black_100%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(139,92,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          aria-hidden
        />

          <HeroUltraSoftStreaks />
          <HeroProjectionSweeps />

          <div
            className="absolute bottom-6 left-4 right-4 z-20"
            aria-label="Projection metrics"
          >
            <div className="overflow-hidden lg:hidden">
              <div className="flex w-max animate-[metricMarquee_90s_linear_infinite] gap-3.5 motion-reduce:animate-none">
                {[...metricCards, ...metricCards].map((card, index) => (
                  <HeroMetricCard key={`${card.label}-mobile-${index}`} card={card} />
                ))}
              </div>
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
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className={`${dmSans.className} hero-section relative isolate min-h-0 overflow-hidden bg-white`}
    >
      <div
        className="hero-section-atmosphere pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden
      >
        <HeroAtmosphere />
        <HeroAmbientMotes />
        <div className="absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-b from-transparent to-white" />
      </div>
      <HeroNavbar />

      <div className="relative z-10 mx-auto mb-10 w-[calc(100%-24px)] max-w-[1480px] pt-[calc(72px+0.375rem)] sm:mb-12 md:mb-14 md:w-[calc(100%-48px)] md:pt-[calc(72px+0.875rem)] lg:mb-12 lg:pt-[calc(72px+1.5rem)] xl:pt-[calc(72px+2rem)]">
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

                <div className="mb-7 flex w-full max-w-[650px] flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-3.5">
                  <a
                    href="#glp1-weight-projection"
                    className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#5B21B6] px-8 text-[15px] font-bold tracking-[-0.01em] text-white shadow-[0_20px_48px_rgba(91,33,182,0.32)] transition hover:-translate-y-0.5 hover:bg-[#6d28d9] hover:shadow-[0_24px_56px_rgba(91,33,182,0.38)] sm:min-h-14 sm:flex-1 lg:h-16 lg:text-base"
                  >
                    START FREE PROJECTION
                  </a>
                  <a
                    href="#sample-report"
                    className="flex h-14 w-full items-center justify-center rounded-2xl border border-[#D9C6FF] bg-white/80 px-8 text-[15px] font-bold tracking-[-0.01em] text-[#5B21B6] shadow-[0_10px_30px_rgba(124,58,237,0.08)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_40px_rgba(124,58,237,0.12)] sm:min-h-14 sm:flex-1 lg:h-16 lg:text-base"
                  >
                    VIEW SAMPLE REPORT
                  </a>
                </div>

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
                  className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[min(100%,560px)] overflow-hidden [mask-image:linear-gradient(180deg,black_0%,black_70%,transparent_92%)] lg:-right-12 lg:-top-8"
                  aria-hidden
                >
                  <div className="absolute right-[-38%] top-0 h-[86%] w-[min(118%,660px)] rounded-[50%] bg-[radial-gradient(ellipse_at_46%_42%,rgba(245,243,255,0.28),rgba(221,214,254,0.12),transparent_68%)] opacity-[0.2] blur-[80px]" />
                  <div className="absolute right-[-8%] top-[8%] h-[68%] w-[56%] rounded-full bg-purple-300/20 blur-[110px]" />
                  <div className="absolute right-[4%] top-[20%] h-[44%] w-[40%] rounded-full bg-violet-200/30 blur-[84px]" />
                  <div className="absolute right-[-2%] top-[24%] h-[34%] w-[min(70%,400px)] rounded-[50%] bg-[radial-gradient(circle_at_48%_48%,rgba(233,213,255,0.1),transparent_72%)] opacity-[0.12] blur-[68px]" />
                </div>
                <div className="relative z-[2] flex w-full max-w-[640px] flex-col items-start lg:h-full lg:max-w-none">
                  <HeroGlassInsightModule />

                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

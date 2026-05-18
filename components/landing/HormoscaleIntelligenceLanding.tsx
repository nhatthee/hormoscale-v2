"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Check,
  ChevronRight,
  FileText,
  Lock,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

function PageAtmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_130%_85%_at_50%_-15%,rgba(255,255,255,0.98)_0%,transparent_52%),radial-gradient(ellipse_90%_55%_at_5%_35%,rgba(237,233,254,0.55),transparent_48%),radial-gradient(ellipse_75%_50%_at_92%_25%,rgba(224,231,255,0.48),transparent_46%),radial-gradient(ellipse_110%_65%_at_50%_105%,rgba(204,251,241,0.38),transparent_58%),linear-gradient(180deg,#fefeff_0%,#faf7ff_32%,#f2ecff_55%,#ecfdf9_82%,#faf8ff_100%)]" />
      <div className="hi-animate-blob absolute -left-[14%] top-[14%] h-[min(56vw,520px)] w-[min(56vw,520px)] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.26),transparent_68%)] blur-[88px]" />
      <div className="hi-animate-blob absolute -right-[10%] top-[38%] h-[min(48vw,460px)] w-[min(48vw,460px)] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.16),transparent_72%)] blur-[96px] [animation-delay:-10s]" />
      <div className="absolute bottom-[5%] left-1/2 h-[min(62vh,560px)] w-[min(118%,920px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_60%,rgba(20,227,214,0.16),transparent_62%)] blur-[110px]" />
      <div className="absolute inset-x-0 top-[28%] h-[45vh] bg-[radial-gradient(ellipse_95%_70%_at_50%_50%,rgba(139,92,246,0.06),transparent_72%)] blur-3xl" />
    </div>
  );
}

export default function HormoscaleLandingPageReference() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-transparent text-[#17143f]">
      <PageAtmosphere />
      <Navbar />
      <Hero />
      <ProjectionPreview />
      <IntelligenceCards />
      <ReportSection />
      <TrackingMatters />
      <FAQ />
      <FinalCTA />
    </main>
  );
}

function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-white/30 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 font-semibold tracking-tight text-[#20145f]">
          <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#6d28d9] to-[#22d3ee] shadow-lg shadow-violet-500/20">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </span>
          hormoscale
        </a>

        <div className="hidden items-center gap-9 text-sm font-medium text-[#2c2761]/75 lg:flex">
          <a href="#tools" className="transition hover:text-[#6d28d9]">Tools</a>
          <a href="#how" className="transition hover:text-[#6d28d9]">How It Works</a>
          <a href="#science" className="transition hover:text-[#6d28d9]">Science</a>
          <a href="#about" className="transition hover:text-[#6d28d9]">About</a>
          <a href="#resources" className="transition hover:text-[#6d28d9]">Resources</a>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <button className="rounded-xl border border-white/50 bg-white/30 px-4 py-2 text-sm font-medium text-[#2c2761] shadow-sm backdrop-blur-xl transition hover:bg-white/60">
            Log in
          </button>
          <button className="rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:scale-[1.02]">
            Start Free Assessment
          </button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[min(100vh,1040px)] overflow-hidden pt-28 sm:pt-32 lg:min-h-screen lg:pt-[8.5rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.98),transparent_30%),radial-gradient(circle_at_82%_26%,rgba(109,40,217,0.44),transparent_36%),radial-gradient(circle_at_74%_62%,rgba(34,211,238,0.38),transparent_32%),linear-gradient(90deg,#ffffff_0%,#f6f0ff_36%,#dcd9ff_62%,#5d6fcf_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_54%,rgba(255,255,255,0.78),transparent_24%),radial-gradient(circle_at_88%_44%,rgba(14,165,233,0.28),transparent_30%)]" />
      <div className="absolute right-0 top-0 h-full w-[64%] bg-[linear-gradient(110deg,transparent_0%,rgba(61,72,172,0.22)_28%,rgba(30,37,109,0.52)_100%)]" />
      <div className="hero-atmosphere-depth-fog pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_58%_at_70%_52%,rgba(14,165,233,0.09),transparent_52%)] mix-blend-multiply opacity-90" aria-hidden />
      <div className="pointer-events-none absolute inset-x-[-8%] bottom-0 h-[48%] bg-[radial-gradient(ellipse_100%_80%_at_50%_100%,rgba(237,233,254,0.5),transparent_58%)] blur-2xl opacity-80" aria-hidden />
      <FloatingParticles />
      <HeroAmbientMotes />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:gap-14 sm:px-6 lg:grid-cols-[0.62fr_1.38fr] lg:items-center lg:gap-x-16 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="z-10 max-w-xl pt-8 sm:pt-12 lg:pt-4"
        >
          <motion.div variants={fadeUp} className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-200/60 bg-white/45 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#237cbb] shadow-sm backdrop-blur-xl">
            <Sparkles className="h-3.5 w-3.5 text-[#7c3aed]" />
            Free GLP-1 Intelligence Tools
            <ChevronRight className="h-3.5 w-3.5" />
          </motion.div>

          <motion.h1 variants={fadeUp} className="max-w-[580px] font-serif text-[52px] font-semibold leading-[0.97] tracking-[-0.055em] text-[#161044] sm:text-[76px] lg:text-[84px]">
            See the future
            <br />
            of <span className="italic text-[#7c3aed]">your progress.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-9 max-w-[460px] text-base leading-[1.75] text-[#322d63]/76 sm:text-lg sm:leading-8">
            Advanced projection modeling, metabolic tracking, and clinical-grade insights — built to help you understand your long-term results.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button className="group inline-flex h-14 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-7 text-sm font-bold text-white shadow-[0_18px_44px_rgba(109,40,217,0.34)] transition hover:-translate-y-0.5">
              Start Free Assessment
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[12px] font-medium text-[#302a69]/72">
            <span className="inline-flex items-center gap-2"><CheckIcon />No hidden fees</span>
            <span className="inline-flex items-center gap-2"><FileText className="h-4 w-4 text-[#6d28d9]" />PDF report included</span>
            <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-[#6d28d9]" />Your data stays private</span>
          </motion.div>
        </motion.div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
      className="relative min-h-[580px] sm:min-h-[620px] lg:min-h-[min(820px,82vh)]"
    >
      <div className="absolute inset-x-[-32%] bottom-0 top-[-6%] rounded-[4.5rem] bg-[radial-gradient(circle_at_48%_52%,rgba(124,58,237,0.26),transparent_36%),radial-gradient(circle_at_68%_58%,rgba(45,212,191,0.42),transparent_30%),radial-gradient(circle_at_78%_16%,rgba(255,255,255,0.62),transparent_22%),radial-gradient(circle_at_22%_78%,rgba(196,181,253,0.18),transparent_40%)] blur-[100px]" aria-hidden />
      <div className="hi-animate-blob absolute inset-x-[-10%] top-[8%] bottom-[20%] rounded-[40%] bg-[radial-gradient(ellipse_at_60%_50%,rgba(99,102,241,0.12),transparent_70%)] blur-3xl opacity-70" aria-hidden />
      <div className="absolute right-[-100px] top-16 hidden h-[min(580px,70vh)] w-[250px] rounded-full border border-white/35 bg-white/[0.12] shadow-[0_0_60px_rgba(255,255,255,0.12)] backdrop-blur-[2px] lg:block">
        <DNAHelix />
      </div>

      <MetricCard className="left-[6%] top-10 hidden lg:block" label="Projected Total Loss" value="31.2" suffix="lbs" note="20.1% of initial weight" />
      <MetricCard className="right-[6%] top-20" label="Confidence Range" value="28.1 - 34.3" suffix="lbs" note="High Confidence" compact />

      <div className="absolute bottom-[26%] left-1/2 z-0 h-[min(48%,380px)] w-[min(108%,880px)] -translate-x-1/2 rounded-[3rem] bg-[radial-gradient(ellipse_at_50%_50%,rgba(124,58,237,0.35),rgba(34,211,238,0.15),transparent_70%)] opacity-60 blur-[72px]" aria-hidden />
      <div className="hi-volumetric-panel absolute bottom-20 left-1/2 z-[1] h-[min(38vw,360px)] min-h-[288px] w-[min(96vw,1060px)] max-w-[1060px] -translate-x-1/2 rotate-[-7deg] rounded-[2.5rem] border border-white/50 shadow-[0_52px_140px_rgba(55,45,140,0.34),0_0_100px_rgba(167,139,250,0.28),inset_0_1px_0_rgba(255,255,255,0.85)] sm:bottom-24 sm:h-[340px] lg:bottom-[8.5rem] lg:h-[min(42vw,430px)] lg:max-h-[440px]">
        <div className="absolute inset-0 rounded-[2.5rem] bg-[linear-gradient(145deg,rgba(255,255,255,0.42),rgba(124,58,237,0.09),rgba(34,211,238,0.14))]" />
        <div className="absolute inset-[1px] rounded-[2.45rem] ring-1 ring-white/25" aria-hidden />
        <div
          className="absolute inset-0 rounded-[2.5rem] opacity-[0.28]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <ProjectionSvg />
      </div>

      <div className="absolute bottom-14 left-6 right-0 z-[2] grid max-w-[560px] grid-cols-3 gap-3 lg:bottom-[5.5rem] lg:left-[14%] lg:gap-4">
        <MiniMetric value="167.8 lbs" label="Current Weight" />
        <MiniMetric value="1.2 lbs / week" label="Optimal Pace" />
        <MiniMetric value="Metabolic Shift" label="Week 4 of 12" />
      </div>
    </motion.div>
  );
}

function ProjectionSvg() {
  return (
    <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 900 280" preserveAspectRatio="none">
      <defs>
        <linearGradient id="mainLine" x1="0" x2="1">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="0.45" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <filter id="heroGlow">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M ${80 - i * 16} ${230 - i * 12} C 260 ${210 - i * 35}, 430 ${120 - i * 10}, 820 ${65 + i * 22}`}
          fill="none"
          stroke={i === 2 ? "url(#mainLine)" : i % 2 ? "rgba(103,232,249,.44)" : "rgba(139,92,246,.4)"}
          strokeWidth={i === 2 ? 5 : 1.65}
          filter={i === 2 ? "url(#heroGlow)" : undefined}
          className={i === 2 ? "hi-energy-glow-strong" : undefined}
        />
      ))}
      <circle className="hi-node-mint-bloom" cx="820" cy="65" r="10" fill="#22d3ee" filter="url(#heroGlow)" />
      <circle cx="820" cy="65" r="19" fill="none" stroke="rgba(34,211,238,.6)" strokeWidth="2" />
    </svg>
  );
}

function ProjectionPreview() {
  const points = [
    { month: "Start", value: "0 lbs", note: "Today", x: "0%", y: "70%" },
    { month: "1 Month", value: "-6 lbs", note: "Early Response", x: "23%", y: "54%" },
    { month: "3 Months", value: "-18 lbs", note: "Metabolic Shift", x: "48%", y: "42%" },
    { month: "6 Months", value: "-31 lbs", note: "Stabilization", x: "70%", y: "33%" },
    { month: "12 Months", value: "-40 lbs", note: "Sustainable Phase", x: "94%", y: "37%" },
  ];

  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_0%,rgba(255,255,255,0.92),transparent_52%),linear-gradient(180deg,rgba(255,255,255,0.72)_0%,rgba(247,241,255,0.82)_42%,rgba(251,249,255,0.88)_72%,rgba(236,253,250,0.35)_100%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_15%_60%,rgba(224,231,255,0.22),transparent_55%)] opacity-80 blur-2xl" aria-hidden />
      <WaveGrid />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">Your Projection Preview</p>
            <h2 className="max-w-[440px] font-serif text-3xl leading-tight tracking-[-0.04em] text-[#17143f] sm:text-5xl">
              Your journey, projected with clinical intelligence.
            </h2>
          </div>
          <div className="inline-flex w-fit rounded-full border border-violet-100 bg-white/60 p-1 shadow-sm backdrop-blur-xl">
            <button className="rounded-full bg-[#eee8ff] px-6 py-2 text-xs font-bold text-[#6d28d9]">LBS</button>
            <button className="rounded-full px-6 py-2 text-xs font-bold text-[#8d87b3]">%</button>
          </div>
        </div>

        <div className="relative h-[380px] rounded-3xl border border-white/50 bg-white/25 px-2 py-3 shadow-[0_32px_80px_rgba(91,33,182,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md sm:h-[440px] sm:px-4">
          <svg className="absolute inset-0 h-full w-full rounded-2xl" viewBox="0 0 1000 360" preserveAspectRatio="none">
            <defs>
              <linearGradient id="timelineLine" x1="0" x2="1">
                <stop offset="0" stopColor="#67e8f9" />
                <stop offset="0.5" stopColor="#7c3aed" />
                <stop offset="1" stopColor="#a78bfa" stopOpacity=".35" />
              </linearGradient>
              <filter id="lineGlow"><feGaussianBlur stdDeviation="4" /></filter>
            </defs>
            <path d="M 0 230 C 180 230, 260 195, 430 180 S 650 120, 780 140 S 910 155, 1000 130" fill="none" stroke="rgba(124,58,237,.14)" strokeWidth="16" filter="url(#lineGlow)" />
            <path d="M 0 230 C 180 230, 260 195, 430 180 S 650 120, 780 140 S 910 155, 1000 130" fill="none" stroke="url(#timelineLine)" strokeWidth="3" />
          </svg>
          {points.map((p, i) => (
            <div key={p.month} className="absolute -translate-x-1/2" style={{ left: p.x, top: p.y }}>
              <div className="mb-2 text-center">
                <p className="text-xs font-bold text-[#6d28d9]">{p.month}</p>
                <p className="font-serif text-3xl font-semibold tracking-[-0.04em] text-[#17143f]">{p.value}</p>
              </div>
              <div className="hi-milestone-glow mx-auto h-5 w-5 rounded-full border-[5px] border-white bg-[#8b5cf6] shadow-[0_0_28px_rgba(124,58,237,0.55)]" />
              <p className="mt-3 whitespace-nowrap text-center text-xs font-medium text-[#4c477a]/70">{p.note}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-[#56507e]/60">Projections are estimates and may vary. Not a guarantee of results.</p>
      </div>
    </section>
  );
}

function IntelligenceCards() {
  const cards = [
    { icon: TrendingUp, title: "Projection Modeling", text: "Personalized trajectory forecasts based on your biology, treatment, and goals.", visual: "curve" },
    { icon: Zap, title: "Metabolic Adaptation", text: "Understand how your metabolism evolves so you can stay ahead of plateaus.", visual: "steps" },
    { icon: Brain, title: "Response Intelligence", text: "Get insights into your estimated responder profile and what to expect next.", visual: "score" },
  ];

  return (
    <section id="tools" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_60%_at_50%_10%,rgba(255,255,255,0.65),transparent_52%),radial-gradient(ellipse_80%_50%_at_85%_85%,rgba(196,181,253,0.14),transparent_50%)]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <p className="mb-8 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">Intelligence that goes beyond the scale</p>
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-7">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group relative min-h-[280px] overflow-hidden rounded-[2rem] border border-white/85 bg-gradient-to-br from-white/75 via-white/48 to-[rgba(236,253,245,0.38)] p-8 shadow-[0_32px_100px_rgba(91,33,182,0.11),0_2px_0_rgba(255,255,255,0.95)_inset,0_0_0_1px_rgba(255,255,255,0.35)_inset] backdrop-blur-[22px] transition duration-500 ease-out hover:-translate-y-[3px] hover:shadow-[0_40px_110px_rgba(91,33,182,0.16),0_0_80px_rgba(167,139,250,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.65),transparent_42%),radial-gradient(circle_at_78%_88%,rgba(139,92,246,0.14),transparent_36%),radial-gradient(circle_at_50%_50%,rgba(45,212,191,0.06),transparent_55%)]" />
              <div className="absolute -right-24 -top-24 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.18),transparent_72%)] blur-2xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
              <div className="relative flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-100/80 bg-[linear-gradient(145deg,rgba(240,234,255,0.95),rgba(255,255,255,0.55))] text-[#6d28d9] shadow-[0_8px_28px_rgba(124,58,237,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]">
                  <card.icon className="h-5 w-5" />
                </div>
                <button
                  type="button"
                  className="rounded-xl border border-white/70 bg-white/50 p-2.5 text-[#8b5cf6] shadow-sm backdrop-blur-md transition group-hover:border-violet-200/90 group-hover:bg-white/70"
                  aria-label="Learn more"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="relative mt-6">
                <h3 className="font-serif text-[1.35rem] font-semibold tracking-[-0.03em] text-[#161044] sm:text-xl">{card.title}</h3>
                <p className="mt-4 max-w-[260px] text-sm leading-[1.75] text-[#4c477a]/78">{card.text}</p>
              </div>
              <CardVisual type={card.visual} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReportSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_25%_45%,rgba(224,231,255,0.4),transparent_58%),radial-gradient(ellipse_50%_45%_at_90%_20%,rgba(204,251,241,0.18),transparent_50%)]" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[min(90vw,720px)] w-[min(90vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.08),transparent_68%)] blur-3xl" aria-hidden />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative mx-auto h-[420px] w-full max-w-[520px] sm:h-[480px] lg:mx-0 lg:h-[540px] lg:max-w-none">
          <div className="absolute left-1/2 top-16 z-[5] h-[400px] w-[280px] -translate-x-1/2 rounded-[1.75rem] bg-[radial-gradient(ellipse_at_50%_35%,rgba(124,58,237,0.22),rgba(34,211,238,0.12),transparent_72%)] blur-[40px]" aria-hidden />
          <ReportPage className="left-0 top-[5.5rem] rotate-[-3deg] scale-90 opacity-[0.82]" title="Estimate Summary" />
          <ReportCover />
          <ReportPage className="right-0 top-20 rotate-[3deg] scale-95 opacity-[0.82] sm:right-2" title="Generic Outcome" />
        </div>
        <div className="lg:pl-4">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">Your Clinical Intelligence Report</p>
          <h2 className="max-w-[460px] font-serif text-4xl leading-[1.08] tracking-[-0.045em] text-[#161044] sm:text-[2.75rem]">
            A report that reveals what matters.
          </h2>
          <ul className="mt-10 space-y-5 text-sm font-medium leading-relaxed text-[#443e78]/82">
            {[
              "Personalized projections",
              "Metabolic & response insights",
              "Treatment guidance",
              "Progress tracking roadmap",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3"><Check className="h-4 w-4 text-[#6d28d9]" />{item}</li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-10 inline-flex items-center gap-3 rounded-xl border border-violet-200/90 bg-gradient-to-br from-white/75 to-white/50 px-7 py-3.5 text-sm font-bold text-[#6d28d9] shadow-[0_16px_44px_rgba(124,58,237,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl transition hover:border-violet-300 hover:shadow-[0_20px_56px_rgba(124,58,237,0.16)]"
          >
            See Sample Report <FileText className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function TrackingMatters() {
  const items = [
    { icon: BarChart3, title: "See the big picture", text: "Understand your long-term trajectory, not just daily scale changes." },
    { icon: Target, title: "Stay ahead of plateaus", text: "Identify metabolic shifts early and adjust your plan with confidence." },
    { icon: ShieldCheck, title: "Build real confidence", text: "Data-driven insights help you stay motivated and in control of your journey." },
    { icon: Brain, title: "Make smarter decisions", text: "Know what’s working, what’s not, and where to focus next." },
  ];

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(255,255,255,0.55),transparent_50%)]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <p className="mb-10 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">Why tracking matters everything</p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="flex gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#eee8ff] text-[#7c3aed]"><item.icon className="h-6 w-6" /></div>
              <div>
                <h3 className="text-sm font-bold text-[#17143f]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#4c477a]/70">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const questions = [
    "How accurate are the projections?",
    "Is my data safe and private?",
    "Do I need to be on GLP-1 medication?",
    "How is this different from other calculators?",
    "What’s included in the free assessment?",
    "Can I update my assessment later?",
  ];

  return (
    <section className="relative overflow-hidden py-14 sm:py-16">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(237,233,254,0.25)_50%,transparent_100%)]" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <p className="mb-10 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">Frequently Asked Questions</p>
        <div className="grid gap-4 lg:grid-cols-2">
          {questions.map((q) => (
            <button
              key={q}
              type="button"
              className="flex items-center justify-between rounded-xl border border-white/80 bg-white/55 px-6 py-4 text-left text-sm font-semibold text-[#312b66] shadow-[0_12px_40px_rgba(91,33,182,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl transition hover:border-violet-100 hover:bg-white/90"
            >
              {q}
              <span className="text-xl text-[#6d28d9]">+</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden rounded-t-[2rem] py-24 text-white sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_75%_35%,rgba(192,132,252,0.42),transparent_45%),radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.2),transparent_26%),radial-gradient(ellipse_100%_70%_at_50%_110%,rgba(91,33,182,0.55),transparent_50%),linear-gradient(125deg,#0a041f_0%,#150a45_28%,#2a1570_55%,#5b21b6_88%,#6d28d9_100%)]" />
      <div className="hi-animate-blob pointer-events-none absolute -left-[20%] bottom-[-15%] h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.22),transparent_70%)] blur-[100px]" aria-hidden />
      <FloatingParticles />
      <CTAAmbientMotes />
      <div className="absolute right-[6%] top-1/2 hidden h-[min(18rem,40vw)] w-[min(18rem,40vw)] max-h-80 max-w-80 -translate-y-1/2 rounded-full border border-white/25 bg-white/[0.09] shadow-[0_0_120px_rgba(192,132,252,0.35),0_0_80px_rgba(255,255,255,0.12)] backdrop-blur-md lg:block">
        <div className="absolute inset-8 rounded-full border border-white/20 bg-white/10" />
        <div className="absolute left-10 top-12 h-5 w-5 rounded-full bg-white/45" />
        <div className="absolute right-12 top-20 h-8 w-8 rounded-full bg-violet-200/45" />
        <div className="absolute bottom-14 left-20 h-7 w-7 rounded-full bg-cyan-200/35" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-violet-200">Your journey is unique</p>
        <h2 className="max-w-[560px] font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-6xl">Your insights should be too.</h2>
        <p className="mt-6 max-w-[420px] text-sm leading-7 text-white/78">Start your free assessment and unlock your personalized GLP-1 intelligence.</p>
        <button
          type="button"
          className="mt-10 inline-flex h-14 items-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-bold text-[#5b21b6] shadow-[0_24px_60px_rgba(255,255,255,0.2),inset_0_1px_0_rgba(255,255,255,0.95)] transition duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_28px_72px_rgba(255,255,255,0.28)] motion-reduce:transition-none"
        >
          Start Free Assessment <ArrowRight className="h-4 w-4" />
        </button>
        <div className="mt-6 flex flex-wrap gap-6 text-xs text-white/75">
          <span className="flex items-center gap-2"><CheckIcon light />Takes 2 minutes</span>
          <span className="flex items-center gap-2"><CheckIcon light />No credit card required</span>
        </div>
      </div>
    </section>
  );
}

function CheckIcon({ light = false }: { light?: boolean }) {
  return <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${light ? "border-white/50" : "border-[#7c3aed]/40"}`}><Check className="h-2.5 w-2.5" /></span>;
}

function MiniMetric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/28 bg-white/[0.14] px-4 py-3 text-white shadow-[0_22px_50px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl">
      <p className="text-sm font-bold sm:text-lg">{value}</p>
      <p className="mt-1 text-[11px] text-white/65">{label}</p>
    </div>
  );
}

function HeroAmbientMotes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/30 shadow-[0_0_14px_rgba(255,255,255,0.28)]"
          style={{
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
            left: `${(i * 11 + 7) % 100}%`,
            top: `${(i * 17 + 11) % 95}%`,
          }}
          animate={{ y: [0, -8, 0], opacity: [0.12, 0.4, 0.12] }}
          transition={{ duration: 10 + (i % 6), repeat: Infinity, ease: "easeInOut", delay: i * 0.31 }}
        />
      ))}
    </div>
  );
}

function CTAAmbientMotes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {[...Array(16)].map((_, i) => (
        <motion.span
          key={`cta-${i}`}
          className="absolute rounded-full bg-violet-200/40 shadow-[0_0_22px_rgba(196,181,253,0.45)]"
          style={{
            width: `${3 + (i % 4)}px`,
            height: `${3 + (i % 4)}px`,
            left: `${(i * 13 + 5) % 98}%`,
            top: `${(i * 19 + 9) % 92}%`,
          }}
          animate={{ y: [0, -12, 0], opacity: [0.18, 0.55, 0.18] }}
          transition={{ duration: 12 + (i % 5), repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
        />
      ))}
    </div>
  );
}

function MetricCard({ className, label, value, suffix, note, compact }: { className?: string; label: string; value: string; suffix: string; note: string; compact?: boolean }) {
  return (
    <div
      className={`absolute z-20 rounded-2xl border border-white/45 bg-white/[0.18] p-4 text-white shadow-[0_28px_70px_rgba(25,20,80,0.4),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl ${compact ? "w-[180px]" : "w-[210px]"} ${className ?? ""}`}
    >
      <p className="text-[11px] font-semibold text-white/72">{label}</p>
      <p className="mt-2 font-serif text-3xl font-semibold tracking-[-0.04em]">{value} <span className="text-base font-medium">{suffix}</span></p>
      <p className="mt-1 text-[11px] text-cyan-100/80">{note}</p>
    </div>
  );
}

function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {[...Array(18)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/40 shadow-[0_0_22px_rgba(255,255,255,0.4)]"
          style={{
            width: `${5 + (i % 5) * 4}px`,
            height: `${5 + (i % 5) * 4}px`,
            left: `${(i * 17) % 96}%`,
            top: `${(i * 23) % 88}%`,
          }}
          animate={{ y: [0, -12, 0], opacity: [0.18, 0.48, 0.18] }}
          transition={{ duration: 9 + (i % 5), repeat: Infinity, ease: "easeInOut", delay: i * 0.24 }}
        />
      ))}
    </div>
  );
}

function DNAHelix() {
  return (
    <svg className="h-full w-full" viewBox="0 0 180 520" fill="none">
      <path d="M30 20C150 80 150 140 30 200C150 260 150 320 30 380C150 440 150 500 30 560" stroke="rgba(255,255,255,.45)" strokeWidth="5" />
      <path d="M150 20C30 80 30 140 150 200C30 260 30 320 150 380C30 440 30 500 150 560" stroke="rgba(103,232,249,.45)" strokeWidth="5" />
      {[...Array(12)].map((_, i) => (
        <line key={i} x1="38" y1={40 + i * 40} x2="142" y2={40 + i * 40} stroke="rgba(255,255,255,.22)" strokeWidth="3" />
      ))}
    </svg>
  );
}

function WaveGrid() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[480px] opacity-[0.78]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.22),transparent_42%),radial-gradient(ellipse_at_65%_58%,rgba(139,92,246,0.24),transparent_48%),radial-gradient(ellipse_at_30%_70%,rgba(224,231,255,0.35),transparent_55%)]" />
      <div
        className="absolute inset-x-[-10%] bottom-[-28%] h-[320px] rotate-[-2deg] rounded-[50%] opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(124,58,237,.24) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
    </div>
  );
}

function CardVisual({ type }: { type: string }) {
  if (type === "score") {
    return (
      <div className="absolute bottom-8 right-8 flex h-28 w-28 items-center justify-center rounded-full border-[7px] border-[#ece6ff] border-r-[#7c3aed] border-t-[#7c3aed]">
        <span className="font-serif text-3xl font-semibold text-[#7c3aed]">82%</span>
      </div>
    );
  }
  return (
    <svg className="absolute bottom-6 right-6 h-28 w-[190px] opacity-95" viewBox="0 0 190 112" fill="none">
      <defs>
        <linearGradient id={`card-${type}`} x1="0" x2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <path d={type === "curve" ? "M8 90 C45 42, 88 45, 178 58" : "M10 92 C32 78, 52 63, 74 62 C100 60, 116 46, 133 35 C150 24, 160 18, 180 13"} stroke={`url(#card-${type})`} strokeWidth="3" fill="none" />
      {[30, 70, 110, 150].map((x, i) => <line key={x} x1={x} y1="18" x2={x} y2="98" stroke="rgba(124,58,237,.12)" />)}
    </svg>
  );
}

function ReportPage({ className, title }: { className?: string; title: string }) {
  return (
    <div
      className={`absolute h-[270px] w-[198px] rounded-2xl border border-white/75 bg-gradient-to-br from-white/82 to-white/58 p-5 shadow-[0_28px_88px_rgba(80,65,150,0.18),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-xl ${className ?? ""}`}
    >
      <p className="text-[10px] font-bold uppercase tracking-widest text-violet-400">Hormoscale</p>
      <h4 className="mt-4 font-serif text-lg font-semibold">{title}</h4>
      <div className="mt-6 space-y-3">
        {[1, 2, 3].map((i) => <div key={i} className="h-3 rounded-full bg-violet-100" />)}
      </div>
      <div className="absolute bottom-5 left-5 right-5 h-20 rounded-xl bg-[radial-gradient(circle_at_65%_35%,rgba(34,211,238,.25),transparent_40%),linear-gradient(135deg,rgba(124,58,237,.18),rgba(255,255,255,.2))]" />
    </div>
  );
}

function ReportCover() {
  return (
    <div className="absolute left-1/2 top-6 z-10 h-[400px] w-[268px] -translate-x-1/2 rounded-[1.75rem] border border-white/90 bg-[linear-gradient(152deg,rgba(255,255,255,0.92),rgba(238,232,255,0.78),rgba(236,253,250,0.35))] p-8 shadow-[0_44px_120px_rgba(65,50,140,0.26),0_0_100px_rgba(167,139,250,0.2),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-white/50 backdrop-blur-[20px]">
      <p className="text-[11px] font-bold tracking-tight text-[#6d28d9]">✦ hormoscale</p>
      <h3 className="mt-9 font-serif text-[1.85rem] leading-[1.12] tracking-[-0.04em] text-[#161044] sm:text-[2rem]">Clinical Intelligence Report</h3>
      <div className="absolute bottom-8 left-8 right-8 h-40 rounded-[1.35rem] border border-white/45 bg-[radial-gradient(circle_at_48%_42%,rgba(124,58,237,0.28),transparent_40%),radial-gradient(circle_at_70%_58%,rgba(34,211,238,0.26),transparent_42%),linear-gradient(160deg,rgba(255,255,255,0.5),rgba(237,233,254,0.25))] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]" />
    </div>
  );
}

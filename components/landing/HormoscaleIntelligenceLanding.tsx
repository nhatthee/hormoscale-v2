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

export default function HormoscaleLandingPageReference() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf9ff] text-[#17143f]">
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
    <section className="relative min-h-[920px] overflow-hidden pt-28 sm:pt-32 lg:min-h-screen lg:pt-36">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.96),transparent_30%),radial-gradient(circle_at_85%_28%,rgba(109,40,217,0.38),transparent_38%),radial-gradient(circle_at_76%_65%,rgba(34,211,238,0.32),transparent_34%),linear-gradient(90deg,#ffffff_0%,#f6f0ff_38%,#dcd9ff_64%,#5d6fcf_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_58%,rgba(255,255,255,0.68),transparent_26%),radial-gradient(circle_at_88%_48%,rgba(14,165,233,0.22),transparent_32%)]" />
      <div className="absolute right-0 top-0 h-full w-[62%] bg-[linear-gradient(110deg,transparent_0%,rgba(61,72,172,0.18)_30%,rgba(30,37,109,0.45)_100%)]" />
      <FloatingParticles />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:px-8">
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

          <motion.h1 variants={fadeUp} className="max-w-[560px] font-serif text-[52px] font-semibold leading-[0.97] tracking-[-0.055em] text-[#161044] sm:text-[76px] lg:text-[82px]">
            See the future
            <br />
            of <span className="italic text-[#7c3aed]">your progress.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-8 max-w-[440px] text-base leading-8 text-[#322d63]/72 sm:text-lg">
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
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative min-h-[520px] lg:min-h-[690px]"
    >
      <div className="absolute inset-x-[-20%] bottom-4 top-0 rounded-[4rem] bg-[radial-gradient(circle_at_52%_48%,rgba(124,58,237,0.22),transparent_33%),radial-gradient(circle_at_72%_54%,rgba(45,212,191,0.38),transparent_26%),radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.55),transparent_21%)] blur-2xl" />
      <div className="absolute right-[-90px] top-20 hidden h-[520px] w-[230px] rounded-full border border-white/30 bg-white/10 blur-[0.2px] lg:block">
        <DNAHelix />
      </div>

      <MetricCard className="left-[10%] top-12 hidden lg:block" label="Projected Total Loss" value="31.2" suffix="lbs" note="20.1% of initial weight" />
      <MetricCard className="right-[10%] top-24" label="Confidence Range" value="28.1 - 34.3" suffix="lbs" note="High Confidence" compact />

      <div className="absolute bottom-28 left-1/2 h-[280px] w-[720px] -translate-x-1/2 rotate-[-8deg] rounded-[2.25rem] border border-white/30 bg-white/10 shadow-[0_40px_100px_rgba(70,60,180,0.28)] backdrop-blur-sm sm:w-[860px] lg:bottom-36 lg:w-[900px]">
        <div className="absolute inset-0 rounded-[2.25rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.28),rgba(124,58,237,0.08),rgba(34,211,238,0.12))]" />
        <div
          className="absolute inset-0 rounded-[2.25rem] opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <ProjectionSvg />
      </div>

      <div className="absolute bottom-16 left-8 right-0 grid max-w-[520px] grid-cols-3 gap-3 lg:bottom-20 lg:left-[18%]">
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
          <feGaussianBlur stdDeviation="6" result="blur" />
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
          stroke={i === 2 ? "url(#mainLine)" : i % 2 ? "rgba(103,232,249,.42)" : "rgba(139,92,246,.38)"}
          strokeWidth={i === 2 ? 4 : 1.5}
          filter={i === 2 ? "url(#heroGlow)" : undefined}
        />
      ))}
      <circle cx="820" cy="65" r="9" fill="#22d3ee" filter="url(#heroGlow)" />
      <circle cx="820" cy="65" r="17" fill="none" stroke="rgba(34,211,238,.55)" strokeWidth="2" />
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
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7f1ff_55%,#fbf9ff_100%)] py-20 sm:py-24">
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

        <div className="relative h-[360px] sm:h-[420px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 360" preserveAspectRatio="none">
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
              <div className="mx-auto h-5 w-5 rounded-full border-[5px] border-white bg-[#8b5cf6] shadow-[0_0_24px_rgba(124,58,237,0.55)]" />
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
    <section id="tools" className="relative bg-[#fbf9ff] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">Intelligence that goes beyond the scale</p>
        <div className="grid gap-5 lg:grid-cols-3">
          {cards.map((card) => (
            <div key={card.title} className="group relative min-h-[260px] overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/55 p-7 shadow-[0_20px_70px_rgba(90,70,160,0.08)] backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_24px_90px_rgba(90,70,160,0.14)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_74%,rgba(139,92,246,0.16),transparent_28%),radial-gradient(circle_at_82%_45%,rgba(34,211,238,0.13),transparent_24%)]" />
              <div className="relative flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f0eaff] text-[#6d28d9]"><card.icon className="h-5 w-5" /></div>
                <button className="rounded-xl border border-violet-100 bg-white/55 p-2 text-[#8b5cf6]"><ChevronRight className="h-4 w-4" /></button>
              </div>
              <div className="relative mt-5">
                <h3 className="font-serif text-xl font-semibold tracking-[-0.03em]">{card.title}</h3>
                <p className="mt-4 max-w-[230px] text-sm leading-7 text-[#4c477a]/72">{card.text}</p>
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
    <section className="relative bg-[#fbf9ff] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative h-[360px] sm:h-[440px]">
          <ReportPage className="left-0 top-24 rotate-[-3deg] scale-90 opacity-80" title="Estimate Summary" />
          <ReportCover />
          <ReportPage className="right-8 top-20 rotate-[3deg] scale-95 opacity-80" title="Generic Outcome" />
        </div>
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">Your Clinical Intelligence Report</p>
          <h2 className="max-w-[430px] font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
            A report that reveals what matters.
          </h2>
          <ul className="mt-8 space-y-4 text-sm font-medium text-[#443e78]/78">
            {[
              "Personalized projections",
              "Metabolic & response insights",
              "Treatment guidance",
              "Progress tracking roadmap",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3"><Check className="h-4 w-4 text-[#6d28d9]" />{item}</li>
            ))}
          </ul>
          <button className="mt-9 inline-flex items-center gap-3 rounded-xl border border-violet-200 bg-white/60 px-6 py-3 text-sm font-bold text-[#6d28d9] shadow-sm backdrop-blur-xl transition hover:bg-white">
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
    <section className="bg-[#fbf9ff] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <p className="mb-8 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">Why tracking matters everything</p>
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
    <section className="bg-[#fbf9ff] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <p className="mb-8 text-xs font-bold uppercase tracking-[0.16em] text-[#6d28d9]">Frequently Asked Questions</p>
        <div className="grid gap-4 lg:grid-cols-2">
          {questions.map((q) => (
            <button key={q} className="flex items-center justify-between rounded-xl border border-violet-100 bg-white/55 px-6 py-4 text-left text-sm font-semibold text-[#312b66] shadow-sm backdrop-blur-xl transition hover:bg-white">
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
    <section className="relative overflow-hidden rounded-t-[1.75rem] bg-[#16085a] py-20 text-white sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(168,85,247,0.55),transparent_28%),radial-gradient(circle_at_23%_38%,rgba(255,255,255,0.17),transparent_25%),linear-gradient(90deg,#170b58,#38138c_58%,#7c3aed)]" />
      <FloatingParticles />
      <div className="absolute right-[8%] top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 shadow-[0_0_100px_rgba(255,255,255,0.22)] backdrop-blur-sm lg:block">
        <div className="absolute inset-8 rounded-full border border-white/20 bg-white/10" />
        <div className="absolute left-10 top-12 h-5 w-5 rounded-full bg-white/45" />
        <div className="absolute right-12 top-20 h-8 w-8 rounded-full bg-violet-200/45" />
        <div className="absolute bottom-14 left-20 h-7 w-7 rounded-full bg-cyan-200/35" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-violet-200">Your journey is unique</p>
        <h2 className="max-w-[560px] font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-6xl">Your insights should be too.</h2>
        <p className="mt-6 max-w-[420px] text-sm leading-7 text-white/78">Start your free assessment and unlock your personalized GLP-1 intelligence.</p>
        <button className="mt-9 inline-flex h-13 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#5b21b6] shadow-xl transition hover:-translate-y-0.5">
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
    <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white shadow-lg backdrop-blur-xl">
      <p className="text-sm font-bold sm:text-lg">{value}</p>
      <p className="mt-1 text-[11px] text-white/65">{label}</p>
    </div>
  );
}

function MetricCard({ className, label, value, suffix, note, compact }: { className?: string; label: string; value: string; suffix: string; note: string; compact?: boolean }) {
  return (
    <div className={`absolute z-20 rounded-2xl border border-white/35 bg-white/13 p-4 text-white shadow-xl backdrop-blur-xl ${compact ? "w-[180px]" : "w-[210px]"} ${className ?? ""}`}>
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
          className="absolute rounded-full bg-white/45 shadow-[0_0_24px_rgba(255,255,255,0.55)]"
          style={{
            width: `${6 + (i % 5) * 5}px`,
            height: `${6 + (i % 5) * 5}px`,
            left: `${(i * 17) % 96}%`,
            top: `${(i * 23) % 88}%`,
          }}
          animate={{ y: [0, -18, 0], opacity: [0.25, 0.75, 0.25] }}
          transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.17 }}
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
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] opacity-70">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.18),transparent_45%),radial-gradient(ellipse_at_65%_60%,rgba(139,92,246,0.20),transparent_50%)]" />
      <div
        className="absolute inset-x-[-10%] bottom-[-26%] h-[280px] rotate-[-2deg] rounded-[50%] opacity-40"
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
    <div className={`absolute h-[260px] w-[190px] rounded-2xl border border-violet-100 bg-white/70 p-5 shadow-[0_20px_70px_rgba(80,70,150,0.13)] backdrop-blur-xl ${className ?? ""}`}>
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
    <div className="absolute left-1/2 top-8 z-10 h-[340px] w-[235px] -translate-x-1/2 rounded-[1.6rem] border border-white/75 bg-[linear-gradient(145deg,rgba(255,255,255,0.86),rgba(238,232,255,0.72))] p-7 shadow-[0_30px_90px_rgba(80,70,150,0.18)] backdrop-blur-xl">
      <p className="text-[11px] font-bold tracking-tight text-[#6d28d9]">✦ hormoscale</p>
      <h3 className="mt-8 font-serif text-3xl leading-tight tracking-[-0.04em]">Clinical Intelligence Report</h3>
      <div className="absolute bottom-7 left-7 right-7 h-36 rounded-[1.25rem] bg-[radial-gradient(circle_at_52%_44%,rgba(124,58,237,.25),transparent_38%),radial-gradient(circle_at_68%_60%,rgba(34,211,238,.24),transparent_40%),rgba(255,255,255,.35)]" />
    </div>
  );
}

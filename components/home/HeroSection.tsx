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
import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
  { label: "Estimated Response", value: "-12.4 lbs", sub: "At 48 weeks" },
  { label: "Confidence Score", value: "92%" },
  { label: "Weight Range", value: "11.8–14.9 lbs" },
  { label: "Clinical Source", value: "STEP & SURMOUNT" },
  { label: "Projection Accuracy", value: "92%" },
] as const;

function HeroGlassInsightModule() {
  return (
    <div className="relative min-h-[320px] w-full flex-1 overflow-hidden rounded-[28px] drop-shadow-[0_20px_60px_rgba(124,58,237,0.18)] sm:min-h-[360px] lg:min-h-0">
      <img
        src="/images/hero-cells.png"
        alt="GLP-1 biotech cells"
        className="absolute inset-0 h-full w-full object-cover brightness-[1.03] contrast-[1.08] saturate-[1.08]"
      />

      <div
        className="absolute bottom-6 left-0 right-0 z-10 overflow-hidden px-6"
        aria-label="Projection metrics"
      >
        <div className="flex w-max animate-[metricMarquee_80s_linear_infinite] gap-4 motion-reduce:animate-none">
          {[...metricCards, ...metricCards].map((card, index) => (
            <div
              key={`${card.label}-${index}`}
              className="min-h-[118px] w-[154px] shrink-0 overflow-hidden rounded-[24px] border-0 bg-white/72 px-4 py-4 shadow-[0_14px_36px_rgba(76,29,149,0.10),inset_0_1px_0_rgba(255,255,255,0.55)] backdrop-blur-md"
            >
              <p className="break-words text-[10px] font-bold uppercase leading-[1.35] tracking-[0.18em] text-[#7C6FA8]">
                {card.label}
              </p>

              <p className="mt-3 break-words text-[18px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#3B0F8F]">
                {card.value}
              </p>

              {"sub" in card && card.sub ? (
                <p className="mt-2 break-words text-[12px] font-medium leading-snug text-[#5F6980]">
                  {card.sub}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className={`${dmSans.className} relative min-h-0 overflow-x-visible overflow-y-visible lg:overflow-hidden bg-white`}
    >
      <HeroNavbar />

      <div className="relative z-[5] mx-auto mb-10 w-[calc(100%-24px)] max-w-[1480px] pt-[calc(72px+0.375rem)] sm:mb-12 md:mb-14 md:w-[calc(100%-48px)] md:pt-[calc(72px+0.875rem)] lg:mb-20 lg:pt-[calc(72px+1.5rem)] xl:pt-[calc(72px+2rem)]">
        <div className="overflow-x-visible overflow-y-visible rounded-[24px] border-0 bg-white shadow-none lg:overflow-x-clip lg:rounded-[32px]">
          <div className="px-6 py-6 lg:px-10 lg:py-8 xl:px-12">
            <div className="grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] lg:items-stretch lg:gap-x-12 lg:gap-y-10 xl:gap-x-16">
              <div className="relative z-20 mx-auto flex w-full max-w-[640px] flex-col justify-start pt-0 lg:mx-0 lg:h-full">
                <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(124,58,237,0.12)] bg-[rgba(124,58,237,0.06)] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.26em] text-[rgba(109,40,217,0.85)] sm:text-[11px]">
                  <Sparkles className="size-3.5 shrink-0 text-[#6D28D9]" strokeWidth={2} aria-hidden />
                  FREE GLP-1 INTELLIGENCE TOOLS
                </div>

                <h1 className="mb-5 max-w-[660px] text-[36px] font-semibold leading-[0.96] tracking-[-0.045em] text-[#0B1026] sm:text-[42px] md:text-[48px] lg:text-[46px] xl:text-[52px] 2xl:text-[56px]">
                  <span className="block">See what&apos;s ahead.</span>
                  <span className="block text-[#6D28D9]">Track what matters.</span>
                  <span className="block">Understand your progress.</span>
                </h1>

                <p className="mb-7 max-w-[620px] text-[16px] font-medium leading-[1.55] text-[#5F6980] lg:text-[17px]">
                  Built from clinical trial data to help you project results and track progress with
                  confidence.
                </p>

                <div className="mb-8 grid grid-cols-2 gap-x-10 gap-y-5">
                  {featureItems.map(({ label, Icon }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[rgba(124,58,237,0.08)] text-[#5B21B6]">
                        <Icon className="size-[18px]" strokeWidth={1.85} aria-hidden />
                      </div>
                      <p className="text-[13px] font-semibold leading-snug text-[#0B1026] sm:text-[14px]">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                <a
                  href="#tools"
                  className="mb-7 flex h-14 w-full max-w-[650px] items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#2f0b91_0%,#4c1d95_100%)] text-[15px] font-bold tracking-[-0.01em] text-white shadow-[0_16px_34px_rgba(47,11,145,0.16)] transition hover:-translate-y-0.5 hover:brightness-110 lg:h-16 lg:text-base"
                >
                  START FREE ASSESSMENT
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </a>

                <ul className="mt-auto flex max-w-[650px] flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2">
                  {microTrust.map(({ label, Icon }, i) => (
                    <li key={label} className="flex items-center gap-2">
                      <Icon className="size-4 shrink-0 text-[#6D28D9]" strokeWidth={1.85} aria-hidden />
                      <span className="text-[12px] font-medium text-[#526078] sm:text-[13px]">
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

              <div className="relative flex min-h-0 min-w-0 justify-center lg:flex lg:h-full lg:justify-end lg:self-stretch">
                <div className="flex w-full max-w-[640px] flex-col items-start lg:h-full lg:max-w-none">
                  <HeroGlassInsightModule />

                  <p className="mt-4 flex shrink-0 items-center gap-2">
                    <FileText className="size-4 shrink-0 text-[#6D28D9]" strokeWidth={1.85} aria-hidden />
                    <span className="text-[12px] font-medium text-[#526078] sm:text-[13px]">
                      Built on STEP &amp; SURMOUNT clinical trial data
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

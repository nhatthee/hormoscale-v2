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

const ACCENT = "#00EAE4";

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

const glassPanel =
  "rounded-[24px] border border-white/[0.11] bg-[linear-gradient(168deg,rgba(255,255,255,0.092)_0%,rgba(255,255,255,0.034)_42%,rgba(255,255,255,0.02)_100%)] shadow-[0_40px_120px_rgba(0,0,0,0.58),0_0_140px_rgba(0,214,201,0.08),inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(0,0,0,0.22)] backdrop-blur-[24px] backdrop-saturate-150";

function GlassInsightModule() {
  return (
    <div
      className={`relative min-h-[300px] w-full flex-1 overflow-hidden sm:min-h-[340px] lg:min-h-0 ${glassPanel}`}
    >
      <div className="absolute inset-0 bg-[#02070A]/55" aria-hidden />
      <img
        src="/images/hero-cells.png"
        alt="GLP-1 biotech cells"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.88] brightness-[0.92] contrast-[1.05] saturate-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#02070A]/90 via-[#02070A]/35 to-transparent" aria-hidden />

      <div
        className="absolute bottom-5 left-0 right-0 z-10 overflow-hidden px-4 sm:bottom-6 sm:px-5"
        aria-label="Projection metrics"
      >
        <div className="flex w-max gap-3 sm:gap-4 landing-hero-v2-test-marquee-track motion-reduce:animate-none">
          {[...metricCards, ...metricCards].map((card, index) => (
            <div
              key={`${card.label}-${index}`}
              className="min-h-[108px] w-[148px] shrink-0 overflow-hidden rounded-[20px] border border-white/[0.12] bg-[linear-gradient(168deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.028)_100%)] px-3.5 py-3.5 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-md sm:min-h-[118px] sm:w-[154px]"
            >
              <p className="break-words text-[9px] font-bold uppercase leading-[1.35] tracking-[0.16em] text-white/48 sm:text-[10px]">
                {card.label}
              </p>
              <p
                className="mt-2.5 break-words text-[17px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[18px]"
                style={{ color: ACCENT }}
              >
                {card.value}
              </p>
              {"sub" in card && card.sub ? (
                <p className="mt-2 break-words text-[11px] font-medium leading-snug text-white/45 sm:text-[12px]">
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

export function LandingHeroV2Test() {
  return (
    <section className="relative isolate min-h-auto overflow-x-clip bg-transparent px-6 pt-28 pb-20 text-white lg:min-h-[92vh] lg:px-0 lg:pt-[96px] lg:pb-36">
      <style
        dangerouslySetInnerHTML={{
          __html: `
@keyframes landing-hero-v2-test-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.landing-hero-v2-test-marquee-track {
  animation: landing-hero-v2-test-marquee 75s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .landing-hero-v2-test-marquee-track {
    animation: none;
  }
}
`,
        }}
      />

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
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.11] mix-blend-soft-light"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 12% 22%, rgba(196,181,253,0.55), transparent 52%), radial-gradient(ellipse 70% 50% at 88% 18%, rgba(129,140,248,0.45), transparent 50%), radial-gradient(ellipse 55% 40% at 50% 85%, rgba(94,234,212,0.12), transparent 55%)",
          }}
        />
        <div
          className="pointer-events-none absolute left-1/2 top-[38%] h-[min(55vh,420px)] w-[min(110vw,880px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_50%,rgba(20,227,214,0.06),transparent_68%)] blur-[100px] opacity-70"
          aria-hidden
        />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] opacity-[0.078] mix-blend-soft-light" aria-hidden>
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[min(100%,91rem)] lg:px-14 xl:px-[4.5rem]">
        <div className="overflow-x-clip rounded-[24px] border border-white/[0.12] bg-[linear-gradient(165deg,rgba(255,255,255,0.085)_0%,rgba(237,233,254,0.04)_35%,rgba(255,255,255,0.02)_52%,rgba(0,0,0,0.14)_100%)] shadow-[0_40px_100px_rgba(0,0,0,0.38),0_0_90px_rgba(0,214,201,0.06),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[24px] backdrop-saturate-150 lg:rounded-[28px]">
          <div className="px-5 py-8 sm:px-8 sm:py-9 lg:px-10 lg:py-10 xl:px-11">
            <div className="grid grid-cols-1 items-start gap-x-10 gap-y-10 lg:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] lg:items-stretch lg:gap-x-12 lg:gap-y-10 xl:gap-x-16">
              <div className="relative z-20 mx-auto flex w-full max-w-[640px] flex-col justify-start lg:mx-0 lg:h-full">
                <div
                  className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.26em] sm:text-[11px]"
                  style={{
                    borderColor: "rgba(0,234,228,0.22)",
                    backgroundColor: "rgba(0,234,228,0.08)",
                    color: ACCENT,
                  }}
                >
                  <Sparkles className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
                  FREE GLP-1 INTELLIGENCE TOOLS
                </div>

                <h1 className="mb-5 max-w-[660px] text-[34px] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-[40px] md:text-[46px] lg:text-[44px] xl:text-[50px] 2xl:text-[52px]">
                  <span className="block text-white">See what&apos;s ahead.</span>
                  <span className="mt-1 block" style={{ color: ACCENT }}>
                    Track what matters.
                  </span>
                  <span className="mt-1 block text-white">Understand your progress.</span>
                </h1>

                <p className="mb-7 max-w-[620px] text-[15px] font-medium leading-[1.6] text-white/54 sm:text-[16px] lg:text-[17px]">
                  Built from clinical trial data to help you project results and track progress with
                  confidence.
                </p>

                <div className="mb-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:gap-x-10">
                  {featureItems.map(({ label, Icon }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div
                        className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/[0.12] bg-white/[0.05]"
                        style={{ color: ACCENT }}
                      >
                        <Icon className="size-[18px]" strokeWidth={1.85} aria-hidden />
                      </div>
                      <p className="text-[12px] font-semibold leading-snug text-white/88 sm:text-[14px]">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                <a
                  href="#tools"
                  className="mb-7 flex h-[52px] w-full max-w-[650px] items-center justify-center gap-2 rounded-2xl text-[14px] font-bold tracking-[-0.01em] text-[#050A0F] shadow-[0_14px_48px_rgba(0,234,228,0.28)] transition hover:-translate-y-0.5 hover:brightness-110 sm:h-14 sm:text-[15px] lg:h-16 lg:text-base"
                  style={{ backgroundColor: ACCENT }}
                >
                  START FREE ASSESSMENT
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </a>

                <ul className="mt-auto flex max-w-[650px] flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2">
                  {microTrust.map(({ label, Icon }, i) => (
                    <li key={label} className="flex items-center gap-2">
                      <Icon className="size-4 shrink-0 opacity-90" strokeWidth={1.85} style={{ color: ACCENT }} aria-hidden />
                      <span className="text-[12px] font-medium text-white/55 sm:text-[13px]">
                        {label}
                      </span>
                      {i < microTrust.length - 1 ? (
                        <span className="hidden ps-1 text-white/25 sm:inline" aria-hidden>
                          ·
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative flex min-h-0 min-w-0 justify-center lg:flex lg:h-full lg:justify-end lg:self-stretch">
                <div className="flex w-full max-w-[640px] flex-col items-stretch lg:h-full lg:max-w-none">
                  <GlassInsightModule />

                  <p className="mt-4 flex shrink-0 items-center gap-2 text-white/52">
                    <FileText className="size-4 shrink-0" strokeWidth={1.85} style={{ color: ACCENT }} aria-hidden />
                    <span className="text-[12px] font-medium sm:text-[13px]">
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

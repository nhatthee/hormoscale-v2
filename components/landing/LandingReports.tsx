"use client";

import { ArrowRight } from "lucide-react";
import { BiotechAmbientFields } from "./BiotechAmbientFields";
import { FadeIn } from "./FadeIn";
import { LandingAtmosphere } from "./LandingAtmosphere";
import { landingShellClass } from "./landingShell";

const reports = [
  {
    title: "The Future of Metabolic Health",
    excerpt:
      "How continuous biomarker modeling is reshaping preventive care—and what signals matter most.",
    featured: true,
    image: "from-[#0f172a] via-[#134e4a] to-[#042f2e]",
    overlay: "opacity-45",
  },
  {
    title: "Inflammation: The Silent Driver",
    excerpt: "A clinician-readable synthesis of systemic inflammation markers and practical levers.",
    featured: false,
    image: "from-slate-900 via-indigo-950/90 to-[#0c1220]",
    overlay: "opacity-40",
  },
  {
    title: "The Longevity Nutrition Blueprint",
    excerpt: "Evidence-linked nutrition frameworks aligned to metabolic flexibility and lean mass.",
    featured: false,
    image: "from-emerald-950 via-teal-900/80 to-[#08201a]",
    overlay: "opacity-42",
  },
] as const;

export function LandingReports() {
  return (
    <section
      id="reports"
      className="relative scroll-mt-24 overflow-hidden py-28 text-[#0B1220] sm:py-32 lg:py-40"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.99) 0%, #fdfcff 35%, #f8f4ff 62%, #f5faf9 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#02050a]/30 via-transparent to-transparent sm:h-40"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 opacity-[0.5]" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(148, 163, 184, 0.11) 0.5px, transparent 0.6px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 95% 55% at 50% 0%, rgba(237,233,254,0.45), transparent 55%), radial-gradient(ellipse 65% 45% at 15% 70%, rgba(196,181,253,0.1), transparent 52%)",
          }}
        />
      </div>
      <LandingAtmosphere variant="default" />
      <BiotechAmbientFields />

      <div className={`relative ${landingShellClass}`}>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-end lg:gap-20">
          <FadeIn>
            <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-[#00a89e]">Reports</p>
            <h2 className="mt-5 max-w-[560px] text-[clamp(1.95rem,4.2vw,3.05rem)] font-semibold leading-[1.06] tracking-[-0.036em]">
              Editorial Reports with Medical-Grade Insights
            </h2>
          </FadeIn>
          <FadeIn delay={0.06} className="max-w-lg lg:pb-1">
            <p className="text-[15px] leading-[1.84] text-[#64748B] sm:text-[16px]">
              Deep dives with citations, visuals, and protocols you can trace to primary sources.
            </p>
            <a
              href="#reports-grid"
              className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-[#00a89e] transition hover:gap-3"
            >
              Explore all reports
              <ArrowRight className="size-4" />
            </a>
          </FadeIn>
        </div>

        <div id="reports-grid" className="mt-20 grid gap-10 md:grid-cols-3 lg:mt-24 lg:gap-9">
          {reports.map((r, i) => (
            <FadeIn key={r.title} delay={i * 0.06}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/75 bg-gradient-to-br from-white/95 via-[#FAFBFC] to-[#f5f0ff]/90 shadow-[0_30px_85px_rgba(91,33,182,0.08),0_0_56px_rgba(0,214,201,0.05),0_1px_0_rgba(255,255,255,0.92)_inset] backdrop-blur-[10px] transition duration-500 ease-out hover:border-[#00D6C9]/32 hover:shadow-[0_38px_95px_rgba(0,168,158,0.12),0_0_72px_rgba(167,139,250,0.07)]">
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_90%_80%_at_50%_100%,rgba(20,227,214,0.05),transparent_65%)] opacity-90"
                  aria-hidden
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br">
                  <div className={`absolute inset-0 bg-gradient-to-br ${r.image}`} />
                  <div
                    className={`absolute inset-0 ${r.overlay} mix-blend-soft-light`}
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(-45deg, transparent, transparent 5px, rgba(255,255,255,0.05) 5px, rgba(255,255,255,0.05) 10px)",
                    }}
                  />
                  <div
                    className="absolute inset-0 opacity-25"
                    style={{
                      backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 0.5px, transparent 0.6px)",
                      backgroundSize: "8px 8px",
                    }}
                  />
                  {r.featured ? (
                    <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#00a89e] shadow-sm backdrop-blur-sm">
                      Featured
                    </span>
                  ) : null}
                </div>
                <div className="relative flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-[18px] font-semibold leading-[1.28] tracking-[-0.018em] transition group-hover:text-[#00a89e]">
                    {r.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[14px] leading-[1.78] text-[#64748B]">{r.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#00a89e]">
                    Read report
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowRight } from "lucide-react";
import { BiotechAmbientFields } from "./BiotechAmbientFields";
import { FadeIn } from "./FadeIn";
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
          "linear-gradient(180deg, #FFFFFF 0%, #FBFDFD 45%, #F9FBFB 100%)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.3]" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(148, 163, 184, 0.12) 0.5px, transparent 0.6px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>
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
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/78 bg-[#FAFBFC] shadow-[0_26px_72px_rgba(15,23,42,0.075),0_1px_0_rgba(255,255,255,0.88)_inset] transition hover:border-[#00D6C9]/34 hover:shadow-[0_32px_88px_rgba(0,168,158,0.14)]">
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
                <div className="flex flex-1 flex-col p-6 sm:p-7">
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

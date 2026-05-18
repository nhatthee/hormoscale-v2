"use client";

import { Check, Instagram, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { landingShellClass } from "./landingShell";

const ACCENT = "#00EAE4";

const footerTools = ["Metabolic Assessment", "Biological Age", "Longevity Roadmap", "Nutrition Optimizer"];
const company = ["About", "Careers", "Press", "Partners"];
const resources = ["Documentation", "Clinical briefs", "Blog", "Support"];
const legal = ["Privacy", "Terms", "Cookies", "Compliance"];

function HexLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M16 3L28 10V22L16 29L4 22V10L16 3Z"
        stroke="currentColor"
        strokeWidth="1.25"
        className="text-white/25"
      />
      <path
        d="M16 7.5L23.5 12V21L16 25.5L8.5 21V12L16 7.5Z"
        fill="currentColor"
        className="text-[#00EAE4]/35"
      />
      <path
        d="M16 11L20.5 13.6V18.8L16 21.4L11.5 18.8V13.6L16 11Z"
        fill="currentColor"
        className="text-[#00EAE4]"
      />
    </svg>
  );
}

export function LandingFooter() {
  return (
    <footer
      id="about"
      className="relative z-10 isolate scroll-mt-24 overflow-hidden bg-[#020A0F] pb-14 pt-20 text-white sm:pb-16 sm:pt-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        aria-hidden
        style={{
          background:
            "linear-gradient(180deg, #020A0D 0%, #020A0F 40%, #010508 88%, #000000 100%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[min(280px,35vh)]"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 100% 100% at 50% 0%, rgba(237,233,254,0.12), rgba(99,102,241,0.05) 40%, transparent 68%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(320px,45vh)]"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 110% 65% at 50% 115%, rgba(191, 255, 239, 0.1) 0%, rgba(0, 214, 201, 0.09) 28%, rgba(0, 108, 104, 0.06) 45%, transparent 68%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-[-15%] bottom-[-35%] h-[min(480px,58vh)] opacity-[0.32] blur-[130px]"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 95% 60% at 50% 100%, rgba(0, 214, 201, 0.14) 0%, rgba(191, 255, 239, 0.07) 32%, transparent 62%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(380px,48vh)] opacity-[0.5]"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 135% 75% at 50% 120%, rgba(191, 255, 239, 0.055) 0%, rgba(0, 214, 201, 0.04) 24%, transparent 56%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${ACCENT}55, ${ACCENT}, ${ACCENT}55, transparent)`,
          boxShadow: `0 0 18px ${ACCENT}66`,
        }}
        aria-hidden
      />

      <div className={`relative z-10 ${landingShellClass}`}>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,0.85fr)] lg:gap-10 xl:gap-14">
          <FadeIn>
            <div className="flex items-center gap-2.5">
              <HexLogo className="size-9 shrink-0" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-white/95 sm:text-[13px]">
                Hormoscale
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-[1.72] text-white/48">
              Metabolic intelligence tools built for long-term optimization and clinical-grade clarity.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {(
                [
                  ["LinkedIn", Linkedin],
                  ["Twitter", Twitter],
                  ["Instagram", Instagram],
                ] as const
              ).map(([label, Icon]) => (
                <a
                  key={label}
                  href="#"
                  className="grid size-10 place-items-center rounded-full border border-white/14 text-white/55 transition hover:border-[#00EAE4]/45 hover:text-[#00EAE4]"
                  aria-label={label}
                >
                  <Icon className="size-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:gap-6">
            {[
              { title: "Tools", items: footerTools },
              { title: "Company", items: company },
              { title: "Resources", items: resources },
              { title: "Legal", items: legal },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: `${ACCENT}cc` }}>
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5 text-[13px] text-white/52">
                  {col.items.map((item) => (
                    <li key={item}>
                      <Link href="#" className="transition hover:text-white">
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <FadeIn delay={0.08} className="lg:justify-self-end lg:self-start">
            <div className="rounded-[20px] border border-white/[0.11] bg-[linear-gradient(168deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.028)_50%,rgba(255,255,255,0.015)_100%)] p-5 shadow-[0_0_56px_rgba(0,214,201,0.08),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-[22px] backdrop-saturate-150 lg:max-w-[300px]">
              <ul className="space-y-4 text-[13px] leading-snug text-white/68">
                <li className="flex gap-3">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-[#00EAE4]/12 text-[#00EAE4]">
                    <Check className="size-4" strokeWidth={2} aria-hidden />
                  </span>
                  <span>Built on published clinical research</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-[#00EAE4]/12 text-[#00EAE4]">
                    <Check className="size-4" strokeWidth={2} aria-hidden />
                  </span>
                  <span>Privacy-first architecture</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-[#00EAE4]/12 text-[#00EAE4]">
                    <Check className="size-4" strokeWidth={2} aria-hidden />
                  </span>
                  <span>AI-assisted metabolic projections</span>
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.08] pt-8 text-[12px] text-white/36 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Hormoscale. All rights reserved.</span>
          <span className="font-medium tracking-wide text-[#00EAE4]/75">
            Made with science. Built for your future.
          </span>
        </div>
      </div>
    </footer>
  );
}

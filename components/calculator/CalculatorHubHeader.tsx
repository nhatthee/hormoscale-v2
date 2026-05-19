"use client";

import { secondaryCtaClasses } from "@/lib/cta-styles";
import { cn } from "@/lib/utils";
import { Bookmark, Moon } from "lucide-react";
import { Instrument_Serif } from "next/font/google";
import Link from "next/link";

const logoSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const miniNav = [
  { label: "How It Works", href: "/#top" },
  { label: "Science", href: "/#top" },
  { label: "FAQs", href: "/#top" },
];

export default function CalculatorHubHeader() {
  return (
    <header className="shrink-0 border-b border-[#E5E7EB] bg-white">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-5">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <Link href="/" className="mt-0.5 shrink-0">
            <span
              className={`${logoSerif.className} text-[26px] font-normal lowercase leading-none tracking-[-0.04em] sm:text-[28px]`}
            >
              <span className="text-[#0B0B14]">horm</span>
              <span className="text-[#C8A063]">o</span>
              <span className="text-[#0B0B14]">scale</span>
            </span>
          </Link>
          <div className="min-w-0 border-l border-[#E5E7EB] pl-4">
            <h1 className="text-[20px] font-bold tracking-[-0.03em] text-[#0F172A] sm:text-[24px]">
              Calculator Hub
            </h1>
            <p className="mt-0.5 text-[13px] leading-snug text-[#64748B] sm:text-[14px]">
              One intelligent engine. Multiple medication profiles.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:justify-end">
          <nav
            className="hidden items-center gap-5 text-[13px] font-medium text-[#64748B] md:flex"
            aria-label="Secondary"
          >
            {miniNav.map((item) => (
              <Link key={item.label} href={item.href} className="hover:text-[#4338CA]">
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full border border-[#E5E7EB] text-[#64748B]"
            aria-label="Theme (coming soon)"
          >
            <Moon className="size-4" strokeWidth={1.75} aria-hidden />
          </button>
          <div
            className="grid size-9 place-items-center rounded-full bg-[#EEF2FF] text-[11px] font-bold text-[#4338CA]"
            aria-hidden
          >
            HS
          </div>
          <button
            type="button"
            className={cn(
              secondaryCtaClasses,
              "hidden min-h-[40px] gap-2 px-4 py-2 text-[13px] sm:inline-flex",
            )}
            aria-label="Save My Profile (coming soon)"
          >
            <Bookmark className="size-4" strokeWidth={2} aria-hidden />
            Save My Profile
          </button>
          <Link
            href="/"
            className="text-[13px] font-semibold text-[#6366F1] hover:text-[#4F46E5] md:hidden"
          >
            Home
          </Link>
        </div>
      </div>
    </header>
  );
}

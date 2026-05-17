"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { landingShellClass } from "./landingShell";

const ACCENT = "#00EAE4";

const links = [
  ["Tools", "#tools"],
  ["Science", "#science"],
  ["How It Works", "#science"],
  ["Reports", "#reports"],
  ["About", "#about"],
] as const;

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

export function LandingNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] border-b border-white/[0.07] bg-[#020A0D]/78 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-[24px] backdrop-saturate-150">
        <div className={`relative flex h-[68px] items-center lg:h-[72px] ${landingShellClass}`}>
          <Link href="/" className="relative z-10 flex items-center gap-2.5 text-white">
            <HexLogo className="size-8 shrink-0" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.28em] text-white/95 sm:text-[13px]">
              Hormoscale
            </span>
          </Link>

          <nav
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-5 text-[10px] font-semibold uppercase tracking-[0.13em] text-white/58 lg:flex xl:gap-7 xl:text-[11px] xl:tracking-[0.14em]"
            aria-label="Primary"
          >
            {links.map(([label, href]) => (
              <a key={label} href={href} className="transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>

          <div className="relative z-10 ml-auto flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="hidden rounded-full border border-white/22 px-4 py-2.5 text-[12px] font-semibold text-white/92 transition hover:border-white/35 hover:bg-white/[0.06] sm:inline-flex"
            >
              Log In
            </button>
            <button
              type="button"
              className="hidden rounded-full px-5 py-2.5 text-[12px] font-bold text-[#050A0F] shadow-[0_8px_32px_rgba(0,234,228,0.28)] transition hover:brightness-110 sm:inline-flex"
              style={{ backgroundColor: ACCENT }}
            >
              Get Started
            </button>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-xl border border-white/12 text-white lg:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[68px] z-[99] overflow-hidden border-b border-white/10 bg-[#020A0D]/98 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="rounded-lg px-3 py-3 text-[13px] font-medium uppercase tracking-wider text-white/80 transition hover:bg-white/[0.06] hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  className="rounded-full border border-white/22 py-3 text-[13px] font-semibold text-white"
                >
                  Log In
                </button>
                <button
                  type="button"
                  className="rounded-full py-3 text-[13px] font-bold text-[#050A0F]"
                  style={{ backgroundColor: ACCENT }}
                  onClick={() => setOpen(false)}
                >
                  Get Started
                </button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

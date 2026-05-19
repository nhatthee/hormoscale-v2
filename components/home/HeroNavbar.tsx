"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { primaryCtaClasses } from "@/lib/cta-styles";
import { cn } from "@/lib/utils";

const POPUP_TRANSITION = {
  duration: 0.65,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const logoSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  fallback: ["Cormorant Garamond", "Georgia", "Times New Roman", "serif"],
});

const EXPLORE_TOOL_LINKS = [
  { label: "GLP-1 Weight Projection", href: "#glp1-weight-projection" },
  { label: "Plateau Risk Analysis", href: "#plateau-risk-analysis" },
  { label: "Protein & Macro Planner", href: "#protein-macro-planner" },
] as const;

function LogoWordmark() {
  return (
    <span
      className={`${logoSerif.className} text-[30px] font-normal lowercase leading-none tracking-[-0.04em] antialiased lg:text-[34px]`}
    >
      <span className="text-[#0B0B14]">horm</span>
      <span className="text-[#C8A063]">o</span>
      <span className="text-[#0B0B14]">scale</span>
    </span>
  );
}

export default function HeroNavbar() {
  const lastScrollY = useRef(0);

  const [scrollingUp, setScrollingUp] = useState(true);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  const rafId = useRef<number | null>(null);

  const popupVariants = useMemo(
    () => ({
      hidden: isMobile
        ? { opacity: 0, y: -28, x: 0 }
        : { opacity: 0, x: 36, y: 0 },
      visible: { opacity: 1, x: 0, y: 0 },
      exit: isMobile
        ? { opacity: 0, y: -20, x: 0 }
        : { opacity: 0, x: 28, y: 0 },
    }),
    [isMobile],
  );

  const isOnHero = scrollY <= 20;
  const useSolidBar = navbarVisible && scrollY > 20;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsMobile(mq.matches);

    sync();
    mq.addEventListener("change", sync);

    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const flush = () => {
      rafId.current = null;

      const y = window.scrollY;
      const prev = lastScrollY.current;
      const isScrollingUp = y < prev;

      setScrollY((p) => (p === y ? p : y));
      setScrollingUp((p) => (p === isScrollingUp ? p : isScrollingUp));

      setNavbarVisible((wasVisible) => {
        if (y < prev) return true;
        if (y > prev && y > 80) return false;
        return wasVisible;
      });

      lastScrollY.current = y;
    };

    const onScroll = () => {
      if (rafId.current != null) return;
      rafId.current = window.requestAnimationFrame(flush);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    flush();

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (rafId.current != null) {
        window.cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const navbar = (
    <div
      data-scrolling-up={scrollingUp ? "true" : "false"}
      data-on-hero={isOnHero ? "true" : "false"}
      className={`fixed left-0 right-0 top-0 z-[99999] transition-[transform,background-color,border-color] duration-300 ease-out will-change-transform ${
        navbarVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        useSolidBar
          ? "border-b border-[#ECECEC] bg-white"
          : "border-b border-[#ECECEC] bg-[#FFFFFF]"
      }`}
    >
      <div className="relative mx-auto flex h-[72px] w-[calc(100%-24px)] max-w-[1480px] items-center px-6 md:w-[calc(100%-48px)] lg:px-10 xl:px-12">
        {/* LOGO */}
        <a
          href="#top"
          className="relative z-[101] flex shrink-0 items-center text-[#0B0B14]"
          onClick={() => setMenuOpen(false)}
        >
          <LogoWordmark />
        </a>

        {/* DESKTOP NAV */}
        <nav
          className={`${dmSans.className} absolute left-1/2 top-1/2 z-[100] hidden -translate-x-1/2 -translate-y-1/2 items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] lg:flex xl:gap-9 xl:text-[12px]`}
          aria-label="Primary"
        >
          {(
            [
              ["How It Works", "#"],
              ["About", "#"],
              ["Resources", "#"],
            ] as const
          ).map(([item, href]) => (
            <a
              key={item}
              href={href}
              className="whitespace-nowrap transition hover:text-[#7C3AED]"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="relative z-[101] ml-auto flex items-center gap-2 sm:gap-3">
          <a
            href="#glp1-weight-projection"
            className={cn(dmSans.className, primaryCtaClasses, "relative hidden lg:inline-flex")}
            onClick={() => setMenuOpen(false)}
          >
            START FREE PROJECTION
          </a>

          {/* MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex size-11 flex-col items-center justify-center gap-[5px] rounded-xl text-[#111827] transition hover:bg-[#F5F5F5] lg:size-10"
            aria-expanded={menuOpen}
            aria-controls="site-menu-panel"
            aria-label="Open menu"
          >
            <span className="block h-0.5 w-[22px] rounded-full bg-current" />
            <span className="block h-0.5 w-[13px] rounded-full bg-current" />
          </button>
        </div>
      </div>
    </div>
  );

  const mobileMenu = (
    <AnimatePresence>
      {menuOpen ? (
        <>
          {/* BACKDROP */}
          <motion.div
            key="menu-backdrop"
            className="fixed inset-0 z-[99998] bg-black/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={POPUP_TRANSITION}
            aria-hidden={false}
          >
            <button
              type="button"
              className="absolute inset-0"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            />
          </motion.div>

          {/* MENU PANEL */}
          <motion.div
            key="site-menu-panel"
            id="site-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed bottom-4 right-0 top-4 z-[100000] flex w-[min(420px,calc(100vw-24px))] flex-col overflow-hidden rounded-l-[28px] border border-[#EEE7FF] bg-[#FFFFFF] shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
            variants={popupVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={POPUP_TRANSITION}
          >
        {/* HEADER */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#ECECEC] px-7 py-6">
          <a
            href="#top"
            className="flex shrink-0 items-center text-[#0B0B14]"
            onClick={() => setMenuOpen(false)}
          >
            <LogoWordmark />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="grid size-10 place-items-center rounded-xl text-[#111827] transition hover:bg-[#F5F5F5]"
            aria-label="Close menu"
          >
            <X className="size-5" strokeWidth={2} />
          </button>
        </div>

        {/* CONTENT */}
        <div className="min-h-0 flex-1 overflow-y-auto px-7 pb-6 pt-7">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C6FA8]">
            Explore tools
          </p>

          <ul className="flex flex-col gap-1">
            {EXPLORE_TOOL_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="group flex items-center justify-between gap-4 rounded-xl px-3 py-3.5 text-[15px] font-semibold text-[#0B1026] transition hover:bg-[#F7F7F7]"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{label}</span>

                  <ArrowRight
                    className="size-4 shrink-0 text-[#9889c4]"
                    strokeWidth={2}
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* NAVIGATION */}
          <div className="mt-10 border-t border-[#ECECEC] pt-8">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C6FA8]">
              Navigate
            </p>

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {(
                [
                  ["Home", "#top"],
                  ["About", "#"],
                  ["Resources", "#"],
                ] as const
              ).map(([item, href]) => (
                <a
                  key={item}
                  href={href}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-2xl border border-[#ECECEC] bg-[#FFFFFF] px-4 text-[13px] font-semibold text-[#2F0A90] transition hover:bg-[#F7F7F7]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="shrink-0 border-t border-[#ECECEC] px-7 py-5">
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9B8FB8]">
            GLP-1 INTELLIGENCE PLATFORM
          </p>
        </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );

  return mounted ? createPortal(
    <>
      {navbar}
      {mobileMenu}
    </>,
    document.body
  ) : null;
}
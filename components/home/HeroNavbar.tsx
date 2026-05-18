"use client";

import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const EXPLORE_TOOL_LINKS = [
  { label: "GLP-1 Weight Projection", href: "#tools" },
  { label: "Plateau Risk Analysis", href: "#tools" },
  { label: "Protein & Macro Planner", href: "#tools" },
] as const;

export default function HeroNavbar() {
  const lastScrollY = useRef(0);
  const [scrollingUp, setScrollingUp] = useState(true);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const rafId = useRef<number | null>(null);

  const isOnHero = scrollY <= 20;
  const useSolidBar = navbarVisible && scrollY > 20;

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
        if (isScrollingUp) return true;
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
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <div
        data-scrolling-up={scrollingUp ? "true" : "false"}
        data-on-hero={isOnHero ? "true" : "false"}
        className={`fixed top-0 left-0 right-0 z-[9999] transition-[transform,background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-out will-change-transform ${
          navbarVisible ? "translate-y-0" : "-translate-y-full"
        } ${
          useSolidBar
            ? "border-b border-black/5 bg-white/95 shadow-[0_10px_30px_rgba(20,20,40,0.06)] backdrop-blur-xl"
            : "border-b border-white/18 bg-white/14 shadow-[0_10px_36px_rgba(124,58,237,0.06)] backdrop-blur-xl"
        }`}
      >
        <div className="relative mx-auto flex h-[72px] w-[calc(100%-24px)] max-w-[1480px] items-center px-6 md:w-[calc(100%-48px)] lg:px-10 xl:px-12">
          <a
            href="#"
            className={`relative z-[101] flex shrink-0 items-center gap-3 transition-colors duration-200 ${
              useSolidBar ? "text-[#0B0B14]" : "text-[#0F172A]"
            }`}
          >
            <svg className="size-7 shrink-0 text-[#7c5cff]" viewBox="0 0 32 32" aria-hidden>
              <path
                fill="currentColor"
                d="M16 2.5 28.5 9.75v12.5L16 29.5 3.5 22.25v-12.5L16 2.5zm0 3.2L7.2 11.6v8.8L16 26.3l8.8-5.9v-8.8L16 5.7z"
              />
            </svg>
            <span className="text-[19px] font-semibold tracking-[-0.02em] lowercase sm:text-[20px]">hormoscale</span>
          </a>

          <nav
            className={`absolute left-1/2 top-1/2 z-[100] hidden -translate-x-1/2 -translate-y-1/2 items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 lg:flex xl:gap-9 xl:text-[12px] ${
              useSolidBar ? "text-[#0B0B14]" : "text-[#64748B]"
            }`}
            aria-label="Primary"
          >
            {(
              [
                ["Tools", "#tools"],
                ["How It Works", "#"],
                ["Science", "#"],
                ["About", "#"],
                ["Resources", "#"],
              ] as const
            ).map(([item, href]) => (
              <a key={item} href={href} className="whitespace-nowrap transition hover:text-[#7C3AED]">
                {item}
              </a>
            ))}
          </nav>

          <div className="relative z-[101] ml-auto flex items-center gap-2 sm:gap-3">
            <a
              href="#"
              className={`hidden items-center rounded-xl px-4 py-2.5 text-[13px] font-semibold transition lg:inline-flex ${
                useSolidBar
                  ? "bg-[#f1f3f7] text-[#0c1629] hover:bg-[#e8ebf2]"
                  : "bg-white/55 text-[#0c1629] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] ring-1 ring-white/45 hover:bg-white/75"
              }`}
            >
              Log in
            </a>
            <a
              href="#tools"
              className="relative hidden items-center gap-2 rounded-xl bg-[#5B21B6] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_14px_32px_rgba(91,33,182,0.28)] transition-all duration-200 hover:bg-[#6d28d9] hover:shadow-[0_18px_40px_rgba(91,33,182,0.34)] lg:inline-flex"
            >
              Start Free Assessment
              <ArrowRight className="size-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex size-11 flex-col items-center justify-center gap-[5px] rounded-xl text-[#1e1048] transition hover:bg-[rgba(124,58,237,0.08)] hover:text-[#5b2fe8] lg:size-10"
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

      {/* Menu: siblings of the transformed nav bar so position:fixed is viewport-relative and not clipped */}
      <div
        className={`fixed inset-0 z-[9998] transition-[visibility,opacity] duration-300 ease-out ${
          menuOpen ? "visible bg-black/20 opacity-100 backdrop-blur-sm" : "invisible pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="absolute inset-0 cursor-default"
          aria-label="Close menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        />
      </div>

      <div
        id="site-menu-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed right-0 top-4 bottom-4 z-[9999] w-[min(420px,calc(100vw-24px))] overflow-y-auto rounded-l-[28px] border border-white/70 bg-[linear-gradient(145deg,#FFFFFF_0%,#F8F4FF_42%,#EFE7FF_100%)] shadow-[0_24px_80px_rgba(76,29,149,0.18)] transition-[transform,opacity,visibility] duration-300 ease-out ${
          menuOpen
            ? "visible pointer-events-auto translate-x-0 opacity-100"
            : "invisible pointer-events-none translate-x-full opacity-0"
        }`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(124,58,237,0.1)] px-6 py-5">
          <a
            href="#"
            className="flex shrink-0 items-center gap-3 text-[#121044] transition-colors hover:text-[#0B0B14]"
            onClick={() => setMenuOpen(false)}
          >
            <svg className="size-6 shrink-0 text-[#7c5cff]" viewBox="0 0 32 32" aria-hidden>
              <path
                fill="currentColor"
                d="M16 2.5 28.5 9.75v12.5L16 29.5 3.5 22.25v-12.5L16 2.5zm0 3.2L7.2 11.6v8.8L16 26.3l8.8-5.9v-8.8L16 5.7z"
              />
            </svg>
            <span className="text-[17px] font-semibold tracking-[-0.02em] lowercase">hormoscale</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="grid size-10 place-items-center rounded-xl text-[#2F0A90] transition hover:bg-[rgba(124,58,237,0.1)]"
            aria-label="Close menu"
          >
            <X className="size-5" strokeWidth={2} />
          </button>
        </div>

        <div className="px-6 pb-8 pt-6">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C6FA8]">Explore tools</p>
          <ul className="flex flex-col gap-1">
            {EXPLORE_TOOL_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="group flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-[15px] font-semibold text-[#0B1026] transition hover:bg-[rgba(124,58,237,0.07)] hover:text-[#4c1d95]"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="min-w-0 text-left">{label}</span>
                  <ArrowRight
                    className="size-4 shrink-0 text-[#9889c4] transition group-hover:text-[#6D28D9]"
                    strokeWidth={2}
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t border-[rgba(124,58,237,0.12)] pt-8">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C6FA8]">Navigate</p>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <a
                href="#"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-2xl border border-[rgba(124,58,237,0.2)] bg-white/70 px-4 text-[13px] font-semibold text-[#2F0A90] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition hover:border-[rgba(124,58,237,0.35)] hover:bg-white"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-2xl border border-[rgba(124,58,237,0.2)] bg-white/70 px-4 text-[13px] font-semibold text-[#2F0A90] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition hover:border-[rgba(124,58,237,0.35)] hover:bg-white"
                onClick={() => setMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-2xl border border-[rgba(124,58,237,0.2)] bg-white/70 px-4 text-[13px] font-semibold text-[#2F0A90] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition hover:border-[rgba(124,58,237,0.35)] hover:bg-white"
                onClick={() => setMenuOpen(false)}
              >
                Blog
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

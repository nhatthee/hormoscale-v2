"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function HeroNavbar() {
  const lastScrollY = useRef(0);
  const [scrollingUp, setScrollingUp] = useState(true);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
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

  return (
    <div
      data-scrolling-up={scrollingUp ? "true" : "false"}
      data-on-hero={isOnHero ? "true" : "false"}
      className={`fixed top-0 left-0 right-0 z-[9999] transition-[transform,background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-out will-change-transform ${
        navbarVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        useSolidBar
          ? "border-b border-black/5 bg-white/95 shadow-[0_10px_30px_rgba(20,20,40,0.06)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent shadow-none"
      }`}
    >
      <div className="relative mx-auto flex h-[72px] w-full max-w-[1280px] items-center px-5 sm:px-6 lg:px-8 xl:px-10">
        <a
          href="#"
          className={`relative z-[101] flex shrink-0 items-center gap-4 transition-colors duration-200 ${
            useSolidBar ? "text-[#0B0B14]" : "text-[#121044]"
          }`}
        >
          <span className="text-[#6e43ff]">✦</span>
          <span className="text-[22px] font-semibold tracking-[0.24em]">HORMOSCALE</span>
        </a>

        <nav
          className={`absolute left-1/2 top-1/2 z-[100] hidden -translate-x-1/2 -translate-y-1/2 items-center gap-10 text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 lg:flex xl:gap-12 xl:text-[13px] ${
            useSolidBar ? "text-[#0B0B14]" : "text-[#18134d]"
          }`}
        >
          {(
            [
              ["How it works", "#"],
              ["Tools", "#tools"],
              ["Science", "#"],
              ["About", "#"],
            ] as const
          ).map(([item, href]) => (
            <a key={item} href={href} className="whitespace-nowrap transition hover:text-[#5b2fe8]">
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#tools"
          className="relative z-[101] ml-auto hidden items-center gap-2 rounded-xl bg-[#2F0A90] px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#260875] lg:inline-flex"
        >
          Launch Calculator
          <ArrowRight className="size-4 shrink-0" />
        </a>
      </div>
    </div>
  );
}

"use client";

import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const navLinks = ["Tools", "How It Works", "Science", "About", "Resources"] as const;

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#EDE9FE]/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:h-[76px] sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 text-[20px] font-semibold tracking-[0.12em] text-[#172033] sm:text-[22px]"
        >
          hormoscale
        </Link>

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 text-[13px] font-medium text-[#243047] lg:flex xl:gap-11 xl:text-[14px]"
          aria-label="Main"
        >
          {navLinks.map((item) => (
            <a key={item} href="#" className="transition-colors duration-300 hover:text-[#6D28D9]">
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#"
            className="hidden rounded-full px-4 py-2 text-[14px] font-medium text-[#64748B] transition-colors duration-300 hover:text-[#172033] sm:inline-flex"
          >
            Log in
          </a>
          <a
            href="#assessment"
            className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-violet-700 px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_28px_rgba(109,40,217,0.28)] transition-all duration-300 hover:from-violet-700 hover:to-violet-800 sm:text-[14px]"
          >
            Start Free Assessment
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-[#EDE9FE] text-[#172033] lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-[#F3E8FF] bg-white/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 ease-out lg:hidden",
          menuOpen ? "max-h-[360px] opacity-100" : "max-h-0 opacity-0 border-t-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {navLinks.map((item) => (
            <a
              key={item}
              href="#"
              className="rounded-xl px-3 py-3 text-[15px] font-medium text-[#243047] transition-colors hover:bg-[#F3E8FF]/60"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#"
            className="mt-2 rounded-xl px-3 py-3 text-[15px] font-medium text-[#64748B]"
            onClick={() => setMenuOpen(false)}
          >
            Log in
          </a>
        </nav>
      </div>
    </header>
  );
}

export default function HormoscaleIntelligenceNavbar() {
  return (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Navbar />
    </motion.div>
  );
}

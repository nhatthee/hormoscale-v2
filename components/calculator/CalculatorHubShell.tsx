import Link from "next/link";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const logoSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export default function CalculatorHubShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${dmSans.className} min-h-screen bg-[#FAFAFF] text-[#0B1026]`}>
      <header className="sticky top-0 z-50 border-b border-[rgba(15,23,42,0.06)] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1480px] items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center">
            <span
              className={`${logoSerif.className} text-[28px] font-normal lowercase leading-none tracking-[-0.04em]`}
            >
              <span className="text-[#0B0B14]">horm</span>
              <span className="text-[#C8A063]">o</span>
              <span className="text-[#0B0B14]">scale</span>
            </span>
          </Link>
          <p className="hidden text-[11px] font-bold uppercase tracking-[0.22em] text-[#7C6FA8] sm:block">
            Calculator Hub
          </p>
          <Link
            href="/"
            className="text-[13px] font-semibold text-[#5B21B6] transition hover:text-[#6d28d9]"
          >
            Back to home
          </Link>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}

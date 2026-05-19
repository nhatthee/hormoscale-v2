import "@/components/calculator/calculator-hub.css";
import CalculatorHubHeader from "@/components/calculator/CalculatorHubHeader";
import CalculatorSidebar from "@/components/calculator/CalculatorSidebar";
import { hubPageBg } from "@/components/calculator/hub-styles";
import { DM_Sans } from "next/font/google";
import type { ReactNode } from "react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function CalculatorHubShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${dmSans.className} ${hubPageBg} isolate min-h-screen text-[#0F172A]`}>
      <div className="flex min-h-screen">
        <CalculatorSidebar />
        <div className="flex min-h-screen min-w-0 flex-1 flex-col pb-[80px] lg:pb-0">
          <CalculatorHubHeader />
          <main className="flex-1 overflow-x-clip px-4 py-4 sm:px-6 sm:py-5 lg:overflow-x-hidden lg:px-8 lg:py-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

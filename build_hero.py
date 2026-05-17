#!/usr/bin/env python3
from pathlib import Path

path = Path(__file__).parent / "components/home/HeroSection.tsx"
el = "motion"  # WRONG - fix below
el = "div"

def tag(t="div", cls="", self_close=True, extra_attrs=""):
    if self_close:
        return f'      <{t} className="{cls}"{extra_attrs} />'
    return f'      <{t} className="{cls}"{extra_attrs}>'

content = '''import HeroNavbar from "@/components/home/HeroNavbar";
import {
  ArrowRight,
  Calculator,
  CircleDollarSign,
  FileText,
  LineChart,
  Shield,
  Sparkles,
  Target,
} from "lucide-react";
import Image from "next/image";
import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const heroAtmosphereDust: { left: number; top: number; delay: number; size: number }[] = [
  { left: 7, top: 24, delay: 0, size: 2 },
  { left: 16, top: 62, delay: 1.2, size: 3 },
  { left: 28, top: 18, delay: 0.4, size: 2 },
  { left: 42, top: 78, delay: 2.1, size: 2 },
  { left: 54, top: 32, delay: 0.9, size: 3 },
  { left: 66, top: 70, delay: 1.6, size: 2 },
  { left: 78, top: 22, delay: 0.2, size: 2 },
  { left: 88, top: 56, delay: 2.8, size: 3 },
  { left: 12, top: 44, delay: 1.1, size: 2 },
  { left: 72, top: 14, delay: 0.7, size: 2 },
];

function HeroAtmosphere() {
  return (
    <motion atmosphere>
  );
}
'''

# Build programmatically instead
parts = []
parts.append(content.split("function HeroAtmosphere")[0])

atm = []
atm.append("function HeroAtmosphere() {")
atm.append("  return (")
atm.append('    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>')
atm.append(tag("motion", "hero-atmosphere-glow-drift absolute -right-[6%] top-[14%] h-[min(72vmin,560px)] w-[min(92vmin,760px)] max-w-[900px] rounded-full bg-[radial-gradient(ellipse_at_48%_42%,rgba(124,58,237,0.10),rgba(196,181,253,0.08)_38%,transparent_64%)] blur-[100px]"))
path.write_text("broken")

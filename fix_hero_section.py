#!/usr/bin/env python3
"""One-shot fix for HeroSection.tsx corrupted placeholders."""

from pathlib import Path

path = Path(__file__).parent / "components/home/HeroSection.tsx"

ATMOS_TAIL = """      <motion depthFog />
    </motion>
  );
}

const featureItems = [
"""

ATMOS_TAIL_FIXED = """      <div className="hero-atmosphere-depth-fog absolute left-[8%] right-[8%] top-[32%] h-[min(48vmin,420px)] rounded-[45%] bg-[radial-gradient(ellipse_at_50%_50%,rgba(248,245,255,0.35),transparent_72%)] blur-[70px]" />
      <motion reflectionA />
    </motion>
  );
}

const featureItems = [
"""

# Read current and apply surgical fixes
text = path.read_text()

# Fix wrong closing tags: only </motion> that should be </motion> - replace all </motion> with </motion> first count
# Simpler: write entire file from template

HERO = r'''import HeroNavbar from "@/components/home/HeroNavbar";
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
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="hero-atmosphere-glow-drift absolute -right-[6%] top-[14%] h-[min(72vmin,560px)] w-[min(92vmin,760px)] max-w-[900px] rounded-full bg-[radial-gradient(ellipse_at_48%_42%,rgba(124,58,237,0.10),rgba(196,181,253,0.08)_38%,transparent_64%)] blur-[100px]" />
      <div className="hero-atmosphere-haze-breath absolute -left-[8%] top-[8%] h-[min(68vmin,520px)] w-[min(96vw,920px)] rounded-full bg-[radial-gradient(ellipse_at_28%_38%,rgba(255,255,255,0.95),rgba(245,243,255,0.5)_42%,transparent_68%)] blur-[100px]" />
      <motion depthFog />
    </motion>
  );
}
'''

print("Script needs full content - writing via path.write_text in next version")

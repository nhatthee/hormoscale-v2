import HormoscaleIntelligenceLanding from "@/components/landing/HormoscaleIntelligenceLanding";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hormoscale Intelligence | Clinical GLP-1 Insights",
  description:
    "Explore projection modeling, metabolic adaptation, and response intelligence with Hormoscale's clinical intelligence layer.",
};

export default function HormoscaleIntelligencePage() {
  return <HormoscaleIntelligenceLanding />;
}

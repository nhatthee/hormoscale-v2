import GLP1WeightProjectionCalculator from "@/components/calculator/GLP1WeightProjectionCalculator";
import CalculatorHubShell from "@/components/calculator/CalculatorHubShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calculator Hub | Hormoscale",
  description:
    "One intelligent engine for GLP-1 weight projections, milestones, and clinical-style reports. Educational only — not medical advice.",
};

export default function CalculatorPage() {
  return (
    <CalculatorHubShell>
      <GLP1WeightProjectionCalculator />
    </CalculatorHubShell>
  );
}

import GLP1WeightProjectionCalculator from "@/components/GLP1WeightProjectionCalculator";
import CalculatorHubShell from "@/components/calculator/CalculatorHubShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GLP-1 Weight Projection | Hormoscale Calculator Hub",
  description:
    "Generate a personalized 12-month GLP-1 weight projection with clinically-inspired modeling. Educational only — not medical advice.",
};

export default function CalculatorPage() {
  return (
    <CalculatorHubShell>
      <GLP1WeightProjectionCalculator />
    </CalculatorHubShell>
  );
}

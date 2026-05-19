import {
  interpretationFromProjectionResult,
} from "@/lib/generate-projection-interpretation";
import type { Glp1ProjectionResult, ResponseScenario } from "@/lib/glp1-projection";

const SCENARIO_CONFIDENCE: Record<
  ResponseScenario,
  { title: string; subtitle: string }
> = {
  conservative: {
    title: "Conservative",
    subtitle: "Slower response",
  },
  average: {
    title: "Average",
    subtitle: "Trial-informed average",
  },
  optimized: {
    title: "Optimized",
    subtitle: "Stronger response",
  },
};

export function getScenarioConfidence(key: ResponseScenario) {
  return SCENARIO_CONFIDENCE[key];
}

/** Educational trajectory copy for Projection Overview (adherence-highlighted scenario). */
export function buildProjectedTrajectorySummary(result: Glp1ProjectionResult): string {
  const interpretation = interpretationFromProjectionResult(result);
  return interpretation.summary;
}

/** Timeline tab progression copy (average scenario — matches displayed milestones). */
export function buildTimelineProgressionInsight(result: Glp1ProjectionResult): string {
  const interpretation = interpretationFromProjectionResult(result, {
    scenario: "average",
  });
  return interpretation.trajectoryInterpretation;
}

export function getPlateauSignalExplanation(result: Glp1ProjectionResult): string {
  return interpretationFromProjectionResult(result, { scenario: "average" })
    .plateauInterpretation;
}

export function getMaintenancePhaseExplanation(
  result: Glp1ProjectionResult,
  maxMonth: number,
): string {
  return interpretationFromProjectionResult(result, { scenario: "average", maxMonth })
    .maintenanceInterpretation;
}

export { interpretationFromProjectionResult };

import type {
  ActivityLevel,
  AdherenceLevel,
  DoseStage,
  MedicationProfile,
  MedicationType,
  ResponseScenario,
} from "@/lib/glp1-projection";
import { kgToLbs, splitHeightInches } from "@/components/calculator/hub-styles";

export const EDUCATIONAL_MODEL_NOTE =
  "Modeled from simplified STEP- and SURMOUNT-informed response patterns for educational use.";

/** Convert engine kg to whole lbs for display. */
export function roundLbs(kg: number): number {
  return Math.round(kgToLbs(kg));
}

export function formatWeightLbs(kg: number): string {
  return `${roundLbs(kg)} lbs`;
}

/** Whole-lb weight + loss derived from rounded starting/projected pair (display-only). */
export function reconcileWeightDisplay(
  startingWeightKg: number,
  projectedWeightKg: number,
): {
  displayStartingWeightLbs: number;
  displayProjectedWeightLbs: number;
  displayLossLbs: number;
} {
  const displayStartingWeightLbs = roundLbs(startingWeightKg);
  const displayProjectedWeightLbs = roundLbs(projectedWeightKg);
  const displayLossLbs = displayStartingWeightLbs - displayProjectedWeightLbs;
  return { displayStartingWeightLbs, displayProjectedWeightLbs, displayLossLbs };
}

export function formatReconciledProjectedWeight(
  startingWeightKg: number,
  projectedWeightKg: number,
): string {
  const { displayProjectedWeightLbs } = reconcileWeightDisplay(
    startingWeightKg,
    projectedWeightKg,
  );
  return `${displayProjectedWeightLbs} lbs`;
}

export function formatReconciledLossFromStart(
  startingWeightKg: number,
  projectedWeightKg: number,
  percent?: number,
): string {
  const { displayLossLbs } = reconcileWeightDisplay(startingWeightKg, projectedWeightKg);
  if (percent != null && Number.isFinite(percent)) {
    return `−${displayLossLbs} lbs (${percent}%)`;
  }
  return `−${displayLossLbs} lbs`;
}

export function formatReconciledLossLbsAt12Mo(
  startingWeightKg: number,
  projectedWeightKg: number,
  percent?: number,
): string {
  return formatReconciledLossAtMonth(startingWeightKg, projectedWeightKg, 12, percent);
}

export function formatReconciledLossAtMonth(
  startingWeightKg: number,
  projectedWeightKg: number,
  month: number,
  percent?: number,
): string {
  return `${formatReconciledLossFromStart(startingWeightKg, projectedWeightKg, percent)} at ${month} mo`;
}

/** @deprecated Prefer formatReconciledLossFromStart when projected weight is shown nearby. */
export function formatLossLbs(kg: number, percent?: number): string {
  const loss = roundLbs(kg);
  if (percent != null && Number.isFinite(percent)) {
    return `−${loss} lbs (${percent}%)`;
  }
  return `−${loss} lbs`;
}

/** @deprecated Prefer formatReconciledLossLbsAt12Mo when 12-mo projected weight is shown. */
export function formatLossLbsAt12Mo(kg: number, percent?: number): string {
  const base = formatLossLbs(kg, percent);
  return `${base} @ 12 mo`;
}

export function formatHeightFtIn(totalInches: number): string {
  const { feet, inches } = splitHeightInches(totalInches);
  return `${feet} ft ${inches} in`;
}

export function formatMedicationType(type: MedicationType): string {
  switch (type) {
    case "semaglutide":
      return "Semaglutide";
    case "tirzepatide":
      return "Tirzepatide";
    default:
      return "Other GLP-1 / GIP";
  }
}

export function formatMedicationProfile(profile: MedicationProfile): string {
  switch (profile) {
    case "ozempic":
      return "Ozempic® (diabetes-dose semaglutide)";
    case "wegovy":
      return "Wegovy® (weight-management semaglutide)";
    case "semaglutide":
      return "Semaglutide (generalized profile)";
    case "mounjaro":
      return "Mounjaro® (diabetes-dose tirzepatide)";
    case "zepbound":
      return "Zepbound® (weight-management tirzepatide)";
    case "tirzepatide":
      return "Tirzepatide (generalized profile)";
    default:
      return "Other GLP-1 / GIP";
  }
}

export function formatDoseStage(stage: DoseStage): string {
  switch (stage) {
    case "starting":
      return "Starting dose";
    case "mid":
      return "Mid titration";
    case "higher":
      return "Higher dose";
    case "maintenance":
      return "Maintenance";
    default:
      return stage;
  }
}

export function formatAdherence(level: AdherenceLevel): string {
  switch (level) {
    case "high":
      return "High adherence";
    case "low":
      return "Lower adherence";
    default:
      return "Moderate adherence";
  }
}

export function formatActivity(level: ActivityLevel): string {
  switch (level) {
    case "high":
      return "High activity";
    case "low":
      return "Low activity";
    default:
      return "Moderate activity";
  }
}

export function formatScenarioLabel(key: ResponseScenario): string {
  switch (key) {
    case "conservative":
      return "Conservative";
    case "optimized":
      return "Optimized";
    default:
      return "Average";
  }
}

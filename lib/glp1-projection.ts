/**
 * Trial-informed GLP-1/GIP weight projection (frontend-only, educational).
 * STEP-inspired bands for semaglutide; SURMOUNT-inspired bands for tirzepatide.
 * Not medical advice, not a guaranteed prediction.
 */

export type MedicationType = "semaglutide" | "tirzepatide" | "other";

/** Product-specific educational profile (anchors differ within the same molecule). */
export type MedicationProfile =
  | "ozempic"
  | "wegovy"
  | "semaglutide"
  | "mounjaro"
  | "zepbound"
  | "tirzepatide"
  | "other";
export type ResponseScenario = "conservative" | "average" | "optimized";
export type DoseStage = "starting" | "mid" | "higher" | "maintenance";
export type ActivityLevel = "low" | "moderate" | "high";
export type AdherenceLevel = "low" | "moderate" | "high";
export type BiologicalSex = "female" | "male";
export type MilestoneMonth = 1 | 3 | 6 | 9 | 12;

/** @deprecated Use ResponseScenario */
export type ScenarioKey = ResponseScenario;
/** @deprecated Use DoseStage */
export type CurrentDose = DoseStage;

export type Glp1ProjectionInput = {
  currentWeightKg: number;
  targetWeightKg?: number;
  heightCm?: number;
  age?: number;
  sex?: BiologicalSex;
  medicationType: MedicationType;
  medicationProfile: MedicationProfile;
  doseStage: DoseStage;
  activityLevel: ActivityLevel;
  adherenceLevel: AdherenceLevel;
};

/** @deprecated Use Glp1ProjectionInput */
export type Glp1ProjectionInputs = Glp1ProjectionInput;

export type ProjectionMilestone = {
  month: MilestoneMonth;
  projectedWeightKg: number;
  totalLossKg: number;
  percentLoss: number;
  statusLabel: string;
  bmi: number | null;
};

export type ScenarioResult = {
  key: ResponseScenario;
  label: string;
  percentLoss12Month: number;
  totalLossKg: number;
  projectedWeightKg: number;
  startingBMI: number | null;
  projectedBMI: number | null;
  milestones: ProjectionMilestone[];
  plateauLabel: string;
};

/** @deprecated Use ScenarioResult */
export type ScenarioProjection = ScenarioResult;

export type KeyMilestone = {
  label: string;
  targetPercent: number;
  estimatedMonth: string;
  estimatedWeightKg: number | null;
};

export type ProjectionInputSummary = {
  currentWeightKg: number;
  targetWeightKg: number | null;
  heightCm: number | null;
  medicationType: MedicationType;
  medicationProfile: MedicationProfile;
  doseStage: DoseStage;
  activityLevel: ActivityLevel;
  adherenceLevel: AdherenceLevel;
  highlightedScenario: ResponseScenario;
  trialModel: string;
};

export type Glp1ProjectionResult = {
  inputSummary: ProjectionInputSummary;
  scenarios: Record<ResponseScenario, ScenarioResult>;
  keyMilestones: KeyMilestone[];
  intelligenceNote: string;
  disclaimer: string;
};

const SCENARIO_LABELS: Record<ResponseScenario, string> = {
  conservative: "Conservative",
  average: "Average",
  optimized: "Optimized",
};

/** Trial-informed 12-month educational anchors by selected product profile. */
const PROFILE_LOSS_PCT: Record<MedicationProfile, Record<ResponseScenario, number>> = {
  ozempic: { conservative: 5, average: 8, optimized: 11 },
  wegovy: { conservative: 8, average: 14.5, optimized: 17.5 },
  semaglutide: { conservative: 7, average: 12, optimized: 16 },
  mounjaro: { conservative: 8, average: 13, optimized: 17 },
  zepbound: { conservative: 12, average: 19, optimized: 22.5 },
  tirzepatide: { conservative: 10, average: 16, optimized: 21 },
  other: { conservative: 6, average: 10, optimized: 14 },
};

const PROFILE_MAX_CAP_PCT: Record<MedicationProfile, number> = {
  ozempic: 11,
  wegovy: 17.5,
  semaglutide: 16,
  mounjaro: 17,
  zepbound: 22.5,
  tirzepatide: 21,
  other: 14,
};

/** Percentage-point adjustments (not multipliers) applied to trial-informed base loss. */
const DOSE_ADJUSTMENT_PCT: Record<DoseStage, number> = {
  starting: -2,
  mid: -1,
  higher: 0,
  maintenance: 0,
};

const ADHERENCE_ADJUSTMENT_PCT: Record<AdherenceLevel, number> = {
  low: -3,
  moderate: -1,
  high: 0,
};

const ACTIVITY_ADJUSTMENT_PCT: Record<ActivityLevel, number> = {
  low: -1,
  moderate: 0,
  high: 1,
};

/**
 * Subtle sex-based supporting modifiers (percentage points on 12-mo loss).
 * Medication, dose, adherence, and activity remain the primary drivers.
 */
const SEX_LOSS_ADJUSTMENT_PCT: Record<BiologicalSex, Record<ResponseScenario, number>> = {
  female: { conservative: 0.2, average: 0.35, optimized: 0.75 },
  male: { conservative: 0, average: 0.1, optimized: 0.3 },
};

/** Extra optimized ceiling for female profiles only (+0.5% typical range). */
const SEX_OPTIMIZED_CAP_BONUS_PCT: Record<BiologicalSex, number> = {
  female: 0.5,
  male: 0,
};

const MILESTONE_MONTHS: MilestoneMonth[] = [1, 3, 6, 9, 12];

/** Neutral milestone curve (used when sex is omitted). */
const LOSS_PROGRESS_BY_MONTH: Record<MilestoneMonth, number> = {
  1: 0.12,
  3: 0.34,
  6: 0.65,
  9: 0.84,
  12: 1,
};

/**
 * Female: slightly smoother mid/late pacing (less front-loaded than male).
 * Male: slightly stronger early-phase share of total modeled loss.
 */
const SEX_LOSS_PROGRESS_BY_MONTH: Record<BiologicalSex, Record<MilestoneMonth, number>> = {
  female: {
    1: 0.115,
    3: 0.332,
    6: 0.642,
    9: 0.852,
    12: 1,
  },
  male: {
    1: 0.126,
    3: 0.352,
    6: 0.668,
    9: 0.828,
    12: 1,
  },
};

/** Share of 12-month loss typically occurring between months 9 and 12 on the model curve. */
const EXPECTED_LATE_LOSS_FRACTION =
  LOSS_PROGRESS_BY_MONTH[12] - LOSS_PROGRESS_BY_MONTH[9];

const BASE_STATUS_BY_MONTH: Record<MilestoneMonth, string> = {
  1: "Early Response",
  3: "Visible Progress",
  6: "Metabolic Transition",
  9: "Sustained Progress",
  12: "Long-Term Projection",
};

const BODY_WEIGHT_TARGETS = [5, 10, 15, 20] as const;

const NOT_REACHED_LABEL = "Not projected within 12 months";

export const PROJECTION_DISCLAIMER =
  "This projection is educational only and is not medical advice. Actual results vary based on medication, dose, adherence, biology, nutrition, and clinical supervision.";

export const PROJECTION_METHODOLOGY_NOTE =
  "Projection ranges are modeled from published GLP-1/GIP weight-management trial patterns and simplified for educational use.";

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function calculateBmi(weightKg: number, heightCm?: number): number | null {
  if (heightCm == null || !Number.isFinite(heightCm) || heightCm <= 0 || weightKg <= 0) {
    return null;
  }
  const heightM = heightCm / 100;
  return round1(weightKg / (heightM * heightM));
}

function adherenceToHighlightedScenario(level: AdherenceLevel): ResponseScenario {
  if (level === "low") return "conservative";
  if (level === "high") return "optimized";
  return "average";
}

function trialModelLabel(profile: MedicationProfile): string {
  switch (profile) {
    case "ozempic":
      return "Semaglutide · diabetes-dose (Ozempic)";
    case "wegovy":
      return "STEP-inspired · weight-management semaglutide";
    case "semaglutide":
      return "Generalized semaglutide profile";
    case "mounjaro":
      return "Tirzepatide · diabetes-dose (Mounjaro)";
    case "zepbound":
      return "SURMOUNT-inspired · weight-management tirzepatide";
    case "tirzepatide":
      return "Generalized tirzepatide profile";
    default:
      return "GLP-1 / GIP class-based";
  }
}

function sexAdjustmentPct(
  scenario: ResponseScenario,
  sex?: BiologicalSex,
): number {
  if (!sex) return 0;
  return SEX_LOSS_ADJUSTMENT_PCT[sex][scenario];
}

function modifierAdjustmentPct(
  input: Glp1ProjectionInput,
  scenario: ResponseScenario,
): number {
  return (
    DOSE_ADJUSTMENT_PCT[input.doseStage] +
    ADHERENCE_ADJUSTMENT_PCT[input.adherenceLevel] +
    ACTIVITY_ADJUSTMENT_PCT[input.activityLevel] +
    sexAdjustmentPct(scenario, input.sex)
  );
}

function profileMaxCapPct(
  profile: MedicationProfile,
  scenario: ResponseScenario,
  sex?: BiologicalSex,
): number {
  let cap = PROFILE_MAX_CAP_PCT[profile];
  if (scenario === "optimized" && sex) {
    cap += SEX_OPTIMIZED_CAP_BONUS_PCT[sex];
  }
  return cap;
}

function lossProgressByMonth(sex?: BiologicalSex): Record<MilestoneMonth, number> {
  if (!sex) return LOSS_PROGRESS_BY_MONTH;
  return SEX_LOSS_PROGRESS_BY_MONTH[sex];
}

function computePercentLoss12Month(
  scenario: ResponseScenario,
  input: Glp1ProjectionInput,
): number {
  const base = PROFILE_LOSS_PCT[input.medicationProfile][scenario];
  const adjusted = base + modifierAdjustmentPct(input, scenario);
  const cap = profileMaxCapPct(input.medicationProfile, scenario, input.sex);
  return round1(Math.max(0, Math.min(adjusted, cap)));
}

function isLowerSupportProfile(
  input: Glp1ProjectionInput,
  scenario: ResponseScenario,
): boolean {
  return (
    input.adherenceLevel === "low" ||
    input.doseStage === "starting" ||
    scenario === "conservative"
  );
}

/**
 * Plateau watch when late-quarter progress is unusually small, or when lower-support
 * profiles show a materially slower finish than the typical educational curve (~16% in months 9–12).
 */
function shouldShowPlateauWatch(
  milestones: ProjectionMilestone[],
  totalLossKg: number,
  input: Glp1ProjectionInput,
  scenario: ResponseScenario,
): boolean {
  const m6 = milestones.find((m) => m.month === 6);
  const m9 = milestones.find((m) => m.month === 9);
  const m12 = milestones.find((m) => m.month === 12);
  if (!m9 || !m12 || totalLossKg <= 0) return false;

  const lateLoss = m12.totalLossKg - m9.totalLossKg;
  const lateFraction = lateLoss / totalLossKg;

  const lateFractionFloor = input.sex === "male" ? 0.07 : 0.06;
  if (lateFraction < lateFractionFloor) return true;

  const lowerSupport = isLowerSupportProfile(input, scenario);
  const lowerSupportLateMultiplier = input.sex === "male" ? 0.72 : 0.65;
  if (lowerSupport && lateFraction < EXPECTED_LATE_LOSS_FRACTION * lowerSupportLateMultiplier) {
    return true;
  }

  if (m6 && lowerSupport) {
    const midLateLoss = m9.totalLossKg - m6.totalLossKg;
    if (midLateLoss > 0 && lateLoss / midLateLoss < 0.35) return true;
  }

  if (input.doseStage === "starting") return true;
  if (input.adherenceLevel === "low" && scenario !== "optimized") return true;

  return false;
}

function plateauLabel(
  milestones: ProjectionMilestone[],
  totalLossKg: number,
  input: Glp1ProjectionInput,
  scenario: ResponseScenario,
): string {
  return shouldShowPlateauWatch(milestones, totalLossKg, input, scenario)
    ? "Tapering / Plateau Watch"
    : "Sustained Progress";
}

function buildScenario(
  scenario: ResponseScenario,
  input: Glp1ProjectionInput,
): ScenarioResult {
  const { currentWeightKg, heightCm } = input;
  const percentLoss12Month = computePercentLoss12Month(scenario, input);
  // Target weight is informational only — outcomes follow medication trial bands + modifiers.
  const totalLossKg = round1(currentWeightKg * (percentLoss12Month / 100));
  const effectivePercent = round1((totalLossKg / currentWeightKg) * 100);
  const startingBMI = calculateBmi(currentWeightKg, heightCm);

  const progressCurve = lossProgressByMonth(input.sex);

  let milestones: ProjectionMilestone[] = MILESTONE_MONTHS.map((month) => {
    const progress = progressCurve[month];
    const lossAtMonth = totalLossKg * progress;
    const weightKg = currentWeightKg - lossAtMonth;

    return {
      month,
      projectedWeightKg: round1(weightKg),
      totalLossKg: round1(lossAtMonth),
      percentLoss: round1((lossAtMonth / currentWeightKg) * 100),
      statusLabel: BASE_STATUS_BY_MONTH[month],
      bmi: calculateBmi(weightKg, heightCm),
    };
  });

  if (shouldShowPlateauWatch(milestones, totalLossKg, input, scenario)) {
    milestones = milestones.map((m) =>
      m.month === 9 ? { ...m, statusLabel: "Tapering / Plateau Watch" } : m,
    );
  }

  const m12 = milestones[milestones.length - 1];

  return {
    key: scenario,
    label: SCENARIO_LABELS[scenario],
    percentLoss12Month: effectivePercent,
    totalLossKg,
    projectedWeightKg: m12.projectedWeightKg,
    startingBMI,
    projectedBMI: m12.bmi,
    milestones,
    plateauLabel: plateauLabel(milestones, totalLossKg, input, scenario),
  };
}

function buildKeyMilestones(
  averageScenario: ScenarioResult,
  currentWeightKg: number,
): KeyMilestone[] {
  const timeline = [
    { month: 0, totalLossKg: 0, projectedWeightKg: currentWeightKg },
    ...averageScenario.milestones.map((m) => ({
      month: m.month,
      totalLossKg: m.totalLossKg,
      projectedWeightKg: m.projectedWeightKg,
    })),
  ];

  return BODY_WEIGHT_TARGETS.map((targetPercent) => {
    const targetLossKg = currentWeightKg * (targetPercent / 100);

    for (let i = 1; i < timeline.length; i++) {
      const prev = timeline[i - 1];
      const curr = timeline[i];
      if (curr.totalLossKg >= targetLossKg) {
        const span = curr.totalLossKg - prev.totalLossKg || 1;
        const ratio = (targetLossKg - prev.totalLossKg) / span;
        const month = prev.month + ratio * (curr.month - prev.month);
        return {
          label: `${targetPercent}% body weight`,
          targetPercent,
          estimatedMonth: `~${round1(month)} mo`,
          estimatedWeightKg: round1(currentWeightKg - targetLossKg),
        };
      }
    }

    return {
      label: `${targetPercent}% body weight`,
      targetPercent,
      estimatedMonth: NOT_REACHED_LABEL,
      estimatedWeightKg: null,
    };
  });
}

function buildIntelligenceNote(profile: MedicationProfile): string {
  switch (profile) {
    case "ozempic":
      return "This projection uses a semaglutide diabetes-dose profile. Weight change may be more modest than weight-management semaglutide protocols.";
    case "wegovy":
      return "This projection uses a STEP-inspired weight-management semaglutide profile.";
    case "semaglutide":
      return "This projection uses a generalized semaglutide response profile.";
    case "mounjaro":
      return "This projection uses a tirzepatide diabetes-dose profile. Weight change may be meaningful but differs from weight-management tirzepatide protocols.";
    case "zepbound":
      return "This projection uses a SURMOUNT-inspired weight-management tirzepatide profile.";
    case "tirzepatide":
      return "This projection uses a generalized tirzepatide response profile.";
    default:
      return "This projection uses a simplified GLP-1 / GIP class-based response profile for educational comparison.";
  }
}

function validateInput(input: Glp1ProjectionInput): boolean {
  const { currentWeightKg, targetWeightKg } = input;
  if (!Number.isFinite(currentWeightKg) || currentWeightKg <= 0) {
    return false;
  }
  if (targetWeightKg != null) {
    if (!Number.isFinite(targetWeightKg) || targetWeightKg <= 0) return false;
    if (targetWeightKg >= currentWeightKg) return false;
  }
  if (input.heightCm != null && (!Number.isFinite(input.heightCm) || input.heightCm <= 0)) {
    return false;
  }
  return true;
}

/**
 * Trial-informed 12-month projection for three response scenarios.
 */
export function calculateGlp1Projection(
  input: Glp1ProjectionInput,
): Glp1ProjectionResult | null {
  if (!validateInput(input)) {
    return null;
  }

  const scenarios: Record<ResponseScenario, ScenarioResult> = {
    conservative: buildScenario("conservative", input),
    average: buildScenario("average", input),
    optimized: buildScenario("optimized", input),
  };

  const highlightedScenario = adherenceToHighlightedScenario(input.adherenceLevel);

  return {
    inputSummary: {
      currentWeightKg: round1(input.currentWeightKg),
      targetWeightKg:
        input.targetWeightKg != null ? round1(input.targetWeightKg) : null,
      heightCm: input.heightCm != null ? round1(input.heightCm) : null,
      medicationType: input.medicationType,
      medicationProfile: input.medicationProfile,
      doseStage: input.doseStage,
      activityLevel: input.activityLevel,
      adherenceLevel: input.adherenceLevel,
      highlightedScenario,
      trialModel: trialModelLabel(input.medicationProfile),
    },
    scenarios,
    keyMilestones: buildKeyMilestones(scenarios.average, input.currentWeightKg),
    intelligenceNote: buildIntelligenceNote(input.medicationProfile),
    disclaimer: PROJECTION_DISCLAIMER,
  };
}

/** Chart series (month 0 → milestone weights in kg). */
export function chartPoints(
  scenario: ScenarioResult,
  startWeightKg: number,
): { month: number; weight: number }[] {
  return [
    { month: 0, weight: startWeightKg },
    ...scenario.milestones.map((m) => ({
      month: m.month,
      weight: m.projectedWeightKg,
    })),
  ];
}

/** @deprecated Use calculateGlp1Projection */
export function calculateProjection(
  input: Glp1ProjectionInput,
): Glp1ProjectionResult | null {
  return calculateGlp1Projection(input);
}

/** Convenience for UI: weight + scenario used for timeline tab. */
export function getHighlightedScenario(
  result: Glp1ProjectionResult,
): ScenarioResult {
  return result.scenarios[result.inputSummary.highlightedScenario];
}


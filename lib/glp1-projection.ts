export type BiologicalSex = "female" | "male";
export type MedicationType = "semaglutide" | "tirzepatide" | "other";
export type CurrentDose = "starting" | "mid" | "higher" | "maintenance";
export type ActivityLevel = "low" | "moderate" | "high";
export type PacePreference = "conservative" | "expected" | "strong";

export type ProjectionInputs = {
  currentWeightLbs: number;
  goalWeightLbs: number;
  heightInches: number;
  age: number;
  sex: BiologicalSex;
  medication: MedicationType;
  dose: CurrentDose;
  activity: ActivityLevel;
  pace: PacePreference;
};

export type ScenarioKey = "conservative" | "expected" | "strong";
export type MilestoneMonth = 1 | 3 | 6 | 9 | 12;

export type MilestonePoint = {
  month: MilestoneMonth;
  weightLbs: number;
  lostLbs: number;
  percentChange: number;
  status: string;
};

export type ScenarioProjection = {
  key: ScenarioKey;
  label: string;
  totalLossPct: number;
  totalLossLbs: number;
  endingWeightLbs: number;
  milestones: MilestonePoint[];
};

export type ProjectionResult = {
  startingWeightLbs: number;
  goalWeightLbs: number;
  heightInches: number;
  startingBmi: number;
  projectedBmi: number;
  scenarios: Record<ScenarioKey, ScenarioProjection>;
  selectedScenario: ScenarioProjection;
  confidenceRangeLbs: { low: number; high: number };
  explanation: string;
};

const SCENARIO_META: Record<
  ScenarioKey,
  { label: string; minPct: number; maxPct: number }
> = {
  conservative: { label: "Conservative", minPct: 0.05, maxPct: 0.08 },
  expected: { label: "Expected", minPct: 0.1, maxPct: 0.15 },
  strong: { label: "Strong response", minPct: 0.16, maxPct: 0.22 },
};

const MILESTONE_MONTHS: MilestoneMonth[] = [1, 3, 6, 9, 12];

const MILESTONE_STATUS: Record<MilestoneMonth, string> = {
  1: "Early Response",
  3: "Visible Progress",
  6: "Metabolic Transition",
  9: "Sustained Progress",
  12: "Long-Term Projection",
};

const PROGRESS_BY_MONTH: Record<MilestoneMonth, number> = {
  1: 0.12,
  3: 0.38,
  6: 0.62,
  9: 0.82,
  12: 1,
};

function lbsToKg(lbs: number) {
  return lbs * 0.453592;
}

function inchesToMeters(inches: number) {
  return inches * 0.0254;
}

export function calculateBmi(weightLbs: number, heightInches: number): number {
  const m = inchesToMeters(heightInches);
  if (m <= 0) return 0;
  return lbsToKg(weightLbs) / (m * m);
}

function activityModifier(activity: ActivityLevel): number {
  if (activity === "high") return 1.04;
  if (activity === "low") return 0.96;
  return 1;
}

function doseModifier(dose: CurrentDose): number {
  switch (dose) {
    case "starting":
      return 0.97;
    case "mid":
      return 1;
    case "higher":
      return 1.03;
    case "maintenance":
      return 1.02;
    default:
      return 1;
  }
}

function medicationModifier(medication: MedicationType): number {
  if (medication === "tirzepatide") return 1.03;
  if (medication === "semaglutide") return 1;
  return 0.98;
}

function sexModifier(sex: BiologicalSex): number {
  return sex === "male" ? 1.02 : 1;
}

function ageModifier(age: number): number {
  if (age >= 55) return 0.97;
  if (age <= 30) return 1.02;
  return 1;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function round1(value: number) {
  return Math.round(value * 10) / 10;
}

function buildScenario(
  key: ScenarioKey,
  inputs: ProjectionInputs,
  modifier: number,
): ScenarioProjection {
  const meta = SCENARIO_META[key];
  const midPct = (meta.minPct + meta.maxPct) / 2;
  const adjustedPct = clamp(midPct * modifier, meta.minPct, meta.maxPct + 0.02);

  const maxLossByGoal = Math.max(0, inputs.currentWeightLbs - inputs.goalWeightLbs);
  const targetLossLbs = Math.min(
    inputs.currentWeightLbs * adjustedPct,
    maxLossByGoal > 0 ? maxLossByGoal : inputs.currentWeightLbs * adjustedPct,
  );

  const milestones: MilestonePoint[] = MILESTONE_MONTHS.map((month) => {
    const progress = PROGRESS_BY_MONTH[month];
    const lostLbs = targetLossLbs * progress;
    const weightLbs = inputs.currentWeightLbs - lostLbs;
    const percentChange = (lostLbs / inputs.currentWeightLbs) * 100;

    return {
      month,
      weightLbs: round1(weightLbs),
      lostLbs: round1(lostLbs),
      percentChange: round1(percentChange),
      status: MILESTONE_STATUS[month],
    };
  });

  const ending = milestones[milestones.length - 1];

  return {
    key,
    label: meta.label,
    totalLossPct: round1(adjustedPct * 100),
    totalLossLbs: round1(ending.lostLbs),
    endingWeightLbs: round1(ending.weightLbs),
    milestones,
  };
}

function buildExplanation(inputs: ProjectionInputs, selected: ScenarioProjection): string {
  const medicationLabel =
    inputs.medication === "tirzepatide"
      ? "tirzepatide-class"
      : inputs.medication === "semaglutide"
        ? "semaglutide-class"
        : "GLP-1";

  return `Based on your current weight, goal, and ${inputs.pace} pace preference, this model estimates a gradual ${selected.totalLossPct}% body-weight reduction over 12 months with ${medicationLabel} therapy patterns. Early months typically reflect appetite and intake changes, while mid- and late-year progress depends on dose titration, protein intake, resistance training, and adherence. This is an educational projection — not a guarantee of individual outcomes.`;
}

export function calculateProjection(inputs: ProjectionInputs): ProjectionResult | null {
  const {
    currentWeightLbs,
    goalWeightLbs,
    heightInches,
    age,
    sex,
    medication,
    dose,
    activity,
    pace,
  } = inputs;

  if (
    !Number.isFinite(currentWeightLbs) ||
    !Number.isFinite(goalWeightLbs) ||
    !Number.isFinite(heightInches) ||
    currentWeightLbs <= 0 ||
    goalWeightLbs <= 0 ||
    heightInches <= 0 ||
    goalWeightLbs >= currentWeightLbs
  ) {
    return null;
  }

  const modifier =
    activityModifier(activity) *
    doseModifier(dose) *
    medicationModifier(medication) *
    sexModifier(sex) *
    ageModifier(age);

  const scenarios = {
    conservative: buildScenario("conservative", inputs, modifier),
    expected: buildScenario("expected", inputs, modifier),
    strong: buildScenario("strong", inputs, modifier),
  };

  const selectedScenario = scenarios[pace];
  const conservativeEnd = scenarios.conservative.endingWeightLbs;
  const strongEnd = scenarios.strong.endingWeightLbs;

  return {
    startingWeightLbs: round1(currentWeightLbs),
    goalWeightLbs: round1(goalWeightLbs),
    heightInches: round1(heightInches),
    startingBmi: round1(calculateBmi(currentWeightLbs, heightInches)),
    projectedBmi: round1(calculateBmi(selectedScenario.endingWeightLbs, heightInches)),
    scenarios,
    selectedScenario,
    confidenceRangeLbs: {
      low: round1(Math.min(conservativeEnd, strongEnd)),
      high: round1(Math.max(conservativeEnd, strongEnd)),
    },
    explanation: buildExplanation(inputs, selectedScenario),
  };
}

export function chartPoints(
  scenario: ScenarioProjection,
  startWeight: number,
): { month: number; weight: number }[] {
  return [
    { month: 0, weight: startWeight },
    ...scenario.milestones.map((m) => ({ month: m.month, weight: m.weightLbs })),
  ];
}

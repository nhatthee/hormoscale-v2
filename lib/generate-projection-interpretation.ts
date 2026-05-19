import type {
  ActivityLevel,
  AdherenceLevel,
  Glp1ProjectionResult,
  MedicationProfile,
  MedicationType,
  ProjectionMilestone,
  ResponseScenario,
} from "@/lib/glp1-projection";

export type PlateauState = "plateau_watch" | "sustained_progress";

export type Month6Slope = "strong" | "steady" | "early" | "gradual";

export type LatePhaseTaper = "slower_taper" | "gradual_taper" | "continued_steady";

export type ProjectionInterpretationInput = {
  medicationProfile: MedicationProfile;
  medicationType: MedicationType;
  scenario: ResponseScenario;
  percentLoss12Month: number;
  plateauState: PlateauState;
  adherenceLevel: AdherenceLevel;
  activityLevel: ActivityLevel;
  month6PercentLoss: number;
  month6Slope: Month6Slope;
  latePhaseTaper: LatePhaseTaper;
  /** Chart / summary horizon in months; >12 enables maintenance-phase copy. */
  horizonMonths?: number;
};

export type ProjectionInterpretation = {
  title: string;
  summary: string;
  trajectoryInterpretation: string;
  plateauInterpretation: string;
  /** Long-term horizon (18M+) — stabilization / maintenance modeling. */
  maintenanceInterpretation: string;
  educationalNote: string;
};

const TRIAL_BY_MOLECULE: Record<MedicationType, string> = {
  semaglutide: "STEP-inspired",
  tirzepatide: "SURMOUNT-inspired",
  other: "trial-informed",
};

const PROFILE_DISPLAY: Record<
  MedicationProfile,
  { label: string; context: string; moleculeHint: MedicationType }
> = {
  ozempic: {
    label: "Ozempic®",
    context: "lower-dose semaglutide glycemic and weight-management modeling",
    moleculeHint: "semaglutide",
  },
  wegovy: {
    label: "Wegovy®",
    context: "weight-management semaglutide",
    moleculeHint: "semaglutide",
  },
  semaglutide: {
    label: "Semaglutide",
    context: "generalized semaglutide-class",
    moleculeHint: "semaglutide",
  },
  mounjaro: {
    label: "Mounjaro®",
    context: "tirzepatide glycemic and weight-management modeling",
    moleculeHint: "tirzepatide",
  },
  zepbound: {
    label: "Zepbound®",
    context: "weight-management tirzepatide",
    moleculeHint: "tirzepatide",
  },
  tirzepatide: {
    label: "Tirzepatide",
    context: "generalized tirzepatide-class",
    moleculeHint: "tirzepatide",
  },
  other: {
    label: "GLP-1 / GIP therapy",
    context: "simplified GLP-1/GIP",
    moleculeHint: "other",
  },
};

function moleculeForProfile(
  profile: MedicationProfile,
  fallback: MedicationType,
): MedicationType {
  return PROFILE_DISPLAY[profile]?.moleculeHint ?? fallback;
}

function trialPhrase(molecule: MedicationType): string {
  return TRIAL_BY_MOLECULE[molecule] ?? "trial-informed";
}

function responseBand(
  percentLoss12Month: number,
  scenario: ResponseScenario,
): "lower" | "moderate" | "strong" {
  if (scenario === "conservative" || percentLoss12Month < 9) return "lower";
  if (scenario === "optimized" && percentLoss12Month >= 14) return "strong";
  if (percentLoss12Month >= 16) return "strong";
  if (percentLoss12Month >= 10) return "moderate";
  return "lower";
}

function earlyProgressWord(slope: Month6Slope): string {
  switch (slope) {
    case "strong":
      return "strong";
    case "steady":
      return "steady";
    case "early":
      return "early";
    default:
      return "gradual";
  }
}

function lateProgressPhrase(taper: LatePhaseTaper): string {
  switch (taper) {
    case "slower_taper":
      return "a slower taper toward Month 12";
    case "continued_steady":
      return "continued steady reduction toward Month 12";
    default:
      return "a gradual taper toward Month 12";
  }
}

function buildTitle(input: ProjectionInterpretationInput): string {
  const profile = PROFILE_DISPLAY[input.medicationProfile];
  const band = responseBand(input.percentLoss12Month, input.scenario);
  const bandLabel =
    band === "strong" ? "stronger modeled response" : band === "moderate" ? "moderate modeled response" : "gradual modeled response";
  return `${profile.label} · ${bandLabel}`;
}

function buildProfileTrajectory(
  input: ProjectionInterpretationInput,
  molecule: MedicationType,
): string {
  const profile = input.medicationProfile;
  const trial = trialPhrase(molecule);
  const early = earlyProgressWord(input.month6Slope);
  const late = lateProgressPhrase(input.latePhaseTaper);
  const band = responseBand(input.percentLoss12Month, input.scenario);

  if (profile === "ozempic") {
    if (band === "lower" || input.scenario === "conservative") {
      return `Your modeled trajectory shows gradual long-term reduction consistent with lower-dose semaglutide response patterns. Early progress may feel ${early} through Month 6, followed by ${late}.`;
    }
    return `Your modeled Ozempic® profile suggests ${early} progress through Month 6 with ${late}, consistent with ${trial} semaglutide glycemic-dose educational anchors.`;
  }

  if (profile === "wegovy") {
    if (band === "strong" || input.scenario === "optimized") {
      return `Your modeled trajectory reflects a ${early} weight-management semaglutide response with sustained reduction through later phases, consistent with ${trial} weight-management patterns.`;
    }
    return `Your modeled trajectory shows ${early} progress through Month 6 with ${late}, consistent with ${trial} weight-management semaglutide response patterns.`;
  }

  if (profile === "semaglutide") {
    return `Your generalized semaglutide model shows ${early} progress through Month 6, followed by ${late}, aligned with ${trial} educational anchors.`;
  }

  if (profile === "mounjaro") {
    if (band === "lower") {
      return `Your modeled Mounjaro® profile suggests a more gradual tirzepatide response curve with ${early} mid-phase change and ${late}.`;
    }
    return `Your modeled trajectory shows ${early} progress through Month 6 with ${late}, consistent with ${trial} tirzepatide glycemic-dose educational patterns.`;
  }

  if (profile === "zepbound") {
    if (band === "strong" || input.scenario === "optimized") {
      return `Your projection reflects a stronger modeled tirzepatide response pattern with sustained reduction through later treatment phases, consistent with ${trial} weight-management anchors.`;
    }
    return `Your modeled Zepbound® trajectory shows ${early} progress through Month 6 with ${late}, consistent with ${trial} weight-management tirzepatide patterns.`;
  }

  if (profile === "tirzepatide") {
    return `Your generalized tirzepatide model shows ${early} progress through Month 6, followed by ${late}, aligned with ${trial} educational anchors.`;
  }

  return `Your modeled trajectory shows ${early} progress through Month 6, followed by ${late}, based on simplified ${trial} response patterns.`;
}

function buildSummary(input: ProjectionInterpretationInput, molecule: MedicationType): string {
  const profile = PROFILE_DISPLAY[input.medicationProfile];
  const trial = trialPhrase(molecule);
  const band = responseBand(input.percentLoss12Month, input.scenario);
  const scenarioLabel =
    input.scenario === "optimized"
      ? "optimized"
      : input.scenario === "conservative"
        ? "conservative"
        : "average";

  const lossClause = `about ${input.percentLoss12Month}% total modeled loss at 12 months`;

  if (band === "strong") {
    return `For ${profile.label}, the ${scenarioLabel} educational scenario suggests ${lossClause} under ${trial} ${profile.context} assumptions.`;
  }
  if (band === "lower") {
    return `For ${profile.label}, the ${scenarioLabel} scenario models ${lossClause} with a more gradual ${profile.context} response band.`;
  }
  return `For ${profile.label}, the ${scenarioLabel} scenario models ${lossClause} using ${trial} ${profile.context} assumptions.`;
}

function buildMaintenanceInterpretation(input: ProjectionInterpretationInput): string {
  const horizon = input.horizonMonths ?? 12;
  if (horizon <= 12) {
    return "";
  }

  const horizonLabel =
    horizon === 18
      ? "18-month"
      : horizon === 24
        ? "24-month"
        : horizon === 36
          ? "36-month"
          : `${horizon}-month`;

  if (input.latePhaseTaper === "slower_taper" || input.plateauState === "plateau_watch") {
    return `Your modeled ${horizonLabel} view enters a stabilization phase after Month 12, which is commonly observed in long-term GLP-1/GIP maintenance patterns. Most modeled reduction occurs during the first 9–12 months, followed by a slower maintenance-oriented phase rather than continuous aggressive reduction.`;
  }

  if (input.latePhaseTaper === "continued_steady") {
    return `The ${horizonLabel} projection assumes weight stabilization after the Month-12 anchor, with long-term curves reflecting maintenance behavior—not endless loss. Most modeled change still concentrates in the first year of treatment.`;
  }

  return `Long-term ${horizonLabel} projections assume weight stabilization rather than continuous aggressive reduction. Your modeled trajectory enters a maintenance-oriented phase after Month 12, aligned with trial-informed long-term GLP-1/GIP modeling.`;
}

function buildPlateauInterpretation(input: ProjectionInterpretationInput): string {
  if (input.plateauState === "plateau_watch") {
    if (input.latePhaseTaper === "slower_taper") {
      return "Your modeled trajectory shows slowing reduction after Month 9, which may reflect long-term adaptation commonly observed in simplified GLP-1/GIP response modeling. This is an educational plateau-watch signal—not a clinical conclusion.";
    }
    return "Your modeled trajectory enters a tapering / plateau-watch phase in later months. Pace may slow as the educational curve approaches its 12-month anchor; adherence, nutrition, and supervision can influence real-world outcomes.";
  }

  if (input.latePhaseTaper === "continued_steady") {
    return "Your modeled trajectory maintains measurable reduction through Month 12 in this educational scenario. Later-month momentum remains visible rather than flattening sharply.";
  }

  return "Your modeled trajectory shows sustained progress through Month 12 in this simplified scenario, without a strong plateau-watch signal in later months.";
}

function buildAdherenceClause(level: AdherenceLevel): string {
  switch (level) {
    case "high":
      return "The model assumes relatively strong adherence consistency across the projected treatment window.";
    case "low":
      return "The model assumes lower adherence, which maps to a more conservative response band in this educational calculator.";
    default:
      return "The model assumes typical adherence, aligned with the average response band unless you select a different adherence assumption.";
  }
}

function buildActivityClause(level: ActivityLevel): string {
  switch (level) {
    case "high":
      return "Higher activity is modeled as a modest upward modifier on response—not a guarantee of faster loss.";
    case "low":
      return "Lower activity is modeled as a slightly more conservative response modifier.";
    default:
      return "Moderate activity is treated as the baseline modifier in this educational model.";
  }
}

function buildEducationalNote(
  input: ProjectionInterpretationInput,
  molecule: MedicationType,
): string {
  const trial = trialPhrase(molecule);
  return `${buildAdherenceClause(input.adherenceLevel)} ${buildActivityClause(input.activityLevel)} All copy is ${trial}, educational, and not medical advice or a treatment recommendation.`;
}

/**
 * Deterministic interpretation from projection inputs — no AI/LLM.
 */
export function generateProjectionInterpretation(
  input: ProjectionInterpretationInput,
): ProjectionInterpretation {
  const molecule = moleculeForProfile(input.medicationProfile, input.medicationType);

  return {
    title: buildTitle(input),
    summary: buildSummary(input, molecule),
    trajectoryInterpretation: buildProfileTrajectory(input, molecule),
    plateauInterpretation: buildPlateauInterpretation(input),
    maintenanceInterpretation: buildMaintenanceInterpretation(input),
    educationalNote: buildEducationalNote(input, molecule),
  };
}

/** Derive slope and late-phase taper from milestone series. */
export function deriveTrajectoryMetrics(milestones: ProjectionMilestone[]): {
  month6PercentLoss: number;
  month6Slope: Month6Slope;
  latePhaseTaper: LatePhaseTaper;
} {
  const m6 = milestones.find((m) => m.month === 6);
  const m9 = milestones.find((m) => m.month === 9);
  const m12 = milestones.find((m) => m.month === 12);

  let month6Slope: Month6Slope = "gradual";
  if (m6) {
    if (m6.percentLoss >= 12) month6Slope = "strong";
    else if (m6.percentLoss >= 7) month6Slope = "steady";
    else if (m6.percentLoss >= 4) month6Slope = "early";
  }

  let latePhaseTaper: LatePhaseTaper = "gradual_taper";
  if (m6 && m9 && m12) {
    const paceLate = m12.totalLossKg - m9.totalLossKg;
    const paceMid = m9.totalLossKg - m6.totalLossKg;
    if (paceMid > 0 && paceLate < paceMid * 0.65) {
      latePhaseTaper = "slower_taper";
    } else if (paceMid > 0 && paceLate >= paceMid * 0.85) {
      latePhaseTaper = "continued_steady";
    }
  }

  return {
    month6PercentLoss: m6?.percentLoss ?? 0,
    month6Slope,
    latePhaseTaper,
  };
}

export function plateauStateFromLabel(plateauLabel: string): PlateauState {
  return plateauLabel.toLowerCase().includes("plateau")
    ? "plateau_watch"
    : "sustained_progress";
}

export function buildInterpretationInputFromResult(
  result: Glp1ProjectionResult,
  scenario?: ResponseScenario,
  horizonMonths?: number,
): ProjectionInterpretationInput {
  const scenarioKey = scenario ?? result.inputSummary.highlightedScenario;
  const scenarioResult = result.scenarios[scenarioKey];
  const metrics = deriveTrajectoryMetrics(scenarioResult.milestones);

  return {
    medicationProfile: result.inputSummary.medicationProfile,
    medicationType: result.inputSummary.medicationType,
    scenario: scenarioKey,
    percentLoss12Month: scenarioResult.percentLoss12Month,
    plateauState: plateauStateFromLabel(scenarioResult.plateauLabel),
    adherenceLevel: result.inputSummary.adherenceLevel,
    activityLevel: result.inputSummary.activityLevel,
    month6PercentLoss: metrics.month6PercentLoss,
    month6Slope: metrics.month6Slope,
    latePhaseTaper: metrics.latePhaseTaper,
    horizonMonths: horizonMonths ?? 12,
  };
}

export function interpretationFromProjectionResult(
  result: Glp1ProjectionResult,
  options?: { scenario?: ResponseScenario; maxMonth?: number },
): ProjectionInterpretation {
  return generateProjectionInterpretation(
    buildInterpretationInputFromResult(
      result,
      options?.scenario,
      options?.maxMonth,
    ),
  );
}

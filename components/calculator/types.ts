import type {
  ActivityLevel,
  AdherenceLevel,
  BiologicalSex,
  DoseStage,
  Glp1ProjectionInput,
  MedicationProfile,
  MedicationType,
  ResponseScenario,
} from "@/lib/glp1-projection";
import { inchesToCm, lbsToKg } from "@/components/calculator/hub-styles";

export type MedicationBrand =
  | "ozempic"
  | "wegovy"
  | "mounjaro"
  | "zepbound"
  | "semaglutide-generic"
  | "tirzepatide-generic";

export type DosagePath = "standard" | "slow" | "maintenance" | "accelerated";

export type WorkspaceTab = "overview" | "timeline" | "dose" | "details";

export type TimeframeKey = "6" | "12" | "18" | "24" | "36" | "all";

export type CalculatorFormState = {
  medicationBrand: MedicationBrand;
  currentWeightLbs: number;
  goalWeightLbs: number;
  heightInches: number;
  age: number;
  sex: BiologicalSex;
  activity: ActivityLevel;
  startDate: string;
  dosagePath: DosagePath;
  adherenceLevel: AdherenceLevel;
};

export type MedicationOption = {
  id: MedicationBrand;
  label: string;
  subtitle: string;
  medication: MedicationType;
  description: string;
};

export const BRAND_MEDICATIONS: MedicationOption[] = [
  {
    id: "ozempic",
    label: "Ozempic®",
    subtitle: "Semaglutide",
    medication: "semaglutide",
    description: "Weekly GLP-1 therapy commonly used for glycemic and weight management.",
  },
  {
    id: "wegovy",
    label: "Wegovy®",
    subtitle: "Semaglutide",
    medication: "semaglutide",
    description: "Higher-dose semaglutide protocol designed for chronic weight management.",
  },
  {
    id: "mounjaro",
    label: "Mounjaro®",
    subtitle: "Tirzepatide",
    medication: "tirzepatide",
    description: "Dual GIP/GLP-1 agonist with strong metabolic response in many profiles.",
  },
  {
    id: "zepbound",
    label: "Zepbound®",
    subtitle: "Tirzepatide",
    medication: "tirzepatide",
    description: "Tirzepatide-based weight-management protocol with structured titration.",
  },
];

export const GENERIC_MOLECULES: MedicationOption[] = [
  {
    id: "semaglutide-generic",
    label: "Semaglutide",
    subtitle: "",
    medication: "semaglutide",
    description: "Compounded or generic semaglutide-class therapy assumptions.",
  },
  {
    id: "tirzepatide-generic",
    label: "Tirzepatide",
    subtitle: "",
    medication: "tirzepatide",
    description: "Compounded or generic tirzepatide-class therapy assumptions.",
  },
];

export const MEDICATION_BRANDS: MedicationOption[] = [
  ...BRAND_MEDICATIONS,
  ...GENERIC_MOLECULES,
];

/** Trial engine molecule — must match selected brand/generic. */
const BRAND_TO_MEDICATION: Record<MedicationBrand, MedicationType> = {
  ozempic: "semaglutide",
  wegovy: "semaglutide",
  "semaglutide-generic": "semaglutide",
  mounjaro: "tirzepatide",
  zepbound: "tirzepatide",
  "tirzepatide-generic": "tirzepatide",
};

export function brandToMedication(brand: MedicationBrand): MedicationType {
  return BRAND_TO_MEDICATION[brand];
}

/** Product profile passed to the projection engine (anchors per brand/protocol). */
const BRAND_TO_PROFILE: Record<MedicationBrand, MedicationProfile> = {
  ozempic: "ozempic",
  wegovy: "wegovy",
  "semaglutide-generic": "semaglutide",
  mounjaro: "mounjaro",
  zepbound: "zepbound",
  "tirzepatide-generic": "tirzepatide",
};

export function brandToMedicationProfile(brand: MedicationBrand): MedicationProfile {
  return BRAND_TO_PROFILE[brand];
}

export function dosagePathToDoseStage(path: DosagePath): DoseStage {
  switch (path) {
    case "slow":
      return "starting";
    case "maintenance":
      return "maintenance";
    case "accelerated":
      return "higher";
    default:
      return "mid";
  }
}

export function formatDosagePath(path: DosagePath): string {
  switch (path) {
    case "slow":
      return "Slow start";
    case "maintenance":
      return "Maintenance";
    case "accelerated":
      return "Accelerated titration";
    default:
      return "Standard escalation";
  }
}

export function adherenceFromSelect(value: string): AdherenceLevel {
  if (value === "high") return "high";
  if (value === "lower") return "low";
  return "moderate";
}

export function adherenceLevelToScenario(level: AdherenceLevel): ResponseScenario {
  if (level === "low") return "conservative";
  if (level === "high") return "optimized";
  return "average";
}

export function defaultStartDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export const defaultForm: CalculatorFormState = {
  medicationBrand: "ozempic",
  currentWeightLbs: 210,
  goalWeightLbs: 180,
  heightInches: 68,
  age: 42,
  sex: "female",
  activity: "moderate",
  startDate: defaultStartDate(),
  dosagePath: "standard",
  adherenceLevel: "moderate",
};

export function toGlp1ProjectionInput(form: CalculatorFormState): Glp1ProjectionInput {
  return {
    currentWeightKg: lbsToKg(form.currentWeightLbs),
    /** Informational in UI only — does not clamp trial-informed projection curves. */
    targetWeightKg: lbsToKg(form.goalWeightLbs),
    heightCm: inchesToCm(form.heightInches),
    age: form.age,
    sex: form.sex,
    medicationType: brandToMedication(form.medicationBrand),
    medicationProfile: brandToMedicationProfile(form.medicationBrand),
    doseStage: dosagePathToDoseStage(form.dosagePath),
    activityLevel: form.activity,
    adherenceLevel: form.adherenceLevel,
  };
}

/** @deprecated Use toGlp1ProjectionInput */
export const toGlp1ProjectionInputs = toGlp1ProjectionInput;

export type {
  ActivityLevel,
  AdherenceLevel,
  BiologicalSex,
  MedicationProfile,
  ResponseScenario,
};

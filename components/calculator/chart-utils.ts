import { chartPoints, type ResponseScenario, type ScenarioResult } from "@/lib/glp1-projection";

export type ScenarioKey = ResponseScenario;
export type ScenarioProjection = ScenarioResult;
import type { TimeframeKey } from "./types";

export function timeframeMaxMonth(key: TimeframeKey): number {
  if (key === "all") return 24;
  return Number(key);
}

/** Human-readable period for summary labels (e.g. "6-Month", "12-Month"). */
export function timeframePeriodLabel(key: TimeframeKey): string {
  switch (key) {
    case "6":
      return "6-Month";
    case "12":
      return "12-Month";
    case "18":
      return "18-Month";
    case "24":
      return "24-Month";
    case "36":
      return "36-Month";
    case "all":
      return "24-Month";
    default:
      return `${timeframeMaxMonth(key)}-Month`;
  }
}

/** Short horizon phrase for subtitles (e.g. "6-month", "24-month"). */
export function timeframeHorizonPhrase(key: TimeframeKey): string {
  const months = timeframeMaxMonth(key);
  return `${months}-month`;
}

export type ScenarioHorizonMetrics = {
  month: number;
  weightKg: number;
  lossKg: number;
  percentLoss: number;
};

/** Weight and loss at chart horizon — long-term horizons use the Month-12 anchor. */
export function scenarioMetricsAtMonth(
  scenario: ScenarioProjection,
  startWeightKg: number,
  targetMonth: number,
): ScenarioHorizonMetrics {
  const anchorKg =
    targetMonth > MAINTENANCE_PHASE_START_MONTH
      ? scenarioAnchorWeightAt12(scenario)
      : (() => {
          const series = buildChartSeries(scenario, startWeightKg, targetMonth);
          return series[series.length - 1]!.weight;
        })();

  const lossKg = Math.max(0, startWeightKg - anchorKg);
  const percentLoss = Math.round((lossKg / startWeightKg) * 1000) / 10;
  return {
    month: targetMonth,
    weightKg: anchorKg,
    lossKg,
    percentLoss,
  };
}

export function chartXTicks(maxMonth: number): number[] {
  const candidates =
    maxMonth <= 12 ? [0, 3, 6, 9, 12] : [0, 6, 12, 18, 24, 36];
  const ticks = candidates.filter((m) => m <= maxMonth);
  if (!ticks.includes(maxMonth)) {
    ticks.push(maxMonth);
    ticks.sort((a, b) => a - b);
  }
  return ticks;
}

export const MAINTENANCE_PHASE_START_MONTH = 12;

export function isMaintenanceHorizon(maxMonth: number): boolean {
  return maxMonth > MAINTENANCE_PHASE_START_MONTH;
}

/** Deterministic phase offset for display-only maintenance micro-variation. */
function maintenancePhaseSeed(scenario: ScenarioProjection): number {
  const keyOffset =
    scenario.key === "conservative" ? 0.4 : scenario.key === "optimized" ? 2.1 : 1.2;
  return keyOffset + scenario.percentLoss12Month * 0.03;
}

/**
 * Subtle post–Month 12 oscillation (display only). Weight stays near the 12-mo anchor.
 */
function maintenanceWaveOffsetKg(month: number, phaseSeed: number): number {
  const monthsPast = month - MAINTENANCE_PHASE_START_MONTH;
  if (monthsPast <= 0) return 0;
  const ampKg = 0.16 * Math.exp(-monthsPast / 16);
  return ampKg * Math.sin(monthsPast * 0.72 + phaseSeed);
}

function roundWeightKg(kg: number): number {
  return Math.round(kg * 1000) / 1000;
}

/**
 * Display series: trial milestones through Month 12, then a stabilization curve
 * (gentle flatten + tiny variation) — not continuous aggressive loss.
 */
export function buildChartSeries(
  scenario: ScenarioProjection,
  startWeight: number,
  maxMonth: number,
): { month: number; weight: number }[] {
  const base = chartPoints(scenario, startWeight);
  const through12 = base.filter((p) => p.month <= MAINTENANCE_PHASE_START_MONTH);

  if (maxMonth <= MAINTENANCE_PHASE_START_MONTH) {
    return through12.filter((p) => p.month <= maxMonth);
  }

  const anchor = through12[through12.length - 1]!;
  const seed = maintenancePhaseSeed(scenario);
  const maintenance: { month: number; weight: number }[] = [];

  for (let m = MAINTENANCE_PHASE_START_MONTH + 1; m <= maxMonth; m++) {
    maintenance.push({
      month: m,
      weight: roundWeightKg(anchor.weight + maintenanceWaveOffsetKg(m, seed)),
    });
  }

  return [...through12, ...maintenance];
}

/** Month-12 anchor weight (kg) — used for long-term summary metrics. */
export function scenarioAnchorWeightAt12(
  scenario: ScenarioProjection,
): number {
  const m12 = scenario.milestones.find((m) => m.month === MAINTENANCE_PHASE_START_MONTH);
  return m12?.projectedWeightKg ?? scenario.projectedWeightKg;
}

export const SCENARIO_STROKE: Record<
  ScenarioKey,
  { color: string; dasharray?: string; legend: string; strokeWidth: number; opacity?: number }
> = {
  conservative: {
    color: "#CBD5E1",
    dasharray: "5 6",
    legend: "Conservative",
    strokeWidth: 1.5,
    opacity: 0.85,
  },
  average: { color: "#6366F1", legend: "Average", strokeWidth: 3 },
  optimized: {
    color: "#A5B4FC",
    dasharray: "3 5",
    legend: "Optimized",
    strokeWidth: 1.5,
    opacity: 0.9,
  },
};

export const WORKSPACE_TABS = [
  { id: "overview" as const, label: "Projection Overview", shortLabel: "Overview" },
  { id: "timeline" as const, label: "Timeline & Milestones", shortLabel: "Timeline" },
  { id: "dose" as const, label: "Dose & Phases", shortLabel: "Dose & Phases" },
  { id: "details" as const, label: "Details & Assumptions", shortLabel: "Assumptions" },
];

export const TIMEFRAME_OPTIONS: { key: TimeframeKey; label: string }[] = [
  { key: "6", label: "6M" },
  { key: "12", label: "1Y" },
  { key: "18", label: "18M" },
  { key: "24", label: "2Y" },
  { key: "36", label: "3Y" },
  { key: "all", label: "All" },
];

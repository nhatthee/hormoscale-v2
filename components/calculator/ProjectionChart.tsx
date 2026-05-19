"use client";

import {
  buildChartSeries,
  chartXTicks,
  isMaintenanceHorizon,
  MAINTENANCE_PHASE_START_MONTH,
  scenarioMetricsAtMonth,
  SCENARIO_STROKE,
  timeframePeriodLabel,
  type ScenarioKey,
} from "@/components/calculator/chart-utils";
import MaintenancePhaseBadge from "@/components/calculator/MaintenancePhaseBadge";
import { smoothLinePath } from "@/components/calculator/chart-curves";
import {
  formatReconciledLossAtMonth,
  formatReconciledLossFromStart,
  formatReconciledProjectedWeight,
  formatWeightLbs,
  roundLbs,
} from "@/components/calculator/report-format";
import type { TimeframeKey } from "@/components/calculator/types";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import type { Glp1ProjectionResult } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";

const DRAW_ORDER: ScenarioKey[] = ["conservative", "optimized", "average"];

type TooltipState = {
  month: number;
  weightKg: number;
  lossKg: number;
  percent?: number;
  x: number;
  y: number;
} | null;

type ChartPad = { top: number; right: number; bottom: number; left: number };

type ChartLayout = {
  width: number;
  height: number;
  pad: ChartPad;
  minHeightClass: string;
  yLabelClass: string;
  xLabelClass: string;
  unitLabelClass: string;
  startLabelClass: string;
  markerLabelClass: string;
  tooltipMetaClass: string;
  tooltipValueClass: string;
  tooltipWidth: number;
  tooltipHeight: number;
  scenarioStroke: (key: ScenarioKey) => number;
  avgStroke: number;
  avgGlowStroke: number;
  hitRadius: number;
  startDotR: number;
  endDotR: number;
  showSvgEndpointLabel: boolean;
  xLabelYOffset: number;
};

function getChartLayout(isMobile: boolean, compact: boolean): ChartLayout {
  if (isMobile) {
    return {
      width: 720,
      height: compact ? 368 : 400,
      pad: { top: 28, right: 48, bottom: 40, left: 48 },
      minHeightClass: compact ? "min-h-[340px]" : "min-h-[360px]",
      yLabelClass: "fill-[#64748B] text-[12px] font-semibold",
      xLabelClass: "fill-[#475569] text-[13px] font-semibold",
      unitLabelClass: "fill-[#94A3B8] text-[11px] font-bold",
      startLabelClass: "fill-[#475569] text-[12px] font-bold",
      markerLabelClass: "fill-[#4338CA] text-[11px] font-bold",
      tooltipMetaClass: "fill-[#64748B] text-[11px] font-semibold",
      tooltipValueClass: "fill-[#4338CA] text-[13px] font-bold",
      tooltipWidth: 140,
      tooltipHeight: 44,
      scenarioStroke: (key) => (key === "average" ? 4 : 1.75),
      avgStroke: 4,
      avgGlowStroke: 10,
      hitRadius: 18,
      startDotR: 5,
      endDotR: 6,
      showSvgEndpointLabel: false,
      xLabelYOffset: 14,
    };
  }

  return {
    width: 720,
    height: compact ? 268 : 320,
    pad: { top: 32, right: 88, bottom: 44, left: 52 },
    minHeightClass: compact ? "min-h-[220px]" : "min-h-[240px]",
    yLabelClass: "fill-[#64748B] text-[10px] font-semibold",
    xLabelClass: "fill-[#475569] text-[11px] font-semibold",
    unitLabelClass: "fill-[#94A3B8] text-[10px] font-bold",
    startLabelClass: "fill-[#64748B] text-[10px] font-semibold",
    markerLabelClass: "fill-[#4338CA] text-[10px] font-bold",
    tooltipMetaClass: "fill-[#64748B] text-[9px] font-semibold",
    tooltipValueClass: "fill-[#4338CA] text-[10px] font-bold",
    tooltipWidth: 128,
    tooltipHeight: 38,
    scenarioStroke: (key) => (key === "average" ? 3.5 : 1.5),
    avgStroke: 3.5,
    avgGlowStroke: 9,
    hitRadius: 12,
    startDotR: 4,
    endDotR: 5,
    showSvgEndpointLabel: true,
    xLabelYOffset: 14,
  };
}

/** Keep pill fully inside viewBox; prefer above-left of marker near right edge. */
function endpointLabelLayout(
  markerX: number,
  markerY: number,
  boxW: number,
  boxH: number,
  width: number,
  height: number,
  pad: ChartPad,
): { boxX: number; boxY: number; textX: number; textAnchor: "start" | "middle" | "end" } {
  const edge = 6;
  const gap = 10;
  const minX = pad.left + edge;
  const maxX = width - pad.right - boxW - edge;
  const minY = pad.top + edge;
  const maxY = height - pad.bottom - boxH - edge;

  let boxX = markerX - boxW - gap;
  let boxY = markerY - boxH - gap;
  let textAnchor: "start" | "middle" | "end" = "start";
  let textX = boxX + 8;

  if (boxX < minX) {
    boxX = markerX - boxW / 2;
    textAnchor = "middle";
    textX = markerX;
  }

  if (boxX > maxX) {
    boxX = maxX;
    textAnchor = "end";
    textX = boxX + boxW - 8;
  }

  if (boxY < minY) {
    boxY = Math.min(markerY + gap + 6, maxY);
  }

  boxX = Math.max(minX, Math.min(boxX, maxX));
  boxY = Math.max(minY, Math.min(boxY, maxY));

  if (textAnchor === "middle") {
    textX = boxX + boxW / 2;
  } else if (textAnchor === "end") {
    textX = boxX + boxW - 8;
  } else {
    textX = boxX + 8;
  }

  return { boxX, boxY, textX, textAnchor };
}

function clampTooltipX(
  x: number,
  tooltipWidth: number,
  width: number,
  pad: ChartPad,
): number {
  const half = tooltipWidth / 2;
  const min = pad.left + half + 4;
  const max = width - pad.right - half - 4;
  return Math.max(min, Math.min(x, max));
}

type Props = {
  result: Glp1ProjectionResult;
  maxMonth: number;
  timeframe?: TimeframeKey;
  compact?: boolean;
};

function ChartHorizonResultCard({
  timeframe,
  maxMonth,
  startKg,
  endpointWeightKg,
  endpointPercent,
}: {
  timeframe: TimeframeKey;
  maxMonth: number;
  startKg: number;
  endpointWeightKg: number;
  endpointPercent?: number;
}) {
  const period = timeframePeriodLabel(timeframe);
  const lossLine = formatReconciledLossAtMonth(
    startKg,
    endpointWeightKg,
    maxMonth,
    endpointPercent,
  );

  return (
    <div
      className={cn(
        "mt-3 rounded-xl border border-[#E0E7FF]/90 bg-gradient-to-r from-[#FAFAFF]/95 to-white",
        "px-4 py-3.5 shadow-[0_2px_12px_rgba(99,102,241,0.08)]",
        "sm:flex sm:items-center sm:justify-between sm:gap-4",
      )}
      aria-live="polite"
    >
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
          Selected timeframe result
        </p>
        <p className="mt-0.5 text-[13px] font-semibold text-[#475569]">
          {period.toLowerCase()} projection · Month {maxMonth}
          {isMaintenanceHorizon(maxMonth) ? (
            <span className="text-[#6366F1]"> · Modeled stabilization</span>
          ) : null}
        </p>
      </div>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:mt-0 sm:justify-end">
        <p className="text-[18px] font-bold tracking-tight text-[#4338CA] sm:text-[20px]">
          {formatReconciledProjectedWeight(startKg, endpointWeightKg)}
        </p>
        <p className="text-[14px] font-bold text-[#0F172A]">{lossLine}</p>
      </div>
    </div>
  );
}

export default function ProjectionChart({
  result,
  maxMonth,
  timeframe = "12",
  compact = false,
}: Props) {
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const layout = getChartLayout(isMobile, compact);

  const startKg = result.inputSummary.currentWeightKg;
  const [tooltip, setTooltip] = useState<TooltipState>(null);

  const { width, height, pad } = layout;
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const lines = useMemo(
    () =>
      DRAW_ORDER.map((key) => ({
        key,
        points: buildChartSeries(result.scenarios[key], startKg, maxMonth),
        ...SCENARIO_STROKE[key],
      })),
    [result, maxMonth, startKg],
  );

  const allWeights = lines.flatMap((l) => l.points.map((p) => p.weight));
  const minW = Math.floor(Math.min(...allWeights) - 2);
  const maxW = Math.ceil(Math.max(...allWeights) + 2);

  const toX = (month: number) => pad.left + (month / maxMonth) * innerW;
  const toY = (weight: number) =>
    pad.top + ((maxW - weight) / (maxW - minW || 1)) * innerH;

  const xTicks = chartXTicks(maxMonth);

  const yTicks = isMobile ? 3 : 4;
  const yValuesKg = Array.from({ length: yTicks + 1 }, (_, i) =>
    Math.round(maxW - ((maxW - minW) * i) / yTicks),
  );

  const conservativePts = lines.find((l) => l.key === "conservative")?.points ?? [];
  const optimizedPts = lines.find((l) => l.key === "optimized")?.points ?? [];
  const averagePts = lines.find((l) => l.key === "average")?.points ?? [];

  const bandPath =
    conservativePts.length && optimizedPts.length
      ? [
          ...conservativePts.map((p, i) => `${i === 0 ? "M" : "L"} ${toX(p.month)} ${toY(p.weight)}`),
          ...[...optimizedPts].reverse().map((p) => `L ${toX(p.month)} ${toY(p.weight)}`),
          "Z",
        ].join(" ")
      : "";

  const showMaintenance = isMaintenanceHorizon(maxMonth);
  const maintenanceX = toX(MAINTENANCE_PHASE_START_MONTH);

  const splitAtMaintenance = (pts: { month: number; weight: number }[]) => {
    const active = pts.filter((p) => p.month <= MAINTENANCE_PHASE_START_MONTH);
    const maintenance = pts.filter((p) => p.month >= MAINTENANCE_PHASE_START_MONTH);
    return { active, maintenance };
  };

  const avgSplit = splitAtMaintenance(averagePts);
  const averageActiveSmooth = smoothLinePath(
    avgSplit.active.map((p) => ({ x: toX(p.month), y: toY(p.weight) })),
  );
  const averageMaintenanceSmooth = showMaintenance
    ? smoothLinePath(
        avgSplit.maintenance.map((p) => ({ x: toX(p.month), y: toY(p.weight) })),
      )
    : "";

  const averageHorizon = scenarioMetricsAtMonth(
    result.scenarios.average,
    startKg,
    maxMonth,
  );
  const endpointPt = averagePts[averagePts.length - 1];
  const endpointMonth = maxMonth;
  const endpointWeightKg = averageHorizon.weightKg;
  const endpointPercent = averageHorizon.percentLoss;

  const avgMarkerText =
    maxMonth > 0
      ? formatReconciledLossAtMonth(
          startKg,
          endpointWeightKg,
          endpointMonth,
          endpointPercent,
        )
      : null;

  const markerY = endpointPt ? toY(endpointWeightKg) : 0;
  const markerX = endpointPt ? toX(endpointMonth) : 0;

  const labelBoxW = isMobile ? 148 : 132;
  const labelBoxH = isMobile ? 30 : 26;
  const endpointLabel =
    layout.showSvgEndpointLabel && avgMarkerText
      ? endpointLabelLayout(markerX, markerY, labelBoxW, labelBoxH, width, height, pad)
      : null;

  const showTooltip = (
    month: number,
    weightKg: number,
    lossKg: number,
    percent?: number,
  ) => {
    const x = toX(month);
    const y = toY(weightKg);
    setTooltip({
      month,
      weightKg,
      lossKg,
      percent,
      x: clampTooltipX(x, layout.tooltipWidth, width, pad),
      y,
    });
  };

  return (
    <div className="relative w-full overflow-visible">
      {showMaintenance ? (
        <div className="pointer-events-none absolute right-0 top-0 z-10 sm:right-1">
          <MaintenancePhaseBadge compact />
        </div>
      ) : null}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={cn("block h-auto w-full max-w-full", layout.minHeightClass)}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Trial-informed projected weight change over time"
        onMouseLeave={() => setTooltip(null)}
        onPointerLeave={(e) => {
          if (e.pointerType !== "touch") setTooltip(null);
        }}
      >
        <defs>
          <linearGradient id="avgLineGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
          <filter id="avgSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={isMobile ? 2 : 2.5} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="maintenanceZoneFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EEF2FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F5F3FF" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {showMaintenance ? (
          <g aria-hidden>
            <rect
              x={maintenanceX}
              y={pad.top}
              width={Math.max(0, width - pad.right - maintenanceX)}
              height={height - pad.top - pad.bottom}
              fill="url(#maintenanceZoneFill)"
              className="hub-chart-maintenance-zone"
            />
            <line
              x1={maintenanceX}
              y1={pad.top}
              x2={maintenanceX}
              y2={height - pad.bottom}
              stroke="#C7D2FE"
              strokeWidth={1.25}
              strokeDasharray="5 6"
            />
            <text
              x={maintenanceX + (width - pad.right - maintenanceX) / 2}
              y={pad.top + 14}
              textAnchor="middle"
              className="fill-[#818CF8] text-[9px] font-bold uppercase tracking-[0.12em] sm:text-[10px]"
            >
              Maintenance
            </text>
          </g>
        ) : null}

        {yValuesKg.map((wKg) => (
          <g key={`y-${wKg}`}>
            <line
              x1={pad.left}
              y1={toY(wKg)}
              x2={width - pad.right}
              y2={toY(wKg)}
              stroke="#EEF2FF"
              strokeWidth={1}
            />
            <text
              x={pad.left - 8}
              y={toY(wKg) + 4}
              textAnchor="end"
              className={layout.yLabelClass}
            >
              {roundLbs(wKg)}
            </text>
          </g>
        ))}
        {xTicks.map((m) => (
          <line
            key={`x-${m}`}
            x1={toX(m)}
            y1={pad.top}
            x2={toX(m)}
            y2={height - pad.bottom}
            stroke="#EEF2FF"
            strokeWidth={1}
          />
        ))}

        {bandPath ? <path d={bandPath} fill="rgba(99,102,241,0.06)" stroke="none" /> : null}

        {lines
          .filter((l) => l.key !== "average")
          .map((line) => {
            const pts = line.points.map((p) => ({ x: toX(p.month), y: toY(p.weight) }));
            return (
              <path
                key={line.key}
                d={smoothLinePath(pts)}
                fill="none"
                stroke={line.color}
                strokeWidth={layout.scenarioStroke(line.key)}
                strokeDasharray={line.dasharray}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={line.key === "conservative" ? 0.75 : 0.82}
              />
            );
          })}

        {averageActiveSmooth ? (
          <path
            d={averageActiveSmooth}
            fill="none"
            stroke="url(#avgLineGlow)"
            strokeWidth={layout.avgGlowStroke}
            strokeLinecap="round"
            opacity={0.4}
          />
        ) : null}
        {averageActiveSmooth ? (
          <path
            d={averageActiveSmooth}
            fill="none"
            stroke="#6366F1"
            strokeWidth={layout.avgStroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#avgSoftGlow)"
          />
        ) : null}
        {showMaintenance && averageMaintenanceSmooth ? (
          <path
            d={averageMaintenanceSmooth}
            fill="none"
            stroke="url(#avgLineGlow)"
            strokeWidth={layout.avgGlowStroke * 0.65}
            strokeLinecap="round"
            opacity={0.16}
          />
        ) : null}
        {showMaintenance && averageMaintenanceSmooth ? (
          <path
            d={averageMaintenanceSmooth}
            fill="none"
            stroke="#6366F1"
            strokeWidth={Math.max(2, layout.avgStroke * 0.82)}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.78}
          />
        ) : null}

        {averagePts.map((p) => {
          const milestone = result.scenarios.average.milestones.find((m) => m.month === p.month);
          const lossKg = milestone?.totalLossKg ?? startKg - p.weight;
          const pct =
            milestone?.percentLoss ??
            Math.round(((startKg - p.weight) / startKg) * 1000) / 10;
          return (
            <circle
              key={`hit-${p.month}`}
              cx={toX(p.month)}
              cy={toY(p.weight)}
              r={layout.hitRadius}
              fill="transparent"
              className="cursor-pointer touch-manipulation"
              onMouseEnter={() => showTooltip(p.month, p.weight, lossKg, pct)}
              onFocus={() => showTooltip(p.month, p.weight, lossKg, pct)}
              onClick={() => showTooltip(p.month, p.weight, lossKg, pct)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  showTooltip(p.month, p.weight, lossKg, pct);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Month ${p.month} projected weight`}
            />
          );
        })}

        <circle
          cx={toX(0)}
          cy={toY(startKg)}
          r={layout.startDotR}
          fill="#6366F1"
          stroke="white"
          strokeWidth={2}
        />
        <text
          x={toX(0) + 10}
          y={Math.max(pad.top + 12, toY(startKg) - 10)}
          className={layout.startLabelClass}
        >
          {formatWeightLbs(startKg)} start
        </text>

        {endpointPt && maxMonth > 0 ? (
          <g>
            <circle
              cx={markerX}
              cy={markerY}
              r={layout.endDotR}
              className="hub-chart-marker-pulse"
              fill="#6366F1"
              stroke="white"
              strokeWidth={2}
            />
            {endpointLabel && avgMarkerText ? (
              <g>
                <rect
                  x={endpointLabel.boxX}
                  y={endpointLabel.boxY}
                  width={labelBoxW}
                  height={labelBoxH}
                  rx={8}
                  fill="white"
                  stroke="#C7D2FE"
                  strokeWidth={1}
                  filter="drop-shadow(0 2px 10px rgba(99,102,241,0.12))"
                />
                <text
                  x={endpointLabel.textX}
                  y={endpointLabel.boxY + labelBoxH / 2 + 4}
                  textAnchor={endpointLabel.textAnchor}
                  className={layout.markerLabelClass}
                >
                  {avgMarkerText}
                </text>
              </g>
            ) : null}
          </g>
        ) : null}

        {xTicks.map((m) => (
          <text
            key={`xl-${m}`}
            x={toX(m)}
            y={height - layout.xLabelYOffset}
            textAnchor="middle"
            className={layout.xLabelClass}
          >
            {m === 0 ? "Start" : `${m} mo`}
          </text>
        ))}
        <text
          x={pad.left - 8}
          y={pad.top - 10}
          textAnchor="end"
          className={layout.unitLabelClass}
        >
          lbs
        </text>

        {tooltip ? (
          <g pointerEvents="none">
            <rect
              x={tooltip.x - layout.tooltipWidth / 2}
              y={tooltip.y - layout.tooltipHeight - 10}
              width={layout.tooltipWidth}
              height={layout.tooltipHeight}
              rx={8}
              fill="white"
              stroke="#E0E7FF"
              strokeWidth={1}
              filter="drop-shadow(0 4px 12px rgba(99,102,241,0.12))"
            />
            <text
              x={tooltip.x}
              y={tooltip.y - layout.tooltipHeight + (isMobile ? 18 : 16)}
              textAnchor="middle"
              className={layout.tooltipMetaClass}
            >
              {tooltip.month > MAINTENANCE_PHASE_START_MONTH
                ? `Month ${tooltip.month} · maintenance`
                : `Month ${tooltip.month}`}
            </text>
            <text
              x={tooltip.x}
              y={tooltip.y - (isMobile ? 10 : 8)}
              textAnchor="middle"
              className={layout.tooltipValueClass}
            >
              {formatReconciledProjectedWeight(startKg, tooltip.weightKg)} ·{" "}
              {formatReconciledLossFromStart(startKg, tooltip.weightKg, tooltip.percent)}
            </text>
          </g>
        ) : null}
      </svg>

      {maxMonth > 0 ? (
        <ChartHorizonResultCard
          timeframe={timeframe}
          maxMonth={maxMonth}
          startKg={startKg}
          endpointWeightKg={endpointWeightKg}
          endpointPercent={endpointPercent}
        />
      ) : null}
    </div>
  );
}

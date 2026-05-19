"use client";

import { primaryCtaClasses, secondaryCtaClasses } from "@/lib/cta-styles";
import {
  calculateProjection,
  chartPoints,
  type ActivityLevel,
  type BiologicalSex,
  type CurrentDose,
  type MedicationType,
  type PacePreference,
  type ProjectionInputs,
  type ProjectionResult,
  type ScenarioKey,
} from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";
import { DM_Sans } from "next/font/google";
import {
  type FormEvent,
  type ReactNode,
  useCallback,
  useId,
  useMemo,
  useState,
} from "react";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const glassPanel =
  "rounded-[24px] border border-[rgba(139,92,246,0.12)] bg-[rgba(255,255,255,0.78)] shadow-[0_10px_40px_rgba(124,58,237,0.08),0_2px_10px_rgba(255,255,255,0.8)_inset] backdrop-blur-[18px] backdrop-saturate-[120%]";

const SCENARIO_STROKE: Record<
  ScenarioKey,
  { color: string; dasharray?: string }
> = {
  conservative: { color: "#94A3B8", dasharray: "6 4" },
  expected: { color: "#7C3AED" },
  strong: { color: "#5B21B6", dasharray: "2 5" },
};

type CalculatorFormState = ProjectionInputs & {
  startDate: string;
};

function defaultStartDate(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

const defaultForm: CalculatorFormState = {
  currentWeightLbs: 220,
  goalWeightLbs: 180,
  heightInches: 66,
  age: 42,
  sex: "female",
  medication: "semaglutide",
  dose: "mid",
  startDate: defaultStartDate(),
  activity: "moderate",
  pace: "expected",
};

function toProjectionInputs(form: CalculatorFormState): ProjectionInputs {
  return {
    currentWeightLbs: form.currentWeightLbs,
    goalWeightLbs: form.goalWeightLbs,
    heightInches: form.heightInches,
    age: form.age,
    sex: form.sex,
    medication: form.medication,
    dose: form.dose,
    activity: form.activity,
    pace: form.pace,
  };
}

function FormField({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={htmlFor}
        className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-[#64748B]"
      >
        {label}
      </label>
      {children}
      {hint ? (
        <p className="text-[12px] leading-relaxed text-[#94A3B8]">{hint}</p>
      ) : null}
    </div>
  );
}

function SegmentGroup<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  const groupId = useId();
  return (
    <div className="space-y-2" role="group" aria-labelledby={groupId}>
      <span
        id={groupId}
        className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-[#64748B]"
      >
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={cn(
                "rounded-xl border px-3 py-2 text-[13px] font-semibold transition-colors",
                selected
                  ? "border-[#7C3AED] bg-[rgba(124,58,237,0.1)] text-[#5B21B6]"
                  : "border-[rgba(148,163,184,0.35)] bg-white/60 text-[#475569] hover:border-[rgba(124,58,237,0.25)]",
              )}
              aria-pressed={selected}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const inputClasses =
  "w-full rounded-xl border border-[rgba(148,163,184,0.35)] bg-white/80 px-3.5 py-2.5 text-[15px] font-medium text-[#0B1026] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] outline-none transition focus:border-[#7C3AED] focus:ring-2 focus:ring-[rgba(124,58,237,0.15)]";

function ProjectionChart({
  result,
  className,
}: {
  result: ProjectionResult;
  className?: string;
}) {
  const width = 560;
  const height = 220;
  const pad = { top: 16, right: 20, bottom: 36, left: 48 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const lines = useMemo(() => {
    const keys: ScenarioKey[] = ["conservative", "expected", "strong"];
    return keys.map((key) => ({
      key,
      points: chartPoints(result.scenarios[key], result.startingWeightLbs),
      ...SCENARIO_STROKE[key],
    }));
  }, [result]);

  const allWeights = useMemo(
    () =>
      lines.flatMap((l) => l.points.map((p) => p.weight)).concat(result.startingWeightLbs),
    [lines, result.startingWeightLbs],
  );

  const minW = Math.min(...allWeights) - 4;
  const maxW = Math.max(...allWeights) + 4;
  const maxMonth = 12;

  const toX = (month: number) => pad.left + (month / maxMonth) * innerW;
  const toY = (weight: number) =>
    pad.top + ((maxW - weight) / (maxW - minW || 1)) * innerH;

  const xTicks = [0, 3, 6, 9, 12];

  return (
    <div className={cn("w-full", className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label="12-month weight projection chart for three scenarios"
      >
        {xTicks.map((m) => (
          <line
            key={`grid-${m}`}
            x1={toX(m)}
            y1={pad.top}
            x2={toX(m)}
            y2={height - pad.bottom}
            stroke="rgba(148,163,184,0.2)"
            strokeWidth={1}
          />
        ))}
        <line
          x1={pad.left}
          y1={height - pad.bottom}
          x2={width - pad.right}
          y2={height - pad.bottom}
          stroke="rgba(148,163,184,0.35)"
          strokeWidth={1}
        />
        {xTicks.map((m) => (
          <text
            key={`label-${m}`}
            x={toX(m)}
            y={height - 10}
            textAnchor="middle"
            className="fill-[#94A3B8] text-[10px] font-semibold"
          >
            {m === 0 ? "Start" : `Mo ${m}`}
          </text>
        ))}
        {lines.map((line) => {
          const d = line.points
            .map((p, i) => `${i === 0 ? "M" : "L"} ${toX(p.month)} ${toY(p.weight)}`)
            .join(" ");
          return (
            <path
              key={line.key}
              d={d}
              fill="none"
              stroke={line.color}
              strokeWidth={line.key === "expected" ? 2.5 : 2}
              strokeDasharray={line.dasharray}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
        <circle
          cx={toX(12)}
          cy={toY(result.selectedScenario.endingWeightLbs)}
          r={4}
          fill="#7C3AED"
          stroke="white"
          strokeWidth={2}
        />
      </svg>
      <div className="mt-3 flex flex-wrap gap-4 text-[12px] font-semibold text-[#64748B]">
        <span className="inline-flex items-center gap-2">
          <span
            className="h-0.5 w-6 border-t-2 border-dashed"
            style={{ borderColor: SCENARIO_STROKE.conservative.color }}
          />
          Conservative
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-0.5 w-6"
            style={{ backgroundColor: SCENARIO_STROKE.expected.color }}
          />
          Expected
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-0.5 w-6 border-t-2 border-dotted"
            style={{ borderColor: SCENARIO_STROKE.strong.color }}
          />
          Strong
        </span>
      </div>
    </div>
  );
}

function ReportPreview() {
  return (
    <div className={cn(glassPanel, "p-5 sm:p-6")}>
      <h3 className="text-[16px] font-bold tracking-[-0.02em] text-[#0B1026]">
        Export Clinical-Style Projection Report
      </h3>
      <p className="mt-1 text-[13px] text-[#64748B]">
        Preview a printable summary with milestones, BMI trends, and scenario comparison.
      </p>
      <div className="mt-5 flex justify-center gap-3 sm:gap-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              "h-[88px] w-[64px] shrink-0 rounded-lg border border-[rgba(139,92,246,0.14)] bg-gradient-to-b from-white to-[#F5F3FF] shadow-[0_8px_24px_rgba(124,58,237,0.08)]",
              i === 1 && "-mt-2 scale-105 shadow-[0_12px_32px_rgba(124,58,237,0.12)]",
              i === 0 && "rotate-[-6deg] opacity-80",
              i === 2 && "rotate-[6deg] opacity-80",
            )}
            aria-hidden
          >
            <div className="mx-2 mt-2 h-1.5 rounded bg-[rgba(124,58,237,0.2)]" />
            <div className="mx-2 mt-2 space-y-1">
              <div className="h-1 rounded bg-[rgba(148,163,184,0.35)]" />
              <div className="h-1 w-3/4 rounded bg-[rgba(148,163,184,0.25)]" />
              <div className="h-6 rounded bg-[rgba(124,58,237,0.06)]" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          disabled
          title="Coming soon"
          className={cn(secondaryCtaClasses, "w-full sm:w-auto opacity-60")}
        >
          Preview Report
        </button>
        <button
          type="button"
          disabled
          title="Coming soon"
          className={cn(
            "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#5B21B6] bg-transparent px-6 py-3 text-[14px] font-bold text-[#5B21B6] sm:w-auto",
            "opacity-60",
          )}
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}

function ResultsPanel({
  result,
  form,
}: {
  result: ProjectionResult;
  form: CalculatorFormState;
}) {
  const selected = result.selectedScenario;
  const scenarioKeys: ScenarioKey[] = ["conservative", "expected", "strong"];

  return (
    <div className="space-y-5">
      <div className={cn(glassPanel, "p-5 sm:p-6")}>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#7C3AED]">
          12-Month Projection
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-[13px] font-medium text-[#64748B]">Projected ending weight</p>
            <p className="mt-1 text-[32px] font-bold tracking-[-0.04em] text-[#0B1026]">
              {selected.endingWeightLbs}{" "}
              <span className="text-[18px] font-semibold text-[#64748B]">lbs</span>
            </p>
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#64748B]">Estimated total loss</p>
            <p className="mt-1 text-[32px] font-bold tracking-[-0.04em] text-[#5B21B6]">
              −{selected.totalLossLbs}{" "}
              <span className="text-[18px] font-semibold">lbs</span>
            </p>
            <p className="text-[14px] font-semibold text-[#7C3AED]">
              {selected.totalLossPct}% body weight
            </p>
          </div>
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-[#64748B]">
          Confidence range (all scenarios):{" "}
          <span className="font-semibold text-[#0B1026]">
            {result.confidenceRangeLbs.low}–{result.confidenceRangeLbs.high} lbs
          </span>{" "}
          at month 12 · Goal: {result.goalWeightLbs} lbs
        </p>
      </div>

      <div className={cn(glassPanel, "p-5 sm:p-6")}>
        <h3 className="text-[15px] font-bold text-[#0B1026]">Trajectory overview</h3>
        <ProjectionChart result={result} className="mt-4" />
      </div>

      <div>
        <h3 className="mb-3 text-[15px] font-bold text-[#0B1026]">
          Milestones — {selected.label}
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {selected.milestones.map((m) => (
            <div key={m.month} className={cn(glassPanel, "p-4")}>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
                Month {m.month}
              </p>
              <p className="mt-2 text-[22px] font-bold tracking-[-0.03em] text-[#0B1026]">
                {m.weightLbs} lbs
              </p>
              <p className="mt-1 text-[13px] font-semibold text-[#5B21B6]">
                −{m.lostLbs} lbs ({m.percentChange}%)
              </p>
              <p className="mt-2 text-[12px] font-medium text-[#64748B]">{m.status}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={cn(glassPanel, "overflow-x-auto p-5 sm:p-6")}>
        <h3 className="text-[15px] font-bold text-[#0B1026]">Scenario comparison</h3>
        <table className="mt-4 w-full min-w-[480px] border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-[rgba(148,163,184,0.25)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
              <th className="pb-3 pr-4 font-bold">Scenario</th>
              <th className="pb-3 pr-4 font-bold">12-mo loss</th>
              <th className="pb-3 pr-4 font-bold">Ending weight</th>
              <th className="pb-3 font-bold">Loss %</th>
            </tr>
          </thead>
          <tbody>
            {scenarioKeys.map((key) => {
              const s = result.scenarios[key];
              const isSelected = form.pace === key;
              return (
                <tr
                  key={key}
                  className={cn(
                    "border-b border-[rgba(148,163,184,0.12)]",
                    isSelected && "bg-[rgba(124,58,237,0.04)]",
                  )}
                >
                  <td className="py-3 pr-4 font-semibold text-[#0B1026]">
                    {s.label}
                    {isSelected ? (
                      <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-[#7C3AED]">
                        Selected
                      </span>
                    ) : null}
                  </td>
                  <td className="py-3 pr-4 text-[#475569]">−{s.totalLossLbs} lbs</td>
                  <td className="py-3 pr-4 text-[#475569]">{s.endingWeightLbs} lbs</td>
                  <td className="py-3 text-[#475569]">{s.totalLossPct}%</td>
                </tr>
              );
            })}
            <tr className="text-[#475569]">
              <td className="py-3 pr-4 font-semibold text-[#0B1026]">Starting BMI</td>
              <td className="py-3 pr-4" colSpan={3}>
                {result.startingBmi}
              </td>
            </tr>
            <tr className="text-[#475569]">
              <td className="py-3 pr-4 font-semibold text-[#0B1026]">
                Projected BMI ({selected.label})
              </td>
              <td className="py-3 pr-4" colSpan={3}>
                {result.projectedBmi}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={cn(glassPanel, "flex gap-4 p-5 sm:p-6")}>
        <div className="grid size-11 shrink-0 place-items-center rounded-2xl border border-[rgba(124,58,237,0.14)] bg-[rgba(124,58,237,0.08)] text-[#5B21B6]">
          <Sparkles className="size-5" aria-hidden />
        </div>
        <div>
          <h3 className="text-[15px] font-bold text-[#0B1026]">Clinical context</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
            {result.explanation}
          </p>
        </div>
      </div>

      <ReportPreview />

      <p className="text-[12px] leading-relaxed text-[#94A3B8]">
        This calculator provides educational estimates only. It does not constitute medical advice,
        diagnosis, or treatment recommendations. Individual results vary with adherence, comorbidities,
        dose titration, nutrition, and activity. Consult a licensed clinician before changing therapy.
      </p>
    </div>
  );
}

function EmptyResults() {
  return (
    <div
      className={cn(
        glassPanel,
        "flex min-h-[320px] flex-col items-center justify-center p-8 text-center lg:min-h-[480px]",
      )}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#7C3AED]">
        Results
      </p>
      <h3 className="mt-3 text-[22px] font-bold tracking-[-0.03em] text-[#0B1026]">
        Your projection will appear here
      </h3>
      <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-[#64748B]">
        Enter your metrics and select your therapy profile, then run the projection to see
        12-month scenarios, milestones, and BMI trends.
      </p>
    </div>
  );
}

export default function GLP1WeightProjectionCalculator() {
  const [form, setForm] = useState<CalculatorFormState>(defaultForm);
  const [result, setResult] = useState<ProjectionResult | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const updateForm = useCallback(
    <K extends keyof CalculatorFormState>(key: K, value: CalculatorFormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const projection = calculateProjection(toProjectionInputs(form));
    if (!projection) {
      setFormError(
        "Check your inputs: current weight must exceed goal weight, and all measurements must be positive.",
      );
      setResult(null);
      return;
    }
    setFormError(null);
    setResult(projection);
  };

  return (
    <div className={dmSans.className}>
      <div className="mx-auto max-w-[1400px] px-5 py-8 lg:py-10">
        <div className="mb-8 lg:mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#7C3AED]">
            Hormoscale Calculator Hub
          </p>
          <h1 className="mt-3 text-[32px] font-bold leading-[1.05] tracking-[-0.04em] text-[#0B1026] sm:text-[40px]">
            GLP-1 Weight Projection
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#64748B] sm:text-[16px]">
            Model a 12-month weight trajectory from your starting point, therapy profile, and pace
            preference — with conservative, expected, and strong-response scenarios.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-10">
          <form onSubmit={handleSubmit} className={cn(glassPanel, "h-fit p-5 sm:p-6")}>
            <h2 className="text-[17px] font-bold tracking-[-0.02em] text-[#0B1026]">
              Your profile
            </h2>
            <div className="mt-5 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Current weight (lbs)" htmlFor="currentWeight">
                  <input
                    id="currentWeight"
                    type="number"
                    min={1}
                    step={0.1}
                    className={inputClasses}
                    value={form.currentWeightLbs}
                    onChange={(e) =>
                      updateForm("currentWeightLbs", Number(e.target.value) || 0)
                    }
                  />
                </FormField>
                <FormField label="Goal weight (lbs)" htmlFor="goalWeight">
                  <input
                    id="goalWeight"
                    type="number"
                    min={1}
                    step={0.1}
                    className={inputClasses}
                    value={form.goalWeightLbs}
                    onChange={(e) =>
                      updateForm("goalWeightLbs", Number(e.target.value) || 0)
                    }
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Height (inches)" htmlFor="height">
                  <input
                    id="height"
                    type="number"
                    min={1}
                    className={inputClasses}
                    value={form.heightInches}
                    onChange={(e) =>
                      updateForm("heightInches", Number(e.target.value) || 0)
                    }
                  />
                </FormField>
                <FormField label="Age" htmlFor="age">
                  <input
                    id="age"
                    type="number"
                    min={18}
                    max={100}
                    className={inputClasses}
                    value={form.age}
                    onChange={(e) => updateForm("age", Number(e.target.value) || 0)}
                  />
                </FormField>
              </div>

              <SegmentGroup<BiologicalSex>
                label="Biological sex"
                value={form.sex}
                onChange={(v) => updateForm("sex", v)}
                options={[
                  { value: "female", label: "Female" },
                  { value: "male", label: "Male" },
                ]}
              />

              <SegmentGroup<MedicationType>
                label="Medication"
                value={form.medication}
                onChange={(v) => updateForm("medication", v)}
                options={[
                  { value: "semaglutide", label: "Semaglutide" },
                  { value: "tirzepatide", label: "Tirzepatide" },
                  { value: "other", label: "Other GLP-1" },
                ]}
              />

              <SegmentGroup<CurrentDose>
                label="Current dose phase"
                value={form.dose}
                onChange={(v) => updateForm("dose", v)}
                options={[
                  { value: "starting", label: "Starting" },
                  { value: "mid", label: "Mid" },
                  { value: "higher", label: "Higher" },
                  { value: "maintenance", label: "Maintenance" },
                ]}
              />

              <FormField label="Therapy start date" htmlFor="startDate">
                <input
                  id="startDate"
                  type="date"
                  className={inputClasses}
                  value={form.startDate}
                  onChange={(e) => updateForm("startDate", e.target.value)}
                />
              </FormField>

              <SegmentGroup<ActivityLevel>
                label="Activity level"
                value={form.activity}
                onChange={(v) => updateForm("activity", v)}
                options={[
                  { value: "low", label: "Low" },
                  { value: "moderate", label: "Moderate" },
                  { value: "high", label: "High" },
                ]}
              />

              <SegmentGroup<PacePreference>
                label="Pace preference"
                value={form.pace}
                onChange={(v) => updateForm("pace", v)}
                options={[
                  { value: "conservative", label: "Conservative" },
                  { value: "expected", label: "Expected" },
                  { value: "strong", label: "Strong" },
                ]}
              />

              {formError ? (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[13px] font-medium text-red-700">
                  {formError}
                </p>
              ) : null}

              <button type="submit" className={cn(primaryCtaClasses, "w-full")}>
                Calculate projection
              </button>
            </div>
          </form>

          <div>{result ? <ResultsPanel result={result} form={form} /> : <EmptyResults />}</div>
        </div>
      </div>
    </div>
  );
}

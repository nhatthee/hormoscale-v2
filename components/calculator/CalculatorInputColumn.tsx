"use client";

import {
  combineHeightInches,
  hubCard,
  hubCardPadding,
  hubInput,
  hubLabel,
  hubFieldGroup,
  hubMedPill,
  hubPrimaryBtn,
  hubSectionDivider,
  hubSectionTitle,
  hubSelect,
  hubStepBadge,
  splitHeightInches,
} from "@/components/calculator/hub-styles";
import {
  BRAND_MEDICATIONS,
  GENERIC_MOLECULES,
  MEDICATION_BRANDS,
  type ActivityLevel,
  type BiologicalSex,
  type CalculatorFormState,
  type DosagePath,
  adherenceFromSelect,
} from "@/components/calculator/types";
import { cn } from "@/lib/utils";
import { ArrowRight, Clock, FlaskConical } from "lucide-react";
import type { FormEvent, ReactNode } from "react";

function FormField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className={hubFieldGroup}>
      <label htmlFor={htmlFor} className={hubLabel}>
        {label}
      </label>
      {children}
    </div>
  );
}

type Props = {
  form: CalculatorFormState;
  formError: string | null;
  onChange: <K extends keyof CalculatorFormState>(
    key: K,
    value: CalculatorFormState[K],
  ) => void;
  onSubmit: (e: FormEvent) => void;
};

export default function CalculatorInputColumn({ form, formError, onChange, onSubmit }: Props) {
  const selectedBrand =
    MEDICATION_BRANDS.find((b) => b.id === form.medicationBrand) ?? MEDICATION_BRANDS[0];

  const { feet: heightFeet, inches: heightInchesPart } = splitHeightInches(form.heightInches);

  return (
    <div className="flex flex-col gap-5 lg:max-w-[380px] lg:shrink-0 xl:max-w-[400px]">
      {/* Medication Profile */}
      <section className={cn(hubCard, hubCardPadding)}>
        <div className="mb-5 flex items-center gap-3">
          <span className={hubStepBadge}>1</span>
          <h2 className={hubSectionTitle}>Medication Profile</h2>
        </div>

        <p className={hubLabel}>Brand Medications</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {BRAND_MEDICATIONS.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => onChange("medicationBrand", brand.id)}
              className={hubMedPill(form.medicationBrand === brand.id)}
            >
              {brand.label}
            </button>
          ))}
        </div>
        <p className="mt-4 text-[11px] font-semibold tracking-[0.04em] text-[#94A3B8]">
          Generic Molecules
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {GENERIC_MOLECULES.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => onChange("medicationBrand", brand.id)}
              className={hubMedPill(form.medicationBrand === brand.id)}
            >
              {brand.label}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#FAFAFF] p-4">
          <div className="flex gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#EEF2FF] text-[#6366F1]">
              <FlaskConical className="size-5" strokeWidth={1.75} aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-bold text-[#0F172A]">
                {selectedBrand.label}
                {selectedBrand.subtitle ? (
                  <span className="font-medium text-[#64748B]"> ({selectedBrand.subtitle})</span>
                ) : null}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-[#64748B]">
                {selectedBrand.description}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="mt-3 text-[12px] font-semibold text-[#6366F1] hover:text-[#4F46E5]"
          >
            Edit Assumptions
          </button>
        </div>
      </section>

      {/* Your Inputs */}
      <section className={cn(hubCard, hubCardPadding)}>
        <div className="mb-5 flex items-center gap-3">
          <span className={hubStepBadge}>2</span>
          <h2 className={hubSectionTitle}>Your Inputs</h2>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Current weight (lbs)" htmlFor="currentLbs">
              <input
                id="currentLbs"
                type="number"
                min={1}
                step={1}
                className={hubInput}
                value={form.currentWeightLbs}
                onChange={(e) =>
                  onChange("currentWeightLbs", Math.round(Number(e.target.value) || 0))
                }
              />
            </FormField>
            <FormField label="Target weight (lbs)" htmlFor="goalLbs">
              <input
                id="goalLbs"
                type="number"
                min={1}
                step={1}
                className={hubInput}
                value={form.goalWeightLbs}
                onChange={(e) =>
                  onChange("goalWeightLbs", Math.round(Number(e.target.value) || 0))
                }
              />
            </FormField>
            <FormField label="Height" htmlFor="heightFeet">
              <div className="flex items-center gap-2">
                <div className="relative min-w-0 flex-1">
                  <input
                    id="heightFeet"
                    type="number"
                    min={0}
                    max={8}
                    step={1}
                    aria-label="Height feet"
                    className={cn(hubInput, "pr-8")}
                    value={heightFeet}
                    onChange={(e) =>
                      onChange(
                        "heightInches",
                        combineHeightInches(Number(e.target.value) || 0, heightInchesPart),
                      )
                    }
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-[#94A3B8]">
                    ft
                  </span>
                </div>
                <div className="relative min-w-0 flex-1">
                  <input
                    id="heightInches"
                    type="number"
                    min={0}
                    max={11}
                    step={1}
                    aria-label="Height inches"
                  className={cn(hubInput, "pr-8")}
                  value={heightInchesPart}
                  onChange={(e) =>
                    onChange(
                      "heightInches",
                      combineHeightInches(heightFeet, Number(e.target.value) || 0),
                    )
                  }
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-[#94A3B8]">
                    in
                  </span>
                </div>
              </div>
            </FormField>
            <FormField label="Age (years)" htmlFor="age">
              <input
                id="age"
                type="number"
                min={18}
                max={100}
                className={hubInput}
                value={form.age}
                onChange={(e) => onChange("age", Number(e.target.value) || 0)}
              />
            </FormField>
          </div>

          <FormField label="Biological sex">
            <div className="flex gap-2">
              {(["female", "male"] as BiologicalSex[]).map((sex) => (
                <button
                  key={sex}
                  type="button"
                  onClick={() => onChange("sex", sex)}
                  className={cn(
                    "flex-1 rounded-xl border py-2.5 text-[13px] font-semibold capitalize",
                    form.sex === sex
                      ? "border-[#6366F1] bg-[#EEF2FF] text-[#4338CA]"
                      : "border-[#E5E7EB] bg-white text-[#475569]",
                  )}
                >
                  {sex}
                </button>
              ))}
            </div>
          </FormField>

          <div className={hubSectionDivider}>
          <FormField label="Activity level" htmlFor="activity">
            <select
              id="activity"
              className={hubSelect}
              value={form.activity}
              onChange={(e) => onChange("activity", e.target.value as ActivityLevel)}
            >
              <option value="low">Low — sedentary</option>
              <option value="moderate">Moderate — 3–4 days/week</option>
              <option value="high">High — 5+ days/week</option>
            </select>
          </FormField>

          </div>

          <FormField label="Treatment start date" htmlFor="startDate">
            <input
              id="startDate"
              type="date"
              className={hubInput}
              value={form.startDate}
              onChange={(e) => onChange("startDate", e.target.value)}
            />
          </FormField>

          <FormField label="Dosage path" htmlFor="dosagePath">
            <select
              id="dosagePath"
              className={hubSelect}
              value={form.dosagePath}
              onChange={(e) => onChange("dosagePath", e.target.value as DosagePath)}
            >
              <option value="standard">Standard escalation</option>
              <option value="slow">Slow start</option>
              <option value="maintenance">Maintenance</option>
              <option value="accelerated">Accelerated titration</option>
            </select>
          </FormField>

          <FormField label="Adherence assumption" htmlFor="adherence">
            <select
              id="adherence"
              className={hubSelect}
              value={
                form.adherenceLevel === "high"
                  ? "high"
                  : form.adherenceLevel === "low"
                    ? "lower"
                    : "typical"
              }
              onChange={(e) =>
                onChange("adherenceLevel", adherenceFromSelect(e.target.value))
              }
            >
              <option value="high">High (90%+)</option>
              <option value="typical">Typical (70–89%)</option>
              <option value="lower">Lower (&lt;70%)</option>
            </select>
          </FormField>

          <p className="flex gap-2 text-[11px] leading-relaxed text-[#94A3B8]">
            <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            Projections use published clinical response ranges for educational modeling only.
          </p>

          {formError ? (
            <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[12px] font-medium text-red-700">
              {formError}
            </p>
          ) : null}

          <button type="submit" className={hubPrimaryBtn}>
            Generate Projection
            <ArrowRight className="size-4" aria-hidden />
          </button>
          <p className="text-center text-[11px] text-[#94A3B8]">Takes 2–3 seconds</p>
        </form>
      </section>
    </div>
  );
}

"use client";

import { hubCardPadding, hubSectionTitle } from "@/components/calculator/hub-styles";
import {
  formatActivity,
  formatAdherence,
  formatDoseStage,
  formatHeightFtIn,
  formatMedicationProfile,
  formatMedicationType,
} from "@/components/calculator/report-format";
import type { CalculatorFormState } from "@/components/calculator/types";
import {
  brandToMedication,
  brandToMedicationProfile,
  dosagePathToDoseStage,
} from "@/components/calculator/types";
import type { ActivityLevel, AdherenceLevel } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  ClipboardList,
  Info,
  Scale,
  Shield,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

const glassCard = cn(
  "rounded-2xl border border-[#E0E7FF]/90 bg-gradient-to-b from-[#FAFAFF]/95 to-white shadow-[0_2px_12px_rgba(99,102,241,0.06)] backdrop-blur-sm",
);

const EXACT_DISCLAIMER =
  "This projection is educational only and is not medical advice. Actual results vary based on medication, dose, adherence, biology, nutrition, and clinical supervision.";

const ADHERENCE_ROWS: { level: AdherenceLevel; label: string; effect: string }[] = [
  {
    level: "low",
    label: "Low adherence",
    effect: "Lower modeled response",
  },
  {
    level: "moderate",
    label: "Moderate adherence",
    effect: "Typical modeled response",
  },
  {
    level: "high",
    label: "High adherence",
    effect: "Strongest modeled response",
  },
];

const ACTIVITY_ROWS: { level: ActivityLevel; label: string; effect: string }[] = [
  {
    level: "low",
    label: "Low activity",
    effect: "Slightly more conservative modeled response",
  },
  {
    level: "moderate",
    label: "Moderate activity",
    effect: "Baseline assumption in the trial-informed model",
  },
  {
    level: "high",
    label: "High activity",
    effect: "Slightly stronger modeled response",
  },
];

const METHODOLOGY_BULLETS = [
  "Semaglutide profiles are STEP-inspired.",
  "Tirzepatide profiles are SURMOUNT-inspired.",
  "Brand profiles are mapped to molecule and indication-style assumptions.",
  "Biological sex applies a subtle supporting modifier—not a primary outcome driver.",
  "Projection uses deterministic frontend logic.",
  "No AI-generated prediction is used yet.",
  "Results are educational estimates.",
] as const;

const LIMITATION_BULLETS = [
  "Individual biology varies and may shift response timing.",
  "Medication access and dose changes can alter real-world outcomes.",
  "Nutrition and protein intake matter for sustainable progress.",
  "Strength training and overall activity may support modeled ranges.",
  "Side effects and tolerability can affect adherence over time.",
  "Clinical supervision remains important for safe use.",
  "This projection is not a diagnosis or treatment plan.",
] as const;

type Props = {
  form: CalculatorFormState;
  revealKey?: number;
};

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6366F1]">
      {children}
    </h3>
  );
}

function StatRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#F1F5F9] py-2.5 last:border-0",
        highlight && "bg-[#FAFAFF]/80",
      )}
    >
      <dt className="text-[12px] font-semibold text-[#64748B]">{label}</dt>
      <dd
        className={cn(
          "text-[13px] font-semibold",
          highlight ? "text-[#4338CA]" : "text-[#0F172A]",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

function EffectRow({
  label,
  effect,
  active,
}: {
  label: string;
  effect: string;
  active?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border px-3.5 py-3",
        active
          ? "border-[#C7D2FE] bg-[#F5F3FF]/80 ring-1 ring-[#E0E7FF]"
          : "border-[#EEF2FF] bg-white/80",
      )}
    >
      <p
        className={cn(
          "text-[13px] font-bold",
          active ? "text-[#4338CA]" : "text-[#0F172A]",
        )}
      >
        {label}
        {active ? (
          <span className="ml-2 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6366F1]">
            Your assumption
          </span>
        ) : null}
      </p>
      <p className="mt-1 text-[12px] leading-relaxed text-[#64748B]">{effect}</p>
    </div>
  );
}

function CardHeader({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: typeof Info;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EEF2FF] text-[#6366F1]">
        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <SectionHeading>{title}</SectionHeading>
        {subtitle ? (
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#64748B]">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}

export default function WorkspaceDetailsPanel({ form, revealKey = 0 }: Props) {
  const profile = formatMedicationProfile(brandToMedicationProfile(form.medicationBrand));
  const molecule = formatMedicationType(brandToMedication(form.medicationBrand));
  const doseStage = formatDoseStage(dosagePathToDoseStage(form.dosagePath));
  const startingLbs = Math.round(form.currentWeightLbs);
  const targetLbs = Math.round(form.goalWeightLbs);
  const sexLabel = form.sex.charAt(0).toUpperCase() + form.sex.slice(1);

  return (
    <div key={revealKey} className="hub-reveal max-w-3xl space-y-6">
      {/* 1. Assumptions Summary */}
      <section
        className={cn(glassCard, hubCardPadding, "hub-reveal-stagger")}
        style={{ "--hub-stagger": 0 } as CSSProperties}
      >
        <CardHeader
          icon={ClipboardList}
          title="Assumptions summary"
          subtitle="Current inputs used in your trial-informed educational model."
        />
        <dl className="mt-5 rounded-xl border border-[#EEF2FF] bg-white/70 px-4">
          <StatRow label="Medication profile" value={profile} />
          <StatRow label="Molecule" value={molecule} />
          <StatRow label="Modeled dose stage" value={doseStage} />
          <StatRow
            label="Adherence assumption"
            value={formatAdherence(form.adherenceLevel)}
            highlight
          />
          <StatRow
            label="Activity level"
            value={formatActivity(form.activity)}
            highlight
          />
          <StatRow label="Starting weight" value={`${startingLbs} lbs`} />
          <StatRow label="Target weight" value={`${targetLbs} lbs`} />
          <StatRow label="Height" value={formatHeightFtIn(form.heightInches)} />
          <StatRow label="Age" value={`${form.age} years`} />
          <StatRow label="Sex" value={sexLabel} />
        </dl>
        <p className="mt-4 flex gap-2 text-[12px] leading-relaxed text-[#94A3B8]">
          <Scale className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          All weights are shown in lbs; height is shown in ft/in.
        </p>
      </section>

      {/* 2. Adherence Effects */}
      <section
        className={cn(glassCard, hubCardPadding, "hub-reveal-stagger")}
        style={{ "--hub-stagger": 1 } as CSSProperties}
      >
        <CardHeader
          icon={Info}
          title="Adherence effects"
          subtitle="How adherence assumptions shift the modeled projection range."
        />
        <div className="mt-4 space-y-2">
          {ADHERENCE_ROWS.map((row) => (
            <EffectRow
              key={row.level}
              label={row.label}
              effect={row.effect}
              active={form.adherenceLevel === row.level}
            />
          ))}
        </div>
        <p className="mt-4 text-[12px] leading-relaxed text-[#64748B]">
          Adherence changes the modeled projection range. It does not guarantee a specific outcome.
        </p>
      </section>

      {/* 3. Activity Effects */}
      <section
        className={cn(glassCard, hubCardPadding, "hub-reveal-stagger")}
        style={{ "--hub-stagger": 2 } as CSSProperties}
      >
        <CardHeader
          icon={Activity}
          title="Activity effects"
          subtitle="How activity level modifies the educational estimate."
        />
        <div className="mt-4 space-y-2">
          {ACTIVITY_ROWS.map((row) => (
            <EffectRow
              key={row.level}
              label={row.label}
              effect={row.effect}
              active={form.activity === row.level}
            />
          ))}
        </div>
      </section>

      {/* 4. Trial-Informed Methodology */}
      <section
        className={cn(glassCard, hubCardPadding, "hub-reveal-stagger")}
        style={{ "--hub-stagger": 3 } as CSSProperties}
      >
        <CardHeader
          icon={BookOpen}
          title="Trial-informed methodology"
          subtitle="Simplified, transparent modeling — not a substitute for clinical data."
        />
        <ul className="mt-4 space-y-2.5">
          {METHODOLOGY_BULLETS.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 text-[13px] leading-relaxed text-[#475569] before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-[#A5B4FC] before:content-['']"
            >
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Model Limitations */}
      <section
        className={cn(glassCard, hubCardPadding, "hub-reveal-stagger")}
        style={{ "--hub-stagger": 4 } as CSSProperties}
      >
        <CardHeader
          icon={AlertTriangle}
          title="Model limitations"
          subtitle="Factors the educational model cannot fully capture."
        />
        <ul className="mt-4 space-y-2.5">
          {LIMITATION_BULLETS.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 text-[13px] leading-relaxed text-[#475569] before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-[#CBD5E1] before:content-['']"
            >
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Disclaimer */}
      <aside
        className={cn(
          glassCard,
          hubCardPadding,
          "hub-reveal-stagger border-[#C7D2FE]/70",
        )}
        style={{ "--hub-stagger": 5 } as CSSProperties}
      >
        <div className="flex gap-3">
          <Shield className="mt-0.5 size-5 shrink-0 text-[#6366F1]" aria-hidden />
          <div>
            <h2 className={hubSectionTitle}>Disclaimer</h2>
            <p className="mt-3 text-[14px] font-medium leading-relaxed text-[#334155]">
              {EXACT_DISCLAIMER}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

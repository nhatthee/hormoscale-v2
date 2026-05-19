"use client";

import { hubCardPadding, hubSectionTitle } from "@/components/calculator/hub-styles";
import {
  formatActivity,
  formatAdherence,
  formatDoseStage,
  formatMedicationProfile,
  formatMedicationType,
} from "@/components/calculator/report-format";
import type { CalculatorFormState } from "@/components/calculator/types";
import {
  MEDICATION_BRANDS,
  brandToMedication,
  brandToMedicationProfile,
  dosagePathToDoseStage,
  formatDosagePath,
} from "@/components/calculator/types";
import { cn } from "@/lib/utils";
import {
  Activity,
  AlertCircle,
  ArrowRightLeft,
  FlaskConical,
  Layers,
  Scale,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

const glassCard = cn(
  "rounded-2xl border border-[#E0E7FF]/90 bg-gradient-to-b from-[#FAFAFF]/95 to-white shadow-[0_2px_12px_rgba(99,102,241,0.06)] backdrop-blur-sm",
);

const DOSE_ESCALATION_PHASES = [
  {
    phase: 1,
    title: "Starting Dose",
    months: "Month 0–1",
    summary: "Early tolerability and appetite response",
  },
  {
    phase: 2,
    title: "Mid Titration",
    months: "Month 2–3",
    summary: "Dose adjustment and visible early trend",
  },
  {
    phase: 3,
    title: "Therapeutic Range",
    months: "Month 4–6",
    summary: "Stronger projected weight-response window",
  },
  {
    phase: 4,
    title: "Maintenance / Tapering",
    months: "Month 7–12",
    summary: "Sustained response and slower long-term taper",
  },
] as const;

const APPETITE_TIMELINE = [
  {
    icon: UtensilsCrossed,
    title: "Appetite regulation",
    copy: "Modeled appetite cues may soften earlier in titration; intensity can vary by dose stage and biology.",
  },
  {
    icon: Scale,
    title: "Portion size changes",
    copy: "Typical projection patterns assume gradual intake shifts as satiety signals strengthen over weeks.",
  },
  {
    icon: Sparkles,
    title: "Weight-response acceleration",
    copy: "Educational estimates often show a clearer downward trend once dose reaches a therapeutic window.",
  },
  {
    icon: ArrowRightLeft,
    title: "Metabolic adaptation",
    copy: "The body may adapt over months; modeled curves can reflect tapering momentum rather than linear loss.",
  },
  {
    icon: Activity,
    title: "Plateau watch",
    copy: "Later months may enter a plateau-watch phase where progress slows and adherence matters more.",
  },
] as const;

function profileKindLabel(brandId: CalculatorFormState["medicationBrand"]): string {
  switch (brandId) {
    case "wegovy":
    case "zepbound":
      return "weight-management";
    case "ozempic":
    case "mounjaro":
      return "glycemic and weight-management";
    default:
      return "generalized educational";
  }
}

function buildStageExplanation(form: CalculatorFormState): string {
  const brand = MEDICATION_BRANDS.find((b) => b.id === form.medicationBrand) ?? MEDICATION_BRANDS[0];
  const molecule = formatMedicationType(brandToMedication(form.medicationBrand)).toLowerCase();
  const subtitle = brand.subtitle ? brand.subtitle.toLowerCase() : molecule;
  const profileKind = profileKindLabel(form.medicationBrand);
  const pathLabel = formatDosagePath(form.dosagePath).toLowerCase();

  return `Your model uses a ${brand.label} / ${subtitle} ${profileKind} profile with ${pathLabel} assumptions. This is an educational estimate—not a treatment plan.`;
}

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

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#F1F5F9] py-2.5 last:border-0">
      <dt className="text-[12px] font-semibold text-[#64748B]">{label}</dt>
      <dd className="text-[13px] font-semibold text-[#0F172A]">{value}</dd>
    </div>
  );
}

export default function DosePhasesTab({ form, revealKey = 0 }: Props) {
  const brand = MEDICATION_BRANDS.find((b) => b.id === form.medicationBrand) ?? MEDICATION_BRANDS[0];
  const molecule = formatMedicationType(brandToMedication(form.medicationBrand));
  const profile = formatMedicationProfile(brandToMedicationProfile(form.medicationBrand));
  const modeledStage = formatDoseStage(dosagePathToDoseStage(form.dosagePath));
  const dosagePathLabel = formatDosagePath(form.dosagePath);
  const explanation = buildStageExplanation(form);

  return (
    <div
      key={revealKey}
      className="hub-reveal max-w-3xl space-y-6"
    >
      {/* 1. Current Medication Stage */}
      <section className={cn(glassCard, hubCardPadding, "hub-reveal-stagger")} style={{ "--hub-stagger": 0 } as CSSProperties}>
        <div className="flex items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#EEF2FF] text-[#6366F1]">
            <FlaskConical className="size-5" strokeWidth={1.75} aria-hidden />
          </div>
          <div className="min-w-0 flex-1">
            <SectionHeading>Current medication stage</SectionHeading>
            <h2 className={cn(hubSectionTitle, "mt-2")}>Modeled profile</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#475569]">{explanation}</p>
          </div>
        </div>

        <dl className="mt-5 rounded-xl border border-[#EEF2FF] bg-white/70 px-4">
          <StatRow label="Medication profile" value={profile} />
          <StatRow label="Molecule" value={molecule} />
          <StatRow label="Brand selection" value={brand.label} />
          <StatRow label="Modeled dose stage" value={modeledStage} />
          <StatRow label="Dosage path assumption" value={dosagePathLabel} />
          <StatRow label="Adherence assumption" value={formatAdherence(form.adherenceLevel)} />
          <StatRow label="Activity level" value={formatActivity(form.activity)} />
        </dl>

        <p className="mt-4 text-[12px] leading-relaxed text-[#94A3B8]">
          Dose escalation in your projection may shift response timing; actual titration should always
          follow your clinician&apos;s protocol.
        </p>
      </section>

      {/* 2. Dose Escalation Phase Cards */}
      <section className="hub-reveal-stagger" style={{ "--hub-stagger": 1 } as CSSProperties}>
        <SectionHeading>Dose escalation phases</SectionHeading>
        <p className="mt-1.5 text-[13px] text-[#64748B]">
          Educational phase labels for how titration is modeled—not instructions to change dose.
        </p>

        <div className="relative mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="pointer-events-none absolute top-[2.75rem] right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-[#C7D2FE] to-transparent lg:block"
            aria-hidden
          />
          {DOSE_ESCALATION_PHASES.map((phase, index) => (
            <article
              key={phase.phase}
              className={cn(
                glassCard,
                "relative flex flex-col px-4 py-4",
                "hub-reveal-stagger",
              )}
              style={{ "--hub-stagger": index + 2 } as CSSProperties}
            >
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E0E7FF] bg-[#F5F3FF] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#6366F1]">
                <Layers className="size-3" aria-hidden />
                Phase {phase.phase}
              </span>
              <h4 className="mt-3 text-[15px] font-bold text-[#0F172A]">{phase.title}</h4>
              <p className="mt-1 text-[12px] font-semibold text-[#4338CA]">{phase.months}</p>
              <p className="mt-2 flex-1 text-[12px] leading-relaxed text-[#64748B]">
                {phase.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Appetite & Adaptation Timeline */}
      <section
        className={cn(glassCard, hubCardPadding, "hub-reveal-stagger")}
        style={{ "--hub-stagger": 6 } as CSSProperties}
      >
        <SectionHeading>Appetite &amp; adaptation timeline</SectionHeading>
        <p className="mt-1.5 text-[13px] text-[#64748B]">
          How appetite, intake, and response may evolve across a typical 12-month projection pattern.
        </p>

        <ol className="relative mt-5 space-y-0">
          {APPETITE_TIMELINE.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === APPETITE_TIMELINE.length - 1;
            return (
              <li key={item.title} className="relative flex gap-4 pb-6 last:pb-0">
                {!isLast ? (
                  <span
                    className="absolute top-9 left-[15px] h-[calc(100%-1.25rem)] w-px bg-gradient-to-b from-[#C7D2FE] to-[#EEF2FF]"
                    aria-hidden
                  />
                ) : null}
                <span className="relative z-[1] grid size-8 shrink-0 place-items-center rounded-full border border-[#E0E7FF] bg-white text-[#6366F1] shadow-sm">
                  <Icon className="size-4" strokeWidth={1.75} aria-hidden />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-[14px] font-bold text-[#0F172A]">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#64748B]">{item.copy}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 4. Metabolic Transition Summary */}
      <section
        className={cn(glassCard, hubCardPadding, "hub-reveal-stagger")}
        style={{ "--hub-stagger": 7 } as CSSProperties}
      >
        <SectionHeading>Metabolic transition summary</SectionHeading>
        <ul className="mt-4 space-y-3">
          <li className="rounded-xl border border-[#EEF2FF] bg-white/80 px-4 py-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#6366F1]">
              Early phase
            </p>
            <p className="mt-1 text-[13px] text-[#475569]">
              Appetite and intake changes may be most noticeable; response can feel gradual.
            </p>
          </li>
          <li className="rounded-xl border border-[#EEF2FF] bg-white/80 px-4 py-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#6366F1]">
              Middle phase
            </p>
            <p className="mt-1 text-[13px] text-[#475569]">
              Stronger visible change is often modeled as dose reaches a therapeutic window.
            </p>
          </li>
          <li className="rounded-xl border border-[#EEF2FF] bg-white/80 px-4 py-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#6366F1]">
              Later phase
            </p>
            <p className="mt-1 text-[13px] text-[#475569]">
              Tapering momentum and plateau watch may appear as adaptation increases.
            </p>
          </li>
        </ul>
        <p className="mt-4 text-[12px] leading-relaxed text-[#94A3B8]">
          Results can vary by adherence, dose stage, biology, nutrition, and clinical supervision.
        </p>
      </section>

      {/* 5. Educational Safety Note */}
      <aside
        className={cn(
          "flex gap-3 rounded-xl border border-[#E8ECF4] bg-[#F8FAFC] px-4 py-3.5",
          "hub-reveal-stagger",
        )}
        style={{ "--hub-stagger": 8 } as CSSProperties}
      >
        <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#94A3B8]" aria-hidden />
        <p className="text-[12px] leading-relaxed text-[#64748B]">
          This page explains simplified educational modeling assumptions. It does not recommend
          dosing, treatment changes, or medication decisions.
        </p>
      </aside>
    </div>
  );
}

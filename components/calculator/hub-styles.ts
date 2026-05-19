import { cn } from "@/lib/utils";

export const hubPageBg = "bg-[#F9F9FB]";

export const hubCard = cn(
  "rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]",
);

export const hubCardPadding = "p-5 sm:p-6 lg:p-7";

export const hubInput =
  "w-full rounded-xl border border-[#E8ECF4] bg-[#FCFCFD] px-3.5 py-3 text-[14px] font-medium text-[#0F172A] outline-none transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#A5B4FC] focus:bg-white focus:ring-2 focus:ring-[rgba(99,102,241,0.14)]";

export const hubSelect = cn(hubInput, "py-3 pr-9");

export const hubLabel =
  "block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#64748B]";

export const hubFieldGroup = "space-y-2";

export const hubSectionDivider = "border-t border-[#F1F5F9] pt-5";

export const hubSectionTitle = "text-[15px] font-bold tracking-[-0.02em] text-[#0F172A]";

export const hubStepBadge =
  "grid size-7 shrink-0 place-items-center rounded-full bg-[#6366F1] text-[12px] font-bold text-white";

export const hubPrimaryBtn =
  "inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1E1B4B] px-5 py-3 text-[14px] font-bold text-white transition hover:bg-[#312E81]";

export const hubSecondaryBtn =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#C7D2FE] bg-white px-5 py-2.5 text-[13px] font-bold text-[#4338CA] shadow-sm transition hover:border-[#A5B4FC] hover:bg-[#FAFAFF]";

export const hubMedPill = (active: boolean) =>
  cn(
    "rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-colors",
    active
      ? "border-[#6366F1] bg-[#EEF2FF] text-[#4338CA]"
      : "border-[#E5E7EB] bg-white text-[#475569] hover:border-[#C7D2FE]",
  );

export const LBS_TO_KG = 0.453592;
export const INCHES_TO_CM = 2.54;

export function lbsToKg(lbs: number): number {
  return Math.round(lbs * LBS_TO_KG * 10) / 10;
}

export function kgToLbs(kg: number): number {
  return kg / LBS_TO_KG;
}

export function inchesToCm(inches: number): number {
  return Math.round(inches * INCHES_TO_CM);
}

export function cmToInches(cm: number): number {
  return cm / INCHES_TO_CM;
}

export function splitHeightInches(totalInches: number): { feet: number; inches: number } {
  const safe = Math.max(0, Math.round(totalInches));
  const feet = Math.floor(safe / 12);
  const inches = safe % 12;
  return { feet, inches };
}

export function combineHeightInches(feet: number, inches: number): number {
  const safeFeet = Math.max(0, Math.floor(feet));
  const safeInches = Math.min(11, Math.max(0, Math.round(inches)));
  return safeFeet * 12 + safeInches;
}

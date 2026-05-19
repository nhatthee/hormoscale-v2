import { cn } from "./utils";

export const ctaMotionClasses =
  "transition-all duration-200 hover:scale-[1.015] active:scale-[0.985] motion-reduce:hover:scale-100 motion-reduce:active:scale-100";

export const primaryCtaBaseClasses =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-[14px] font-bold";

export const primaryCtaClasses = cn(
  primaryCtaBaseClasses,
  "bg-[#5B21B6] text-white hover:bg-[#6d28d9]",
  ctaMotionClasses,
);

export const secondaryCtaClasses = cn(
  primaryCtaBaseClasses,
  "border border-[#D9C6FF] bg-white/80 text-[#5B21B6] shadow-[0_10px_30px_rgba(124,58,237,0.08)] backdrop-blur-sm hover:bg-white hover:shadow-[0_16px_40px_rgba(124,58,237,0.12)]",
  ctaMotionClasses,
);

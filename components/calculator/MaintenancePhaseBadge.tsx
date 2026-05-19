"use client";

import { cn } from "@/lib/utils";
import { Activity } from "lucide-react";

type Props = {
  className?: string;
  compact?: boolean;
};

/** Shown on long-term chart horizons (18M+) — educational maintenance signal. */
export default function MaintenancePhaseBadge({ className, compact = false }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[#C7D2FE]/90",
        "bg-gradient-to-r from-[#F5F3FF] to-white font-bold text-[#4338CA]",
        "shadow-[0_1px_6px_rgba(99,102,241,0.1)]",
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]",
        className,
      )}
    >
      <Activity className={cn("shrink-0", compact ? "size-3" : "size-3.5")} strokeWidth={2.5} aria-hidden />
      Maintenance phase
    </span>
  );
}

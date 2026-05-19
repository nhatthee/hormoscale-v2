"use client";

import { WORKSPACE_TABS } from "@/components/calculator/chart-utils";
import type { WorkspaceTab } from "@/components/calculator/types";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

type Props = {
  tab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  hasResult: boolean;
};

export default function WorkspaceTabNav({ tab, onTabChange, hasResult }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<WorkspaceTab, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const el = tabRefs.current[tab];
    if (!el || !scrollRef.current) return;
    el.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [tab]);

  const handleSelect = (id: WorkspaceTab) => {
    if (!hasResult && id !== "overview") return;
    onTabChange(id);
  };

  return (
    <>
      {/* Mobile / tablet: scrollable pill navigation */}
      <div
        className={cn(
          "sticky top-0 z-30 -mx-4 mb-3 border-b border-[#E8ECF4]/90 sm:-mx-6 lg:hidden",
          "bg-[#F9F9FB]/92 px-4 py-2.5 backdrop-blur-md sm:px-6",
        )}
        role="tablist"
        aria-label="Projection workspace tabs"
      >
        <div
          ref={scrollRef}
          className={cn(
            "hub-tab-scroll -mx-1 flex flex-nowrap gap-2 overflow-x-auto overscroll-x-contain px-1",
            "scroll-smooth snap-x snap-mandatory touch-pan-x",
          )}
        >
          {WORKSPACE_TABS.map((t) => {
            const active = tab === t.id;
            const disabled = !hasResult && t.id !== "overview";
            return (
              <button
                key={t.id}
                ref={(node) => {
                  tabRefs.current[t.id] = node;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`workspace-panel-${t.id}`}
                id={`workspace-tab-${t.id}`}
                disabled={disabled}
                onClick={() => handleSelect(t.id)}
                className={cn(
                  "hub-tab-pill snap-center shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A5B4FC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F9FB]",
                  disabled && "cursor-not-allowed opacity-45",
                  active
                    ? [
                        "border-[#C7D2FE]/80 bg-gradient-to-b from-white to-[#F5F3FF]",
                        "text-[#4338CA] shadow-[0_2px_14px_rgba(99,102,241,0.18),0_0_0_1px_rgba(199,210,254,0.5)_inset]",
                      ]
                    : "border-[#E8ECF4]/90 bg-white/75 text-[#64748B] backdrop-blur-sm hover:border-[#C7D2FE]/50 hover:text-[#4338CA]",
                )}
              >
                {t.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop: original horizontal tab row */}
      <div
        className="mb-4 hidden border-b border-[#E5E7EB] pb-4 lg:block"
        role="tablist"
        aria-label="Projection workspace tabs"
      >
        <div className="flex flex-nowrap gap-1">
          {WORKSPACE_TABS.map((t) => {
            const active = tab === t.id;
            const disabled = !hasResult && t.id !== "overview";
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`workspace-panel-${t.id}`}
                id={`workspace-tab-${t.id}-desktop`}
                disabled={disabled}
                onClick={() => handleSelect(t.id)}
                className={cn(
                  "shrink-0 rounded-lg px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors",
                  disabled && "cursor-not-allowed opacity-50",
                  active
                    ? "bg-[#EEF2FF] text-[#4338CA]"
                    : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#4338CA]",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

"use client";

import DosePhasesTab from "@/components/calculator/DosePhasesTab";
import { hubCard } from "@/components/calculator/hub-styles";
import ProjectionOverview from "@/components/calculator/ProjectionOverview";
import TimelineMilestonesTab from "@/components/calculator/TimelineMilestonesTab";
import WorkspaceDetailsPanel from "@/components/calculator/WorkspaceDetailsPanel";
import WorkspaceTabNav from "@/components/calculator/WorkspaceTabNav";
import type { CalculatorFormState, WorkspaceTab } from "@/components/calculator/types";
import type { Glp1ProjectionResult } from "@/lib/glp1-projection";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

function EmptyWorkspace() {
  return (
    <div
      id="workspace-panel-overview"
      role="tabpanel"
      aria-labelledby="workspace-tab-overview"
      className={cn(
        hubCard,
        "flex min-h-[320px] flex-col items-center justify-center p-8 text-center sm:min-h-[400px] sm:p-10 lg:min-h-[520px]",
      )}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6366F1]">
        Projection workspace
      </p>
      <h3 className="mt-3 text-[20px] font-bold text-[#0F172A] sm:text-[22px]">
        Your projection will appear here
      </h3>
      <p className="mt-2 max-w-md text-[14px] text-[#64748B]">
        Complete your medication profile and inputs, then select Generate Projection to view
        trial-informed charts, milestones, and scenario summaries.
      </p>
    </div>
  );
}

type Props = {
  result: Glp1ProjectionResult | null;
  form: CalculatorFormState;
};

export default function CalculatorWorkspace({ result, form }: Props) {
  const [tab, setTab] = useState<WorkspaceTab>("overview");
  const [revealKey, setRevealKey] = useState(0);

  useEffect(() => {
    if (result) {
      setTab("overview");
      setRevealKey((k) => k + 1);
    }
  }, [result]);

  const panelId = `workspace-panel-${tab}`;
  const tabLabelId = `workspace-tab-${tab}`;

  return (
    <div className="min-w-0 w-full flex-1">
      <WorkspaceTabNav tab={tab} onTabChange={setTab} hasResult={Boolean(result)} />

      {!result ? (
        <EmptyWorkspace />
      ) : (
        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabLabelId}
          className="min-w-0 outline-none"
        >
          {tab === "overview" ? (
            <ProjectionOverview result={result} form={form} revealKey={revealKey} />
          ) : tab === "timeline" ? (
            <TimelineMilestonesTab result={result} />
          ) : tab === "dose" ? (
            <DosePhasesTab form={form} revealKey={revealKey} />
          ) : (
            <WorkspaceDetailsPanel form={form} revealKey={revealKey} />
          )}
        </div>
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import { projects, type Stage } from "@/lib/data";
import { StatusBadge } from "@/components/ui";

const stages: Stage[] = ["In progress", "Upcoming", "Completed"];

export function ProjectsExplorer() {
  const [stage, setStage] = useState<Stage>("In progress");
  const list = projects.filter((p) => p.stage === stage);
  return (
    <div>
      <div role="tablist" aria-label="Project stage" className="flex flex-wrap gap-2">
        {stages.map((s) => (
          <button key={s} role="tab" aria-selected={stage === s} onClick={() => setStage(s)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold ring-1 ring-inset transition-colors ${stage === s ? "bg-canopy text-white ring-canopy" : "bg-white ring-line hover:bg-mist"}`}>
            {s} ({projects.filter((p) => p.stage === s).length})
          </button>
        ))}
      </div>
      <ul role="tabpanel" className="mt-8 grid gap-4 md:grid-cols-2">
        {list.map((p) => (
          <li key={p.title} className="flex flex-col rounded-xl border border-line bg-white p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="text-sm text-muted">{p.where} · {p.when}</span>
              <StatusBadge status={p.status} />
            </div>
            <h3 className="mt-3 text-xl font-semibold text-canopy">{p.title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-muted">{p.summary}</p>
            {p.cost && <p className="mt-4 border-t border-line pt-3 text-sm font-semibold">{p.cost}</p>}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted"><strong>Approved</strong>: approved by the Chief Minister or Cabinet, or in force. <strong>Proposed</strong>: planned but not yet funded or started. <strong>Reported</strong>: from press reports, pending PHA confirmation.</p>
    </div>
  );
}

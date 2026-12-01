"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { agencies, phaseMeta } from "@/lib/data";
import { formatStat, getNewAgencyStat } from "@/lib/stats";

type StatusFilter = "all" | "Established" | "Notified";

export function AgenciesExplorer() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const list = useMemo(
    () => agencies.filter((a) => (status === "all" || phaseMeta[a.phase].status === status) && a.name.toLowerCase().includes(q.trim().toLowerCase())),
    [q, status],
  );
  const tabs: [StatusFilter, string][] = [
    ["all", `All (${agencies.length})`],
    ["Established", `Established (${agencies.filter((a) => phaseMeta[a.phase].status === "Established").length})`],
    ["Notified", `Notified November 2026 (${agencies.filter((a) => phaseMeta[a.phase].status === "Notified").length})`],
  ];
  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="block lg:w-80">
          <span className="sr-only">Search districts</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for a district" className="w-full rounded-md border border-line bg-white px-4 py-3 outline-none focus:border-leaf" />
        </label>
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
          {tabs.map(([k, l]) => (
            <button key={k} type="button" aria-pressed={status === k} onClick={() => setStatus(k)}
              className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ring-inset transition-colors ${status === k ? "bg-canopy text-white ring-canopy" : "bg-white ring-line hover:bg-mist"}`}>{l}</button>
          ))}
        </div>
      </div>
      <p className="mt-5 text-sm text-muted" aria-live="polite">{list.length} {list.length === 1 ? "Agency" : "Agencies"} shown</p>
      {list.length === 0 ? (
        <p className="mt-6 rounded-lg border border-dashed border-line p-8 text-center text-muted">No district matches “{q}”. Check the spelling or clear the filter.</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((a) => {
            const newAgencyStat = getNewAgencyStat(a.slug);
            return (
              <li key={a.slug}>
                <Link href={`/agencies/${a.slug}`} className="flex h-full flex-col rounded-lg border border-line bg-white p-4 transition hover:border-leaf hover:shadow-md">
                  <span className="font-display text-lg font-semibold text-canopy">{a.name}</span>
                  <span className="mt-1 text-sm text-muted">{a.phase === "2025" ? phaseMeta[a.phase].cohort : phaseMeta[a.phase].status}</span>
                  {newAgencyStat ? <span className="mt-3 text-sm font-medium">{newAgencyStat.parks} parks · {formatStat(newAgencyStat.acres)} urban green acres</span> : a.acres && <span className="mt-3 text-sm font-medium">{a.acres.toLocaleString()} acres mapped</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

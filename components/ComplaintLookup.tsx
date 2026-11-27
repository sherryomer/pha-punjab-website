"use client";
import { useState } from "react";
import { complaintTiers } from "@/lib/data";

const all = complaintTiers.flatMap((t) => t.items.map((i) => ({ item: i, hours: t.hours }))).sort((a, b) => a.item.localeCompare(b.item));
const fmt = (h: number) => (h >= 24 && h % 24 === 0 ? `${h / 24} ${h === 24 ? "day" : "days"} (${h} hours)` : `${h} hours`);

export function ComplaintLookup() {
  const [sel, setSel] = useState(all[0].item);
  const hours = all.find((a) => a.item === sel)!.hours;
  const urgent = hours <= 12;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
      <div className="rounded-xl bg-canopy p-6 text-white">
        <label htmlFor="cat" className="font-display text-xl font-semibold">What is the problem?</label>
        <select id="cat" value={sel} onChange={(e) => setSel(e.target.value)} className="mt-4 w-full rounded-md border-0 bg-white px-4 py-3 text-ink">
          {all.map((a) => <option key={a.item}>{a.item}</option>)}
        </select>
        <p className="mt-6 text-white/75">We aim to resolve it within</p>
        <p className="font-display text-4xl font-bold text-marigold" aria-live="polite">{fmt(hours)}</p>
        <p className="mt-1 text-sm text-white/75">from the time it is assigned to an Agency.</p>
        {urgent && <p className="mt-4 rounded-md bg-white/10 p-3 text-sm">This category runs 24×7 with an on-call officer in each Agency.</p>}
        <p className="mt-6 border-t border-white/20 pt-4 text-sm text-white/75">To file a complaint, call the PHA helpline at <a href="tel:1339" className="font-semibold text-marigold underline underline-offset-4">1339</a>.</p>
      </div>
      <ul className="space-y-3">
        {complaintTiers.map((t) => (
          <li key={t.hours} className="grid gap-2 rounded-lg border border-line bg-white p-4 sm:grid-cols-[6rem_1fr]">
            <span className="font-display text-lg font-bold text-canopy">{t.hours} hours</span>
            <span className="text-sm text-muted">{t.items.join(", ")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

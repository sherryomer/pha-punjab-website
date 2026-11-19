import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { PageHero, Section } from "@/components/ui";
import { fundingHeads } from "@/lib/data";

export const metadata: Metadata = { title: "Projects" };

export default function Page() {
  const max = Math.max(...fundingHeads.map((h) => h.m));
  return (
    <>
      <PageHero image="/photos/petunia-bed.jpg" title="Projects" lead="What PHA has finished, what is being built now, and what is planned for 2027." />
      <Section><ProjectsExplorer /></Section>
      <Section tone="mist" title="Where the Rs 11,416 million goes" intro="Funding approved by the Cabinet on 19 October 2026, in Rs million.">
        <ul className="space-y-3">
          {fundingHeads.map((h) => (
            <li key={h.head} className="grid items-center gap-2 sm:grid-cols-[22rem_1fr_6rem] sm:gap-4">
              <span className="text-sm font-medium">{h.head}</span>
              <span className="h-3 rounded-full bg-white"><span className="block h-3 rounded-full bg-leaf" style={{ width: `${(h.m / max) * 100}%` }} /></span>
              <span className="font-display font-semibold tabular-nums sm:text-right">{h.m.toLocaleString("en", { minimumFractionDigits: 2 })}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 border-t border-line pt-4 font-display text-lg font-semibold text-canopy">Total Rs 11,416.11 million</p>
      </Section>
    </>
  );
}

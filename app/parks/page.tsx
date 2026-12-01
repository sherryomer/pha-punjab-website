import type { Metadata } from "next";
import { ParkExplorer } from "@/components/ParkExplorer";
import { PageHero, Section } from "@/components/ui";
import { formatStat, newAgencyCount, newAgencyFigures, newAgencyTotals, registeredParkStats, totals } from "@/lib/stats";

export const metadata: Metadata = { title: "Find a park" };

export default function Page() {
  return (
    <>
      <PageHero image="/photos/rose-garden.jpg" title="Find a park" lead={`${formatStat(totals.parks)} registered parks across ${totals.agencies} Agencies, with opening hours, facilities and directions. Entry is free.`} />
      <section aria-label="Registered parks and green belts" className="border-b border-line bg-mist">
        <h2 className="wrap pt-8 text-2xl text-canopy">Registered inventory across {totals.agencies} agencies</h2>
        <dl className="wrap grid grid-cols-2 gap-5 py-8 md:grid-cols-3 xl:grid-cols-6">
          {registeredParkStats.map(({ value, label }) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-canopy">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section aria-label="Newly notified agencies" className="border-b border-line">
        <h2 className="wrap pt-8 text-2xl text-canopy">City-limits inventory across {newAgencyCount} newly notified agencies</h2>
        <dl className="wrap grid grid-cols-2 gap-5 py-8 md:grid-cols-3 xl:grid-cols-6">
          {newAgencyFigures(newAgencyTotals).map(({ value, label }) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-canopy">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Section title="Search the park register" intro={`Individual park listings cover ${totals.agencies} agencies.`}><ParkExplorer /></Section>
    </>
  );
}

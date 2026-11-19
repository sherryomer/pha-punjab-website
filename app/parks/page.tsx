import type { Metadata } from "next";
import { ParkExplorer } from "@/components/ParkExplorer";
import { PageHero, Section } from "@/components/ui";
import { totals } from "@/lib/stats";

export const metadata: Metadata = { title: "Find a park" };

export default function Page() {
  return (
    <>
      <PageHero image="/photos/rose-garden.jpg" title="Find a park" lead={`${totals.parks.toLocaleString()} parks across ${totals.agencies} Agencies, with opening hours, facilities and directions. Entry is free.`} />
      <Section><ParkExplorer /></Section>
    </>
  );
}

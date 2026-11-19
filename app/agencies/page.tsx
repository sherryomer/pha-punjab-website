import type { Metadata } from "next";
import { InteractiveMap } from "@/components/InteractiveMap";
import { AgenciesExplorer } from "@/components/AgenciesExplorer";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Our Agencies" };

export default function Page() {
  return (
    <>
      <PageHero image="/photos/jilani-lake.jpg" title="41 Horticulture Agencies, one in every district" lead="Each Agency looks after the parks, green belts and roundabouts of its district to the same standard, under the Authority." />
      <Section>
        <AgenciesExplorer />
      </Section>
      <Section tone="mist" title="District coverage map" intro="Point at a district to see its Agency. Boundaries are indicative and not authoritative for demarcation.">
        <InteractiveMap />
        <a href="/Horticulture_Agencies_List_and_Map.pdf" download className="mt-8 inline-flex rounded-full bg-canopy px-6 py-3 font-semibold text-white hover:bg-leaf">Download the list and map (PDF)</a>
      </Section>
    </>
  );
}

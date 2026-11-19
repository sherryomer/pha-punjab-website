import type { Metadata } from "next";
import Link from "next/link";
import { ComplaintLookup } from "@/components/ComplaintLookup";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Services" };

export default function Page() {
  return (
    <>
      <PageHero image="/photos/flowers-park.jpg" title="Services for citizens" lead="Report a problem, protect a tree, adopt a park or get plants. Parks have never charged an entry fee and will not." />
      <Section id="complaints" title="Report a problem" intro="30 complaint categories, each with a resolution target. Complaints logged between 6 PM and 8 AM start the clock at 8 AM, except tree cutting, swings, illegal events, harassment and safety.">
        <ComplaintLookup />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {[["Closure needs proof", "Geo-tagged before and after photos, and your confirmation."], ["Escalation", "At 50% of the target to the supervisor, at 100% to the Director, at 150% to the Managing Director."], ["Our target", "85% on time in the first 90 days, then 90%."]].map(([t, d]) => (
            <li key={t} className="rounded-xl border border-line bg-white p-5"><h3 className="font-display text-lg font-semibold text-canopy">{t}</h3><p className="mt-1 text-muted">{d}</p></li>
          ))}
        </ul>
      </Section>
      <Section tone="mist" title="More services">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["adopt", "Adopt a park", "Individuals and organisations adopt a park and look after it. Launched in Lahore in March 2026; terms will be published here."],
            ["sponsor", "Sponsor or advertise", "Brand a park, boulevard, chowk or festival venue. Outdoor advertising and rentals are PHA’s main planned income.", "/basant#sponsor"],
            ["plants", "Plants", "Free home delivery of saplings, started in Lahore in October 2025. PHA nurseries will sell plants at fair prices."],
            ["events", "Events", "Chrysanthemum show every December at Jilani Park, the spring flower festival and Basant decorations."],
            ["kiosks", "Food courts and kiosks", "PHA-branded food courts in parks, with designs approved for the whole province."],
            ["trees", "Tree NOC", "Apply for a certificate before work near trees.", "/trees#noc"],
          ].map(([id, t, d, href]) => (
            <div key={id} id={id} className="scroll-mt-28 rounded-xl border border-line bg-white p-6">
              <h3 className="font-display text-xl font-semibold text-canopy">{t}</h3>
              <p className="mt-2 text-muted">{d}</p>
              {href && <Link href={href} className="mt-3 inline-block font-semibold text-leaf hover:underline">Learn more</Link>}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

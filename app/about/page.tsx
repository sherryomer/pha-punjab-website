import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { board } from "@/lib/data";

export const metadata: Metadata = { title: "About PHA" };

const legal: [string, string][] = [
  ["Act", "Punjab Horticulture Authority Act, 2025 (Act LXX of 2025)"],
  ["Passed / promulgated", "30 July 2025 / 3 September 2025"],
  ["Administrative department", "Housing, Urban Development & Public Health Engineering (HUD&PHE)"],
  ["Penalties (section 32)", "Up to 1 year’s imprisonment, a fine up to Rs 500,000, or both"],
  ["Rules and regulations", "PHA Service Rules, 2026 and PHA Regulations, 2026 (drafts); Tree regulations, 2026 (in force)"],
];

export default function Page() {
  return (
    <>
      <PageHero image="/photos/rose-garden.jpg" title="About the Authority" lead="The province’s statutory body for public parks, green belts and urban landscaping, set up under the Punjab Horticulture Authority Act, 2025." />
      <Section title="One standard for green space" intro="Before the Act, each city authority worked on its own, so policy, finance and operating standards differed. PHA now sets one standard and supervises the Agencies.">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-canopy p-8 text-white">
            <h3 className="font-display text-2xl font-semibold">Vision</h3>
            <p className="mt-3 text-lg leading-relaxed text-white/85">To create greener, healthier and more sustainable urban spaces across Punjab through innovation in horticulture and environmental stewardship.</p>
          </div>
          <div className="rounded-xl border border-line bg-white p-8">
            <h3 className="font-display text-2xl font-semibold text-canopy">Mission</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">To plan, develop and maintain sustainable horticultural landscapes and green infrastructure across Punjab, improving urban looks, conserving the environment, promoting eco-friendly practice, and providing safe, vibrant and healthy public spaces.</p>
          </div>
        </div>
      </Section>
      <Section tone="mist" id="legal" title="Legal basis">
        <dl className="divide-y divide-line rounded-xl border border-line bg-white">
          {legal.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr]"><dt className="text-sm text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>
          ))}
        </dl>
      </Section>
      <Section title="Who sits on the Authority" intro="The 2nd Authority meeting was held on 5 June 2026. Papers for the next meeting, with 17 agenda items, are being finalised.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {board.map((b, i) => (
            <li key={i} className="rounded-lg border border-line bg-white p-4"><div className="text-sm font-semibold text-leaf">{b.role}</div><div className="mt-1">{b.who}</div></li>
          ))}
        </ul>
      </Section>
    </>
  );
}

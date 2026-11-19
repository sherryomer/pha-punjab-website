import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Trees and plantation" };

const rules = [
  ["Heritage trees", "A trunk over 36 inches across, or a tree 30 years or older. Removal needs a strong reason and the approval of a Technical Committee. A public online register will list them with GPS locations and photos."],
  ["Replacement planting", "At least 20 saplings for every tree removed, native species, looked after for at least 3 years. Final ratio to be confirmed."],
  ["No Objection Certificate", "Any public or private project that affects trees needs a written NOC from the Agency. Big projects need an arboricultural impact assessment."],
  ["Complaints", "Acknowledged within 3 working days, with an inquiry within 15 days. Complaints about an Agency can go straight to PHA."],
  ["Penalty", "Up to 1 year’s imprisonment, a fine up to Rs 500,000, or both."],
  ["Public reporting", "A GIS inventory of urban trees and yearly public reviews of canopy targets."],
];

export default function Page() {
  return (
    <>
      <PageHero image="/photos/amaltas-tree.jpg" title="Trees and plantation" lead="What PHA is planting, and the rules that protect what is already standing." />
      <Section title="Plantation programmes">
        <div className="grid gap-4 md:grid-cols-3">
          {[["200,000", "Amaltas trees proposed along Lahore’s roads, Rs 315.9 million"], ["5,591", "trees on three Lahore road sites: 500 Amaltas, 1,155 Bougainvillea, 3,936 bamboo"], ["13,853", "flower beds in Lahore this season, up from 9,505"]].map(([n, t]) => (
            <div key={n} className="rounded-xl border border-line bg-white p-6"><div className="font-display text-4xl font-bold text-canopy">{n}</div><p className="mt-2 text-muted">{t}</p></div>
          ))}
        </div>
        <ul className="mt-8 grid gap-3 text-muted md:grid-cols-2">
          <li className="rounded-lg bg-mist p-4"><strong className="text-ink">Flowering roads.</strong> Every district picks major roads: Amaltas on one, Bougainvillea on another.</li>
          <li className="rounded-lg bg-mist p-4"><strong className="text-ink">Miyawaki forests.</strong> Dense native mini-forests in Lahore since 2020. Gol Bagh alone has 2,230 Miyawaki plants.</li>
          <li className="rounded-lg bg-mist p-4"><strong className="text-ink">Monsoon drive 2026.</strong> Two indigenous plants delivered free on request, launched with Al-Khidmat Foundation.</li>
          <li className="rounded-lg bg-mist p-4"><strong className="text-ink">Green initiative.</strong> Trees and flowers in all vacant spaces, with standard planters across cities.</li>
        </ul>
      </Section>
      <Section tone="mist" id="noc" title="Tree protection rules, 2026" intro="The Public Parks, Green Belts and Green Areas Protection & Regulated Emergency Transplantation Regulations, 2026 were framed on directions of the Lahore High Court and apply through all Agencies.">
        <dl className="divide-y divide-line rounded-xl border border-line bg-white">
          {rules.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-5 py-4 md:grid-cols-[14rem_1fr]"><dt className="font-semibold text-canopy">{k}</dt><dd className="text-muted">{v}</dd></div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-muted">Online NOC applications are coming. Until then, apply to the Horticulture Agency in your district.</p>
      </Section>
    </>
  );
}

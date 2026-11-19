import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Careers and tenders" };

export default function Page() {
  return (
    <>
      <PageHero image="/photos/plant-crew.jpg" title="Work with PHA" lead="The Cabinet has relaxed the recruitment ban for 2,820 posts. 2,806 will be advertised, with online applications." />
      <Section title="Where the jobs are">
        <div className="grid gap-4 md:grid-cols-3">
          {[["806", "Head Office and the 11 Agencies notified in 2025"], ["2,000", "in the 20 newest Agencies: 120 officers and 1,880 support staff"], ["Rs 45,000 to 500,000", "monthly lump-sum packages, from LPP-8 to LPP-1"]].map(([n, t]) => (
            <div key={n} className="rounded-xl border border-line bg-white p-6"><div className="font-display text-3xl font-bold text-canopy">{n}</div><p className="mt-2 text-muted">{t}</p></div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl rounded-lg bg-mist p-5 text-muted">Posts will be advertised here, with officers to be posted by 12 January 2027. A non-refundable Rs 1,000 application fee for officer-cadre posts is proposed and awaiting board approval.</p>
      </Section>
      <Section tone="mist" id="tenders" title="Tenders" intro="Notices for machinery, machinery sheds, nurseries and park works will be listed here, following Punjab Procurement Rules and PPRA notices. Machinery procurement is being run with NESPAK." >
        <p className="rounded-lg border border-dashed border-line bg-white p-8 text-center text-muted">No tenders are open right now.</p>
      </Section>
    </>
  );
}

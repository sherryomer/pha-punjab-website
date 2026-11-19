import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <PageHero image="/photos/bagh-e-jinnah.jpg" title="Contact" lead="Head Office and Agency contact details will be published here." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-canopy">Horticulture Agency Lahore</h2>
            <p className="mt-3 text-muted">MD Office: <a className="font-semibold text-ink hover:underline" href="tel:04299200908">042-99200908</a></p>
            <p className="text-muted">Marketing: <a className="font-semibold text-ink hover:underline" href="tel:04299204848">042-99204848</a></p>
          </div>
          <div className="rounded-xl border border-line bg-white p-6">
            <h2 className="font-display text-xl font-semibold text-canopy">Another district?</h2>
            <p className="mt-3 text-muted">Every Agency has its own page with its office details.</p>
            <Link href="/agencies" className="mt-3 inline-block font-semibold text-leaf hover:underline">Find your Agency</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

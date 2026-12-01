import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { agencies, getAgencyHistory, phaseMeta } from "@/lib/data";
import { formatStat, getNewAgencyStat, getStat, newAgencyFigures } from "@/lib/stats";
import { ParkExplorer } from "@/components/ParkExplorer";
import { PageHero, Section } from "@/components/ui";

export function generateStaticParams() {
  return agencies.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/agencies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = agencies.find((x) => x.slug === slug);
  return { title: a ? `Horticulture Agency ${a.name}` : "Agency" };
}

const SHOW = ["Children Play Area", "Jogging Track", "Lighting", "Benches", "Public Toilet", "Open Gym Area", "Drinking Water Coolers", "Wheelchair Ramps / Disabled Access"];

export default async function Page({ params }: PageProps<"/agencies/[slug]">) {
  const { slug } = await params;
  const a = agencies.find((x) => x.slug === slug);
  if (!a) notFound();
  const s = getStat(slug);
  const newAgencyStat = getNewAgencyStat(slug);
  const history = getAgencyHistory(a);
  const isLahore = slug === "lahore";
  return (
    <>
      <PageHero image="/photos/jilani-park.jpg" title={`Horticulture Agency ${a.name}`} lead={`${phaseMeta[a.phase].blurb} Part of the Punjab Horticulture Authority.`}>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white">
          <span className="rounded-full bg-white/15 px-3 py-1 font-semibold">{phaseMeta[a.phase].status}</span>
          <span>{history.label} · {history.date}</span>
          {history.source && <a href={history.source} className="underline underline-offset-4 hover:text-sun">Date source</a>}
        </div>
        <Link href="/agencies" className="mt-6 inline-block text-sm text-white/80 underline underline-offset-4 hover:text-white">All 41 Agencies</Link>
      </PageHero>

      {s ? (
        <>
          <section aria-label={`${a.name} in numbers`} className="border-b border-line bg-white">
            <dl className="wrap grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4">
              {[[s.parks.toLocaleString(), "Registered parks"], [formatStat(s.acres), "Acres of park green area"], [s.belts.toLocaleString(), "Registered green belts"], [`${formatStat(s.km)} km`, "Green-belt length recorded"]].map(([v, l]) => (
                <div key={l}><dd className="font-display text-4xl font-semibold text-canopy">{v}</dd><dt className="mt-1 text-sm text-muted">{l}</dt></div>
              ))}
            </dl>
          </section>

          <Section title="What the parks offer" intro={`Share of the ${s.parks.toLocaleString()} listed parks in ${a.name} that have each facility.`}>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
              <ul className="space-y-4">
                {SHOW.map((f) => {
                  const n = s.fac[f] ?? 0, pct = Math.round((n / s.parks) * 100);
                  return (
                    <li key={f}>
                      <div className="flex justify-between text-sm font-medium"><span>{f.replace("Wheelchair Ramps / Disabled Access", "Wheelchair access")}</span><span className="tabular-nums text-muted">{n} parks · {pct}%</span></div>
                      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-mist" role="img" aria-label={`${pct} percent`}><div className="h-full rounded-full bg-leaf" style={{ width: `${pct}%` }} /></div>
                    </li>
                  );
                })}
              </ul>
              <div className="space-y-6">
                <div className="rounded-2xl bg-mist p-6">
                  <h3 className="text-xl text-canopy">Park types</h3>
                  <ul className="mt-3 divide-y divide-line">
                    {Object.entries(s.cats).map(([c, n]) => <li key={c} className="flex justify-between py-2 text-sm"><span>{c.length <= 2 ? `Category ${c}` : c}</span><span className="tabular-nums text-muted">{n}</span></li>)}
                  </ul>
                </div>
                <div className="rounded-2xl bg-mist p-6 text-sm">
                  <h3 className="text-xl text-canopy">Status</h3>
                  <p className="mt-2 text-muted"><strong className="text-ink">{s.active.toLocaleString()}</strong> parks open{s.dev > 0 && <> · <strong className="text-ink">{s.dev}</strong> under development</>}</p>
                </div>
              </div>
            </div>
          </Section>

          {s.topBelts.length > 0 && (
            <Section tone="mist" title="Longest green belts" intro={`The ${Math.min(6, s.belts)} longest of ${s.belts.toLocaleString()} green belts recorded in ${a.name}.`}>
              <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {s.topBelts.map((b) => (
                  <li key={b.n} className="rounded-2xl bg-white p-5 ring-1 ring-line">
                    <p className="font-display text-3xl font-semibold text-leaf">{b.km} km</p>
                    <h3 className="mt-1 text-lg leading-snug">{b.n}</h3>
                    <p className="mt-1 text-sm text-muted">{b.r ? `${b.r} · ` : ""}{b.c}</p>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section title={`Parks in ${a.name}`} intro="Opening hours, facilities and directions for every listed park.">
            <ParkExplorer initialAgency={slug} lockAgency />
          </Section>
        </>
      ) : (
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-2xl text-canopy">Agency details</h2>
              <p className="mt-3 max-w-xl text-lg text-muted">
                {newAgencyStat ? "The figures below cover city limits. Individual park listings are awaiting publication." : `Park and green-belt data for Horticulture Agency ${a.name} will appear here when published.`}
              </p>
              <dl className="mt-6 divide-y divide-line rounded-xl border border-line bg-white">
                {[["Status", phaseMeta[a.phase].status], ...(newAgencyStat ? newAgencyFigures(newAgencyStat).map(({ label, value }) => [label, value]) : []), ["Managing Director", "To be published"]].map(([k, v]) => (
                  <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[12rem_1fr]"><dt className="text-sm text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>
                ))}
              </dl>
            </div>
            <aside className="h-fit rounded-2xl bg-canopy p-6 text-white">
              <h2 className="font-display text-xl font-semibold">Something wrong in {a.name}?</h2>
              <p className="mt-2 text-white/80">Complaints go straight to this Agency and have a deadline.</p>
              <Link href="/services#complaints" className="mt-5 inline-flex rounded-full bg-sun px-5 py-3 font-semibold text-canopy-deep hover:bg-white">Report a problem</Link>
            </aside>
          </div>
        </Section>
      )}

      {s && (
        <section className="bg-canopy py-12 text-white">
          <div className="wrap flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div><h2 className="text-2xl">Something wrong in {a.name}?</h2><p className="mt-1 text-white/80">Complaints go straight to this Agency and have a deadline.</p>{isLahore && <p className="mt-2 text-sm text-white/70">Sponsorship and events: 042-99204848, 042-99202551, MD Office 042-99200908.</p>}</div>
            <Link href="/services#complaints" className="rounded-full bg-sun px-6 py-3 font-semibold text-canopy-deep hover:bg-white">Report a problem</Link>
          </div>
        </section>
      )}
    </>
  );
}

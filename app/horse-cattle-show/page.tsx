import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/ui";
import { showActivities, showEditions, showFacts, showHeadline, showPhotos, showPosters, showSixteen } from "@/lib/show";

export const metadata: Metadata = { title: "Horse and Cattle Show" };

export default function Page() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-canopy-deep text-white">
        <Image src="/show/opening-ceremony.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-canopy-deep/95 via-canopy-deep/75 to-canopy-deep/20" />
        <div className="wrap py-16 sm:py-24">
          <h1 className="max-w-3xl text-4xl leading-[1.08] sm:text-6xl">Horse and Cattle Show</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            Punjab&rsquo;s oldest livestock and equestrian festival, first held in {showFacts.first} and revived in {showFacts.revived}. The Parks and Horticulture Authority organised the 2025 edition.
          </p>
        </div>
        <div aria-hidden className="h-1.5 bg-gradient-to-r from-sun via-marigold to-petal" />
      </section>

      <Section title="What the show is" intro={`A Punjab Government event under the theme “${showFacts.theme}”. It supports farmers and breeders and celebrates the province's rural and cultural heritage.`}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {showActivities.map((a) => (
            <div key={a.title} className="rounded-xl border border-line bg-white p-6">
              <h3 className="font-display text-xl font-semibold text-canopy">{a.title}</h3>
              <p className="mt-2 text-muted">{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mist" title="Organised by PHA" intro={showHeadline}>
        <h3 className="font-display text-xl font-semibold text-canopy">16 activities</h3>
        <ul className="mt-4 grid gap-x-6 gap-y-2 text-ink/80 sm:grid-cols-2 lg:grid-cols-3">
          {showSixteen.map((t) => (
            <li key={t} className="flex gap-2"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" />{t}</li>
          ))}
        </ul>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {showPosters.map((p) => (
            <li key={p.src} className="relative aspect-[4/5] overflow-hidden rounded-xl ring-1 ring-line">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Editions">
        <ol className="grid gap-6 md:grid-cols-2">
          {showEditions.map((e) => (
            <li key={e.year} className="rounded-xl bg-white p-6 ring-1 ring-line">
              <h3 className="font-display text-2xl text-canopy">{e.year}</h3>
              <p className="mt-1 font-semibold">{e.dates}</p>
              <p className="mt-2 text-sm text-muted">{e.where}</p>
              <p className="mt-3 text-muted">{e.notes}</p>
            </li>
          ))}
        </ol>
      </Section>

      {showPhotos.length > 0 && (
        <Section title="Gallery" intro="Photos from the 2025 show, courtesy of PHA.">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {showPhotos.map((p) => (
              <li key={p.src} className={`relative overflow-hidden rounded-xl ${p.wide ? "aspect-[4/3] sm:col-span-2 sm:aspect-[8/3]" : "aspect-[4/3]"}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section>
        <p className="max-w-prose text-sm text-muted">Sources: PHA website (pha.gop.pk), Daily Times, Dawn and ProPakistani. Event details are set by the Punjab Government; dates for future editions will be announced.</p>
      </Section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { HeroSlides } from "@/components/HeroSlides";
import { InteractiveMap } from "@/components/InteractiveMap";
import { DistrictSearch } from "@/components/DistrictSearch";
import { ButtonLink, Section, StatusBadge } from "@/components/ui";
import { milestones, projects } from "@/lib/data";
import { formatStat, newAgencyCount, newAgencyFigures, newAgencyTotals, registeredParkStats, totals } from "@/lib/stats";

const headlineStats = [
  { value: "3,973", label: "Machinery units being procured" },
  { value: "2,806", label: "Jobs to be advertised" },
  { value: "13,853", label: "Flower beds in Lahore this season, up 45.7%" },
];

const quick = [
  { href: "/services#complaints", title: "Report a problem", text: "Every complaint has a deadline.", icon: "M12 9v4m0 4h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" },
  { href: "/trees#noc", title: "Tree NOC", text: "Apply before work near trees.", icon: "M12 22v-7m0 0c-4 0-7-3-7-7 0-3 2-5 4-6 1-3 5-3 6 0 2 1 4 3 4 6 0 4-3 7-7 7Z" },
  { href: "/parks", title: "Find a park", text: `${formatStat(totals.parks)} parks with hours and facilities.`, icon: "M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
  { href: "/careers", title: "Work with PHA", text: "2,806 posts to come.", icon: "M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2ZM10 5h4v2h-4V5Z" },
];

const tiles = [
  { href: "/projects", title: "Parks and gardens", sub: `${formatStat(totals.parks + newAgencyTotals.parks)} parks recorded across Punjab`, img: "/photos/rose-arbor.jpg", tone: "from-canopy-deep/90" },
  { href: "/projects", title: "Seasonal flowers", sub: "13,853 beds in Lahore", img: "/photos/marigold-orange.jpg", tone: "from-[#7a3b00]/90" },
  { href: "/trees", title: "Trees for tomorrow", sub: "Amaltas, bamboo, Miyawaki", img: "/photos/amaltas-tree.jpg", tone: "from-[#3b4a00]/90" },
  { href: "/basant", title: "Basant 2027", sub: "12–14 March, Lahore", img: "/photos/kites-sky.jpg", tone: "from-petal/90" },
];

const work = [
  { title: "20 new Horticulture Agencies", img: "/photos/jilani-lake.jpg" },
  { title: "Upgrade of 314 Category-C parks", img: "/photos/petunia-bed.jpg" },
  { title: "Gol Bagh (Nasir Bagh) redevelopment", img: "/photos/nasir-bagh.jpg" },
].map((w) => ({ ...w, p: projects.find((p) => p.title === w.title)! }));

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-canopy-deep text-white">
        <HeroSlides />
        <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-r from-canopy-deep/90 via-canopy-deep/45 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-20 h-48 bg-gradient-to-t from-canopy-deep/80 to-transparent" />
        <div className="wrap grid min-h-[34rem] items-center gap-10 pb-48 pt-14 sm:pt-20 lg:grid-cols-[1.35fr_1fr]">
          <div className="hero-rise">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-sm font-medium ring-1 ring-white/30 backdrop-blur">
              <span aria-hidden className="h-2 w-2 rounded-full bg-sun" />Government of the Punjab · HUD&amp;PHE Department
            </p>
            <h1 className="mt-5 max-w-2xl text-[2.5rem] leading-[1.06] sm:text-[3.6rem]">Greener, healthier public spaces in all 41 districts of Punjab</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">One Authority, one standard. We plan, plant and look after the province’s parks, green belts and trees.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/agencies">Explore the Agencies</ButtonLink>
              <ButtonLink href="/projects" variant="ghost">See our projects</ButtonLink>
              <ButtonLink href="/ask-pha" variant="ghost">Ask PHA</ButtonLink>
            </div>
          </div>
          <aside className="hero-rise relative rounded-3xl bg-petal/85 p-6 shadow-2xl ring-1 ring-white/25 backdrop-blur-md sm:p-7" aria-label="Basant 2027">
            <Image src="/basant/basant-logo.png" alt="" width={112} height={112} className="absolute -top-10 right-5 h-24 w-24 drop-shadow-xl sm:h-28 sm:w-28" />
            <p className="text-sm font-semibold text-sun">Lahore</p>
            <h2 className="mt-1 text-3xl">Basant 2027</h2>
            <p className="text-white/85">12 to 14 March 2027</p>
            <div className="mt-5"><Countdown dark /></div>
            <Link href="/basant" className="mt-5 inline-block font-semibold text-sun underline-offset-4 hover:underline">Programme, safety rules and sponsorship</Link>
          </aside>
        </div>
        <dl className="absolute inset-x-0 bottom-20 hidden lg:block">
          <div className="wrap"><div className="grid grid-cols-4 gap-px overflow-hidden rounded-2xl bg-white/20 ring-1 ring-white/25 backdrop-blur-md [&>div]:bg-canopy-deep/55 [&>div]:px-6 [&>div]:py-4">
            {[["41", "Horticulture Agencies"], [formatStat(totals.parks + newAgencyTotals.parks), "Parks recorded"], [formatStat(totals.belts + newAgencyTotals.belts), "Green belts and dividers recorded"], [`${formatStat(totals.km + newAgencyTotals.km)} km`, "Green-belt and divider length"]].map(([v, l]) => (
              <div key={l}><dd className="font-display text-3xl font-semibold text-sun">{v}</dd><dt className="text-sm text-white/80">{l}</dt></div>
            ))}
          </div></div>
        </dl>
      </section>

      <section aria-label="Find and do" className="relative z-10 -mt-14">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-6 rounded-3xl bg-white p-5 shadow-[0_20px_50px_-20px_rgba(7,31,18,.45)] ring-1 ring-line sm:p-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)] lg:items-center lg:gap-10">
            <div className="rounded-2xl bg-canopy p-5 text-white"><DistrictSearch /></div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {quick.map((q) => (
                <li key={q.title}>
                  <Link href={q.href} className="group flex h-full flex-col gap-3 rounded-2xl p-4 ring-1 ring-line transition hover:-translate-y-0.5 hover:bg-mist hover:ring-leaf">
                    <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-xl bg-sun/30 text-canopy">
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={q.icon} /></svg>
                    </span>
                    <span><span className="block font-display text-lg font-semibold text-canopy">{q.title}</span><span className="mt-0.5 block text-sm text-muted">{q.text}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section title="What grows across Punjab" intro="Four things you will see in your district this season.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t) => (
            <li key={t.title}>
              <Link href={t.href} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl">
                <Image src={t.img} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className={`absolute inset-0 bg-gradient-to-t ${t.tone} via-transparent to-transparent`} />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="text-2xl leading-tight">{t.title}</h3>
                  <p className="mt-1 text-sm text-white/85">{t.sub}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-label="Key figures" className="bg-canopy text-white">
        <h2 className="wrap pt-12 text-2xl">Figures for the {totals.agencies} established agencies</h2>
        <dl className="wrap grid grid-cols-2 gap-6 py-7 md:grid-cols-4 lg:grid-cols-6">
          {[...registeredParkStats, { value: "10,875", label: "Employees registered for attendance" }, { value: "285", label: "Roundabouts and chowks" }].map((s) => (
            <div key={s.label} className="border-l-2 border-sun/60 pl-4">
              <dd className="font-display text-3xl font-semibold text-sun lg:text-[1.75rem]">{s.value}</dd>
              <dt className="mt-1 text-sm leading-snug text-white/75">{s.label}</dt>
            </div>
          ))}
        </dl>
        <h2 className="wrap border-t border-white/20 pt-8 text-2xl">Figures for the {newAgencyCount} agencies notified in 2026</h2>
        <dl className="wrap grid grid-cols-2 gap-6 py-7 md:grid-cols-3 lg:grid-cols-6">
          {newAgencyFigures(newAgencyTotals).map(({ value, label }) => (
            <div key={label} className="border-l-2 border-sun/60 pl-4">
              <dt className="text-sm text-white/75">{label}</dt>
              <dd className="font-display text-3xl font-semibold text-sun lg:text-[1.75rem]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="wrap pb-8 text-sm text-white/75">The figures for the {newAgencyCount} newly notified agencies cover city limits, including urban green area and existing municipal staff.</p>
        <dl aria-label="Other PHA figures" className="wrap grid grid-cols-2 gap-6 border-t border-white/20 py-8 md:grid-cols-3">
          {headlineStats.map(({ value, label }) => (
            <div key={label} className="border-l-2 border-sun/60 pl-4">
              <dt className="text-sm text-white/75">{label}</dt>
              <dd className="font-display text-3xl font-semibold text-sun lg:text-[1.75rem]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section tone="mist" title="One Agency in each of Punjab’s 41 districts" intro="Ten Agencies grew out of the old city authorities. Eleven more were established in 2025. The Cabinet approved the last twenty on 19 October 2026 to cover every remaining district. Point at a district to see its Agency.">
        <InteractiveMap />
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/agencies" className="rounded-full bg-canopy px-6 py-3 font-semibold text-white hover:bg-leaf">Browse all Agencies</Link>
          <Link href="/parks" className="rounded-full px-6 py-3 font-semibold text-canopy ring-1 ring-canopy/30 hover:bg-white">Find a park</Link>
        </div>
      </Section>

      <section className="relative isolate overflow-hidden text-white">
        <Image src="/photos/marigold-orange.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#3a1d00]/95 via-[#3a1d00]/75 to-transparent" />
        <div className="wrap py-20 sm:py-28">
          <div className="max-w-xl">
            <h2 className="text-4xl leading-tight sm:text-5xl">4,348 more flower beds in Lahore this season</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/85">Beds grew from 9,505 to 13,853, a rise of 45.7%, and seed use from 3.29 to 4.74 million. Marigold in yellow, red and orange started in October.</p>
            <div className="mt-7"><ButtonLink href="/projects">See this season’s projects</ButtonLink></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="hcs-title" className="bg-mist py-16 sm:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/show/drone-horse.jpg" alt="Drone light display of a galloping horse at the 2025 Horse and Cattle Show" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 id="hcs-title" className="text-3xl text-canopy sm:text-4xl">Horse and Cattle Show</h2>
            <p className="mt-4 max-w-prose text-lg text-ink/80">
              Lahore&rsquo;s National Horse and Cattle Show is a Punjab Government festival of livestock, equestrian sport and rural culture. It was first held in 1964, and was revived in February 2025 after about 30 years under the theme &ldquo;Unity, Progress, and Restoration of Culture&rdquo;.
            </p>
            <p className="mt-4 max-w-prose text-ink/80">
              PHA organised the 2025 show: 16 activities over 15 days, from the opening ceremony at Fortress Stadium to the closing ceremony at Greater Iqbal Park, including flower exhibitions and tent pegging. A 2026 edition was scheduled for 28 March to 18 April, with the horse and cattle exhibition at Fortress Stadium.
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              {["Livestock display and competitions", "Polo, tent pegging and traditional horse sports", "Flower exhibitions and decoration contests", "Dog show, kabaddi, music and Sufi festival"].map((t) => (
                <li key={t} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" />{t}</li>
              ))}
            </ul>
            <Link href="/horse-cattle-show" className="mt-6 inline-block font-semibold text-leaf underline-offset-4 hover:underline">About the show and PHA's part</Link>
            <p className="mt-4 text-xs text-muted">Source: Daily Times, Dawn and ProPakistani coverage of the 2025 and 2026 editions. Dates for future editions will be confirmed by the Punjab Government.</p>
          </div>
        </div>
      </section>

      <Section title="Work under way" intro="On 19 October 2026, the Cabinet approved extending PHA to 20 more districts.">
        <ul className="grid gap-6 lg:grid-cols-3">
          {work.map(({ p, img }) => (
            <li key={p.title} className="group overflow-hidden rounded-2xl bg-white ring-1 ring-line transition hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={img} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute right-3 top-3 rounded-full bg-white/95 p-0.5"><StatusBadge status={p.status} /></div>
              </div>
              <div className="p-6">
                <p className="text-sm text-muted">{p.where}</p>
                <h3 className="mt-1 text-2xl leading-snug text-canopy">{p.title}</h3>
                <p className="mt-3 text-muted">{p.summary}</p>
                <p className="mt-4 border-t border-line pt-3 text-sm font-semibold">{p.when}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10"><Link href="/projects" className="font-semibold text-leaf underline-offset-4 hover:underline">All completed, current and upcoming projects</Link></div>
      </Section>

      <section className="bg-canopy-deep py-16 text-white sm:py-24">
        <div className="wrap">
          <h2 className="max-w-xl text-3xl sm:text-[2.6rem] sm:leading-[1.1]">Key dates, November 2026 to December 2027</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-8 md:grid-cols-3">
            {milestones.map((m, i) => (
              <li key={m.date} className="relative border-t border-white/25 pt-4">
                <span aria-hidden className={`absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full ${i === 5 ? "bg-petal ring-4 ring-petal/30" : "bg-sun"}`} />
                <p className="font-display text-xl font-semibold text-sun">{m.date}</p>
                <p className="mt-1 text-white/80">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

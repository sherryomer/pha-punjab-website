import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { FlyingKites } from "@/components/FlyingKites";
import { ParkFinder, Programme } from "@/components/BasantInteractive";
import { BASANT } from "@/lib/basant";

export const metadata: Metadata = { title: "Basant 2027" };

const links = [["Overview", "#overview"], ["Programme", "#programme"], ["Dos & don’ts", "#safety"], ["Activations", "#activations"], ["Venue", "#venue"], ["Competitions", "#competitions"], ["Look & feel", "#design"], ["2026 recap", "#recap"], ["Partners", "#partners"]];

function Head({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold text-petal">{kicker}</p>
      <h2 className="mt-2 text-3xl text-ink sm:text-[2.6rem] sm:leading-[1.1]">{title}</h2>
      <div aria-hidden className="mt-4 h-1 w-14 rounded-full bg-sun" />
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <nav aria-label="Basant sections" className="sticky top-[4.5rem] z-30 border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="wrap flex items-center gap-1 overflow-x-auto py-2 text-sm">
          <span className="mr-3 flex shrink-0 items-center gap-2 font-display font-semibold text-petal"><Image src="/basant/basant-logo.png" alt="" width={28} height={28} className="h-7 w-7" />Basant 2027</span>
          {links.map(([l, h]) => <a key={h} href={h} className="shrink-0 rounded-full px-3 py-1.5 text-ink/75 hover:bg-petal/10 hover:text-petal">{l}</a>)}
        </div>
      </nav>

      <section id="overview" className="relative isolate overflow-hidden text-white">
        <Image src="/basant/kites-lawn.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#2a0a1c]/90 via-[#2a0a1c]/60 to-[#2a0a1c]/10" />
        <div className="wrap grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div className="hero-rise">
            <p className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium ring-1 ring-white/30 backdrop-blur">Government of the Punjab · Confirmed dates</p>
            <h1 className="mt-5 text-5xl leading-[1.04] sm:text-7xl">Basant returns to Lahore.</h1>
            <p className="mt-3 font-display text-2xl text-sun sm:text-3xl">{BASANT.label}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">A city-wide celebration of spring, colour, culture and community. Horticulture Agency Lahore dresses the parks, green belts and festival sites.</p>
            <div className="mt-7"><Countdown dark /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#programme" className="rounded-full bg-sun px-6 py-3 font-semibold text-canopy-deep hover:bg-white">See the programme</a>
              <a href="#competitions" className="rounded-full border border-white/50 px-6 py-3 font-semibold hover:bg-white/15">Find a competition park</a>
            </div>
          </div>
          <div className="flex justify-center py-6"><div className="relative aspect-square w-[min(380px,78vw)]"><Image src="/basant/basant-logo.png" alt="Basant 2027" width={420} height={420} priority className="relative h-full w-full object-contain drop-shadow-2xl" /><FlyingKites /></div></div>
        </div>
      </section>

      <section aria-label="Basant in numbers" className="border-b border-black/5 bg-white">
        <dl className="wrap grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4">
          {[["3", "Festival days", "12, 13 and 14 March"], ["8", "Core activations", "Across the city"], ["36", "Competition parks", "Identified citywide"], ["6", "Competition formats", "Children, craft, folk song"]].map(([n, t, s]) => (
            <div key={t}><dd className="font-display text-5xl font-semibold text-petal">{n}</dd><dt className="mt-1 font-semibold">{t}</dt><p className="text-sm text-muted">{s}</p></div>
          ))}
        </dl>
      </section>

      <section id="safety" className="scroll-mt-36 py-16 sm:py-24">
        <div className="wrap">
          <Head kicker="Visitor safety" title="Celebrate responsibly." intro="A safe Basant starts with care for everyone around you. Follow the latest government notifications and on-site instructions before taking part." />
          <div className="mt-8 rounded-2xl border-l-4 border-marigold bg-sun/15 p-5">
            <p className="font-semibold text-canopy">No kite flying in PHA parks, green belts or green areas.</p>
            <p className="mt-1 text-muted">PHA banned kite flying in all parks, green belts and green areas under its control. Kite flying is allowed only on festival dates, with approved kite sizes, cotton string and licensed makers.</p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {[["Do", BASANT.dos, "✓", "text-leaf"], ["Don’t", BASANT.donts, "×", "text-petal"]].map(([t, items, ic, c]) => (
              <div key={t as string} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5">
                <h3 className="flex items-center gap-3 text-2xl"><span aria-hidden className={`flex h-9 w-9 items-center justify-center rounded-full ring-2 ring-current ${c}`}>{ic as string}</span>{t as string}</h3>
                <ul className="mt-4 divide-y divide-black/5">{(items as string[]).map((x) => <li key={x} className="py-3 text-muted">{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-2xl bg-petal/5 p-5 text-sm text-muted"><strong className="text-ink">Before you visit.</strong> Event-specific 2027 SOPs, permitted dates and approved materials must be confirmed through the latest official notification.</p>
        </div>
      </section>

      <section className="bg-petal/5 py-16 sm:py-24">
        <div className="wrap">
          <Head kicker="The experience" title="One festival, three pulses." intro="Parks and roads dressed in colour, a food street at the edges, and live music to close each evening." />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {[["Decorate", "Parks, roads and chowks in bloom", "/basant/canal-flowers.jpg"], ["Feast", "Punjabi food street", "/basant/night-market-a.jpg"], ["Feel", "Live concerts", "/basant/concert-a.jpg"]].map(([t, s, img]) => (
              <li key={t} className="group relative aspect-[4/5] overflow-hidden rounded-3xl">
                <Image src={img} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#2a0a1c]/90 via-[#2a0a1c]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white"><h3 className="text-4xl">{t}</h3><p className="mt-1 text-white/85">{s}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="programme" className="scroll-mt-36 py-16 sm:py-24">
        <div className="wrap">
          <Head kicker="Programme" title="Three days, three settings" intro="Proposed programme framework. Venues and timings are subject to confirmation by the Authority." />
          <div className="mt-12"><Programme /></div>
        </div>
      </section>

      <section id="activations" className="scroll-mt-36 bg-white py-16 sm:py-24">
        <div className="wrap">
          <Head kicker="Citywide" title="Eight activations" intro="The festival is carried across the city, not held in one place." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BASANT.activations.map(([t, d], i) => (
              <li key={t} className="relative overflow-hidden rounded-2xl bg-paper p-6 ring-1 ring-black/5">
                <span aria-hidden className="absolute -right-1 -top-4 font-display text-8xl font-bold text-petal/10">{i + 1}</span>
                <h3 className="relative text-xl text-petal">{t}</h3>
                <p className="relative mt-2 text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="venue" className="scroll-mt-36 py-16 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Head kicker="The venue" title="A venue that amplifies the festival" intro="Jilani Park is the proposed principal venue: open lawns, a central setting with strong access, and a natural flow between festival zones." />
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {[["Edges", "Food street & bazaar"], ["Middle", "Activity zones"], ["Lawns", "Seating and shade"], ["Anchor", "Evening main stage"]].map(([a, b]) => (
                <li key={a} className="rounded-2xl bg-petal/5 p-4"><p className="text-sm font-semibold text-marigold">{a}</p><p className="mt-1 font-medium">{b}</p></li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
            <Image src="/basant/jilani-path.jpg" alt="Walkway through Jilani Park" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">Sample photo · Jilani Park</span>
          </div>
        </div>
      </section>

      <section id="competitions" className="scroll-mt-36 bg-petal/5 py-16 sm:py-24">
        <div className="wrap">
          <Head kicker="Open to everyone" title="Six competitions in thirty-six parks" intro="Basant competitions are proposed across the city’s park network. Search the list and shortlist the parks nearest you." />
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {BASANT.competitions.map(([tag, t, d], i) => (
              <li key={t} className="rounded-2xl bg-white p-6 ring-1 ring-black/5">
                <div className="flex items-center justify-between"><span className="font-display text-3xl font-semibold text-petal">{String(i + 1).padStart(2, "0")}</span><span className="rounded-full bg-sun/40 px-3 py-0.5 text-xs font-semibold text-[#6b4a00]">{tag}</span></div>
                <h3 className="mt-3 text-xl">{t}</h3><p className="mt-1 text-muted">{d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8"><ParkFinder /></div>
        </div>
      </section>

      <section id="design" className="scroll-mt-36 py-16 sm:py-24">
        <div className="wrap">
          <Head kicker="Design" title="The look and feel" intro="Sample photographs standing in for the design of the gate, walkway, food street, stages, photo booths and floats." />
          <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
            {BASANT.gallery.map(([f, t, d]) => (
              <li key={f} className="relative break-inside-avoid overflow-hidden rounded-2xl bg-black">
                <Image src={`/basant/${f}`} alt={t} width={960} height={640} sizes="(min-width:1024px) 33vw, 100vw" className="h-auto w-full" />
                <span className="absolute left-3 top-3 rounded-full bg-sun px-2.5 py-0.5 text-xs font-bold text-canopy-deep">Sample</span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10 text-white"><p className="font-semibold">{t}</p><p className="text-sm text-white/80">{d}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="recap" className="scroll-mt-36 bg-canopy-deep py-16 text-white sm:py-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-sun">Delivered</p>
            <h2 className="mt-2 text-3xl sm:text-[2.6rem] sm:leading-[1.1]">Basant 2026: how the city was dressed</h2>
            <div aria-hidden className="mt-4 h-1 w-14 rounded-full bg-sun" />
            <p className="mt-5 text-lg text-white/80">Basant came back to Lahore on 6 to 8 February 2026, the first official festival since the ban. PHA banned kite flying in parks and green belts, and the Chief Minister has asked for stronger safety arrangements in 2027.</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BASANT.recap.map(([img, t, d]) => (
              <li key={t} className="overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
                <div className="relative aspect-[4/3]"><Image src={img} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" /></div>
                <div className="p-4"><h3 className="text-lg">{t}</h3><p className="mt-1 text-sm text-white/70">{d}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="partners" className="scroll-mt-36 py-16 sm:py-24">
        <div className="wrap">
          <Head kicker="Branding and sponsorship" title="Branding rights across the city" intro="Horticulture Agency Lahore offers branding rights in three categories, from landmark corridors to the five gateways into Lahore." />
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {BASANT.tiers.map(([t, s, l], i) => (
              <li key={t} className={`rounded-3xl p-7 ring-1 ${i === 0 ? "bg-petal text-white ring-petal" : "bg-white ring-black/5"}`}>
                <h3 className={`text-3xl ${i === 0 ? "" : "text-petal"}`}>{t}</h3>
                <p className={`mt-2 font-medium ${i === 0 ? "text-sun" : ""}`}>{s}</p>
                <p className={`mt-4 text-sm leading-relaxed ${i === 0 ? "text-white/80" : "text-muted"}`}>{l}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-3xl bg-white p-7 ring-1 ring-black/5">
            <h3 className="text-xl">Five gateways into Lahore</h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {BASANT.gateways.map((g, i) => <li key={g} className="flex gap-3 text-sm"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sun font-semibold text-canopy-deep">{i + 1}</span>{g}</li>)}
            </ol>
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl bg-canopy p-8 text-white sm:p-10">
            <h3 className="text-3xl">Want to take part?</h3>
            <p className="mt-2 max-w-xl text-white/80">Enquire about venue bookings, stalls or branding with Horticulture Agency Lahore.</p>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {[["Director Marketing", "042-99204848"], ["Director Monitoring & Operations", "042-99202551"], ["MD Office, HA Lahore", "042-99200908"]].map(([r, n]) => (
                <li key={r} className="rounded-2xl bg-white/10 p-5"><p className="text-sm text-white/75">{r}</p><a href={`tel:${n.replace(/-/g, "")}`} className="mt-1 block font-display text-2xl font-semibold hover:text-sun">{n}</a></li>
              ))}
            </ul>
            <Link href="/agencies/lahore" className="mt-6 inline-block font-semibold text-sun underline-offset-4 hover:underline">Horticulture Agency Lahore</Link>
          </div>
        </div>
      </section>
    </>
  );
}

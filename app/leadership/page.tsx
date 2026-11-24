import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, Section } from "@/components/ui";
import { leadership as L } from "@/lib/data";

export const metadata: Metadata = { title: "Leadership" };

function Card({ title, unit, name, photo, photoBrightness, tone = "light", children }: {
  title: string;
  unit: string;
  name?: string;
  photo?: string;
  photoBrightness?: number;
  tone?: "dark" | "light" | "gold";
  children?: React.ReactNode;
}) {
  const t = { dark: "bg-canopy text-white", light: "bg-white border border-line", gold: "bg-sand text-canopy-deep" }[tone];
  const photoSize = tone === "dark" ? 208 : 160;
  return (
    <div className={`rounded-xl p-5 ${t}`}>
      <div className={photo ? "flex flex-col items-center gap-4 text-center" : "flex items-center gap-4"}>
        {photo ? (
          <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-lg bg-mist" style={{ maxWidth: photoSize }}>
            <Image src={photo} alt="" fill sizes={`${photoSize}px`} className="object-cover object-[center_20%]" style={photoBrightness ? { filter: `brightness(${photoBrightness})` } : undefined} />
          </div>
        ) : name ? (
          <span aria-hidden className="flex h-14 w-14 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full bg-mist text-canopy">
            <span className="h-2.5 w-2.5 rounded-full bg-current" />
            <span className="h-3 w-5 rounded-t-full rounded-b-sm bg-current" />
          </span>
        ) : (
          <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-mist font-display text-lg font-bold text-canopy">{title.split(" ").map((w) => w[0]).join("").slice(0, 3)}</span>
        )}
        <div>
          <h3 className="font-display text-lg font-semibold leading-tight">{name ?? title}</h3>
          <p className={`text-sm ${tone === "dark" ? "text-white/80" : "text-muted"}`}>{name ? `${title} · ${unit}` : unit}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHero title="Leadership" lead="The Chief Minister of Punjab chairs the Authority. The Director General leads the Head Office, supported by three Additional Directors General and four Directors." />
      <Section>
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-md">
            <Card {...L.authority} tone="dark">
              <p className="mx-auto mt-3 max-w-xs text-center text-sm text-white/80">{L.authority.body}</p>
            </Card>
          </div>
          <Line />
          <div className="mx-auto max-w-md"><Card {...L.dg} tone="gold" /></div>
          <Line />
          <div className="grid gap-4 md:grid-cols-3">
            {L.adgs.map((a) => <Card key={a.unit} {...a} />)}
          </div>
          <Line />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {L.directors.map((d) => (
              <Card key={d.unit} {...d}>
                <ul className="mt-4 space-y-1.5 border-t border-line pt-3 text-sm text-muted">
                  {d.staff.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </Card>
            ))}
          </div>
          <p className="mt-8 rounded-lg bg-mist p-4 text-sm text-muted">The Head Office also has {L.support.posts} support posts in {L.support.categories} categories, including the PS to the DG, assistants, computer operators, auditors, drivers and security staff.</p>
        </div>
      </Section>
      <Section tone="mist" title="Model structure of every Agency" intro="Each new Agency follows the same shape, so a citizen in Kasur and a citizen in Multan deal with the same offices.">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {["Managing Director", "Director, HQ / Operations", "Director, Admin & Finance", "Assistant Directors for Resource, Engineering, Horticulture, Admin & Finance and Audit", "Office support staff", "Field staff in proportion to green area, at least 50 Mali and Sweeper posts"].map((x) => (
            <li key={x} className="rounded-lg border border-line bg-white p-4">{x}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}

function Line() {
  return <div aria-hidden className="mx-auto h-8 w-px bg-leaf/50" />;
}

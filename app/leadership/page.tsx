import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { leadership as L } from "@/lib/data";

export const metadata: Metadata = { title: "Leadership" };

function Card({ title, unit, tone = "light", children }: { title: string; unit: string; tone?: "dark" | "light" | "gold"; children?: React.ReactNode }) {
  const t = { dark: "bg-canopy text-white", light: "bg-white border border-line", gold: "bg-sand text-canopy-deep" }[tone];
  return (
    <div className={`rounded-xl p-5 ${t}`}>
      <div className="flex items-center gap-4">
        <span aria-hidden className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold ${tone === "dark" ? "bg-white/15" : "bg-mist text-canopy"}`}>{title.split(" ").map((w) => w[0]).join("").slice(0, 3)}</span>
        <div>
          <h3 className="font-display text-lg font-semibold leading-tight">{title}</h3>
          <p className={`text-sm ${tone === "dark" ? "text-white/80" : "text-muted"}`}>{unit}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHero title="Leadership" lead="The Director General leads the Head Office, supported by three Additional Directors General and four Directors." />
      <Section>
        <div className="mx-auto max-w-5xl">
          <Card title={L.authority.title} unit={L.authority.body} tone="dark" />
          <Line />
          <div className="mx-auto max-w-md"><Card title={L.dg.title} unit={L.dg.unit} tone="gold" /></div>
          <Line />
          <div className="grid gap-4 md:grid-cols-3">
            {L.adgs.map((a) => <Card key={a.unit} title={a.title} unit={a.unit} />)}
          </div>
          <Line />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {L.directors.map((d) => (
              <Card key={d.unit} title={d.title} unit={d.unit}>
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
          {["Managing Director", "Director, HQ / Operations", "Director, Admin & Finance", "Assistant Directors for Resource, Engineering, Horticulture, Admin & Finance and Audit", "15 office staff", "Field staff in proportion to green area, at least 50 Mali and Sweeper posts"].map((x) => (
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

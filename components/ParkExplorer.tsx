"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { agencies } from "@/lib/data";

type Park = { n: string; a: string; z: string | null; c: string; ad: string | null; o: string | null; x: string | null; ac: number | null; s: string; ll: [number, number] | null; f: number[] };
type Data = { facilities: string[]; parks: Park[] };

const KEY_FACILITIES = ["Children Play Area", "Jogging Track", "Open Gym Area", "Public Toilet", "Canteen", "Wheelchair Ramps / Disabled Access", "Lake / Pond", "Parking Area"];
const agencyName = (slug: string) => agencies.find((a) => a.slug === slug)?.name ?? slug;
const label = (f: string) => f.replace("Wheelchair Ramps / Disabled Access", "Wheelchair access");
const catLabel = (c: string) => (c.length <= 2 ? `Category ${c}` : c);
const t12 = (t: string | null) => { if (!t) return ""; const [h, m] = t.split(":").map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };

export function ParkExplorer({ initialAgency = "all", lockAgency = false }: { initialAgency?: string; lockAgency?: boolean }) {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState("");
  const [agency, setAgency] = useState(initialAgency);
  const [cat, setCat] = useState("all");
  const [need, setNeed] = useState<number[]>([]);
  const [view, setView] = useState<"list" | "map">("list");
  const [limit, setLimit] = useState(24);

  useEffect(() => { fetch("/data/parks.json").then((r) => r.json()).then(setData).catch(() => setFailed(true)); }, []);

  const facIdx = useMemo(() => (data ? KEY_FACILITIES.map((k) => [k, data.facilities.indexOf(k)] as const) : []), [data]);
  const withParks = useMemo(() => [...new Set((data?.parks ?? []).map((p) => p.a))].sort(), [data]);
  const cats = useMemo(() => [...new Set((data?.parks ?? []).filter((p) => agency === "all" || p.a === agency).map((p) => p.c))].sort(), [data, agency]);
  const list = useMemo(() => (data?.parks ?? []).filter((p) =>
    (agency === "all" || p.a === agency) && (cat === "all" || p.c === cat) &&
    need.every((i) => p.f.includes(i)) &&
    (!q.trim() || `${p.n} ${p.ad ?? ""}`.toLowerCase().includes(q.trim().toLowerCase()))), [data, agency, cat, need, q]);

  useEffect(() => setLimit(24), [q, agency, cat, need]);

  if (failed) return <p className="rounded-xl border border-dashed border-line p-8 text-center text-muted">The park directory could not be loaded. Refresh the page to try again.</p>;
  if (!data) return <p className="p-8 text-center text-muted" aria-live="polite">Loading the park directory…</p>;

  return (
    <div>
      <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-line sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
        <label><span className="sr-only">Search parks</span><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by park name or area" className="w-full rounded-full border border-line bg-paper px-5 py-3 outline-none focus:border-leaf" /></label>
        {!lockAgency && (
          <label><span className="sr-only">Agency</span>
            <select value={agency} onChange={(e) => { setAgency(e.target.value); setCat("all"); }} className="w-full rounded-full border border-line bg-paper px-4 py-3">
              <option value="all">All Agencies</option>
              {withParks.map((s) => <option key={s} value={s}>{agencyName(s)} ({data.parks.filter((p) => p.a === s).length})</option>)}
            </select>
          </label>
        )}
        <label><span className="sr-only">Park type</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="w-full rounded-full border border-line bg-paper px-4 py-3">
            <option value="all">All park types</option>
            {cats.map((c) => <option key={c} value={c}>{catLabel(c)}</option>)}
          </select>
        </label>
        <div role="group" aria-label="View" className="flex rounded-full bg-mist p-1">
          {(["list", "map"] as const).map((v) => <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`rounded-full px-5 py-2 text-sm font-semibold capitalize ${view === v ? "bg-canopy text-white" : "text-ink/70"}`}>{v}</button>)}
        </div>
      </div>
      <div role="group" aria-label="Facilities" className="mt-4 flex flex-wrap gap-2">
        {facIdx.map(([name, i]) => (
          <button key={name} type="button" aria-pressed={need.includes(i)} onClick={() => setNeed((n) => (n.includes(i) ? n.filter((x) => x !== i) : [...n, i]))}
            className={`rounded-full px-4 py-1.5 text-sm ring-1 ring-inset transition-colors ${need.includes(i) ? "bg-leaf text-white ring-leaf" : "bg-white ring-line hover:bg-mist"}`}>{label(name)}</button>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted" aria-live="polite">{list.length.toLocaleString()} {list.length === 1 ? "park" : "parks"} found</p>

      {view === "map" ? <ParkMap parks={list} /> : list.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-line p-10 text-center text-muted">No park matches these filters. Remove a facility or clear the search.</p>
      ) : (
        <>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.slice(0, limit).map((p, i) => (
              <li key={`${p.a}-${p.n}-${i}`} className="flex flex-col rounded-2xl bg-white p-5 ring-1 ring-line">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold leading-snug text-canopy">{p.n}</h3>
                  {p.s !== "Active" && <span className="shrink-0 rounded-full bg-marigold/25 px-2.5 py-0.5 text-xs font-semibold text-[#7a5500]">{p.s}</span>}
                </div>
                <p className="mt-1 text-sm text-muted">{agencyName(p.a)} · {catLabel(p.c)}</p>
                {p.ad && <p className="mt-2 text-sm">{p.ad}</p>}
                <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                  {p.o && p.x && <div><dt className="sr-only">Hours</dt><dd>{t12(p.o)} to {t12(p.x)}</dd></div>}
                  {p.ac !== null && <div><dt className="sr-only">Area</dt><dd>{p.ac} acres</dd></div>}
                </dl>
                <ul className="mt-3 flex flex-1 flex-wrap content-start gap-1.5">
                  {p.f.filter((i) => KEY_FACILITIES.includes(data.facilities[i])).slice(0, 5).map((i) => <li key={i} className="rounded-full bg-mist px-2.5 py-0.5 text-xs">{label(data.facilities[i])}</li>)}
                </ul>
                {p.ll && <a href={`https://www.google.com/maps/search/?api=1&query=${p.ll[0]},${p.ll[1]}`} target="_blank" rel="noreferrer" className="mt-4 text-sm font-semibold text-leaf hover:underline">Get directions</a>}
              </li>
            ))}
          </ul>
          {limit < list.length && <div className="mt-8 text-center"><button type="button" onClick={() => setLimit((l) => l + 24)} className="rounded-full bg-canopy px-7 py-3 font-semibold text-white hover:bg-leaf">Show more parks ({(list.length - limit).toLocaleString()} left)</button></div>}
        </>
      )}
      {agency === "all" && <p className="mt-10 text-sm text-muted">Directory built from the PHA data completion sheets for the 21 working Agencies. Parks for the 20 newest Agencies will be added as they are handed over.</p>}
    </div>
  );
}

function ParkMap({ parks }: { parks: Park[] }) {
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const layerRef = useRef<import("leaflet").LayerGroup | null>(null);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current) return;
      if (!mapRef.current) {
        mapRef.current = L.map(el.current, { preferCanvas: true, scrollWheelZoom: false }).setView([31.2, 72.3], 7);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap contributors" }).addTo(mapRef.current);
        layerRef.current = L.layerGroup().addTo(mapRef.current);
      }
      layerRef.current!.clearLayers();
      const pts: [number, number][] = [];
      parks.forEach((p) => {
        if (!p.ll) return;
        pts.push(p.ll);
        const name = p.n.replace(/[<>&]/g, "");
        L.circleMarker(p.ll, { radius: 6, color: "#fff", weight: 1.5, fillColor: p.s === "Active" ? "#2e7d4f" : "#e9a100", fillOpacity: 0.95 })
          .bindPopup(`<strong>${name}</strong><br>${agencyName(p.a)}${p.ac ? ` · ${p.ac} acres` : ""}<br><a href="https://www.google.com/maps/search/?api=1&query=${p.ll[0]},${p.ll[1]}" target="_blank" rel="noreferrer">Get directions</a>`)
          .addTo(layerRef.current!);
      });
      if (pts.length) mapRef.current!.fitBounds(pts, { padding: [30, 30], maxZoom: 14 });
    })();
    return () => { cancelled = true; };
  }, [parks]);
  useEffect(() => () => { mapRef.current?.remove(); mapRef.current = null; }, []);
  return <div ref={el} className="mt-4 h-[32rem] overflow-hidden rounded-2xl ring-1 ring-line" role="region" aria-label="Map of parks" />;
}

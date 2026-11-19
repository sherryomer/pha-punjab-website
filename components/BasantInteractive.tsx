"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { BASANT } from "@/lib/basant";

export function Programme() {
  const [i, setI] = useState(0);
  const d = BASANT.days[i];
  return (
    <div className="grid gap-5 lg:grid-cols-[18rem_1fr]">
      <div role="tablist" aria-label="Festival days" className="grid gap-3">
        {BASANT.days.map((x, k) => (
          <button key={x.n} role="tab" aria-selected={i === k} onClick={() => setI(k)}
            className={`rounded-2xl p-5 text-left transition ${i === k ? "bg-petal text-white shadow-lg" : "bg-white ring-1 ring-black/5 hover:ring-petal/40"}`}>
            <span className={`text-xs font-semibold ${i === k ? "text-sun" : "text-petal"}`}>Day {x.n}</span>
            <span className="mt-1 block font-display text-xl font-semibold leading-tight">{x.title}</span>
            <span className={`mt-1 block text-sm ${i === k ? "text-white/80" : "text-muted"}`}>{x.date}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="grid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 md:grid-cols-2">
        <div className="relative min-h-64">
          <Image key={d.img} src={d.img} alt="" fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
          <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">Sample photo</span>
        </div>
        <div className="p-7">
          <p className="text-sm font-semibold text-petal">{d.date}</p>
          <h3 className="mt-1 text-2xl text-ink">{d.place}</h3>
          <p className="mt-3 text-muted">{d.text}</p>
          <ul className="mt-5 space-y-2">
            {d.points.map((p) => <li key={p} className="flex gap-3"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sun" />{p}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ParkFinder() {
  const [q, setQ] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => { try { setSaved(JSON.parse(localStorage.getItem("basant-parks") || "[]")); } catch {} }, []);
  const toggle = (p: string) => setSaved((s) => { const n = s.includes(p) ? s.filter((x) => x !== p) : [...s, p]; try { localStorage.setItem("basant-parks", JSON.stringify(n)); } catch {} return n; });
  const list = useMemo(() => BASANT.parks.map((p, i) => ({ p, n: i + 1 })).filter((x) => x.p.toLowerCase().includes(q.trim().toLowerCase())), [q]);
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="block sm:w-96"><span className="sr-only">Search competition parks</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search 36 parks, try “Gulberg” or “Ladies”" className="w-full rounded-full border border-black/10 bg-paper px-5 py-3 outline-none focus:border-petal" />
        </label>
        <p className="text-sm text-muted" aria-live="polite">Showing <strong className="text-ink">{list.length}</strong> of 36{saved.length > 0 && <> · <strong className="text-petal">{saved.length} shortlisted</strong></>}</p>
      </div>
      {list.length === 0 ? <p className="mt-6 rounded-xl border border-dashed border-black/15 p-8 text-center text-muted">No park matches “{q}”. Try a neighbourhood name.</p> : (
        <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(({ p, n }) => (
            <li key={p} className="flex items-center gap-3 rounded-xl bg-petal/5 px-3 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-petal">{n}</span>
              <span className="flex-1 text-sm">{p}</span>
              <button type="button" onClick={() => toggle(p)} aria-pressed={saved.includes(p)} aria-label={`${saved.includes(p) ? "Remove" : "Shortlist"} ${p}`} className={`text-xl leading-none ${saved.includes(p) ? "text-marigold" : "text-black/25 hover:text-marigold"}`}>{saved.includes(p) ? "★" : "☆"}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

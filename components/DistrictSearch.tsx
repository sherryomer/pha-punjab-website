"use client";
import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { agencies } from "@/lib/data";

export function DistrictSearch() {
  const router = useRouter();
  const id = useId();
  const [q, setQ] = useState("");
  const matches = useMemo(() => (q.trim() ? agencies.filter((a) => a.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6) : []), [q]);
  const go = (slug: string) => router.push(`/agencies/${slug}`);
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); if (matches[0]) go(matches[0].slug); else router.push("/agencies"); }} className="relative">
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white/85">Find your district’s Agency</label>
      <div className="flex rounded-full bg-white p-1.5 shadow-xl">
        <input id={id} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try Multan, Kasur, Murree" autoComplete="off" className="min-w-0 flex-1 rounded-full bg-transparent px-3 py-3 sm:px-5 text-ink outline-none placeholder:text-muted/70" />
        <button type="submit" className="shrink-0 rounded-full bg-canopy px-3 py-3 sm:px-6 font-semibold text-white transition-colors hover:bg-leaf">Search</button>
      </div>
      {q.trim() && (
        <ul className="absolute left-0 right-0 top-full z-10 mt-2 overflow-hidden rounded-2xl bg-white text-ink shadow-xl">
          {matches.length ? matches.map((a) => (
            <li key={a.slug}><button type="button" onClick={() => go(a.slug)} className="block w-full px-5 py-3 text-left hover:bg-mist">Horticulture Agency {a.name}</button></li>
          )) : <li className="px-5 py-3 text-muted">No district matches “{q}”.</li>}
        </ul>
      )}
    </form>
  );
}

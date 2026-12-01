"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { agencies, getAgencyHistory, phaseMeta, type Agency, type Phase } from "@/lib/data";
import labels from "@/lib/mapLabels.json";
import { formatStat, getNewAgencyStat, getStat, newAgencyFigures } from "@/lib/stats";

const W = 1140, H = 1340;
const COLORS: Record<Phase, [number, number, number]> = { established: [46, 158, 99], "2025": [61, 126, 191], "2026": [233, 180, 76] };
const HEX: Record<Phase, string> = { established: "#2e9e62", "2025": "#3d7dbf", "2026": "#e9b24b" };
const pos = labels as unknown as Record<string, [number, number]>;

const near = (p: number[], c: number[], t = 38) => Math.abs(p[0] - c[0]) < t && Math.abs(p[1] - c[1]) < t && Math.abs(p[2] - c[2]) < t;

export function InteractiveMap({ compact = false }: { compact?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const hi = useRef<HTMLCanvasElement>(null);
  const src = useRef<ImageData | null>(null);
  const cache = useRef(new Map<string, ImageData>());
  const [hover, setHover] = useState<Agency | null>(null);
  const [sel, setSel] = useState<Agency | null>(null);
  const [ready, setReady] = useState(false);
  const active = hover ?? sel;
  const byPhase = useMemo(() => {
    const m: Record<Phase, Agency[]> = { established: [], "2025": [], "2026": [] };
    agencies.forEach((a) => pos[a.slug] && m[a.phase].push(a));
    return m;
  }, []);

  useEffect(() => {
    const img = new window.Image();
    img.src = "/img/coverage-map.png";
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = W; c.height = H;
      const g = c.getContext("2d", { willReadFrequently: true })!;
      g.drawImage(img, 0, 0);
      src.current = g.getImageData(0, 0, W, H);
      setReady(true);
    };
  }, []);

  const px = (x: number, y: number) => { const d = src.current!.data, i = (y * W + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };

  const phaseAt = useCallback((x: number, y: number): Phase | null => {
    for (const [dx, dy] of [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7], [14, 0], [-14, 0], [0, 12], [0, -12]]) {
      const xx = x + dx, yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
      const p = px(xx, yy);
      for (const k of Object.keys(COLORS) as Phase[]) if (near(p, COLORS[k])) return k;
    }
    return null;
  }, []);

  const region = useCallback((a: Agency, sx: number, sy: number) => {
    const hit = cache.current.get(a.slug);
    if (hit) return hit;
    const col = COLORS[a.phase];
    // seed: nearest matching pixel around the cursor
    let seed = -1;
    for (let r = 0; r < 20 && seed < 0; r += 2)
      for (let dy = -r; dy <= r && seed < 0; dy += 2)
        for (let dx = -r; dx <= r; dx += 2) {
          const x = sx + dx, y = sy + dy;
          if (x >= 0 && y >= 0 && x < W && y < H && near(px(x, y), col)) { seed = y * W + x; break; }
        }
    const out = new ImageData(W, H);
    if (seed < 0) return out;
    const seen = new Uint8Array(W * H), stack = [seed];
    seen[seed] = 1;
    while (stack.length) {
      const i = stack.pop()!, x = i % W, y = (i / W) | 0;
      const o = i * 4; out.data[o] = 255; out.data[o + 1] = 255; out.data[o + 2] = 255; out.data[o + 3] = 105;
      for (const j of [i - 1, i + 1, i - W, i + W]) {
        if (j < 0 || j >= W * H || seen[j]) continue;
        if ((j === i - 1 && x === 0) || (j === i + 1 && x === W - 1)) continue;
        seen[j] = 1;
        const p = [src.current!.data[j * 4], src.current!.data[j * 4 + 1], src.current!.data[j * 4 + 2]];
        if (near(p, col, 55)) stack.push(j);
        else if (p[0] < 120 && p[1] < 120 && p[2] < 120) stack.push(j); // label text inside the district
      }
    }
    cache.current.set(a.slug, out);
    return out;
  }, []);

  const draw = useCallback((a: Agency | null, sx = 0, sy = 0) => {
    const c = hi.current; if (!c) return;
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, W, H);
    if (!a || !src.current) return;
    const [lx, ly] = pos[a.slug] ?? [sx, sy];
    g.putImageData(region(a, lx, ly - 14), 0, 0);
  }, [region]);

  const onMove = (e: React.PointerEvent) => {
    if (!ready || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - r.left) / r.width) * W), y = Math.round(((e.clientY - r.top) / r.height) * H);
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const ph = phaseAt(x, y);
    if (!ph) { if (hover) { setHover(null); } return; }
    let best: Agency | null = null, bd = Infinity;
    for (const a of byPhase[ph]) { const [lx, ly] = pos[a.slug]; const d = (lx - x) ** 2 + (ly - y) ** 2; if (d < bd) { bd = d; best = a; } }
    if (best && best.slug !== hover?.slug) setHover(best);
  };

  useEffect(() => { draw(active); }, [active, draw, ready]);

  const history = active && getAgencyHistory(active);
  const stat = active ? getStat(active.slug) : undefined;
  const newAgencyStat = active ? getNewAgencyStat(active.slug) : undefined;
  const [ax, ay] = active ? pos[active.slug] ?? [0, 0] : [0, 0];

  return (
    <div className={compact ? "" : "grid items-start gap-8 lg:grid-cols-[1.15fr_1fr]"}>
      <div ref={wrap} onPointerMove={onMove} onPointerLeave={() => setHover(null)} onClick={() => hover && setSel(hover)}
        className="relative mx-auto w-full max-w-xl cursor-pointer touch-manipulation select-none" style={{ aspectRatio: `${W} / ${H}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/coverage-map.png" alt="Map of Punjab's 41 districts coloured by Agency phase. Use the district list or the buttons on the map to choose one." className="absolute inset-0 h-full w-full" draggable={false} />
        <canvas ref={hi} width={W} height={H} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full transition-opacity" />
        {active && (
          <span aria-hidden className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-4 ring-canopy" style={{ left: `${(ax / W) * 100}%`, top: `${(ay / H) * 100}%` }} />
        )}
        {agencies.map((a) => pos[a.slug] && (
          <button key={a.slug} type="button" aria-label={`${a.name}, ${phaseMeta[a.phase].cohort}`} onFocus={() => setHover(a)} onBlur={() => setHover(null)} onClick={(e) => { e.stopPropagation(); setSel(a); }}
            className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 focus-visible:opacity-100" style={{ left: `${(pos[a.slug][0] / W) * 100}%`, top: `${(pos[a.slug][1] / H) * 100}%` }} />
        ))}
      </div>

      <div className="min-h-[18rem] rounded-3xl bg-white p-6 shadow-sm ring-1 ring-line" aria-live="polite">
        {active ? (
          <>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-muted"><span aria-hidden className="h-3 w-3 rounded" style={{ background: HEX[active.phase] }} />{phaseMeta[active.phase].status}</span>
            <h3 className="mt-2 text-3xl text-canopy">Horticulture Agency {active.name}</h3>
            {history && <p className="mt-2 text-sm text-muted">{history.label} · {history.date}</p>}
            {stat ? (
              <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[[stat.parks.toLocaleString(), "parks"], [formatStat(stat.acres), "park acres"], [`${formatStat(stat.km)} km`, "green-belt length"]].map(([v, l]) => (
                  <div key={l} className="rounded-xl bg-mist p-3"><dd className="font-display text-2xl font-semibold text-canopy">{v}</dd><dt className="text-xs text-muted">{l}</dt></div>
                ))}
              </dl>
            ) : newAgencyStat ? (
              <>
                <p className="mt-4 text-sm text-muted">City-limits figures</p>
                <dl className="mt-2 grid grid-cols-2 gap-3 text-center sm:grid-cols-3">
                  {newAgencyFigures(newAgencyStat).slice(0, 3).map(({ value, label }) => (
                    <div key={label} className="rounded-xl bg-mist p-3">
                      <dt className="text-xs text-muted">{label}</dt>
                      <dd className="font-display text-2xl font-semibold text-canopy">{value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : <p className="mt-4 text-muted">{phaseMeta[active.phase].blurb} Park and green-belt data will appear when published.</p>}
            <Link href={`/agencies/${active.slug}`} className="mt-6 inline-flex rounded-full bg-canopy px-6 py-3 font-semibold text-white hover:bg-leaf">Open {active.name} Agency</Link>
          </>
        ) : (
          <div>
            <h3 className="text-2xl text-canopy">Point at a district</h3>
            <p className="mt-2 text-muted">{ready ? "Hover or tap any district to see its Agency." : "Loading the map…"}</p>
          </div>
        )}
        <ul className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
          {(Object.keys(phaseMeta) as Phase[]).map((p) => (
            <li key={p} className="flex items-center gap-3"><span aria-hidden className="h-3.5 w-3.5 rounded" style={{ background: HEX[p] }} />{phaseMeta[p].cohort} ({agencies.filter((a) => a.phase === p).length})</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Kites arrive from the corners, then drift and flutter around the artwork.
const KITES = [
  { left: "8%", top: "8%", w: 90, dur: 8, del: -2, tilt: -16, ex: "-100vw", ey: "-100vh", ed: 0, a: "#ffc928", b: "#ed8618" },
  { left: "77%", top: "3%", w: 76, dur: 10, del: -6, tilt: 18, ex: "100vw", ey: "-100vh", ed: 0.18, a: "#ec5a94", b: "#a82260" },
  { left: "80%", top: "65%", w: 62, dur: 9, del: -4, tilt: -12, ex: "100vw", ey: "100vh", ed: 0.36, a: "#39c9ce", b: "#158c98" },
  { left: "2%", top: "62%", w: 68, dur: 11, del: -8, tilt: 14, ex: "-100vw", ey: "100vh", ed: 0.54, a: "#8fd14f", b: "#3f8f2a" },
];

export function FlyingKites() {
  return (
    <div className="flying-kites" aria-hidden="true">
      <style>{`
.flying-kites { position: absolute; inset: -2rem; pointer-events: none; user-select: none; }
.kite-arrival { position: absolute; animation: kite-arrive 2.8s cubic-bezier(0.16, 1, 0.3, 1) var(--kite-entry-delay) both; }
.flying-kite { width: 100%; transform-origin: 50% 25%; will-change: transform; animation: kite-flight var(--kite-duration) ease-in-out var(--kite-delay) infinite; }
.flying-kite svg { display: block; width: 100%; height: auto; overflow: visible; }
.kite-tail { transform-origin: 50px 100px; animation: kite-tail-flutter 2.4s ease-in-out infinite alternate; }
@keyframes kite-arrive {
  from { transform: translate3d(var(--kite-entry-x), var(--kite-entry-y), 0) rotate(-35deg) scale(.65); }
  to { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
}
@keyframes kite-flight {
  0%, 100% { transform: translate3d(0, 0, 0) rotate(var(--kite-tilt)); }
  30% { transform: translate3d(-14px, -20px, 0) rotate(calc(var(--kite-tilt) + 9deg)); }
  65% { transform: translate3d(10px, -9px, 0) rotate(calc(var(--kite-tilt) - 7deg)); }
}
@keyframes kite-tail-flutter { from { transform: rotate(-9deg); } to { transform: rotate(12deg); } }
@media (max-width: 640px) { .flying-kites { inset: 0; } .kite-arrival { width: 60px !important; } }
@media (prefers-reduced-motion: reduce) {
  .kite-arrival, .flying-kite, .kite-tail { animation: none; will-change: auto; }
  .flying-kite { transform: rotate(var(--kite-tilt)); }
}`}</style>
      {KITES.map((k, i) => (
        <div key={i} className="kite-arrival" style={{ left: k.left, top: k.top, width: k.w, ["--kite-duration" as string]: `${k.dur}s`, ["--kite-delay" as string]: `${k.del}s`, ["--kite-tilt" as string]: `${k.tilt}deg`, ["--kite-entry-x" as string]: k.ex, ["--kite-entry-y" as string]: k.ey, ["--kite-entry-delay" as string]: `${k.ed}s` }}>
          <div className="flying-kite">
            <svg viewBox="0 0 100 240" fill="none" focusable="false">
              <path d="M50 94C15 122 88 141 52 173S21 210 40 239" stroke="white" strokeOpacity=".75" strokeWidth="1.2" />
              <path d="M50 3 96 44 50 100 4 44Z" fill={k.a} stroke="white" strokeOpacity=".9" strokeWidth="1.4" />
              <path d="M50 3V100L96 44Z" fill={k.b} />
              <path d="M50 3V100M4 44Q50 26 96 44" stroke="white" strokeOpacity=".65" strokeWidth="1" />
              <path className="kite-tail" d="m50 99-12 15 13-3 13 10-4-18Z" fill={k.a} />
              <path d="m50 132-9 8 10 1 9 7-2-12Z" fill={k.b} />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}

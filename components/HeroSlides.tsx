"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/photos/bagh-e-jinnah.jpg", cap: "Bagh-e-Jinnah, Lahore" },
  { src: "/photos/rose-arbor.jpg", cap: "Rose arbour" },
  { src: "/photos/marigold-orange.jpg", cap: "Marigold season" },
  { src: "/photos/jilani-lake.jpg", cap: "Jilani Park lake, Lahore" },
];

export function HeroSlides() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-30">
        {slides.map((s, k) => (
          <Image key={s.src} src={s.src} alt="" fill priority={k === 0} sizes="100vw"
            className={`object-cover transition-opacity duration-[1400ms] ${k === i ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      <div className="absolute bottom-[11.5rem] right-4 z-10 hidden items-center gap-3 text-xs text-white sm:right-8 lg:flex">
        <span className="rounded-full bg-black/40 px-3 py-1 backdrop-blur">{slides[i].cap}</span>
        <div role="group" aria-label="Hero photo" className="flex items-center gap-1.5">
          {slides.map((s, k) => (
            <button key={s.src} type="button" aria-label={`Show photo ${k + 1}: ${s.cap}`} aria-current={k === i} onClick={() => setI(k)}
              className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-sun" : "w-2 bg-white/60 hover:bg-white"}`} />
          ))}
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className="ml-1 rounded-full bg-black/40 px-2 py-0.5 backdrop-blur">{paused ? "Play" : "Pause"}</button>
        </div>
      </div>
    </>
  );
}

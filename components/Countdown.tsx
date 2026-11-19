"use client";
import { useEffect, useState } from "react";
import { BASANT } from "@/lib/basant";

const target = new Date(BASANT.startISO).getTime();

export function Countdown({ dark = false }: { dark?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(t);
  }, []);
  const diff = now === null ? 0 : Math.max(0, target - now);
  const d = Math.floor(diff / 864e5), h = Math.floor((diff % 864e5) / 36e5), m = Math.floor((diff % 36e5) / 6e4);
  const cell = (v: number, l: string) => (
    <div className={`min-w-[5.5rem] rounded-xl px-4 py-3 text-center ${dark ? "bg-white/10" : "bg-mist"}`}>
      <div className="font-display text-4xl font-bold tabular-nums">{now === null ? "–" : String(v).padStart(2, "0")}</div>
      <div className="text-xs opacity-75">{l}</div>
    </div>
  );
  return (
    <div role="timer" aria-label="Time until Basant 2027" className="flex flex-wrap gap-3">
      {cell(d, "days")}{cell(h, "hours")}{cell(m, "minutes")}
    </div>
  );
}

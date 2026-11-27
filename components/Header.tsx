"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const mobileOnly = new Set(["/trees", "/careers"]);
const nav = [
  { href: "/about", label: "About" },
  { href: "/leadership", label: "Leadership" },
  { href: "/agencies", label: "Agencies" },
  { href: "/parks", label: "Parks" },
  { href: "/projects", label: "Projects" },
  { href: "/horse-cattle-show", label: "Horse & Cattle" },
  { href: "/trees", label: "Trees" },
  { href: "/services", label: "Services" },
  { href: "/careers", label: "Careers" },
  { href: "/tenders-notice", label: "Tenders Notice" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 shadow-[0_1px_0_var(--line)]">
      <div className="bg-paper/95 backdrop-blur">
        <div className="mx-auto flex min-h-[4.5rem] w-full max-w-[92rem] items-center justify-between gap-3 px-4 py-2 sm:gap-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3 min-[1420px]:shrink-0" aria-label="Punjab Horticulture Authority, home">
            <Image src="/img/pha-logo.png" alt="" width={48} height={51} className="h-10 w-auto shrink-0 sm:h-12" priority />
            <span className="leading-tight">
              <span className="block font-display text-base sm:text-[19px] font-semibold text-canopy">Punjab Horticulture Authority</span>
              <span className="hidden whitespace-nowrap text-xs text-muted 2xl:block">Transforming Punjab’s Landscapes</span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden min-w-0 flex-wrap items-center justify-end gap-x-0.5 gap-y-1 min-[1420px]:flex">
            {nav.filter((n) => !mobileOnly.has(n.href)).map((n) => {
              const active = path.startsWith(n.href);
              return (
                <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-2.5 py-2 text-[15px] font-medium whitespace-nowrap transition-colors hover:text-canopy ${active ? "text-canopy after:absolute after:inset-x-2.5 after:bottom-0 after:h-[3px] after:bg-sun" : "text-ink/75"}`}>
                  {n.label}
                </Link>
              );
            })}
            <Link href="/basant" className="ml-2 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-petal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6f2049]">
              <span aria-hidden className="h-2 w-2 rounded-full bg-sun" />Basant 2027
            </Link>
            <Link href="/services#complaints" className="ml-1 whitespace-nowrap rounded-full bg-canopy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-leaf">
              Report a problem
            </Link>
          </nav>
          <button type="button" className="shrink-0 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium min-[1420px]:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-paper min-[1420px]:hidden">
            <div className="wrap grid gap-1 py-3 sm:grid-cols-2">
              {[...nav, { href: "/basant", label: "Basant 2027" }].map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 font-medium hover:bg-mist">{n.label}</Link>
              ))}
              <Link href="/services#complaints" onClick={() => setOpen(false)} className="rounded-full bg-canopy px-3 py-3 text-center font-semibold text-white">Report a problem</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

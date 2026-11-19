import Image from "next/image";
import Link from "next/link";
import type { Status } from "@/lib/data";

export function PageHero({ title, lead, image = "/photos/jilani-park.jpg", children }: { title: string; lead: string; image?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-canopy-deep text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-canopy-deep/95 via-canopy-deep/80 to-canopy-deep/30" />
      <div className="wrap py-16 sm:py-24">
        <h1 className="max-w-3xl text-4xl leading-[1.08] sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{lead}</p>
        {children}
      </div>
      <div aria-hidden className="h-1.5 bg-gradient-to-r from-sun via-marigold to-petal" />
    </section>
  );
}

export function Section({ title, intro, children, id, tone = "paper" }: { title?: string; intro?: string; children: React.ReactNode; id?: string; tone?: "paper" | "mist" }) {
  return (
    <section id={id} className={`scroll-mt-28 py-16 sm:py-24 ${tone === "mist" ? "bg-mist" : ""}`}>
      <div className="wrap">
        {title && (
          <div className="max-w-2xl">
            <h2 className="text-3xl text-canopy sm:text-[2.6rem] sm:leading-[1.1]">{title}</h2>
            <div aria-hidden className="mt-4 h-1 w-14 rounded-full bg-sun" />
            {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
          </div>
        )}
        <div className={title ? "mt-12" : ""}>{children}</div>
      </div>
    </section>
  );
}

const statusStyle: Record<Status, string> = {
  Approved: "bg-leaf/10 text-leaf ring-leaf/30",
  Proposed: "bg-marigold/20 text-[#7a5500] ring-marigold/50",
  Press: "bg-ink/5 text-muted ring-ink/15",
};
const statusLabel: Record<Status, string> = { Approved: "Approved", Proposed: "Proposed", Press: "Reported" };

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusStyle[status]}`}>{statusLabel[status]}</span>;
}

export function ButtonLink({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "light" | "ghost" }) {
  const v = {
    primary: "bg-sun text-canopy-deep hover:bg-white",
    light: "bg-white text-canopy hover:bg-sand",
    ghost: "border border-white/50 text-white hover:bg-white/15",
  }[variant];
  return <Link href={href} className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-[15px] font-semibold transition-colors ${v}`}>{children}</Link>;
}

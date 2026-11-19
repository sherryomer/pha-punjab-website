import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-canopy-deep text-white/80">
      <div aria-hidden className="h-1.5 bg-gradient-to-r from-sun via-marigold to-petal" />
      <div className="wrap grid gap-10 py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <span className="rounded-2xl bg-white p-2"><Image src="/img/pha-logo.png" alt="PHA logo" width={56} height={60} className="h-14 w-auto" /></span>
            <span className="rounded-full bg-white p-1.5"><Image src="/img/punjab-crest.png" alt="Government of the Punjab" width={48} height={48} className="h-12 w-12" /></span>
          </div>
          <p className="mt-5 font-display text-xl font-semibold text-white">Punjab Horticulture Authority</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed">Established under the Punjab Horticulture Authority Act, 2025. Administered by the Housing, Urban Development &amp; Public Health Engineering Department, Government of the Punjab.</p>
        </div>
        <FooterCol title="About" links={[["Vision and mission", "/about"], ["Leadership", "/leadership"], ["Agencies", "/agencies"], ["Contact", "/contact"]]} />
        <FooterCol title="Our work" links={[["Projects", "/projects"], ["Basant 2027", "/basant"], ["Trees and plantation", "/trees"], ["Agency list and map (PDF)", "/Horticulture_Agencies_List_and_Map.pdf"]]} />
        <FooterCol title="Citizens" links={[["Report a problem", "/services#complaints"], ["Tree NOC", "/trees#noc"], ["Careers", "/careers"], ["Tenders", "/careers#tenders"]]} />
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 text-xs sm:flex-row sm:justify-between">
          <span>© 2026 Punjab Horticulture Authority, Government of the Punjab.</span>
          <span>Content as of 17 November 2026. Items marked Proposed are awaiting approval.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h2 className="font-display text-lg font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map(([l, h]) => (
          <li key={l}><Link href={h} className="hover:text-sun hover:underline">{l}</Link></li>
        ))}
      </ul>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";

const socialLinks = [
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@phapunjab",
    logo: <path d="M16.5 2h-3.4v13.8a3.1 3.1 0 1 1-3.1-3.1c.3 0 .6.04.9.13V9.4a6.5 6.5 0 1 0 5.6 6.4V8.9a8.1 8.1 0 0 0 4.7 1.5V7a4.7 4.7 0 0 1-4.7-5Z" />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/phapunjab?bqrl=MWJkMjlzMWZxdmRyMg==",
    logo: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1.2" /></>,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/19uLYFzY7G/",
    logo: <path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4a25 25 0 0 0-2.8-.2c-2.8 0-4.7 1.7-4.7 4.8v2.5H7V13h3.2v9H14Z" />,
  },
  {
    name: "X",
    href: "https://x.com/phapunjab",
    logo: <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l7.3-8.4L1.8 2h6.5l4.4 6.6L18.9 2Zm-1.1 18h1.7L7.3 4H5.5l12.3 16Z" />,
  },
];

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
          <nav aria-label="PHA social media" className="mt-5 flex flex-wrap gap-2">
            {socialLinks.map(({ name, href, logo }) => (
              <a key={name} href={href} aria-label={`PHA on ${name}`} title={name} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-sun hover:text-sun focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">{logo}</svg>
              </a>
            ))}
          </nav>
        </div>
        <FooterCol title="About" links={[["Vision and mission", "/about"], ["Leadership", "/leadership"], ["Agencies", "/agencies"], ["Contact", "/contact"], ["Ask PHA", "/ask-pha"]]} />
        <FooterCol title="Our work" links={[["Projects", "/projects"], ["Basant 2027", "/basant"], ["Trees and plantation", "/trees"], ["Agency list and map (PDF)", "/Horticulture_Agencies_List_and_Map.pdf"]]} />
        <FooterCol title="Citizens" links={[["Report a problem", "/services#complaints"], ["Tree NOC", "/trees#noc"], ["Careers", "/careers"], ["Tenders", "/careers#tenders"]]} />
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-5 text-xs">
          <span>© 2026 Punjab Horticulture Authority, Government of the Punjab.</span>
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

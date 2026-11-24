export type Phase = "established" | "2025" | "2026";

export type Agency = {
  name: string;
  slug: string;
  phase: Phase;
  acres?: number;
  note?: string;
};

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

const mk = (names: string[], phase: Phase, acres: Record<string, number> = {}): Agency[] =>
  names.map((name) => ({ name, slug: slug(name), phase, acres: acres[name] }));

export const agencies: Agency[] = [
  ...mk(
    ["Lahore", "Rawalpindi", "Faisalabad", "Multan", "Sahiwal", "Gujranwala", "Bahawalpur", "DG Khan", "Sialkot", "Sargodha"],
    "established",
    { Lahore: 3435, Rawalpindi: 965, Faisalabad: 852, Multan: 253, Sahiwal: 237 },
  ),
  ...mk(
    ["Murree", "Rahim Yar Khan", "Okara", "Khushab", "Khanewal", "Nankana Sahib", "Jhelum", "Muzaffargarh", "Sheikhupura", "Jhang", "Gujrat"],
    "2025",
  ),
  ...mk(
    ["Bahawalnagar", "Hafizabad", "Mandi Bahauddin", "Narowal", "Chakwal", "Attock", "Layyah", "Rajanpur", "Kasur", "Pakpattan", "Chiniot", "Toba Tek Singh", "Lodhran", "Vehari", "Mianwali", "Bhakkar", "Talagang", "Kot Addu", "Taunsa", "Wazirabad"],
    "2026",
    { Kasur: 96, Talagang: 2 },
  ),
];

export const phaseMeta: Record<Phase, { label: string; short: string; blurb: string }> = {
  established: { label: "Established agencies", short: "Established", blurb: "Former city authorities, now Horticulture Agencies under the 2025 Act." },
  "2025": { label: "Notified in 2025", short: "Notified 2025", blurb: "Agencies notified in 2025 under the Punjab Horticulture Authority Act." },
  "2026": { label: "Notified in 2026", short: "Notified 2026", blurb: "Approved by the Cabinet on 19 October 2026 and extended under section 1(3) of the Act." },
};

export const headlineStats = [
  { value: "41", label: "Horticulture Agencies, one in every district" },
  { value: "1,625", label: "Parks looked after" },
  { value: "2,596 km", label: "Green belts and dividers" },
  { value: "285", label: "Roundabouts and chowks" },
  { value: "7,968", label: "Acres of mapped green area" },
  { value: "3,973", label: "Machinery units being procured" },
  { value: "2,806", label: "Jobs to be advertised" },
  { value: "13,853", label: "Flower beds in Lahore this season, up 45.7%" },
];

export const leadership = {
  authority: {
    title: "Chairperson",
    name: "Maryam Nawaz Sharif",
    unit: "Chief Minister, Punjab",
    photo: "/leadership/maryam-nawaz-sharif-white.webp",
    body: "The Chairperson oversees the Authority, which sets policy for all 41 Agencies.",
  },
  dg: { title: "Director General", unit: "Head Office lead and Board Secretary", name: "Raja Mansoor Ahmad", photo: "/leadership/raja-mansoor-ahmad-white.webp" },
  adgs: [
    { title: "Additional Director General", unit: "Operations", name: "Nausheen Sarwar", photo: "/leadership/nausheen-sarwar-white.webp" },
    { title: "Additional Director General", unit: "Revenue", name: "Rameesha Javaid", photo: "/leadership/rameesha-javaid.webp" },
    { title: "Additional Director General", unit: "Planning & Development", name: "Khurram Bashir", photo: "/leadership/khurram-bashir-white.webp", photoBrightness: 1.5 },
  ],
  directors: [
    { title: "Director", unit: "Admin & Finance", name: "Hafiz Bilal Basra", photo: "/leadership/hafiz-bilal-basra-clean.webp", staff: ["Deputy Director, Finance", "Deputy Director, Admin", "Assistant Director, Audit", "Assistant Director, Accounts & Budget"] },
    { title: "Director", unit: "Horticulture", staff: ["Deputy Director, Horticulture", "Assistant Director, Horticulture", "Deputy Director, Resource & Marketing"] },
    { title: "Director", unit: "Headquarters", name: "Saadia Jamal", staff: ["PRO, Public Relations", "Law Officer", "Deputy Director, IT / Monitoring"] },
    { title: "Director", unit: "Planning & Development", name: "Hammad Yousaf", photo: "/leadership/hammad-yousaf.webp", staff: ["Deputy Director, P&D", "Assistant Director, Engineering", "Assistant Director, Architect / Landscape"] },
  ],
  support: { posts: 32, categories: 13 },
};

export const board = [
  { role: "Chairperson", who: "Chief Minister or her nominee" },
  { role: "Vice Chairperson", who: "Person nominated by the Chief Minister" },
  { role: "Member", who: "Chairperson of each Agency" },
  { role: "Member", who: "Chairman, Planning & Development Board" },
  { role: "Member", who: "Secretary, Finance Department" },
  { role: "Member", who: "Secretary, HUD&PHE Department" },
  { role: "Member", who: "Secretary, LG&CD Department" },
  { role: "Member", who: "Managing Director of each Agency" },
  { role: "Member", who: "Secretary, EPCC Department" },
  { role: "Members", who: "Four technical experts, at least one woman" },
  { role: "Member / Secretary", who: "Director General" },
];

export type Status = "Approved" | "Proposed" | "Press";
export type Stage = "Completed" | "In progress" | "Upcoming";

export type Project = {
  title: string;
  where: string;
  when: string;
  stage: Stage;
  status: Status;
  summary: string;
  cost?: string;
};

export const projects: Project[] = [
  // In progress
  { title: "20 new Horticulture Agencies", where: "Province-wide", when: "Operational by January 2027", stage: "In progress", status: "Approved", cost: "Rs 2,301 M seed money, 2026-27", summary: "The Act is extended to 20 more districts under section 1(3). Parks, assets and staff move across from Municipal Committees." },
  { title: "Machinery for all 41 Agencies", where: "Province-wide", when: "Contract target 3 Feb 2027", stage: "In progress", status: "Approved", cost: "Rs 3.282 bn", summary: "3,973 units in 43 categories, from tractors and bowsers to mowers and hand tools. NESPAK is running procurement." },
  { title: "Recruitment drive", where: "Head Office and Agencies", when: "Officers posted by 12 Jan 2027", stage: "In progress", status: "Approved", summary: "2,806 posts to be advertised on lump-sum packages: 806 for Head Office and the 11 earlier Agencies, 2,000 for the 20 newest." },
  { title: "PITB digital dashboard", where: "Province-wide", when: "Module 1 due", stage: "In progress", status: "Approved", summary: "Staff attendance, GPS- and photo-verified field work, park mapping and inventory in one place." },
  { title: "Flowering-tree roads", where: "All districts", when: "Planting under way, Oct 2026", stage: "In progress", status: "Approved", summary: "Each district picks its major roads. In Lahore: 500 Amaltas on Lake City Road, 1,155 Bougainvillea on Khayaban-e-Jinnah and 3,936 bamboo on Atta Bakhsh Road." },
  { title: "Upgrade of 314 Category-C parks", where: "Lahore", when: "Work about to start", stage: "In progress", status: "Approved", cost: "Rs 1,884 M", summary: "Benches, water supply, boundary walls, solar lighting, play equipment and an 8 ft walking track in every small park." },
  { title: "Bagh-e-Jinnah Rose Garden revival", where: "Lahore", when: "Under way since Nov 2025", stage: "In progress", status: "Press", summary: "35 more rose varieties are being added to the existing 165, taking the garden back to about 200." },
  { title: "Nehru Park and railway green belts", where: "Lahore", when: "Early completion ordered, Oct 2026", stage: "In progress", status: "Press", summary: "Restoring the historic Nehru Park in the Walled City and finishing green belts along the railway tracks." },
  // Upcoming
  { title: "Gol Bagh (Nasir Bagh) redevelopment", where: "Lahore", when: "Works 19 Apr to 15 Dec 2027", stage: "Upcoming", status: "Proposed", summary: "A 13-acre heritage park beside GC University: gateways, walkways, jogging track, lake and amphitheatre. 5,873 trees and shrubs are kept." },
  { title: "Akhara and cricket ground, Greater Iqbal Park", where: "Lahore", when: "Opening 15 Nov 2027", stage: "Upcoming", status: "Proposed", cost: "Rs 507.5 M for both", summary: "A Mughal-style wrestling building with mat and mud pits, a gym and pond, plus a floodlit cricket ground with pavilion." },
  { title: "A nursery in every district", where: "Province-wide", when: "Survey and BOQ next", stage: "Upcoming", status: "Proposed", cost: "Rs 7.65 M per model acre", summary: "Agencies grow their own trees, shrubs, palms and flowers and sell plants to the public at fair prices. A 50-acre central nursery serves divisional districts." },
  { title: "Machinery sheds", where: "Province-wide", when: "Board approval", stage: "Upcoming", status: "Proposed", cost: "Rs 25.306 M per 3-kanal shed", summary: "Standard sheds sized from 10 marla to 3 kanal; Lahore gets 12 across eight zones and four sites." },
  { title: "Model Neighbourhood Park", where: "21 cities", when: "Pilot sites next", stage: "Upcoming", status: "Proposed", cost: "About Rs 31 M each", summary: "One standard 36,000 sq ft design, about 65% green, with trees, irrigation, access and safety first." },
  { title: "200,000 Amaltas trees", where: "Lahore roads", when: "Proposed", stage: "Upcoming", status: "Proposed", cost: "Rs 315.9 M", summary: "The flagship plantation proposal: 7–9 ft trees in 18-inch pots along Lahore's roads." },
  { title: "Heritage tree register and GIS tree map", where: "Province-wide", when: "Under the 2026 regulations", stage: "Upcoming", status: "Approved", summary: "A public online register with GPS locations and photos, and a province-wide tree inventory." },
  { title: "Agencies at tehsil level", where: "Punjab", when: "CM direction, Oct 2026", stage: "Upcoming", status: "Proposed", summary: "The second phase, after the 41 district Agencies." },
  // Completed
  { title: "Bigger flower-bed programme", where: "Lahore, all zones", when: "Oct 2026", stage: "Completed", status: "Approved", summary: "Beds rose from 9,505 to 13,853 (+4,348) and seed use from 3.29 M to 4.74 M. Zone-VI gained most, with 910 more beds." },
  { title: "Marigold plantation", where: "Lahore", when: "Oct 2026", stage: "Completed", status: "Approved", summary: "Planted in three colours: yellow, red and orange." },
  { title: "Uniform and vehicle branding", where: "All districts", when: "Oct 2026", stage: "Completed", status: "Approved", summary: "Letters to every Deputy Commissioner on the PHA crest, reflective vests, sun hats and branded vehicles." },
  { title: "Food-court kiosks in parks", where: "Lahore", when: "2026", stage: "Completed", status: "Approved", summary: "Kiosks with the PHA crest and a glazed canopy. The CM has approved designs for PHA food courts province-wide." },
  { title: "Globe lights at Jati Umrah", where: "Lahore", when: "2026", stage: "Completed", status: "Approved", summary: "Globe lights installed in the park." },
  { title: "Monsoon plantation drive", where: "Jilani Park, Lahore", when: "Jul 2026", stage: "Completed", status: "Press", summary: "Launched with Al-Khidmat Foundation, with free home delivery of two indigenous plants to citizens." },
  { title: "Tree protection regulations in force", where: "Province-wide", when: "Mar 2026", stage: "Completed", status: "Approved", summary: "The Public Parks, Green Belts and Green Areas Protection & Regulated Emergency Transplantation Regulations, 2026." },
  { title: "Adopt-a-Park launched", where: "Lahore, then other cities", when: "Mar 2026", stage: "Completed", status: "Press", summary: "Individuals and organisations adopt a park and look after it." },
  { title: "Phased park restoration", where: "Karim Park, Goal Ground, Nehru Park, Wapda Ground", when: "Jan 2026", stage: "Completed", status: "Press", summary: "Lights, open gyms, walking tracks and floodlit pitches, with underground irrigation tanks finished first." },
  { title: "Free plant delivery", where: "Lahore", when: "Oct 2025", stage: "Completed", status: "Press", summary: "Saplings delivered free with one phone call, the first such service in PHA's history." },
  { title: "Chrysanthemum show", where: "Jilani Park, Lahore", when: "Every December", stage: "Completed", status: "Press", summary: "About 200 varieties grown in PHA nurseries over a year, shown for ten days with an evening light show." },
  { title: "Miyawaki urban forests", where: "Lahore", when: "2020–21", stage: "Completed", status: "Press", summary: "Dense native forests on small plots; 51 were under development in 2021, including Liberty Park." },
];

export const complaintTiers = [
  { hours: 6, items: ["Illegal or unauthorised events", "Public harassment"] },
  { hours: 12, items: ["Cutting of trees and plants", "Dangerous swings", "Security and safety"] },
  { hours: 24, items: ["Park timings", "Washrooms", "Cleanliness and waste"] },
  { hours: 48, items: ["Outdoor advertisement", "Water supply and irrigation", "Pests", "Parking", "Drainage and sewerage"] },
  { hours: 72, items: ["Green belts", "Overcharging and quality", "Staff", "Lighting and electricity", "Play areas", "Unauthorised commercial activity", "Stray animals"] },
  { hours: 120, items: ["Damage", "Gyms", "Benches and furniture", "Boundary and fencing", "Other"] },
  { hours: 168, items: ["Plant delivery", "Paths and walking tracks", "Tree upkeep", "Encroachment", "Access for persons with disabilities"] },
];

export const fundingHeads = [
  { head: "Machinery, 41 Agencies", m: 2597.95 },
  { head: "Official vehicles", m: 1070.0 },
  { head: "Branding and first-year operation and maintenance", m: 684.24 },
  { head: "52 machinery sheds", m: 1053.91 },
  { head: "Operations gap, 20 existing Agencies (not Lahore)", m: 1745.0 },
  { head: "Salary shortfall, 11 new Agencies", m: 80.0 },
  { head: "314 Category-C parks, Lahore", m: 1884.0 },
  { head: "Seed money, 20 new Agencies (2026-27)", m: 2301.0 },
];

export const milestones = [
  { date: "11 Nov 2026", text: "Gol Bagh and Greater Iqbal Park planning begins" },
  { date: "Dec 2026", text: "Chrysanthemum show, Jilani Park" },
  { date: "12 Jan 2027", text: "Officers posted to the new Agencies" },
  { date: "Jan 2027", text: "20 new Agencies operational" },
  { date: "3 Feb 2027", text: "Machinery contract target" },
  { date: "12–14 Mar 2027", text: "Basant in Lahore" },
  { date: "19 Apr 2027", text: "Gol Bagh works begin" },
  { date: "15 Nov 2027", text: "Akhara and cricket ground open" },
  { date: "15 Dec 2027", text: "Gol Bagh works complete" },
];

export const services = [
  { title: "Report a problem", href: "/services#complaints", text: "30 complaint categories, each with a resolution target in hours." },
  { title: "Tree NOC", href: "/trees#noc", text: "Apply for a No Objection Certificate for work near trees." },
  { title: "Adopt a park", href: "/services#adopt", text: "Individuals and organisations look after a park." },
  { title: "Sponsor a space", href: "/services#sponsor", text: "Brand a park, boulevard, chowk or festival venue." },
  { title: "Get plants", href: "/services#plants", text: "Free home delivery of saplings and plants from PHA nurseries." },
  { title: "Work with us", href: "/careers", text: "2,806 posts to be advertised across Head Office and Agencies." },
];

import raw from "./agencyStats.json";

export type AgencyStat = {
  parks: number; acres: number; active: number; dev: number; belts: number; km: number;
  fac: Record<string, number>; cats: Record<string, number>;
  topBelts: { n: string; a: string; c: string; km: number; s: string; r: string | null }[];
};

export const totals = raw.total;
export const formatStat = (value: number) => value.toLocaleString("en-PK", { maximumFractionDigits: 2 });

export const registeredParkStats = [
  { value: formatStat(totals.parks), label: "Registered parks" },
  { value: formatStat(totals.acres), label: "Acres of park green area" },
  { value: formatStat(totals.assets), label: "Registered park assets" },
  { value: `${totals.operationalPercent}%`, label: "Park assets operational" },
  { value: formatStat(totals.belts), label: "Registered green belts" },
  { value: `${formatStat(totals.km)} km`, label: "Recorded green-belt length" },
];
export const statsBySlug = raw.by as unknown as Record<string, AgencyStat>;
export const getStat = (slug: string): AgencyStat | undefined => statsBySlug[slug];

import raw from "./agencyStats.json";
import newAgencyStats from "./newAgencyStats.json";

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

type NewAgencyStat = (typeof newAgencyStats)[keyof typeof newAgencyStats];
const newStatsBySlug: Readonly<Partial<Record<string, NewAgencyStat>>> = newAgencyStats;
export const getNewAgencyStat = (slug: string) => newStatsBySlug[slug];

export const newAgencyTotals = Object.values(newAgencyStats).reduce((total, agency) => ({
  parks: total.parks + agency.parks,
  belts: total.belts + agency.belts,
  km: total.km + agency.km,
  roundabouts: total.roundabouts + agency.roundabouts,
  acres: total.acres + agency.acres,
  municipalStaff: total.municipalStaff + agency.municipalStaff,
}), { parks: 0, belts: 0, km: 0, roundabouts: 0, acres: 0, municipalStaff: 0 });

export const newAgencyCount = Object.keys(newAgencyStats).length;

export function newAgencyFigures(stats: NewAgencyStat) {
  return [
    { value: formatStat(stats.parks), label: "Parks" },
    { value: formatStat(stats.belts), label: "Green belts and dividers" },
    { value: `${formatStat(stats.km)} km`, label: "Green-belt and divider length" },
    { value: formatStat(stats.roundabouts), label: "Roundabouts and chowks" },
    { value: formatStat(stats.acres), label: "Acres of urban green area" },
    { value: formatStat(stats.municipalStaff), label: "Existing municipal operations staff" },
  ];
}

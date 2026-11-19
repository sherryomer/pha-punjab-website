import raw from "./agencyStats.json";

export type AgencyStat = {
  parks: number; acres: number; active: number; dev: number; belts: number; km: number;
  fac: Record<string, number>; cats: Record<string, number>;
  topBelts: { n: string; a: string; c: string; km: number; s: string; r: string | null }[];
};

export const totals = raw.total as { parks: number; acres: number; belts: number; km: number; agencies: number };
export const statsBySlug = raw.by as unknown as Record<string, AgencyStat>;
export const getStat = (slug: string): AgencyStat | undefined => statsBySlug[slug];

import { BOROUGHS } from "../data/boroughs.ts";
import { RECONSTITUTED_CITIES } from "../data/sources.ts";
import type { Borough, ChickenStatus, ReconstitutedCity } from "../data/types.ts";

export function normalizeText(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’\-–—/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export type MatchReason =
  | { kind: "name" }
  | { kind: "neighbourhood"; value: string }
  | { kind: "postal"; value: string };

export type BoroughMatch = {
  borough: Borough;
  reason: MatchReason;
  score: number;
};

export type StatusFilter = "all" | ChickenStatus;

export function findReconstitutedCity(query: string): ReconstitutedCity | null {
  const q = normalizeText(query);
  if (q.length < 2) return null;

  for (const city of RECONSTITUTED_CITIES) {
    const candidates = [city.name, ...city.aliases].map(normalizeText);
    if (candidates.some((c) => c === q || (q.length >= 3 && c.includes(q)))) {
      return city;
    }
  }
  return null;
}

export function searchBoroughs(
  query: string,
  statusFilter: StatusFilter = "all",
  boroughs: Borough[] = BOROUGHS,
): BoroughMatch[] {
  const pool =
    statusFilter === "all" ? boroughs : boroughs.filter((b) => b.status === statusFilter);

  const q = normalizeText(query);
  if (!q) {
    return pool.map((borough) => ({
      borough,
      reason: { kind: "name" },
      score: 0,
    }));
  }

  // Extract potential Canadian postal FSA (e.g. "h2s" or "h2s 1x1" -> "h2s")
  const compact = q.replace(/\s+/g, "");
  const fsaMatch = /^([a-z]\d[a-z])/.exec(compact);
  const fsa = fsaMatch ? fsaMatch[1].toUpperCase() : null;

  const matches: BoroughMatch[] = [];

  for (const borough of pool) {
    const nameNorm = normalizeText(borough.name);
    const shortNorm = borough.shortName ? normalizeText(borough.shortName) : "";
    const codeNorm = normalizeText(borough.code);

    if (nameNorm === q || shortNorm === q || codeNorm === q) {
      matches.push({ borough, reason: { kind: "name" }, score: 100 });
      continue;
    }

    if (nameNorm.startsWith(q) || (shortNorm && shortNorm.startsWith(q))) {
      matches.push({ borough, reason: { kind: "name" }, score: 90 });
      continue;
    }

    if (nameNorm.includes(q) || (shortNorm && shortNorm.includes(q))) {
      matches.push({ borough, reason: { kind: "name" }, score: 80 });
      continue;
    }

    const matchedNeighbourhood = borough.neighbourhoods.find((n) => {
      const norm = normalizeText(n);
      return norm === q || norm.includes(q) || (q.length >= 4 && q.includes(norm));
    });
    if (matchedNeighbourhood) {
      const exact = normalizeText(matchedNeighbourhood) === q;
      matches.push({
        borough,
        reason: { kind: "neighbourhood", value: matchedNeighbourhood },
        score: exact ? 85 : 70,
      });
      continue;
    }

    if (fsa && borough.postalPrefixes.includes(fsa)) {
      matches.push({
        borough,
        reason: { kind: "postal", value: fsa },
        score: 75,
      });
      continue;
    }

    const matchedPostalPrefix = borough.postalPrefixes.find((p) =>
      p.toLowerCase().startsWith(compact),
    );
    if (compact.length >= 2 && matchedPostalPrefix) {
      matches.push({
        borough,
        reason: { kind: "postal", value: matchedPostalPrefix },
        score: 60,
      });
    }
  }

  return matches.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.borough.name.localeCompare(b.borough.name, "fr-CA");
  });
}

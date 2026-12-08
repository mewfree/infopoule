import { describe, expect, it } from "vitest";
import { BOROUGH_SHAPES } from "../data/borough-paths.ts";
import { BOROUGHS } from "../data/boroughs.ts";
import { RECONSTITUTED_CITIES, REFERENCE_SOURCES } from "../data/sources.ts";
import { pathForRoute, routeFromPath } from "../i18n.ts";
import { findReconstitutedCity, normalizeText, searchBoroughs } from "./search.ts";

describe("borough dataset integrity", () => {
  it("contains all 19 boroughs of the City of Montréal with unique slugs and codes", () => {
    expect(BOROUGHS).toHaveLength(19);
    const slugs = new Set(BOROUGHS.map((b) => b.slug));
    const codes = new Set(BOROUGHS.map((b) => b.code));
    expect(slugs.size).toBe(19);
    expect(codes.size).toBe(19);
  });

  it("includes valid bilingual text and verified https sources for every borough", () => {
    for (const b of BOROUGHS) {
      expect(b.name.length).toBeGreaterThan(2);
      expect(b.summary.fr.length).toBeGreaterThan(20);
      expect(b.summary.en.length).toBeGreaterThan(20);
      expect(b.legalBasis.fr.length).toBeGreaterThan(5);
      expect(b.legalBasis.en.length).toBeGreaterThan(5);
      expect(b.rules.length).toBeGreaterThanOrEqual(3);
      expect(b.sources.length).toBeGreaterThanOrEqual(3);
      expect(b.roostersAllowed).toBe(false);
      expect(b.boroughUrl).toMatch(/^https:\/\/montreal\.ca\//);

      for (const s of b.sources) {
        expect(s.url).toMatch(/^https:\/\//);
        expect(s.title.fr.length).toBeGreaterThan(3);
        expect(s.title.en.length).toBeGreaterThan(3);
      }

      if (b.status === "allowed" || b.status === "pilot") {
        expect(b.hens).not.toBeNull();
        expect(b.hens!.min).toBeGreaterThanOrEqual(2);
        expect(b.hens!.max).toBeGreaterThanOrEqual(b.hens!.min);
        expect(b.registration).not.toBeNull();
        expect(b.placement).not.toBeNull();
      } else {
        expect(b.hens).toBeNull();
      }
    }
  });

  it("lists all 15 reconstituted municipalities and reference sources", () => {
    expect(RECONSTITUTED_CITIES).toHaveLength(15);
    expect(REFERENCE_SOURCES.length).toBeGreaterThanOrEqual(5);
  });

  it("includes SVG map geometry for every one of the 19 boroughs", () => {
    for (const b of BOROUGHS) {
      const shape = BOROUGH_SHAPES[b.slug];
      expect(shape).toBeDefined();
      expect(shape.d.length).toBeGreaterThan(20);
      expect(shape.cx).toBeGreaterThan(0);
      expect(shape.cy).toBeGreaterThan(0);
    }
  });
});

describe("routing and i18n paths", () => {
  it("parses French default and English routes including borough deep links", () => {
    expect(routeFromPath("/")).toEqual({ locale: "fr", boroughSlug: null });
    expect(routeFromPath("/en")).toEqual({ locale: "en", boroughSlug: null });
    expect(routeFromPath("/en/")).toEqual({ locale: "en", boroughSlug: null });
    expect(routeFromPath("/rosemont-la-petite-patrie")).toEqual({
      locale: "fr",
      boroughSlug: "rosemont-la-petite-patrie",
    });
    expect(routeFromPath("/en/le-plateau-mont-royal")).toEqual({
      locale: "en",
      boroughSlug: "le-plateau-mont-royal",
    });
    expect(routeFromPath("/unknown-slug")).toEqual({ locale: "fr", boroughSlug: null });
  });

  it("formats canonical paths cleanly", () => {
    expect(pathForRoute({ locale: "fr", boroughSlug: null })).toBe("/");
    expect(pathForRoute({ locale: "en", boroughSlug: null })).toBe("/en");
    expect(pathForRoute({ locale: "fr", boroughSlug: "verdun" })).toBe("/verdun");
    expect(pathForRoute({ locale: "en", boroughSlug: "verdun" })).toBe("/en/verdun");
  });
});

describe("borough and neighbourhood search", () => {
  it("normalizes diacritics and punctuation", () => {
    expect(normalizeText("Côte-des-Neiges–Notre-Dame-de-Grâce")).toBe(
      "cote des neiges notre dame de grace",
    );
  });

  it("matches neighbourhoods and aliases in FR and EN", () => {
    const mileEnd = searchBoroughs("Mile End");
    expect(mileEnd[0]?.borough.slug).toBe("le-plateau-mont-royal");
    expect(mileEnd[0]?.reason.kind).toBe("neighbourhood");

    const ndg = searchBoroughs("NDG");
    expect(ndg[0]?.borough.slug).toBe("cote-des-neiges-notre-dame-de-grace");

    const littleItaly = searchBoroughs("Little Italy");
    expect(littleItaly[0]?.borough.slug).toBe("rosemont-la-petite-patrie");

    const homa = searchBoroughs("Hochelaga");
    expect(homa[0]?.borough.slug).toBe("mercier-hochelaga-maisonneuve");
  });

  it("matches Canadian postal prefixes (FSA) and full postal codes", () => {
    const results = searchBoroughs("H2S 2B1");
    expect(results.some((r) => r.borough.slug === "rosemont-la-petite-patrie")).toBe(true);
    expect(results[0]?.reason.kind).toBe("postal");
  });

  it("filters by chicken status", () => {
    expect(searchBoroughs("", "allowed")).toHaveLength(1);
    expect(searchBoroughs("", "pilot")).toHaveLength(3);
    expect(searchBoroughs("", "prohibited")).toHaveLength(15);
  });

  it("detects reconstituted municipalities (villes liées)", () => {
    expect(findReconstitutedCity("Westmount")?.name).toBe("Westmount");
    expect(findReconstitutedCity("TMR")?.name).toBe("Mont-Royal");
    expect(findReconstitutedCity("Pointe Claire")?.name).toBe("Pointe-Claire");
    expect(findReconstitutedCity("Rosemont")).toBeNull();
  });
});

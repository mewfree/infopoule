import { describe, expect, it } from "vitest";
import { BOROUGH_SHAPES } from "../data/borough-paths.ts";
import { BOROUGHS } from "../data/boroughs.ts";
import { REFERENCE_SOURCES } from "../data/sources.ts";
import { pathForRoute, routeFromPath } from "../i18n.ts";
import { normalizeText, searchBoroughs } from "./search.ts";

describe("island of Montréal dataset integrity", () => {
  it("contains all 34 territories (19 boroughs + 15 independent cities) with unique slugs and codes", () => {
    expect(BOROUGHS).toHaveLength(34);
    expect(BOROUGHS.filter((b) => b.kind === "borough")).toHaveLength(19);
    expect(BOROUGHS.filter((b) => b.kind === "city")).toHaveLength(15);

    const slugs = new Set(BOROUGHS.map((b) => b.slug));
    const codes = new Set(BOROUGHS.map((b) => b.code));
    expect(slugs.size).toBe(34);
    expect(codes.size).toBe(34);
  });

  it("includes valid bilingual text and verified https sources for every territory", () => {
    for (const b of BOROUGHS) {
      expect(b.name.length).toBeGreaterThan(2);
      expect(b.summary.fr.length).toBeGreaterThan(20);
      expect(b.summary.en.length).toBeGreaterThan(20);
      expect(b.legalBasis.fr.length).toBeGreaterThan(5);
      expect(b.legalBasis.en.length).toBeGreaterThan(5);
      expect(b.rules.length).toBeGreaterThanOrEqual(2);
      expect(b.sources.length).toBeGreaterThanOrEqual(1);
      expect(b.roostersAllowed).toBe(false);
      expect(b.boroughUrl).toMatch(/^https:\/\//);

      for (const s of b.sources) {
        expect(s.url).toMatch(/^https:\/\//);
        expect(s.title.fr.length).toBeGreaterThan(3);
        expect(s.title.en.length).toBeGreaterThan(3);
      }

      if (b.status !== "prohibited") {
        expect(b.hens).not.toBeNull();
        expect(b.hens!.min).toBeGreaterThanOrEqual(1);
        expect(b.hens!.max).toBeGreaterThanOrEqual(b.hens!.min);
        expect(b.registration).not.toBeNull();
        expect(b.placement).not.toBeNull();
      } else {
        expect(b.hens).toBeNull();
      }
    }
  });

  it("includes SVG map geometry for every one of the 34 territories", () => {
    for (const b of BOROUGHS) {
      const shape = BOROUGH_SHAPES[b.slug];
      expect(shape).toBeDefined();
      expect(shape.d.length).toBeGreaterThan(20);
      expect(shape.cx).toBeGreaterThan(0);
      expect(shape.cy).toBeGreaterThan(0);
    }
    expect(REFERENCE_SOURCES.length).toBeGreaterThanOrEqual(6);
  });
});

describe("routing and i18n paths", () => {
  it("parses French default and English routes for both boroughs and independent cities", () => {
    expect(routeFromPath("/")).toEqual({ locale: "fr", boroughSlug: null });
    expect(routeFromPath("/en")).toEqual({ locale: "en", boroughSlug: null });
    expect(routeFromPath("/rosemont-la-petite-patrie")).toEqual({
      locale: "fr",
      boroughSlug: "rosemont-la-petite-patrie",
    });
    expect(routeFromPath("/en/westmount")).toEqual({
      locale: "en",
      boroughSlug: "westmount",
    });
    expect(routeFromPath("/senneville")).toEqual({
      locale: "fr",
      boroughSlug: "senneville",
    });
    expect(routeFromPath("/unknown-slug")).toEqual({ locale: "fr", boroughSlug: null });
  });

  it("formats canonical paths cleanly", () => {
    expect(pathForRoute({ locale: "fr", boroughSlug: null })).toBe("/");
    expect(pathForRoute({ locale: "en", boroughSlug: null })).toBe("/en");
    expect(pathForRoute({ locale: "fr", boroughSlug: "montreal-est" })).toBe("/montreal-est");
    expect(pathForRoute({ locale: "en", boroughSlug: "verdun" })).toBe("/en/verdun");
  });
});

describe("territory and neighbourhood search", () => {
  it("normalizes diacritics and punctuation", () => {
    expect(normalizeText("Côte-des-Neiges–Notre-Dame-de-Grâce")).toBe(
      "cote des neiges notre dame de grace",
    );
  });

  it("matches neighbourhoods, aliases, and independent cities in FR and EN", () => {
    expect(searchBoroughs("Mile End")[0]?.borough.slug).toBe("le-plateau-mont-royal");
    expect(searchBoroughs("NDG")[0]?.borough.slug).toBe("cote-des-neiges-notre-dame-de-grace");
    expect(searchBoroughs("Little Italy")[0]?.borough.slug).toBe("rosemont-la-petite-patrie");
    expect(searchBoroughs("Westmount")[0]?.borough.slug).toBe("westmount");
    expect(searchBoroughs("TMR")[0]?.borough.slug).toBe("mont-royal");
    expect(searchBoroughs("DDO")[0]?.borough.slug).toBe("dollard-des-ormeaux");
    expect(searchBoroughs("Senneville")[0]?.borough.slug).toBe("senneville");
    expect(searchBoroughs("Montréal-Est")[0]?.borough.slug).toBe("montreal-est");
  });

  it("matches Canadian postal prefixes (FSA) and full postal codes", () => {
    const results = searchBoroughs("H2S 2B1");
    expect(results.some((r) => r.borough.slug === "rosemont-la-petite-patrie")).toBe(true);
    expect(results[0]?.reason.kind).toBe("postal");
  });

  it("filters accurately by status across all 34 territories", () => {
    expect(searchBoroughs("", "allowed")).toHaveLength(2);
    expect(searchBoroughs("", "pilot")).toHaveLength(3);
    expect(searchBoroughs("", "restricted")).toHaveLength(1);
    expect(searchBoroughs("", "prohibited")).toHaveLength(28);
  });
});

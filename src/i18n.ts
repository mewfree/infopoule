import { BOROUGHS } from "./data/boroughs.ts";
import type { ChickenStatus, Locale, TerritoryKind } from "./data/types.ts";

export type Route = {
  locale: Locale;
  boroughSlug: string | null;
};

const VALID_SLUGS = new Set(BOROUGHS.map((b) => b.slug));

export function routeFromPath(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return { locale: "fr", boroughSlug: null };
  if (clean === "/en") return { locale: "en", boroughSlug: null };

  const parts = clean.split("/").filter(Boolean);
  if (parts[0] === "en") {
    const slug = parts[1] && VALID_SLUGS.has(parts[1]) ? parts[1] : null;
    return { locale: "en", boroughSlug: slug };
  }

  const slug = parts[0] && VALID_SLUGS.has(parts[0]) ? parts[0] : null;
  return { locale: "fr", boroughSlug: slug };
}

export function pathForRoute(route: Route): string {
  const prefix = route.locale === "en" ? "/en" : "";
  if (!route.boroughSlug) return prefix || "/";
  return `${prefix}/${route.boroughSlug}`;
}

export type Dict = {
  title: string;
  pageTitle: string;
  pageDescription: string;
  boroughPageTitle: (name: string) => string;
  themeLight: string;
  themeDark: string;
  langSwitchLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  verifiedPrefix: string;
  kindLabel: Record<TerritoryKind, string>;
  kindFull: Record<TerritoryKind, string>;
  search: {
    label: string;
    placeholder: string;
    clear: string;
    allFilter: string;
    noResultsTitle: string;
    noResultsBody: string;
    matchedViaNeighbourhood: (n: string) => string;
    matchedViaPostal: (code: string) => string;
  };
  statusLabel: Record<ChickenStatus, string>;
  groups: {
    permittedHeading: string;
    prohibitedHeading: string;
    resultsHeading: (count: number) => string;
  };
  table: {
    territory: string;
    hensRange: (min: number, max: number) => string;
    none: string;
  };
  detail: {
    close: string;
    copyLink: string;
    copied: string;
    hensLabel: string;
    roostersLabel: string;
    roostersNo: string;
    legalBasisLabel: string;
    registrationLabel: string;
    placementLabel: string;
    dimensionsLabel: string;
    coopCapLabel: string;
    coopCapValue: (n: number) => string;
    coopCapNone: string;
    rulesHeading: string;
    sourcesHeading: string;
    updatedPrefix: string;
  };
  framework: {
    kicker: string;
    title: string;
    body1: string;
    body2: string;
    body3: string;
    sourcesHeading: string;
  };
  footer: {
    aboutTitle: string;
    aboutBody: string;
    verifyReminder: string;
    legalTitle: string;
    sourcesLink: string;
    sourcesUrl: string;
    sourcesText: string;
    notOfficial: string;
  };
};

const FR: Dict = {
  title: "info-poule",
  pageTitle: "info-poule · Poules à Montréal",
  pageDescription:
    "Pouvez-vous avoir des poules à Montréal? Règlements, projets pilotes et sources officielles pour les 19 arrondissements et 15 villes liées de l’île.",
  boroughPageTitle: (name) => `${name} · info-poule`,
  themeLight: "Passer au thème clair",
  themeDark: "Passer au thème sombre",
  langSwitchLabel: "Langue",
  heroTitle: "Pouvez-vous avoir des poules à Montréal?",
  heroSubtitle:
    "6 territoires sur 34 sur l’île de Montréal l’autorisent (4 arrondissements et 2 villes liées), aucun coq nulle part.",
  verifiedPrefix: "Vérifié le",
  kindLabel: {
    borough: "Arrondissement",
    city: "Ville liée",
  },
  kindFull: {
    borough: "Arrondissement · Ville de Montréal",
    city: "Ville liée · Île de Montréal",
  },
  search: {
    label: "Rechercher un arrondissement, une ville liée, un quartier ou un code postal",
    placeholder: "Quartier, arrondissement, ville ou code postal…",
    clear: "Effacer",
    allFilter: "Tous",
    noResultsTitle: "Aucun territoire trouvé",
    noResultsBody:
      "Essayez un arrondissement de Montréal, une ville liée (ex. Westmount, Pointe-Claire, Senneville, Montréal-Est), un quartier ou les 3 premiers caractères du code postal.",
    matchedViaNeighbourhood: (n) => `Quartier : ${n}`,
    matchedViaPostal: (code) => `Secteur postal : ${code}`,
  },
  statusLabel: {
    allowed: "Autorisé",
    pilot: "Projet pilote",
    restricted: "Zone restreinte",
    prohibited: "Interdit",
  },
  groups: {
    permittedHeading: "Autorisés, projets pilotes ou zone restreinte",
    prohibitedHeading: "Interdits",
    resultsHeading: (count) =>
      count === 1 ? "1 territoire correspondant" : `${count} territoires correspondants`,
  },
  table: {
    territory: "Arrondissements et villes liées",
    hensRange: (min, max) => (min <= 1 ? `Max. ${max}` : `${min} à ${max}`),
    none: "—",
  },
  detail: {
    close: "Fermer la fiche",
    copyLink: "Copier le lien",
    copied: "Lien copié",
    hensLabel: "Nombre de poules",
    roostersLabel: "Coqs",
    roostersNo: "Strictement interdits",
    legalBasisLabel: "Base réglementaire",
    registrationLabel: "Inscription / permis",
    placementLabel: "Emplacement et marges",
    dimensionsLabel: "Poulailler et dimensions",
    coopCapLabel: "Quota municipal",
    coopCapValue: (n) => `${n} poulaillers max.`,
    coopCapNone: "Aucun plafond indiqué",
    rulesHeading: "Principales règles",
    sourcesHeading: "Sources officielles",
    updatedPrefix: "m. à j.",
  },
  framework: {
    kicker: "Cadre légal",
    title: "Comment fonctionne la réglementation sur l’île de Montréal",
    body1:
      "Dans les 19 arrondissements de la Ville de Montréal, le Règlement sur l’encadrement des animaux domestiques (21-012) interdit par défaut tous les galliformes (poules, cailles, dindons, paons, faisans).",
    body2:
      "En vertu de l’article 66 de ce règlement, le comité exécutif peut adopter des ordonnances à la demande d’un conseil d’arrondissement pour autoriser les poules — de façon permanente (Rosemont–La Petite-Patrie) ou par projet pilote (Ahuntsic-Cartierville, MHM, RDP–PAT).",
    body3:
      "Les 15 villes liées de l’île ne sont pas régies par le règlement 21-012 et adoptent leurs propres règlements de zonage et de contrôle animalier : seules Montréal-Est (permis de 25 $, max. 4 poules) et Senneville (zone rurale RR-02 seulement, max. 3 poules) les autorisent.",
    sourcesHeading: "Sources de référence",
  },
  footer: {
    aboutTitle: "À propos",
    aboutBody:
      "info-poule est un répertoire statique et indépendant recensant la réglementation sur les poules dans les 19 arrondissements et les 15 villes liées de l’île de Montréal.",
    verifyReminder:
      "Les règlements et projets pilotes évoluent : validez toujours votre admissibilité auprès du 311 ou de votre hôtel de ville avant d’aménager un poulailler.",
    legalTitle: "Sources et avis",
    sourcesLink: "Ville de Montréal — Lapins, poules et cochons",
    sourcesUrl: "https://montreal.ca/sujets/lapins-poules-et-cochons",
    sourcesText:
      "Données compilées à partir des pages et règlements publics de la Ville de Montréal et des 15 villes liées.",
    notOfficial:
      "Outil de consultation citoyen non officiel, sans affiliation avec la Ville de Montréal ni aucune municipalité de l’agglomération.",
  },
};

const EN: Dict = {
  title: "info-poule",
  pageTitle: "info-poule · Chickens in Montréal",
  pageDescription:
    "Can you keep chickens in Montréal? Rules, pilot projects, and official sources for all 19 boroughs and 15 independent cities on the Island of Montréal.",
  boroughPageTitle: (name) => `${name} · info-poule`,
  themeLight: "Switch to light theme",
  themeDark: "Switch to dark theme",
  langSwitchLabel: "Language",
  heroTitle: "Can you keep chickens in Montréal?",
  heroSubtitle:
    "6 of 34 territories on the Island of Montréal allow hens (4 boroughs and 2 independent cities), zero roosters anywhere.",
  verifiedPrefix: "Verified",
  kindLabel: {
    borough: "Borough",
    city: "Independent city",
  },
  kindFull: {
    borough: "Borough · City of Montréal",
    city: "Independent city · Island of Montréal",
  },
  search: {
    label: "Search a borough, independent city, neighbourhood, or postal code",
    placeholder: "Neighbourhood, borough, city, or postal code…",
    clear: "Clear",
    allFilter: "All",
    noResultsTitle: "No matching territory",
    noResultsBody:
      "Try a Montréal borough, an on-island city (e.g. Westmount, Pointe-Claire, Senneville, Montréal-Est), a neighbourhood, or the first 3 characters of your postal code.",
    matchedViaNeighbourhood: (n) => `Neighbourhood: ${n}`,
    matchedViaPostal: (code) => `Postal prefix: ${code}`,
  },
  statusLabel: {
    allowed: "Allowed",
    pilot: "Pilot project",
    restricted: "Restricted zone",
    prohibited: "Prohibited",
  },
  groups: {
    permittedHeading: "Allowed, pilot projects, or restricted zone",
    prohibitedHeading: "Prohibited",
    resultsHeading: (count) =>
      count === 1 ? "1 matching territory" : `${count} matching territories`,
  },
  table: {
    territory: "Boroughs and independent cities",
    hensRange: (min, max) => (min <= 1 ? `Max. ${max}` : `${min} to ${max}`),
    none: "—",
  },
  detail: {
    close: "Close details",
    copyLink: "Copy link",
    copied: "Link copied",
    hensLabel: "Number of hens",
    roostersLabel: "Roosters",
    roostersNo: "Strictly prohibited",
    legalBasisLabel: "Legal basis",
    registrationLabel: "Registration / permit",
    placementLabel: "Placement & setbacks",
    dimensionsLabel: "Coop & dimensions",
    coopCapLabel: "Municipal cap",
    coopCapValue: (n) => `Max. ${n} coops`,
    coopCapNone: "No city-wide cap stated",
    rulesHeading: "Key requirements",
    sourcesHeading: "Official sources",
    updatedPrefix: "updated",
  },
  framework: {
    kicker: "Legal framework",
    title: "How chicken rules work on the Island of Montréal",
    body1:
      "Across the 19 boroughs of the City of Montréal, the By-law concerning domestic animals (21-012) bans all galliformes (chickens, quail, turkeys, peacocks, pheasants) by default.",
    body2:
      "Under section 66, the Executive Committee may enact borough-specific ordinances at a borough council’s request — permanently (Rosemont–La Petite-Patrie) or via pilot projects (Ahuntsic-Cartierville, MHM, RDP–PAT).",
    body3:
      "The 15 independent (reconstituted) cities on the island are not governed by By-law 21-012 and enforce their own animal and zoning by-laws: only Montréal-Est ($25 permit, max. 4 hens) and Senneville (rural zone RR-02 only, max. 3 hens) allow them.",
    sourcesHeading: "Reference sources",
  },
  footer: {
    aboutTitle: "About",
    aboutBody:
      "info-poule is an independent static reference tracking laying-hen regulations across all 19 boroughs and 15 independent cities on the Island of Montréal.",
    verifyReminder:
      "By-laws and pilot projects change over time: always confirm eligibility with 311 or your city hall before building a coop.",
    legalTitle: "Sources & disclaimer",
    sourcesLink: "City of Montréal — Rabbits, pigs and chickens",
    sourcesUrl: "https://montreal.ca/en/topics/rabbits-pigs-and-chickens",
    sourcesText:
      "Compiled from public City of Montréal pages and the official by-laws of the 15 independent municipalities.",
    notOfficial:
      "Unofficial citizen reference tool, not affiliated with the City of Montréal or any on-island municipality.",
  },
};

export function getDict(locale: Locale): Dict {
  return locale === "en" ? EN : FR;
}

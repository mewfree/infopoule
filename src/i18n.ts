import { BOROUGHS } from "./data/boroughs.ts";
import type { ChickenStatus, Locale } from "./data/types.ts";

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
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  verifiedPrefix: string;
  stats: {
    allowedLabel: string;
    allowedSub: string;
    prohibitedLabel: string;
    prohibitedSub: string;
    hensLabel: string;
    hensSub: string;
    roostersLabel: string;
    roostersSub: string;
  };
  search: {
    label: string;
    placeholder: string;
    clear: string;
    quickPicksLabel: string;
    allFilter: string;
    noResultsTitle: string;
    noResultsBody: string;
    reconstitutedTitle: (city: string) => string;
    reconstitutedBody: (city: string) => string;
    matchedViaNeighbourhood: (n: string) => string;
    matchedViaPostal: (code: string) => string;
  };
  statusLabel: Record<ChickenStatus, string>;
  verdict: Record<ChickenStatus, string>;
  groups: {
    permittedHeading: string;
    prohibitedHeading: string;
    resultsHeading: (count: number) => string;
  };
  table: {
    borough: string;
    status: string;
    hens: string;
    basis: string;
    hensRange: (min: number, max: number) => string;
    none: string;
    details: string;
  };
  detail: {
    close: string;
    copyLink: string;
    copied: string;
    specsHeading: string;
    hensLabel: string;
    roostersLabel: string;
    roostersNo: string;
    legalBasisLabel: string;
    effectiveLabel: string;
    registrationLabel: string;
    placementLabel: string;
    dimensionsLabel: string;
    coopCapLabel: string;
    coopCapValue: (n: number) => string;
    coopCapNone: string;
    rulesHeading: string;
    neighbourhoodsLabel: string;
    sourcesHeading: string;
    updatedPrefix: string;
    officialPortal: string;
  };
  framework: {
    kicker: string;
    title: string;
    body1: string;
    body2: string;
    reconstitutedHeading: string;
    reconstitutedIntro: string;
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
  pageTitle: "info-poule · Poules urbaines par arrondissement à Montréal",
  pageDescription:
    "Pouvez-vous avoir des poules dans votre cour à Montréal ? Règlements, projets pilotes et sources officielles pour les 19 arrondissements.",
  boroughPageTitle: (name) => `${name} · Poules urbaines | info-poule`,
  themeLight: "Passer au thème clair",
  themeDark: "Passer au thème sombre",
  langSwitchLabel: "Langue",
  heroKicker: "Montréal · Règlement 21-012",
  heroTitle: "Pouvez-vous avoir des poules dans votre cour à Montréal ?",
  heroLead:
    "À Montréal, la garde de poules pondeuses est interdite par défaut — seuls certains arrondissements l’autorisent par ordonnance municipale.",
  verifiedPrefix: "Données vérifiées le",
  stats: {
    allowedLabel: "Arrondissements ouverts",
    allowedSub: "1 permanent · 3 projets pilotes",
    prohibitedLabel: "Arrondissements interdits",
    prohibitedSub: "Sans ordonnance active",
    hensLabel: "Poules permises",
    hensSub: "Minimum 2 partout où c’est permis",
    roostersLabel: "Coq autorisé",
    roostersSub: "Interdit sur tout le territoire",
  },
  search: {
    label: "Rechercher un arrondissement, un quartier ou un code postal",
    placeholder: "Arrondissement, quartier ou code postal (ex. Rosemont, Mile End, NDG, H2S)…",
    clear: "Effacer",
    quickPicksLabel: "Exemples :",
    allFilter: "Tous",
    noResultsTitle: "Aucun arrondissement trouvé",
    noResultsBody:
      "Essayez le nom d’un des 19 arrondissements de la Ville de Montréal, un quartier (ex. Hochelaga, Villeray, Griffintown) ou les 3 premiers caractères du code postal.",
    reconstitutedTitle: (city) => `${city} est une ville liée (hors Ville de Montréal)`,
    reconstitutedBody: (city) =>
      `${city} fait partie de l’agglomération de Montréal mais n’est pas l’un des 19 arrondissements de la Ville de Montréal. Le règlement 21-012 ne s’y applique pas : vérifiez directement le règlement animalier de la municipalité de ${city}.`,
    matchedViaNeighbourhood: (n) => `Quartier : ${n}`,
    matchedViaPostal: (code) => `Secteur postal : ${code}`,
  },
  statusLabel: {
    allowed: "Autorisé",
    pilot: "Projet pilote",
    prohibited: "Interdit",
  },
  verdict: {
    allowed: "Oui",
    pilot: "Oui, projet pilote",
    prohibited: "Non",
  },
  groups: {
    permittedHeading: "Autorisés ou projets pilotes",
    prohibitedHeading: "Interdits",
    resultsHeading: (count) =>
      count === 1 ? "1 arrondissement correspondant" : `${count} arrondissements correspondants`,
  },
  table: {
    borough: "Arrondissement",
    status: "Statut",
    hens: "Poules",
    basis: "Encadrement",
    hensRange: (min, max) => `${min} à ${max}`,
    none: "—",
    details: "Voir les règles",
  },
  detail: {
    close: "Fermer la fiche",
    copyLink: "Copier le lien",
    copied: "Lien copié",
    specsHeading: "En bref",
    hensLabel: "Nombre de poules",
    roostersLabel: "Coqs",
    roostersNo: "Strictement interdits",
    legalBasisLabel: "Base réglementaire",
    effectiveLabel: "En vigueur depuis",
    registrationLabel: "Inscription / permis",
    placementLabel: "Emplacement et marges",
    dimensionsLabel: "Poulailler et dimensions",
    coopCapLabel: "Quota d’arrondissement",
    coopCapValue: (n) => `${n} poulaillers max.`,
    coopCapNone: "Aucun plafond indiqué",
    rulesHeading: "Principales règles",
    neighbourhoodsLabel: "Quartiers inclus",
    sourcesHeading: "Sources officielles",
    updatedPrefix: "m. à j.",
    officialPortal: "Page de l’arrondissement sur montreal.ca",
  },
  framework: {
    kicker: "Cadre légal",
    title: "Comment fonctionne la réglementation à Montréal",
    body1:
      "Le Règlement sur l’encadrement des animaux domestiques (21-012) s’applique aux 19 arrondissements de la Ville de Montréal et interdit de base tous les galliformes (poules, cailles, dindons, paons, faisans).",
    body2:
      "En vertu de l’article 66 de ce règlement, le comité exécutif peut toutefois édicter des ordonnances à la demande d’un conseil d’arrondissement pour autoriser la garde de poules pondeuses — soit de façon permanente, soit par projet pilote.",
    reconstitutedHeading: "Et les 15 villes liées de l’île ?",
    reconstitutedIntro:
      "Les municipalités reconstituées de l’agglomération ne sont pas régies par le règlement 21-012 et adoptent leurs propres règlements :",
    sourcesHeading: "Sources de référence",
  },
  footer: {
    aboutTitle: "À propos",
    aboutBody:
      "info-poule est un répertoire indépendant et statique recensant l’état de la réglementation sur les poules urbaines dans les 19 arrondissements de la Ville de Montréal.",
    verifyReminder:
      "Les projets pilotes et ordonnances évoluent : validez toujours votre admissibilité auprès du 311 ou de votre bureau d’arrondissement avant de construire un poulailler.",
    legalTitle: "Sources et avis",
    sourcesLink: "Ville de Montréal — Lapins, poules et cochons",
    sourcesUrl: "https://montreal.ca/sujets/lapins-poules-et-cochons",
    sourcesText: "Données compilées à partir des pages et ordonnances publiques de montreal.ca.",
    notOfficial:
      "Outil de consultation citoyen non officiel, sans affiliation avec la Ville de Montréal ni le MAPAQ.",
  },
};

const EN: Dict = {
  title: "info-poule",
  pageTitle: "info-poule · Backyard chickens by Montréal borough",
  pageDescription:
    "Can you keep backyard chickens in Montréal? Rules, pilot projects, and official sources for all 19 boroughs.",
  boroughPageTitle: (name) => `${name} · Backyard chickens | info-poule`,
  themeLight: "Switch to light theme",
  themeDark: "Switch to dark theme",
  langSwitchLabel: "Language",
  heroKicker: "Montréal · By-law 21-012",
  heroTitle: "Can you keep backyard chickens in Montréal?",
  heroLead:
    "Keeping laying hens is prohibited by default across Montréal — only a handful of boroughs allow them through specific municipal ordinances.",
  verifiedPrefix: "Data verified",
  stats: {
    allowedLabel: "Boroughs allowing hens",
    allowedSub: "1 permanent · 3 pilot projects",
    prohibitedLabel: "Boroughs prohibiting hens",
    prohibitedSub: "No active ordinance",
    hensLabel: "Hens permitted",
    hensSub: "Minimum 2 wherever allowed",
    roostersLabel: "Roosters allowed",
    roostersSub: "Prohibited city-wide",
  },
  search: {
    label: "Search a borough, neighbourhood, or postal code",
    placeholder: "Borough, neighbourhood, or postal code (e.g. Rosemont, Mile End, NDG, H2S)…",
    clear: "Clear",
    quickPicksLabel: "Try:",
    allFilter: "All",
    noResultsTitle: "No matching borough",
    noResultsBody:
      "Try one of the 19 City of Montréal boroughs, a neighbourhood (e.g. Hochelaga, Villeray, Griffintown), or the first 3 characters of your postal code.",
    reconstitutedTitle: (city) => `${city} is a reconstituted municipality (outside the City of Montréal)`,
    reconstitutedBody: (city) =>
      `${city} is on the Island of Montréal but is not one of the 19 boroughs of the City of Montréal. By-law 21-012 does not apply there — check ${city}’s own municipal animal by-laws directly.`,
    matchedViaNeighbourhood: (n) => `Neighbourhood: ${n}`,
    matchedViaPostal: (code) => `Postal prefix: ${code}`,
  },
  statusLabel: {
    allowed: "Allowed",
    pilot: "Pilot project",
    prohibited: "Prohibited",
  },
  verdict: {
    allowed: "Yes",
    pilot: "Yes, pilot project",
    prohibited: "No",
  },
  groups: {
    permittedHeading: "Allowed or pilot projects",
    prohibitedHeading: "Prohibited",
    resultsHeading: (count) =>
      count === 1 ? "1 matching borough" : `${count} matching boroughs`,
  },
  table: {
    borough: "Borough",
    status: "Status",
    hens: "Hens",
    basis: "Legal basis",
    hensRange: (min, max) => `${min} to ${max}`,
    none: "—",
    details: "View rules",
  },
  detail: {
    close: "Close details",
    copyLink: "Copy link",
    copied: "Link copied",
    specsHeading: "At a glance",
    hensLabel: "Number of hens",
    roostersLabel: "Roosters",
    roostersNo: "Strictly prohibited",
    legalBasisLabel: "Legal basis",
    effectiveLabel: "In force since",
    registrationLabel: "Registration / permit",
    placementLabel: "Placement & setbacks",
    dimensionsLabel: "Coop & dimensions",
    coopCapLabel: "Borough cap",
    coopCapValue: (n) => `Max. ${n} coops`,
    coopCapNone: "No borough-wide cap stated",
    rulesHeading: "Key requirements",
    neighbourhoodsLabel: "Neighbourhoods covered",
    sourcesHeading: "Official sources",
    updatedPrefix: "updated",
    officialPortal: "Borough page on montreal.ca",
  },
  framework: {
    kicker: "Legal framework",
    title: "How backyard chicken rules work in Montréal",
    body1:
      "The By-law concerning domestic animals (21-012) applies across all 19 boroughs of the City of Montréal and bans all galliformes (chickens, quail, turkeys, peacocks, pheasants) by default.",
    body2:
      "Under section 66 of that by-law, the Executive Committee may enact borough-specific ordinances at a borough council’s request to allow laying hens — either permanently or through a pilot project.",
    reconstitutedHeading: "What about the 15 on-island independent cities?",
    reconstitutedIntro:
      "Reconstituted municipalities (villes liées) on the Island of Montréal are not governed by By-law 21-012 and set their own rules:",
    sourcesHeading: "Reference sources",
  },
  footer: {
    aboutTitle: "About",
    aboutBody:
      "info-poule is an independent static reference tracking backyard laying-hen regulations across all 19 boroughs of the City of Montréal.",
    verifyReminder:
      "Pilot projects and ordinances change over time: always confirm eligibility with 311 or your borough office before building a coop.",
    legalTitle: "Sources & disclaimer",
    sourcesLink: "City of Montréal — Rabbits, pigs and chickens",
    sourcesUrl: "https://montreal.ca/en/topics/rabbits-pigs-and-chickens",
    sourcesText: "Compiled from public City of Montréal pages and official ordinances.",
    notOfficial:
      "Unofficial citizen reference tool, not affiliated with the City of Montréal or MAPAQ.",
  },
};

export function getDict(locale: Locale): Dict {
  return locale === "en" ? EN : FR;
}

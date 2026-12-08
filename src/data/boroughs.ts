import { CITY_WIDE_SOURCES } from "./sources.ts";
import type { Borough, LocalizedText, SourceRef } from "./types.ts";

function prohibitedBorough(config: {
  slug: string;
  code: string;
  name: string;
  shortName?: string;
  neighbourhoods: string[];
  postalPrefixes: string[];
  badgeNote?: Borough["badgeNote"];
  note?: Borough["note"];
  extraSources?: SourceRef[];
}): Borough {
  const boroughUrl = `https://montreal.ca/${config.slug}`;
  return {
    slug: config.slug,
    code: config.code,
    kind: "borough",
    name: config.name,
    shortName: config.shortName,
    neighbourhoods: config.neighbourhoods,
    postalPrefixes: config.postalPrefixes,
    status: "prohibited",
    badgeNote: config.badgeNote,
    hens: null,
    roostersAllowed: false,
    coopCap: null,
    legalBasis: {
      fr: "Règlement sur l’encadrement des animaux domestiques (21-012)",
      en: "By-law concerning domestic animals (21-012)",
    },
    effectiveSince: null,
    registration: null,
    placement: null,
    dimensions: null,
    summary: {
      fr: `La garde de poules pondeuses est interdite dans ${config.name}. Aucune ordonnance d’arrondissement n’est en vigueur en vertu du règlement 21-012.`,
      en: `Keeping laying hens is prohibited in ${config.name}. No borough ordinance is currently in force under By-law 21-012.`,
    },
    rules: [
      {
        fr: "Les galliformes (poules, cailles, dindons, paons, faisans) sont interdits partout à Montréal sans ordonnance d’arrondissement.",
        en: "Galliformes (chickens, quail, turkeys, peacocks, pheasants) are prohibited city-wide without a borough ordinance.",
      },
      {
        fr: "Aucun permis ni projet pilote résidentiel n’est actuellement ouvert dans cet arrondissement.",
        en: "No residential permit or pilot project is currently active in this borough.",
      },
      {
        fr: "Pour vérifier une évolution réglementaire ou un projet communautaire, contactez le 311 ou votre bureau d’arrondissement.",
        en: "To verify any regulatory update or community exception, contact 311 or your borough office.",
      },
    ],
    note: config.note,
    sources: [
      CITY_WIDE_SOURCES.topicFr,
      CITY_WIDE_SOURCES.authorizedSpeciesFr,
      CITY_WIDE_SOURCES.bylaw21012,
      ...(config.extraSources ?? []),
      {
        title: {
          fr: `Portail de l’arrondissement — ${config.name}`,
          en: `Borough portal — ${config.name}`,
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: boroughUrl,
      },
    ],
    boroughUrl,
  };
}

function prohibitedCity(config: {
  slug: string;
  code: string;
  name: string;
  shortName?: string;
  neighbourhoods: string[];
  postalPrefixes: string[];
  legalBasis: LocalizedText;
  summary: LocalizedText;
  rules: LocalizedText[];
  note?: LocalizedText;
  boroughUrl: string;
  sources: SourceRef[];
}): Borough {
  return {
    slug: config.slug,
    code: config.code,
    kind: "city",
    name: config.name,
    shortName: config.shortName,
    neighbourhoods: config.neighbourhoods,
    postalPrefixes: config.postalPrefixes,
    status: "prohibited",
    hens: null,
    roostersAllowed: false,
    coopCap: null,
    legalBasis: config.legalBasis,
    effectiveSince: null,
    registration: null,
    placement: null,
    dimensions: null,
    summary: config.summary,
    rules: config.rules,
    note: config.note,
    sources: config.sources,
    boroughUrl: config.boroughUrl,
  };
}

export const BOROUGHS: Borough[] = [
  // =========================================================================
  // 19 BOROUGHS OF THE CITY OF MONTRÉAL (ARRONDISSEMENTS)
  // =========================================================================
  {
    slug: "ahuntsic-cartierville",
    code: "AC",
    kind: "borough",
    name: "Ahuntsic-Cartierville",
    shortName: "Ahuntsic-Cartierville",
    neighbourhoods: [
      "Ahuntsic",
      "Cartierville",
      "Bordeaux",
      "Nouveau-Bordeaux",
      "Saint-Sulpice",
      "Sault-au-Récollet",
      "Saraguay",
      "Île de la Visitation",
      "Chabanel",
    ],
    postalPrefixes: ["H2B", "H2C", "H2M", "H2N", "H3L", "H3M", "H4J", "H4K"],
    status: "pilot",
    hens: { min: 2, max: 5 },
    roostersAllowed: false,
    coopCap: null,
    legalBasis: {
      fr: "Ordonnance n° 5 du règlement 21-012 (art. 66)",
      en: "Ordinance No. 5 under By-law 21-012 (s. 66)",
    },
    effectiveSince: {
      fr: "Août 2021 (projet pilote)",
      en: "August 2021 (pilot project)",
    },
    registration: {
      fr: "Inscription annuelle obligatoire par formulaire auprès de l’arrondissement (permis de garde).",
      en: "Mandatory annual registration via borough form to obtain a keeping permit.",
    },
    placement: {
      fr: "Cour arrière clôturée seulement, zones résidentielles H1, H2 et H3 (unifamiliales, duplex, triplex). Minimum 1,5 m des lignes de lot et 3 m de toute porte ou fenêtre.",
      en: "Fenced backyard only, residential zones H1, H2 and H3 (single-family, duplex, triplex). At least 1.5 m from lot lines and 3 m from any door or window.",
    },
    dimensions: {
      fr: "Min. 0,37 m²/poule à l’intérieur et 0,92 m²/poule dans l’enclos extérieur; max. 10 m² au total et 2,5 m de hauteur.",
      en: "Min. 0.37 m²/hen indoors and 0.92 m²/hen in outdoor run; max. 10 m² total area and 2.5 m height.",
    },
    summary: {
      fr: "Autorisé dans le cadre d’un projet pilote actif pour les résidences unifamiliales, duplex et triplex (zones H1 à H3), avec permis annuel obligatoire.",
      en: "Allowed under an active pilot project for single-family homes, duplexes and triplexes (zones H1–H3), with mandatory annual registration.",
    },
    rules: [
      {
        fr: "Minimum 2 et maximum 5 poules pondeuses; aucun poussin ni poule de moins de 16 semaines.",
        en: "Minimum 2 and maximum 5 laying hens; no chicks or hens under 16 weeks old.",
      },
      {
        fr: "Coqs strictement interdits; élevage de poussins et couveuses artificielles interdits.",
        en: "Roosters strictly prohibited; hatching chicks and artificial incubators prohibited.",
      },
      {
        fr: "Un seul poulailler fermé 4 saisons muni d’une volière fermée, dans une cour arrière clôturée (balcons et intérieurs interdits).",
        en: "One 4-season closed coop with an enclosed run, in a fenced backyard (balconies and indoors prohibited).",
      },
      {
        fr: "Affiche obligatoire sur la prévention des maladies (MAPAQ) installée en permanence sur la porte du poulailler.",
        en: "Mandatory MAPAQ disease-prevention poster displayed permanently on the coop door.",
      },
      {
        fr: "Vente d’œufs et abattage à domicile interdits; fumier aux ordures dans un contenant hermétique uniquement.",
        en: "Selling eggs and home slaughtering prohibited; manure must go in the garbage in an airtight container only.",
      },
    ],
    sources: [
      {
        title: {
          fr: "Garde de poules pondeuses à Ahuntsic-Cartierville",
          en: "Keeping laying hens in Ahuntsic-Cartierville (in French)",
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: "https://montreal.ca/articles/garde-de-poules-pondeuses-ahuntsic-cartierville-19594",
        updatedAt: { fr: "12 juin 2025", en: "Jun 12, 2025" },
      },
      {
        title: {
          fr: "Ordonnance n° 5 relative aux poulaillers résidentiels (PDF)",
          en: "Ordinance No. 5 — Residential coops in Ahuntsic-Cartierville (PDF, FR)",
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: "https://portail-m4s.s3.montreal.ca/pdf/21-012_ordonnance-5_poules_ac-2.pdf",
      },
      CITY_WIDE_SOURCES.topicFr,
    ],
    boroughUrl: "https://montreal.ca/ahuntsic-cartierville",
  },
  prohibitedBorough({
    slug: "anjou",
    code: "ANJ",
    name: "Anjou",
    neighbourhoods: ["Haut-Anjou", "Anjou-sur-le-Lac", "Galeries d'Anjou"],
    postalPrefixes: ["H1J", "H1K", "H1M"],
  }),
  prohibitedBorough({
    slug: "cote-des-neiges-notre-dame-de-grace",
    code: "CDNNDG",
    name: "Côte-des-Neiges–Notre-Dame-de-Grâce",
    shortName: "CDN–NDG",
    neighbourhoods: [
      "Côte-des-Neiges",
      "CDN",
      "Notre-Dame-de-Grâce",
      "NDG",
      "Snowdon",
      "Monkland",
      "Village Monkland",
      "Benny",
      "Loyola",
      "Darlington",
      "Triangle",
      "Glenmount",
    ],
    postalPrefixes: ["H3S", "H3T", "H3V", "H3W", "H3X", "H4A", "H4B"],
  }),
  prohibitedBorough({
    slug: "lachine",
    code: "LCH",
    name: "Lachine",
    neighbourhoods: [
      "Vieux-Lachine",
      "Saint-Pierre",
      "Ville Saint-Pierre",
      "Duff-Court",
      "Canal-de-Lachine",
    ],
    postalPrefixes: ["H8R", "H8S", "H8T"],
    badgeNote: {
      fr: "Projet pilote demandé (oct. 2026)",
      en: "Pilot requested (Oct 2026)",
    },
    note: {
      fr: "À la séance du conseil d’arrondissement du 6 octobre 2026, Lachine a recommandé au comité exécutif d’édicter une ordonnance (art. 66 du règlement 21-012) pour un projet pilote. Tant que l’ordonnance n’est pas en vigueur et les inscriptions ouvertes, la garde demeure interdite.",
      en: "At its October 6, 2026 borough council meeting, Lachine recommended that the Executive Committee enact a pilot-project ordinance (s. 66 of By-law 21-012). Until the ordinance takes effect and registration opens, keeping chickens remains prohibited.",
    },
    extraSources: [
      {
        title: {
          fr: "Conseil d’arrondissement de Lachine (séances et ordres du jour)",
          en: "Lachine Borough Council (meetings and agendas)",
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: "https://montreal.ca/conseils-decisionnels/conseil-darrondissement-de-lachine",
      },
    ],
  }),
  prohibitedBorough({
    slug: "lasalle",
    code: "LSL",
    name: "LaSalle",
    neighbourhoods: [
      "Bronx",
      "Highlands",
      "Cecil-P.-Newman",
      "Angrignon",
      "Rapides-de-Lachine",
    ],
    postalPrefixes: ["H8N", "H8P", "H8R"],
  }),
  prohibitedBorough({
    slug: "le-plateau-mont-royal",
    code: "PMR",
    name: "Le Plateau-Mont-Royal",
    shortName: "Plateau-Mont-Royal",
    neighbourhoods: [
      "Plateau",
      "Le Plateau",
      "Mile End",
      "Mile-End",
      "Milton-Parc",
      "McGill Ghetto",
      "De Lorimier",
      "Jeanne-Mance",
      "Laurier",
      "Parc La Fontaine",
    ],
    postalPrefixes: ["H2H", "H2J", "H2T", "H2W", "H2X"],
  }),
  prohibitedBorough({
    slug: "le-sud-ouest",
    code: "SO",
    name: "Le Sud-Ouest",
    shortName: "Le Sud-Ouest",
    neighbourhoods: [
      "Saint-Henri",
      "Petite-Bourgogne",
      "Little Burgundy",
      "Griffintown",
      "Pointe-Saint-Charles",
      "PSC",
      "Ville-Émard",
      "Côte-Saint-Paul",
      "Saint-Paul",
      "Émard",
    ],
    postalPrefixes: ["H3C", "H3J", "H3K", "H4C", "H4E"],
    note: {
      fr: "Le Plan de développement de la communauté nourricière (2023–2026) du Sud-Ouest prévoyait d’étudier un projet pilote de poules pondeuses, mais aucune ordonnance n’autorise actuellement les poulaillers résidentiels.",
      en: "Le Sud-Ouest’s 2023–2026 Nourishing Community Plan included exploring a laying-hen pilot project, but no ordinance currently authorizes residential coops.",
    },
  }),
  prohibitedBorough({
    slug: "lile-bizard-sainte-genevieve",
    code: "IBZSGV",
    name: "L'Île-Bizard–Sainte-Geneviève",
    shortName: "Île-Bizard–Ste-Geneviève",
    neighbourhoods: [
      "Île-Bizard",
      "L'Île-Bizard",
      "Sainte-Geneviève",
      "Ste-Geneviève",
      "Jacques-Bizard",
      "Denis-Benjamin-Viger",
    ],
    postalPrefixes: ["H9C", "H9E", "H9H"],
  }),
  {
    slug: "mercier-hochelaga-maisonneuve",
    code: "MHM",
    kind: "borough",
    name: "Mercier–Hochelaga-Maisonneuve",
    shortName: "MHM",
    neighbourhoods: [
      "Hochelaga",
      "Maisonneuve",
      "HoMa",
      "Hochelaga-Maisonneuve",
      "Mercier",
      "Mercier-Ouest",
      "Mercier-Est",
      "Tétreaultville",
      "Longue-Pointe",
      "Louis-Riel",
      "Viauville",
      "Préfontaine",
    ],
    postalPrefixes: ["H1K", "H1L", "H1M", "H1N", "H1V", "H1W"],
    status: "pilot",
    badgeNote: {
      fr: "Vérifier disponibilité au 311",
      en: "Confirm availability via 311",
    },
    hens: { min: 2, max: 4 },
    roostersAllowed: false,
    coopCap: 50,
    legalBasis: {
      fr: "Ordonnance n° 6 du règlement 21-012 (art. 66)",
      en: "Ordinance No. 6 under By-law 21-012 (s. 66)",
    },
    effectiveSince: {
      fr: "Septembre 2021 (projet pilote)",
      en: "September 2021 (pilot project)",
    },
    registration: {
      fr: "Inscription obligatoire (plafond de 50 poulaillers, premier arrivé, premier servi) — confirmer le statut courant auprès du comptoir des permis de MHM ou du 311.",
      en: "Mandatory registration (capped at 50 coops, first come, first served) — confirm current intake status with the MHM permit counter or 311.",
    },
    placement: {
      fr: "Un seul poulailler fermé 4 saisons muni d’une volière, exclusivement dans la cour arrière.",
      en: "One 4-season closed coop with an enclosed outdoor run, in the backyard only.",
    },
    dimensions: {
      fr: "Min. 0,37 m²/poule à l’intérieur et 0,92 m²/poule dans l’enclos extérieur; max. 10 m² au total.",
      en: "Min. 0.37 m²/hen indoors and 0.92 m²/hen in outdoor run; max. 10 m² total footprint.",
    },
    summary: {
      fr: "Encadré par le projet pilote de l’ordonnance n° 6 (2 à 4 poules, plafond de 50 poulaillers). La fiche d’information figure encore sur la page des permis de MHM, mais n’est plus listée sur le portail central montreal.ca : vérifiez avant d’aménager.",
      en: "Governed by Ordinance No. 6 pilot project (2–4 hens, capped at 50 coops). The reference sheet remains on MHM’s permits page but is no longer listed on Montréal’s central summary page — verify before building.",
    },
    rules: [
      {
        fr: "Minimum 2 et maximum 4 poules pondeuses; poussins et poules de moins de 16 semaines interdits.",
        en: "Minimum 2 and maximum 4 laying hens; chicks and hens under 16 weeks prohibited.",
      },
      {
        fr: "Coqs strictement interdits; les poules doivent rester dans le poulailler ou sa volière en tout temps.",
        en: "Roosters strictly prohibited; hens must remain inside the coop or enclosed run at all times.",
      },
      {
        fr: "Poulailler 4 saisons fermé avec volière en cour arrière uniquement; vente d’œufs et abattage interdits.",
        en: "4-season closed coop with run in backyard only; selling eggs and home slaughtering prohibited.",
      },
      {
        fr: "Projet pilote contingenté à 50 poulaillers sur le territoire de l’arrondissement.",
        en: "Pilot project capped at 50 coops across the borough.",
      },
    ],
    note: {
      fr: "Attention : la page centrale « Lapins, poules et cochons » de montreal.ca (mise à jour le 25 nov. 2026) ne renvoie plus vers MHM, bien que la page des permis de MHM (mise à jour le 30 oct. 2026) inclue toujours la fiche « Garde de poules pondeuses en milieu urbain ». Confirmez auprès du comptoir des permis de MHM.",
      en: "Note: Montréal’s central “Rabbits, pigs and chickens” page (updated Nov 25, 2026) no longer links to MHM, although MHM’s permits page (updated Oct 30, 2026) still links to its urban laying-hen guide. Confirm current availability with MHM’s permit counter.",
    },
    sources: [
      {
        title: {
          fr: "Comment obtenir un permis ou un certificat d’autorisation dans MHM",
          en: "How to obtain a permit or certificate of authorization in MHM (in French)",
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: "https://montreal.ca/articles/comment-obtenir-un-permis-ou-un-certificat-dautorisation-dans-mhm-11789",
        updatedAt: { fr: "30 oct. 2026", en: "Oct 30, 2026" },
      },
      {
        title: {
          fr: "Fiche « Garde de poules pondeuses en milieu urbain » (MHM)",
          en: "Urban laying-hen guide — MHM (in French)",
        },
        publisher: { fr: "Ville de Montréal (Constellio)", en: "City of Montréal (Constellio)" },
        url: "https://mtl.ged.montreal.ca/constellio/?collection=mtlca&portal=REPDOCVDM#!displayDocument/00000141634",
      },
      CITY_WIDE_SOURCES.topicFr,
    ],
    boroughUrl: "https://montreal.ca/mercier-hochelaga-maisonneuve",
  },
  prohibitedBorough({
    slug: "montreal-nord",
    code: "MTN",
    name: "Montréal-Nord",
    neighbourhoods: [
      "Marie-Clarac",
      "Ovide-Clermont",
      "Henri-Bourassa",
      "Pie-IX",
      "Rivière-des-Prairies (Nord)",
    ],
    postalPrefixes: ["H1G", "H1H"],
  }),
  prohibitedBorough({
    slug: "outremont",
    code: "OUT",
    name: "Outremont",
    neighbourhoods: [
      "Laurier Ouest",
      "Bernard",
      "Van Horne",
      "Sanctuaire",
      "Outremont-sur-le-Mont",
    ],
    postalPrefixes: ["H2V"],
  }),
  prohibitedBorough({
    slug: "pierrefonds-roxboro",
    code: "PFDROX",
    name: "Pierrefonds-Roxboro",
    neighbourhoods: [
      "Pierrefonds",
      "Roxboro",
      "Bois-de-Liesse",
      "Cap-Saint-Jacques",
      "Cloverdale",
    ],
    postalPrefixes: ["H8Y", "H8Z", "H9A", "H9B", "H9H", "H9J", "H9K"],
    extraSources: [
      {
        title: {
          fr: "Être propriétaire d’un animal à Pierrefonds-Roxboro",
          en: "Pet ownership in Pierrefonds-Roxboro (in French)",
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: "https://montreal.ca/articles/etre-proprietaire-dun-animal-pierrefonds-roxboro-111093",
        updatedAt: { fr: "21 juil. 2026", en: "Jul 21, 2026" },
      },
    ],
  }),
  {
    slug: "riviere-des-prairies-pointe-aux-trembles",
    code: "RDPPAT",
    kind: "borough",
    name: "Rivière-des-Prairies–Pointe-aux-Trembles",
    shortName: "RDP–PAT",
    neighbourhoods: [
      "Rivière-des-Prairies",
      "RDP",
      "Pointe-aux-Trembles",
      "PAT",
      "Bout-de-l'Île",
      "Vieux-Pointe-aux-Trembles",
      "La Pointe-aux-Prairies",
    ],
    postalPrefixes: ["H1A", "H1B", "H1C", "H1E"],
    status: "pilot",
    hens: { min: 2, max: 4 },
    roostersAllowed: false,
    coopCap: 50,
    legalBasis: {
      fr: "Ordonnance n° 3 du règlement 21-012",
      en: "Ordinance No. 3 under By-law 21-012",
    },
    effectiveSince: {
      fr: "Été 2021 (projet pilote)",
      en: "Summer 2021 (pilot project)",
    },
    registration: {
      fr: "Inscription obligatoire et validation préalable par l’Éco de la Pointe-aux-Prairies (ÉcoPAP); limite de 50 poulaillers, premier arrivé, premier servi.",
      en: "Mandatory registration and pre-approval by Éco de la Pointe-aux-Prairies (ÉcoPAP); capped at 50 coops, first come, first served.",
    },
    placement: {
      fr: "Schéma d’implantation dans la cour et plan/photos du poulailler requis à l’inscription (avec autorisation du propriétaire ou du syndicat de copropriété s’il y a lieu).",
      en: "Yard site plan and coop drawings/photos required upon registration (plus landlord or condo-board approval if applicable).",
    },
    dimensions: {
      fr: "Poulailler adapté aux 4 saisons (plan hivernal exigé à l’inscription) selon le guide du participant de RDP–PAT.",
      en: "4-season coop (winter care plan required at registration) per the RDP–PAT participant guide.",
    },
    summary: {
      fr: "Autorisé dans le cadre d’un projet pilote actif encadré par l’Éco de la Pointe-aux-Prairies (2 à 4 poules, plafond de 50 poulaillers, formation obligatoire).",
      en: "Allowed under an active pilot project managed by Éco de la Pointe-aux-Prairies (2–4 hens, capped at 50 coops, mandatory training).",
    },
    rules: [
      {
        fr: "Minimum 2 et maximum 4 poules par poulailler; coqs strictement interdits.",
        en: "Minimum 2 and maximum 4 hens per coop; roosters strictly prohibited.",
      },
      {
        fr: "Limite de 50 poulaillers autorisés dans l’arrondissement (premier arrivé, premier servi), validation obligatoire par l’ÉcoPAP avant l’installation.",
        en: "Capped at 50 coops across the borough (first come, first served); pre-approval by ÉcoPAP required before building.",
      },
      {
        fr: "Formation obligatoire sur l’élevage de poules à suivre dans l’année suivant l’inscription + visites de courtoisie à domicile par l’ÉcoPAP.",
        en: "Mandatory poultry-keeping course within 1 year of registration, plus courtesy home visits by ÉcoPAP.",
      },
      {
        fr: "Affiche sanitaire (MAPAQ) installée en permanence à la vue sur le poulailler; vente d’œufs interdite.",
        en: "Mandatory MAPAQ biosecurity poster kept visible on the coop; selling eggs prohibited.",
      },
    ],
    sources: [
      {
        title: {
          fr: "Projet pilote pour la garde de poules pondeuses à RDP-PAT",
          en: "Laying-hen pilot project in RDP-PAT (in French)",
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: "https://montreal.ca/articles/projet-pilote-pour-la-garde-de-poules-pondeuses-rdp-pat-14567",
        updatedAt: { fr: "25 mars 2026", en: "Mar 25, 2026" },
      },
      {
        title: {
          fr: "Éco de la Pointe-aux-Prairies (organisme mandataire)",
          en: "Éco de la Pointe-aux-Prairies (program administrator, FR)",
        },
        publisher: { fr: "ÉcoPAP", en: "ÉcoPAP" },
        url: "https://www.ecopap.ca/",
      },
      CITY_WIDE_SOURCES.topicFr,
    ],
    boroughUrl: "https://montreal.ca/riviere-des-prairies-pointe-aux-trembles",
  },
  {
    slug: "rosemont-la-petite-patrie",
    code: "RPP",
    kind: "borough",
    name: "Rosemont–La Petite-Patrie",
    shortName: "Rosemont–La Petite-Patrie",
    neighbourhoods: [
      "Rosemont",
      "La Petite-Patrie",
      "Petite-Patrie",
      "Petite-Italie",
      "Little Italy",
      "Marché Jean-Talon",
      "Angus",
      "Shop Angus",
      "Technopôle Angus",
      "Vieux-Rosemont",
      "Nouveau-Rosemont",
      "Cité-Jardin",
      "Beaubien",
      "Masson",
      "Promenade Masson",
      "Étienne-Desmarteau",
      "Marie-Victorin",
    ],
    postalPrefixes: ["H1T", "H1X", "H1Y", "H2G", "H2S"],
    status: "allowed",
    hens: { min: 2, max: 4 },
    roostersAllowed: false,
    coopCap: null,
    legalBasis: {
      fr: "Ordonnances CE/21-012 (001) et CE/21-012 (002)",
      en: "Ordinances CE/21-012 (001) & CE/21-012 (002)",
    },
    effectiveSince: {
      fr: "28 avril 2021 (domaine privé); 2011 (communautaire)",
      en: "April 28, 2021 (private lots); 2011 (community)",
    },
    registration: {
      fr: "Inscription annuelle obligatoire en ligne auprès de l’arrondissement (renouvellement chaque année).",
      en: "Mandatory online registration with the borough, renewed annually.",
    },
    placement: {
      fr: "Cour arrière ou cour latérale clôturée, non visible de la voie publique. Minimum 0,6 m des lignes de propriété (sauf rue) et 3 m de la façade arrière d’un bâtiment (sauf dépendance).",
      en: "Fenced backyard or side yard, not visible from the street. At least 0.6 m from lot lines (except street-facing) and 3 m from the rear wall of a building (excluding sheds).",
    },
    dimensions: {
      fr: "Un seul poulailler fermé par terrain, adapté aux 4 saisons (plage de confort thermique hivernal recommandée : 10 °C à 28 °C).",
      en: "One closed coop per lot, winterized for 4 seasons (recommended winter comfort range: 10 °C to 28 °C).",
    },
    summary: {
      fr: "Seul arrondissement de la Ville de Montréal où la garde de poules sur le domaine privé est autorisée de façon permanente (depuis le 28 avril 2021), sans plafond de poulaillers.",
      en: "The only City of Montréal borough where private backyard hens are permanently authorized (since April 28, 2021), with no borough-wide coop cap.",
    },
    rules: [
      {
        fr: "Minimum 2 et maximum 4 poules par poulailler; coqs strictement interdits.",
        en: "Minimum 2 and maximum 4 hens per coop; roosters strictly prohibited.",
      },
      {
        fr: "Un seul poulailler fermé par terrain dans une cour arrière ou latérale clôturée, non visible de la voie publique.",
        en: "One closed coop per lot in a fenced backyard or side yard, not visible from the public street.",
      },
      {
        fr: "Marges minimales : 0,6 m des lignes de propriété (sauf adjacentes à la rue) et 3 m de la façade arrière d’un bâtiment.",
        en: "Minimum setbacks: 0.6 m from property lines (except street-facing) and 3 m from the rear facade of a building.",
      },
      {
        fr: "Les poules doivent rester en permanence à l’intérieur d’un poulailler fermé; inscription renouvelée chaque année.",
        en: "Hens must remain inside a closed coop at all times; registration must be renewed every year.",
      },
      {
        fr: "Vente d’œufs et abattage interdits; affiche MAPAQ obligatoire à l’entrée du poulailler; déchets et fumier aux ordures dans un contenant hermétique.",
        en: "Selling eggs and slaughtering prohibited; mandatory MAPAQ poster at the coop entrance; waste and manure in airtight garbage containers only.",
      },
      {
        fr: "Les poulaillers communautaires à fins éducatives sont aussi autorisés depuis 2011 sur les terrains non résidentiels.",
        en: "Educational community coops have also been permitted on non-residential lots since 2011.",
      },
    ],
    sources: [
      {
        title: {
          fr: "Garde de poules à Rosemont–La Petite-Patrie",
          en: "Keeping chickens in Rosemont–La Petite-Patrie (in French)",
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: "https://montreal.ca/articles/garde-de-poules-rosemont-la-petite-patrie-15248",
        updatedAt: { fr: "24 févr. 2026", en: "Feb 24, 2026" },
      },
      {
        title: {
          fr: "Ordonnance CE/21-012 (001) — Garde de poules et de moutons (RPP)",
          en: "Ordinance CE/21-012 (001) — Chickens and sheep in RPP (FR)",
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: "https://montreal.ca/reglements-municipaux/recherche/60d7fe8ffd653134145abc45",
      },
      {
        title: {
          fr: "Ordonnance CE/21-012 (002) — Garde de poules et de moutons (RPP)",
          en: "Ordinance CE/21-012 (002) — Chickens and sheep in RPP (FR)",
        },
        publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
        url: "https://montreal.ca/reglements-municipaux/recherche/60d7fe98fd6531a75c5abc7d",
      },
      CITY_WIDE_SOURCES.topicFr,
    ],
    boroughUrl: "https://montreal.ca/rosemont-la-petite-patrie",
  },
  prohibitedBorough({
    slug: "saint-laurent",
    code: "SLR",
    name: "Saint-Laurent",
    neighbourhoods: [
      "Ville Saint-Laurent",
      "VSL",
      "Bois-Franc",
      "Nouveau Saint-Laurent",
      "Vieux-Saint-Laurent",
      "Chameran",
      "Norgate",
      "Norman-McLaren",
    ],
    postalPrefixes: ["H4L", "H4M", "H4N", "H4R", "H4S", "H4T"],
  }),
  prohibitedBorough({
    slug: "saint-leonard",
    code: "SLN",
    name: "Saint-Léonard",
    neighbourhoods: ["Port-Maurice", "Grande-Prairie", "Lacordaire", "Jean-Talon Est"],
    postalPrefixes: ["H1P", "H1R", "H1S"],
  }),
  prohibitedBorough({
    slug: "verdun",
    code: "VRD",
    name: "Verdun",
    neighbourhoods: [
      "Île-des-Sœurs",
      "L'Île-des-Sœurs",
      "Nuns' Island",
      "Wellington",
      "Desmarchais-Crawford",
      "Champlain–L'Île-des-Sœurs",
    ],
    postalPrefixes: ["H3E", "H4G", "H4H"],
    note: {
      fr: "Le Plan de développement de la communauté nourricière (2023–2026) de Verdun prévoyait d’évaluer un éventuel projet pilote, mais la garde de poules demeure interdite.",
      en: "Verdun’s 2023–2026 Nourishing Community Plan called for assessing a possible pilot project, but chickens remain prohibited.",
    },
  }),
  prohibitedBorough({
    slug: "ville-marie",
    code: "VM",
    name: "Ville-Marie",
    neighbourhoods: [
      "Centre-ville",
      "Downtown",
      "Vieux-Montréal",
      "Old Montréal",
      "Old Montreal",
      "Vieux-Port",
      "Old Port",
      "Le Village",
      "Village gai",
      "Quartier latin",
      "Quartier chinois",
      "Chinatown",
      "Quartier des spectacles",
      "Sainte-Marie",
      "Centre-Sud",
      "Peter-McGill",
      "Shaughnessy Village",
      "Golden Square Mile",
      "Île Sainte-Hélène",
    ],
    postalPrefixes: ["H2K", "H2L", "H2X", "H2Y", "H2Z", "H3A", "H3B", "H3C", "H3G", "H3H"],
    note: {
      fr: "Ne pas confondre l’arrondissement montréalais de Ville-Marie (où les poules résidentielles sont interdites) avec la Ville de Ville-Marie en Abitibi-Témiscamingue.",
      en: "Not to be confused with the town of Ville-Marie in Abitibi-Témiscamingue — residential hens are prohibited in Montréal’s Ville-Marie borough.",
    },
  }),
  prohibitedBorough({
    slug: "villeray-saint-michel-parc-extension",
    code: "VSMPE",
    name: "Villeray–Saint-Michel–Parc-Extension",
    shortName: "VSP",
    neighbourhoods: [
      "Villeray",
      "Saint-Michel",
      "Parc-Extension",
      "Parc-Ex",
      "Park Ex",
      "François-Perrault",
      "Jarry",
      "Crémazie",
      "Jean-Talon",
    ],
    postalPrefixes: ["H1Z", "H2A", "H2E", "H2P", "H2R", "H3N"],
  }),

  // =========================================================================
  // 15 INDEPENDENT CITIES ON THE ISLAND OF MONTRÉAL (VILLES LIÉES)
  // =========================================================================
  prohibitedCity({
    slug: "baie-durfe",
    code: "BU",
    name: "Baie-D'Urfé",
    neighbourhoods: ["Baie d'Urfé", "Baie-d'Urfé", "West Island"],
    postalPrefixes: ["H9X"],
    legalBasis: {
      fr: "Règlement concernant les animaux n° 1063",
      en: "Animal Control By-law No. 1063",
    },
    summary: {
      fr: "Les animaux de ferme et les volailles ne sont pas autorisés en zone résidentielle à Baie-D’Urfé.",
      en: "Farm animals and poultry are not permitted in residential zones in Baie-D’Urfé.",
    },
    rules: [
      {
        fr: "Le règlement n° 1063 encadre uniquement les animaux de compagnie domestiques (chiens, chats) et n’autorise pas la garde de poules.",
        en: "By-law No. 1063 covers household pets (dogs, cats) and does not authorize keeping chickens.",
      },
      {
        fr: "Ville liée indépendante : le règlement 21-012 de la Ville de Montréal ne s’applique pas.",
        en: "Independent municipality: City of Montréal By-law 21-012 does not apply.",
      },
    ],
    boroughUrl: "https://www.baie-durfe.qc.ca/",
    sources: [
      {
        title: {
          fr: "Animaux — Ville de Baie-D’Urfé",
          en: "Animals — Town of Baie-D’Urfé",
        },
        publisher: { fr: "Ville de Baie-D’Urfé", en: "Town of Baie-D’Urfé" },
        url: "https://www.baie-durfe.qc.ca/services/citoyens/animaux",
      },
      {
        title: {
          fr: "Site officiel — Ville de Baie-D’Urfé",
          en: "Official portal — Town of Baie-D’Urfé",
        },
        publisher: { fr: "Ville de Baie-D’Urfé", en: "Town of Baie-D’Urfé" },
        url: "https://www.baie-durfe.qc.ca/",
      },
    ],
  }),
  prohibitedCity({
    slug: "beaconsfield",
    code: "BF",
    name: "Beaconsfield",
    neighbourhoods: ["Beaurepaire", "Beaconsfield South", "Beacon Hill", "West Island"],
    postalPrefixes: ["H9W"],
    legalBasis: {
      fr: "Règlement sur le bien-être animal BEAC-099",
      en: "Animal Welfare By-law BEAC-099",
    },
    summary: {
      fr: "Interdit. Le règlement BEAC-099 de Beaconsfield exclut expressément les volailles vivantes des animaux de compagnie permis.",
      en: "Prohibited. Beaconsfield’s By-law BEAC-099 explicitly excludes live fowl from permitted domestic pets.",
    },
    rules: [
      {
        fr: "Les volailles vivantes (« live fowl ») sont explicitement exclues de la liste des animaux domestiques autorisés.",
        en: "Live fowl are explicitly excluded from the list of permitted domestic pets.",
      },
      {
        fr: "Ville liée indépendante : vérifiez directement auprès de la Ville de Beaconsfield pour toute modification réglementaire.",
        en: "Independent municipality: check directly with the City of Beaconsfield for any by-law updates.",
      },
    ],
    boroughUrl: "https://www.beaconsfield.ca/",
    sources: [
      {
        title: {
          fr: "Règlements municipaux — Ville de Beaconsfield",
          en: "Municipal By-laws — City of Beaconsfield",
        },
        publisher: { fr: "Ville de Beaconsfield", en: "City of Beaconsfield" },
        url: "https://www.beaconsfield.ca/fr/ma-ville/administration-et-finances/reglements-municipaux",
      },
      {
        title: {
          fr: "Portail officiel — Ville de Beaconsfield",
          en: "Official portal — City of Beaconsfield",
        },
        publisher: { fr: "Ville de Beaconsfield", en: "City of Beaconsfield" },
        url: "https://www.beaconsfield.ca/fr",
      },
    ],
  }),
  prohibitedCity({
    slug: "cote-saint-luc",
    code: "CL",
    name: "Côte-Saint-Luc",
    shortName: "CSL",
    neighbourhoods: ["CSL", "Cote Saint-Luc", "Cavendish", "Meadowbrook", "Kildare"],
    postalPrefixes: ["H4V", "H4W"],
    legalBasis: {
      fr: "Règlement de zonage et règlement sur les animaux (Côte-Saint-Luc)",
      en: "Zoning By-law and Animal By-law (Côte Saint-Luc)",
    },
    summary: {
      fr: "Strictement interdit. Côte-Saint-Luc prohibe la garde d’animaux de ferme ou de volailles vivantes sur tout terrain de la municipalité.",
      en: "Strictly prohibited. Côte Saint-Luc bans keeping live farm animals or fowl on any property within city limits.",
    },
    rules: [
      {
        fr: "Il est interdit de garder des animaux de ferme ou des volailles vivantes (poules, canards, dindons) et d’en faire l’élevage.",
        en: "Keeping live farm animals or fowl (chickens, ducks, turkeys) and poultry breeding are strictly prohibited.",
      },
      {
        fr: "Il est également interdit de nourrir des volailles ou des animaux sauvages (pigeons, écureuils).",
        en: "Feeding poultry or wild animals (pigeons, squirrels) is also prohibited.",
      },
    ],
    boroughUrl: "https://cotesaintluc.org/",
    sources: [
      {
        title: {
          fr: "Règlements municipaux — Côte-Saint-Luc",
          en: "Municipal By-laws — Côte Saint-Luc",
        },
        publisher: { fr: "Ville de Côte-Saint-Luc", en: "City of Côte Saint-Luc" },
        url: "https://cotesaintluc.org/en/construction-and-renovation/bylaws/",
      },
      {
        title: {
          fr: "Site officiel — Côte-Saint-Luc",
          en: "Official portal — Côte Saint-Luc",
        },
        publisher: { fr: "Ville de Côte-Saint-Luc", en: "City of Côte Saint-Luc" },
        url: "https://cotesaintluc.org/",
      },
    ],
  }),
  prohibitedCity({
    slug: "dollard-des-ormeaux",
    code: "DO",
    name: "Dollard-des-Ormeaux",
    shortName: "DDO",
    neighbourhoods: ["DDO", "Dollard", "Centennial", "Westpark", "West Island"],
    postalPrefixes: ["H9A", "H9B", "H9G"],
    legalBasis: {
      fr: "Règlement sur les animaux R-2025-2001",
      en: "Animal Control By-law R-2025-2001",
    },
    summary: {
      fr: "Interdit. Dollard-des-Ormeaux classe la volaille (poules, coqs, canards, oies, dindons) parmi les animaux de ferme interdits en zone résidentielle.",
      en: "Prohibited. Dollard-des-Ormeaux classifies poultry (hens, roosters, ducks, geese, turkeys) as farm animals prohibited in residential areas.",
    },
    rules: [
      {
        fr: "Le règlement R-2025-2001 classe explicitement les poules et autres volailles comme « animaux de ferme » interdits.",
        en: "By-law R-2025-2001 explicitly classifies chickens and other poultry as prohibited farm animals.",
      },
      {
        fr: "Ville liée indépendante : le règlement 21-012 de la Ville de Montréal ne s’applique pas.",
        en: "Independent municipality: City of Montréal By-law 21-012 does not apply.",
      },
    ],
    boroughUrl: "https://ville.ddo.qc.ca/",
    sources: [
      {
        title: {
          fr: "Règlements municipaux — Dollard-des-Ormeaux",
          en: "Municipal By-laws — Dollard-des-Ormeaux",
        },
        publisher: { fr: "Ville de Dollard-des-Ormeaux", en: "City of Dollard-des-Ormeaux" },
        url: "https://ville.ddo.qc.ca/ma-ville/reglements-municipaux/",
      },
      {
        title: {
          fr: "Portail officiel — Dollard-des-Ormeaux",
          en: "Official portal — Dollard-des-Ormeaux",
        },
        publisher: { fr: "Ville de Dollard-des-Ormeaux", en: "City of Dollard-des-Ormeaux" },
        url: "https://ville.ddo.qc.ca/",
      },
    ],
  }),
  prohibitedCity({
    slug: "dorval",
    code: "DV",
    name: "Dorval",
    neighbourhoods: ["Cité de Dorval", "Dorval Sud", "Dorval Nord", "Pine Beach", "Strathmore"],
    postalPrefixes: ["H4Y", "H9P", "H9S"],
    legalBasis: {
      fr: "Règlement sur le contrôle des animaux RCM-74-2019",
      en: "Animal Control By-law RCM-74-2019",
    },
    summary: {
      fr: "Interdit. La Cité de Dorval considère les poules comme des animaux de basse-cour non autorisés en zone résidentielle.",
      en: "Prohibited. The City of Dorval treats chickens as farm fowl and does not allow them in residential zones.",
    },
    rules: [
      {
        fr: "La garde de volailles et d’animaux de ferme n’est pas permise sur les terrains résidentiels.",
        en: "Keeping poultry or farm animals is not permitted on residential properties.",
      },
      {
        fr: "Aucun projet pilote résidentiel n’est en vigueur malgré des pétitions citoyennes antérieures.",
        en: "No residential pilot project is in effect despite past resident petitions.",
      },
    ],
    boroughUrl: "https://www.ville.dorval.qc.ca/fr",
    sources: [
      {
        title: {
          fr: "Règlements municipaux — Cité de Dorval",
          en: "Municipal By-laws — City of Dorval",
        },
        publisher: { fr: "Cité de Dorval", en: "City of Dorval" },
        url: "https://www.ville.dorval.qc.ca/fr/la-cite/administration-et-finances/reglements-municipaux",
      },
      {
        title: {
          fr: "Site officiel — Cité de Dorval",
          en: "Official portal — City of Dorval",
        },
        publisher: { fr: "Cité de Dorval", en: "City of Dorval" },
        url: "https://www.ville.dorval.qc.ca/fr",
      },
    ],
  }),
  prohibitedCity({
    slug: "hampstead",
    code: "HS",
    name: "Hampstead",
    neighbourhoods: ["Queen Mary", "Fleet", "Dufferin"],
    postalPrefixes: ["H3X"],
    legalBasis: {
      fr: "Règlement sur les chats et les chiens n° 761 (et zonage)",
      en: "Cats and Dogs By-law No. 761 (and Zoning By-law)",
    },
    summary: {
      fr: "Interdit. Hampstead limite les animaux permis aux animaux de compagnie domestiques courants et n’autorise pas les poules.",
      en: "Prohibited. Hampstead restricts allowed animals to standard household pets and does not allow chickens.",
    },
    rules: [
      {
        fr: "Les règlements municipaux ne prévoient aucune autorisation pour les poules ou le bétail en zone résidentielle.",
        en: "Municipal by-laws contain no provision allowing hens or livestock in residential zones.",
      },
      {
        fr: "Ville liée indépendante : le règlement 21-012 de la Ville de Montréal ne s’applique pas.",
        en: "Independent municipality: City of Montréal By-law 21-012 does not apply.",
      },
    ],
    boroughUrl: "https://www.hampstead.qc.ca/fr/",
    sources: [
      {
        title: {
          fr: "Règlements municipaux — Ville de Hampstead",
          en: "Municipal By-laws — Town of Hampstead",
        },
        publisher: { fr: "Ville de Hampstead", en: "Town of Hampstead" },
        url: "https://www.hampstead.qc.ca/fr/ville/reglements-municipaux/",
      },
      {
        title: {
          fr: "Portail officiel — Ville de Hampstead",
          en: "Official portal — Town of Hampstead",
        },
        publisher: { fr: "Ville de Hampstead", en: "Town of Hampstead" },
        url: "https://www.hampstead.qc.ca/fr/",
      },
    ],
  }),
  prohibitedCity({
    slug: "kirkland",
    code: "KL",
    name: "Kirkland",
    neighbourhoods: ["Lacey Green", "Timberlea", "Holleuffer", "West Island"],
    postalPrefixes: ["H9H", "H9J"],
    legalBasis: {
      fr: "Règlement concernant les animaux GEN-2020-54",
      en: "Animal Control By-law GEN-2020-54",
    },
    summary: {
      fr: "Interdit. Kirkland n’autorise pas la garde de poules ni d’animaux de ferme sur les propriétés résidentielles.",
      en: "Prohibited. Kirkland does not permit keeping chickens or farm animals on residential properties.",
    },
    rules: [
      {
        fr: "Le règlement GEN-2020-54 limite la garde aux animaux de compagnie domestiques (chiens, chats, petits animaux de cage).",
        en: "By-law GEN-2020-54 restricts keeping to domestic household pets (dogs, cats, small caged pets).",
      },
      {
        fr: "Aucun projet pilote de poules urbaines n’est en vigueur à Kirkland.",
        en: "No urban chicken pilot project is in effect in Kirkland.",
      },
    ],
    boroughUrl: "https://www.ville.kirkland.qc.ca/",
    sources: [
      {
        title: {
          fr: "Portail officiel — Ville de Kirkland",
          en: "Official portal — Town of Kirkland",
        },
        publisher: { fr: "Ville de Kirkland", en: "Town of Kirkland" },
        url: "https://www.ville.kirkland.qc.ca/",
      },
    ],
  }),
  prohibitedCity({
    slug: "lile-dorval",
    code: "ID",
    name: "L'Île-Dorval",
    shortName: "Île-Dorval",
    neighbourhoods: ["Île-Dorval", "Dorval Island", "Île Dorval"],
    postalPrefixes: ["H9S"],
    legalBasis: {
      fr: "Réglementation municipale de la Ville de L’Île-Dorval",
      en: "Municipal by-laws of the City of L’Île-Dorval",
    },
    summary: {
      fr: "Non autorisé. Cette micro-municipalité insulaire saisonnière ne dispose d’aucun permis ou règlement autorisant la garde de poules résidentielles.",
      en: "Not permitted. This tiny seasonal island municipality has no permit or by-law authorizing residential chickens.",
    },
    rules: [
      {
        fr: "Aucun encadrement ni permis ne permet l’élevage de volailles sur l’île.",
        en: "No by-law or permit authorizes keeping poultry on the island.",
      },
      {
        fr: "Pour toute question d’urbanisme, contactez directement le greffe de L’Île-Dorval.",
        en: "For any zoning question, contact the City of L’Île-Dorval clerk directly.",
      },
    ],
    boroughUrl: "https://liledorvalisland.ca/",
    sources: [
      {
        title: {
          fr: "Site officiel — Ville de L’Île-Dorval",
          en: "Official portal — City of L’Île-Dorval",
        },
        publisher: { fr: "Ville de L’Île-Dorval", en: "City of L’Île-Dorval" },
        url: "https://liledorvalisland.ca/",
      },
    ],
  }),
  prohibitedCity({
    slug: "mont-royal",
    code: "MR",
    name: "Mont-Royal",
    shortName: "VMR / TMR",
    neighbourhoods: [
      "Ville Mont-Royal",
      "VMR",
      "Town of Mount Royal",
      "TMR",
      "Mount Royal",
      "Rockland",
    ],
    postalPrefixes: ["H3P", "H3R", "H4P"],
    legalBasis: {
      fr: "Règlement n° 1340 sur les chats et les chiens (et zonage)",
      en: "Cats and Dogs By-law No. 1340 (and Zoning By-law)",
    },
    summary: {
      fr: "Interdit. Ville de Mont-Royal n’autorise pas la garde de poules ni d’animaux de ferme dans ses zones résidentielles.",
      en: "Prohibited. Town of Mount Royal does not allow keeping chickens or farm animals in residential zones.",
    },
    rules: [
      {
        fr: "La réglementation animale (n° 1340) porte sur les chiens et les chats; les animaux de ferme ne sont pas permis en zone résidentielle.",
        en: "Animal By-law No. 1340 governs dogs and cats; farm animals are not permitted in residential districts.",
      },
      {
        fr: "Ville liée indépendante : le règlement 21-012 de la Ville de Montréal ne s’applique pas.",
        en: "Independent municipality: City of Montréal By-law 21-012 does not apply.",
      },
    ],
    boroughUrl: "https://www.ville.mont-royal.qc.ca/fr",
    sources: [
      {
        title: {
          fr: "Animaux — Ville de Mont-Royal",
          en: "Animals — Town of Mount Royal",
        },
        publisher: { fr: "Ville de Mont-Royal", en: "Town of Mount Royal" },
        url: "https://www.ville.mont-royal.qc.ca/fr/ma-ville/securite-publique-et-civile/animaux",
      },
      {
        title: {
          fr: "Règlements municipaux — Ville de Mont-Royal",
          en: "Municipal By-laws — Town of Mount Royal",
        },
        publisher: { fr: "Ville de Mont-Royal", en: "Town of Mount Royal" },
        url: "https://www.ville.mont-royal.qc.ca/fr/ma-ville/vie-democratique/reglements-municipaux",
      },
    ],
  }),
  {
    slug: "montreal-est",
    code: "ME",
    kind: "city",
    name: "Montréal-Est",
    neighbourhoods: ["Montreal East", "Montreal-Est", "Est de l'île", "Notre-Dame Est"],
    postalPrefixes: ["H1B"],
    status: "allowed",
    badgeNote: {
      fr: "Permis 25 $ · quota municipal",
      en: "$25 permit · municipal cap",
    },
    hens: { min: 1, max: 4 },
    roostersAllowed: false,
    coopCap: null,
    legalBasis: {
      fr: "Règlement n° 738 (modifié 738-12) et Règlement de zonage n° 58-2016",
      en: "By-law No. 738 (amended 738-12) & Zoning By-law No. 58-2016",
    },
    effectiveSince: {
      fr: "En vigueur (règlement n° 738-12)",
      en: "In force (By-law No. 738-12)",
    },
    registration: {
      fr: "Demande obligatoire auprès des Services citoyens de Montréal-Est avant l’implantation du poulailler; frais de 25 $ une fois la demande acceptée (selon le plafond de poulaillers disponibles).",
      en: "Mandatory application through Montréal-Est Citizen Services before installing a coop; $25 fee upon approval (subject to municipal coop cap availability).",
    },
    placement: {
      fr: "Un poulailler sur le terrain d’une résidence principale (ou usage public/communautaire) dans les zones autorisées par le règlement de zonage n° 58-2016.",
      en: "One coop on the lot of a principal residence (or public/community use) in zones permitted under Zoning By-law No. 58-2016.",
    },
    dimensions: {
      fr: "Normes d’implantation et de superficie du poulailler et de l’enclos encadrées par le règlement de zonage n° 58-2016 (min. 0,37 m²/poule à l’intérieur et 0,92 m²/poule dans l’enclos).",
      en: "Coop and outdoor run placement and sizing governed by Zoning By-law No. 58-2016 (min. 0.37 m²/hen indoors and 0.92 m²/hen in run).",
    },
    summary: {
      fr: "Autorisé à Montréal-Est (ville liée) : jusqu’à 4 poules par résidence principale, avec demande d’implantation (frais de 25 $), sous réserve du nombre maximal de poulaillers permis sur le territoire.",
      en: "Allowed in Montréal-Est (independent city): up to 4 hens per principal residence with a coop permit ($25 fee), subject to the municipal cap on coops.",
    },
    rules: [
      {
        fr: "Maximum de 4 poules par lieu de résidence principale (selon le plafond de poulaillers disponibles à Montréal-Est).",
        en: "Maximum of 4 hens per principal residence (subject to the city-wide coop cap in Montréal-Est).",
      },
      {
        fr: "Demande préalable obligatoire auprès des Services citoyens; frais de 25 $ applicables après acceptation.",
        en: "Prior approval required through Citizen Services; $25 fee applies once approved.",
      },
      {
        fr: "Coqs interdits; commerce de poules ou vente d’œufs interdits.",
        en: "Roosters prohibited; commercial sale of chickens or eggs prohibited.",
      },
      {
        fr: "L’implantation du poulailler doit respecter les zones et normes du règlement de zonage n° 58-2016.",
        en: "Coop placement must comply with permitted zones and standards in Zoning By-law No. 58-2016.",
      },
    ],
    sources: [
      {
        title: {
          fr: "Animaux (section Poules) — Ville de Montréal-Est",
          en: "Animals (Chickens section, in French) — City of Montréal-Est",
        },
        publisher: { fr: "Ville de Montréal-Est", en: "City of Montréal-Est" },
        url: "https://ville.montreal-est.qc.ca/environnement/animaux/",
      },
      {
        title: {
          fr: "Réglementation municipale — Ville de Montréal-Est",
          en: "Municipal By-laws — City of Montréal-Est",
        },
        publisher: { fr: "Ville de Montréal-Est", en: "City of Montréal-Est" },
        url: "https://ville.montreal-est.qc.ca/vie-democratique/reglementation/",
      },
    ],
    boroughUrl: "https://ville.montreal-est.qc.ca/",
  },
  prohibitedCity({
    slug: "montreal-ouest",
    code: "MO",
    name: "Montréal-Ouest",
    shortName: "MoWest",
    neighbourhoods: ["Montreal West", "MoWest", "Westminster"],
    postalPrefixes: ["H4X"],
    legalBasis: {
      fr: "Règlements sur les animaux et le zonage (Montréal-Ouest)",
      en: "Animal and Zoning By-laws (Montreal West)",
    },
    summary: {
      fr: "Interdit. La Ville de Montréal-Ouest limite les permis animaliers aux chiens et aux chats et n’autorise pas les poules ni les poulaillers.",
      en: "Prohibited. The Town of Montreal West restricts pet permits to dogs and cats and does not allow chickens or coops.",
    },
    rules: [
      {
        fr: "Les règlements municipaux ne prévoient aucune autorisation pour la garde de volailles ou d’animaux agricoles.",
        en: "Municipal by-laws contain no provisions permitting poultry or agricultural animals.",
      },
      {
        fr: "Ville liée indépendante : le règlement 21-012 de la Ville de Montréal ne s’applique pas.",
        en: "Independent municipality: City of Montréal By-law 21-012 does not apply.",
      },
    ],
    boroughUrl: "https://montreal-ouest.ca/en/",
    sources: [
      {
        title: {
          fr: "Règlements municipaux — Ville de Montréal-Ouest",
          en: "Municipal By-laws — Town of Montreal West",
        },
        publisher: { fr: "Ville de Montréal-Ouest", en: "Town of Montreal West" },
        url: "https://montreal-ouest.ca/fr/services-aux-residents/services-administratifs/reglements-municipaux/",
      },
    ],
  }),
  prohibitedCity({
    slug: "pointe-claire",
    code: "PC",
    name: "Pointe-Claire",
    neighbourhoods: [
      "Village de Pointe-Claire",
      "Pointe-Claire Village",
      "Valois",
      "Cedar Park",
      "Lakeside",
      "Fairview",
      "West Island",
    ],
    postalPrefixes: ["H9R"],
    legalBasis: {
      fr: "Règlement de zonage (chap. 6, art. 6.10 — Garde d’animaux)",
      en: "Zoning By-law (Ch. 6, s. 6.10 — Keeping of animals)",
    },
    summary: {
      fr: "Interdit. À Pointe-Claire, l’article 6.10 du règlement de zonage interdit tout bâtiment accessoire destiné à garder des animaux autres que des animaux domestiques.",
      en: "Prohibited. In Pointe-Claire, section 6.10 of the Zoning By-law bans any accessory structure designed to house animals other than household pets.",
    },
    rules: [
      {
        fr: "À l’exception des animaleries, tout bâtiment ou abri conçu pour garder des animaux non domestiques (incluant poules et bétail) est interdit.",
        en: "Except for pet stores, any building or shelter designed to house non-domestic animals (including hens and livestock) is prohibited.",
      },
      {
        fr: "Aucun projet pilote de poules urbaines n’est en vigueur à Pointe-Claire.",
        en: "No urban chicken pilot project is currently in effect in Pointe-Claire.",
      },
    ],
    boroughUrl: "https://www.pointe-claire.ca/",
    sources: [
      {
        title: {
          fr: "Animaux domestiques — Ville de Pointe-Claire",
          en: "Domestic Animals — City of Pointe-Claire",
        },
        publisher: { fr: "Ville de Pointe-Claire", en: "City of Pointe-Claire" },
        url: "https://www.pointe-claire.ca/faune-flore-et-especes/animaux-domestiques",
      },
      {
        title: {
          fr: "Règlements municipaux — Ville de Pointe-Claire",
          en: "Municipal By-laws — City of Pointe-Claire",
        },
        publisher: { fr: "Ville de Pointe-Claire", en: "City of Pointe-Claire" },
        url: "https://www.pointe-claire.ca/affaires-juridiques/reglements-municipaux",
      },
    ],
  }),
  prohibitedCity({
    slug: "sainte-anne-de-bellevue",
    code: "BV",
    name: "Sainte-Anne-de-Bellevue",
    shortName: "Ste-Anne-de-Bellevue",
    neighbourhoods: [
      "Ste-Anne-de-Bellevue",
      "Sainte-Anne",
      "Campus Macdonald",
      "Macdonald Campus",
      "West Island",
    ],
    postalPrefixes: ["H9X"],
    legalBasis: {
      fr: "Règlement sur les animaux (n° 882) et règlement de zonage",
      en: "Animal By-law (No. 882) & Zoning By-law",
    },
    summary: {
      fr: "Interdit en zone résidentielle. Les dispositions sur la volaille ne visent que les zones agricoles ou usages fermiers autorisés.",
      en: "Prohibited in residential zones. Poultry provisions apply only to designated agricultural or farm zones.",
    },
    rules: [
      {
        fr: "La garde de poules n’est pas autorisée comme usage accessoire résidentiel dans les quartiers urbains.",
        en: "Keeping chickens is not permitted as a residential accessory use in urban neighbourhoods.",
      },
      {
        fr: "Les usages avicoles relèvent exclusivement des zones agricoles (ex. secteur du campus Macdonald).",
        en: "Poultry keeping is limited strictly to agricultural zones (e.g. Macdonald Campus area).",
      },
    ],
    boroughUrl: "https://www.ville.sainte-anne-de-bellevue.qc.ca/",
    sources: [
      {
        title: {
          fr: "Animaux — Ville de Sainte-Anne-de-Bellevue",
          en: "Animals — City of Sainte-Anne-de-Bellevue",
        },
        publisher: { fr: "Ville de Sainte-Anne-de-Bellevue", en: "City of Sainte-Anne-de-Bellevue" },
        url: "https://www.ville.sainte-anne-de-bellevue.qc.ca/citoyens/services/securite-publique/animaux",
      },
      {
        title: {
          fr: "Site officiel — Sainte-Anne-de-Bellevue",
          en: "Official portal — Sainte-Anne-de-Bellevue",
        },
        publisher: { fr: "Ville de Sainte-Anne-de-Bellevue", en: "City of Sainte-Anne-de-Bellevue" },
        url: "https://www.ville.sainte-anne-de-bellevue.qc.ca/",
      },
    ],
  }),
  {
    slug: "senneville",
    code: "SV",
    kind: "city",
    name: "Senneville",
    neighbourhoods: ["Village de Senneville", "Parc-nature du Cap-Saint-Jacques", "West Island"],
    postalPrefixes: ["H9X"],
    status: "restricted",
    badgeNote: {
      fr: "Zone RR-02 seulement",
      en: "Zone RR-02 only",
    },
    hens: { min: 1, max: 3 },
    roostersAllowed: false,
    coopCap: null,
    legalBasis: {
      fr: "Règlement de zonage n° 448 (art. 2.3.5 — Zone RR-02)",
      en: "Zoning By-law No. 448 (s. 2.3.5 — Zone RR-02)",
    },
    effectiveSince: {
      fr: "Règlement de zonage n° 448",
      en: "Zoning By-law No. 448",
    },
    registration: {
      fr: "Vérifiez que votre lot se trouve bien dans la zone résidentielle rurale RR-02 auprès du service d’urbanisme de Senneville avant toute installation.",
      en: "Confirm with Senneville’s urban planning department that your lot is in rural residential zone RR-02 before installing a coop.",
    },
    placement: {
      fr: "Usage accessoire à l’habitation autorisé exclusivement dans la zone RR-02 (résidentielle rurale); bâtiment accessoire soumis aux marges du règlement n° 448.",
      en: "Accessory residential use allowed exclusively in zone RR-02 (rural residential); accessory coop must meet By-law No. 448 setbacks.",
    },
    dimensions: {
      fr: "Bâtiment accessoire conforme aux normes du règlement de zonage n° 448 du Village de Senneville.",
      en: "Accessory structure must meet Village of Senneville Zoning By-law No. 448 standards.",
    },
    summary: {
      fr: "Autorisé uniquement dans la zone résidentielle rurale RR-02 (article 2.3.5 du règlement de zonage n° 448) : maximum 3 poules (femelles), aucun coq ni autre animal de ferme.",
      en: "Allowed exclusively in rural residential zone RR-02 (section 2.3.5 of Zoning By-law No. 448): maximum 3 hens (females only), no roosters or other farm animals.",
    },
    rules: [
      {
        fr: "Autorisé uniquement dans la zone RR-02 à titre d’usage accessoire à l’habitation (interdit dans les autres zones résidentielles).",
        en: "Permitted only in zone RR-02 as an accessory residential use (prohibited in all other residential zones).",
      },
      {
        fr: "Maximum de 3 poules (femelles) par terrain.",
        en: "Maximum of 3 hens (females only) per lot.",
      },
      {
        fr: "Coqs et tout autre animal de ferme strictement interdits.",
        en: "Roosters and all other farm animals strictly prohibited.",
      },
    ],
    sources: [
      {
        title: {
          fr: "Règlements municipaux (Zonage n° 448) — Village de Senneville",
          en: "Municipal By-laws (Zoning No. 448) — Village of Senneville",
        },
        publisher: { fr: "Village de Senneville", en: "Village of Senneville" },
        url: "https://www.senneville.ca/municipalite/reglementation-et-politiques/reglements-municipaux/",
      },
      {
        title: {
          fr: "Gestion animalière — Village de Senneville",
          en: "Animal Management — Village of Senneville",
        },
        publisher: { fr: "Village de Senneville", en: "Village of Senneville" },
        url: "https://www.senneville.ca/services/gestion-animaliere/",
      },
    ],
    boroughUrl: "https://www.senneville.ca/",
  },
  prohibitedCity({
    slug: "westmount",
    code: "WM",
    name: "Westmount",
    neighbourhoods: ["Victoria Village", "Village Victoria", "Greene", "Summit Woods", "Glen"],
    postalPrefixes: ["H3Y", "H3Z"],
    legalBasis: {
      fr: "Règlement sur les animaux n° 1522 et zonage (Westmount)",
      en: "Animal By-law No. 1522 and Zoning By-law (Westmount)",
    },
    summary: {
      fr: "Interdit. Les règlements de Westmount ne permettent ni les animaux de ferme ni les poules sur les propriétés résidentielles.",
      en: "Prohibited. Westmount’s by-laws do not permit farm animals or chickens on residential properties.",
    },
    rules: [
      {
        fr: "La réglementation municipale (n° 1522) vise les animaux domestiques (chiens, chats) et n’autorise pas la volaille.",
        en: "Municipal regulations (No. 1522) govern domestic pets (dogs, cats) and do not authorize poultry.",
      },
      {
        fr: "Ville liée indépendante : le règlement 21-012 de la Ville de Montréal ne s’applique pas.",
        en: "Independent municipality: City of Montréal By-law 21-012 does not apply.",
      },
    ],
    boroughUrl: "https://westmount.org/fr",
    sources: [
      {
        title: {
          fr: "Animaux — Ville de Westmount",
          en: "Animals — City of Westmount",
        },
        publisher: { fr: "Ville de Westmount", en: "City of Westmount" },
        url: "https://westmount.org/fr/services/services-municipaux/animaux",
      },
      {
        title: {
          fr: "Règlements municipaux — Ville de Westmount",
          en: "Municipal By-laws — City of Westmount",
        },
        publisher: { fr: "Ville de Westmount", en: "City of Westmount" },
        url: "https://westmount.org/fr/reglements",
      },
    ],
  }),
];

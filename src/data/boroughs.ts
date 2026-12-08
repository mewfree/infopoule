import { CITY_WIDE_SOURCES } from "./sources.ts";
import type { Borough, SourceRef } from "./types.ts";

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
      fr: `La garde de poules pondeuses en cour arrière est interdite dans ${config.name}. Aucune ordonnance d’arrondissement n’est en vigueur en vertu du règlement 21-012.`,
      en: `Keeping backyard laying hens is prohibited in ${config.name}. No borough ordinance is currently in force under By-law 21-012.`,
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
        fr: "Pour signaler une évolution réglementaire ou vérifier un projet communautaire, contactez le 311 ou votre bureau d’arrondissement.",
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

export const BOROUGHS: Borough[] = [
  {
    slug: "ahuntsic-cartierville",
    code: "AC",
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
      fr: "Min. 0,37 m²/poule à l’intérieur et 0,92 m²/poule dans l’enclos extérieur ; max. 10 m² au total et 2,5 m de hauteur.",
      en: "Min. 0.37 m²/hen indoors and 0.92 m²/hen in outdoor run; max. 10 m² total area and 2.5 m height.",
    },
    summary: {
      fr: "Autorisé dans le cadre d’un projet pilote actif pour les résidences unifamiliales, duplex et triplex (zones H1 à H3), avec permis annuel obligatoire.",
      en: "Allowed under an active pilot project for single-family homes, duplexes and triplexes (zones H1–H3), with mandatory annual registration.",
    },
    rules: [
      {
        fr: "Minimum 2 et maximum 5 poules pondeuses ; aucun poussin ni poule de moins de 16 semaines.",
        en: "Minimum 2 and maximum 5 laying hens; no chicks or hens under 16 weeks old.",
      },
      {
        fr: "Coqs strictement interdits ; élevage de poussins et couveuses artificielles interdits.",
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
        fr: "Vente d’œufs et abattage à domicile interdits ; fumier aux ordures dans un contenant hermétique uniquement.",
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
      fr: "Min. 0,37 m²/poule à l’intérieur et 0,92 m²/poule dans l’enclos extérieur ; max. 10 m² au total.",
      en: "Min. 0.37 m²/hen indoors and 0.92 m²/hen in outdoor run; max. 10 m² total footprint.",
    },
    summary: {
      fr: "Encadré par le projet pilote de l’ordonnance n° 6 (2 à 4 poules, plafond de 50 poulaillers). La fiche d’information figure encore sur la page des permis de MHM, mais n’est plus listée sur le portail central montreal.ca : vérifiez avant d’aménager.",
      en: "Governed by Ordinance No. 6 pilot project (2–4 hens, capped at 50 coops). The reference sheet remains on MHM’s permits page but is no longer listed on Montréal’s central summary page — verify before building.",
    },
    rules: [
      {
        fr: "Minimum 2 et maximum 4 poules pondeuses ; poussins et poules de moins de 16 semaines interdits.",
        en: "Minimum 2 and maximum 4 laying hens; chicks and hens under 16 weeks prohibited.",
      },
      {
        fr: "Coqs strictement interdits ; les poules doivent rester dans le poulailler ou sa volière en tout temps.",
        en: "Roosters strictly prohibited; hens must remain inside the coop or enclosed run at all times.",
      },
      {
        fr: "Poulailler 4 saisons fermé avec volière en cour arrière uniquement ; vente d’œufs et abattage interdits.",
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
      fr: "Inscription obligatoire et validation préalable par l’Éco de la Pointe-aux-Prairies (ÉcoPAP) ; limite de 50 poulaillers, premier arrivé, premier servi.",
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
        fr: "Minimum 2 et maximum 4 poules par poulailler ; coqs strictement interdits.",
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
        fr: "Affiche sanitaire (MAPAQ) installée en permanence à la vue sur le poulailler ; vente d’œufs interdite.",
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
      fr: "28 avril 2021 (domaine privé) ; 2011 (communautaire)",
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
      fr: "Seul arrondissement montréalais où la garde de poules pondeuses sur le domaine privé est autorisée de façon permanente (depuis le 28 avril 2021), sans plafond de poulaillers, avec inscription annuelle obligatoire.",
      en: "The only Montréal borough where private backyard hens are permanently authorized (since April 28, 2021), with no borough-wide coop cap and mandatory annual registration.",
    },
    rules: [
      {
        fr: "Minimum 2 et maximum 4 poules par poulailler ; coqs strictement interdits.",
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
        fr: "Les poules doivent rester en permanence à l’intérieur d’un poulailler fermé ; inscription renouvelée chaque année.",
        en: "Hens must remain inside a closed coop at all times; registration must be renewed every year.",
      },
      {
        fr: "Vente d’œufs et abattage interdits ; affiche MAPAQ obligatoire à l’entrée du poulailler ; déchets et fumier aux ordures dans un contenant hermétique.",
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
      fr: "Le Plan de développement de la communauté nourricière (2023–2026) de Verdun prévoyait d’évaluer un éventuel projet pilote, mais la garde de poules demeure interdite en cour arrière.",
      en: "Verdun’s 2023–2026 Nourishing Community Plan called for assessing a possible pilot project, but backyard chickens remain prohibited.",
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
      en: "Not to be confused with the town of Ville-Marie in Abitibi-Témiscamingue — residential backyard hens are prohibited in Montréal’s Ville-Marie borough.",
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
];

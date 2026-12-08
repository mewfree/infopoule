import type { ReconstitutedCity, SourceRef } from "./types.ts";

export const DATA_VERIFIED_AT = {
  fr: "7 décembre 2026",
  en: "December 7, 2026",
  iso: "2026-12-07",
} as const;

export const CITY_WIDE_SOURCES = {
  topicFr: {
    title: {
      fr: "Lapins, poules et cochons",
      en: "Rabbits, pigs and chickens (FR)",
    },
    publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
    url: "https://montreal.ca/sujets/lapins-poules-et-cochons",
    updatedAt: { fr: "25 nov. 2026", en: "Nov 25, 2026" },
  },
  topicEn: {
    title: {
      fr: "Rabbits, pigs and chickens (EN)",
      en: "Rabbits, pigs and chickens",
    },
    publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
    url: "https://montreal.ca/en/topics/rabbits-pigs-and-chickens",
    updatedAt: { fr: "25 nov. 2026", en: "Nov 25, 2026" },
  },
  authorizedSpeciesFr: {
    title: {
      fr: "Animaux de compagnie : nombre et espèces autorisés",
      en: "Pets: authorized species and numbers (FR)",
    },
    publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
    url: "https://montreal.ca/articles/animaux-de-compagnie-nombre-et-especes-autorises-67567",
    updatedAt: { fr: "17 avr. 2024", en: "Apr 17, 2024" },
  },
  authorizedSpeciesEn: {
    title: {
      fr: "Pets: authorized species and numbers (EN)",
      en: "Pets: authorized species and numbers",
    },
    publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
    url: "https://montreal.ca/en/articles/pets-authorized-species-and-numbers-67567",
    updatedAt: { fr: "17 avr. 2024", en: "Apr 17, 2024" },
  },
  bylaw21012: {
    title: {
      fr: "Règlement sur l’encadrement des animaux domestiques (21-012)",
      en: "By-law concerning domestic animals (21-012)",
    },
    publisher: { fr: "Ville de Montréal", en: "City of Montréal" },
    url: "https://montreal.ca/reglements-municipaux/recherche/60d7f1c2fd6531e4155a66e7",
  },
  mapaq: {
    title: {
      fr: "Élevage de poules en ville (MAPAQ)",
      en: "Keeping backyard chickens in urban areas (MAPAQ, in French)",
    },
    publisher: { fr: "Gouvernement du Québec", en: "Government of Québec" },
    url: "https://www.quebec.ca/agriculture-environnement-et-ressources-naturelles/agriculture/agriculture-urbaine/elevage-poules-en-ville",
  },
  cultiveTaVille: {
    title: {
      fr: "Petits élevages urbains : la garde de poules",
      en: "Urban livestock: keeping laying hens (in French)",
    },
    publisher: {
      fr: "Cultive ta ville (AU/LAB)",
      en: "Cultive ta ville (AU/LAB)",
    },
    url: "https://cultivetaville.com/fr/encyclopedie/petits-elevages-urbains--garde-poules-pondeuses/",
  },
} satisfies Record<string, SourceRef>;

export const REFERENCE_SOURCES: SourceRef[] = [
  CITY_WIDE_SOURCES.topicFr,
  CITY_WIDE_SOURCES.topicEn,
  CITY_WIDE_SOURCES.bylaw21012,
  CITY_WIDE_SOURCES.authorizedSpeciesFr,
  CITY_WIDE_SOURCES.mapaq,
  CITY_WIDE_SOURCES.cultiveTaVille,
];

/**
 * The 15 reconstituted municipalities (villes liées) on the Island of Montréal.
 * They are NOT boroughs of the City of Montréal and are not governed by By-law 21-012.
 */
export const RECONSTITUTED_CITIES: ReconstitutedCity[] = [
  { name: "Baie-D'Urfé", aliases: ["Baie d'Urfe", "Baie-D'Urfe"] },
  { name: "Beaconsfield", aliases: [] },
  { name: "Côte-Saint-Luc", aliases: ["CSL", "Cote-Saint-Luc", "Cote Saint Luc"] },
  { name: "Dollard-des-Ormeaux", aliases: ["DDO", "Dollard des Ormeaux"] },
  { name: "Dorval", aliases: [] },
  { name: "Hampstead", aliases: [] },
  { name: "Kirkland", aliases: [] },
  { name: "L'Île-Dorval", aliases: ["Ile-Dorval", "Dorval Island"] },
  { name: "Mont-Royal", aliases: ["Ville Mont-Royal", "VMR", "Town of Mount Royal", "TMR", "Mount Royal"] },
  { name: "Montréal-Est", aliases: ["Montreal-Est", "Montreal East"] },
  { name: "Montréal-Ouest", aliases: ["Montreal-Ouest", "Montreal West", "MoWest"] },
  { name: "Pointe-Claire", aliases: ["Pointe Claire"] },
  { name: "Sainte-Anne-de-Bellevue", aliases: ["Ste-Anne-de-Bellevue", "Sainte Anne de Bellevue"] },
  { name: "Senneville", aliases: [] },
  { name: "Westmount", aliases: [] },
];

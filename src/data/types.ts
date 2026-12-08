export type Locale = "fr" | "en";

export type LocalizedText = {
  fr: string;
  en: string;
};

export type ChickenStatus = "allowed" | "pilot" | "prohibited";

export type SourceRef = {
  title: LocalizedText;
  publisher: LocalizedText;
  url: string;
  updatedAt?: LocalizedText;
};

export type Borough = {
  slug: string;
  code: string;
  name: string;
  shortName?: string;
  neighbourhoods: string[];
  postalPrefixes: string[];
  status: ChickenStatus;
  badgeNote?: LocalizedText;
  hens: { min: number; max: number } | null;
  roostersAllowed: false;
  coopCap: number | null;
  legalBasis: LocalizedText;
  effectiveSince: LocalizedText | null;
  registration: LocalizedText | null;
  placement: LocalizedText | null;
  dimensions: LocalizedText | null;
  summary: LocalizedText;
  rules: LocalizedText[];
  note?: LocalizedText;
  sources: SourceRef[];
  boroughUrl: string;
};

export type ReconstitutedCity = {
  name: string;
  aliases: string[];
};

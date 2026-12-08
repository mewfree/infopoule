export type Locale = "fr" | "en";

export type LocalizedText = {
  fr: string;
  en: string;
};

export type TerritoryKind = "borough" | "city";

export type ChickenStatus = "allowed" | "pilot" | "restricted" | "prohibited";

export type SourceRef = {
  title: LocalizedText;
  publisher: LocalizedText;
  url: string;
  updatedAt?: LocalizedText;
};

export type Borough = {
  slug: string;
  code: string;
  kind: TerritoryKind;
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

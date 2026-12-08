import { BOROUGHS } from "../data/boroughs.ts";
import type { Borough, Locale } from "../data/types.ts";
import { getDict, pathForRoute } from "../i18n.ts";
import type { BoroughMatch, StatusFilter } from "../lib/search.ts";
import { StatusBadge } from "./status-badge.tsx";

type Props = {
  locale: Locale;
  query: string;
  statusFilter: StatusFilter;
  onStatusFilter: (value: StatusFilter) => void;
  matches: BoroughMatch[];
  selectedSlug: string | null;
  onSelect: (borough: Borough) => void;
};

export function BoroughDirectory({
  locale,
  query,
  statusFilter,
  onStatusFilter,
  matches,
  selectedSlug,
  onSelect,
}: Props) {
  const t = getDict(locale);
  const counts = {
    all: BOROUGHS.length,
    allowed: BOROUGHS.filter((b) => b.status === "allowed").length,
    pilot: BOROUGHS.filter((b) => b.status === "pilot").length,
    restricted: BOROUGHS.filter((b) => b.status === "restricted").length,
    prohibited: BOROUGHS.filter((b) => b.status === "prohibited").length,
  };

  const isGrouped = !query.trim() && statusFilter === "all";
  const permittedMatches = isGrouped
    ? matches
        .filter((m) => m.borough.status !== "prohibited")
        .sort((a, b) => a.borough.name.localeCompare(b.borough.name, "fr-CA"))
    : [];
  const prohibitedMatches = isGrouped
    ? matches
        .filter((m) => m.borough.status === "prohibited")
        .sort((a, b) => a.borough.name.localeCompare(b.borough.name, "fr-CA"))
    : [];

  const filters: { id: StatusFilter; label: string; count: number }[] = [
    { id: "all", label: t.search.allFilter, count: counts.all },
    { id: "allowed", label: t.statusLabel.allowed, count: counts.allowed },
    { id: "pilot", label: t.statusLabel.pilot, count: counts.pilot },
    { id: "restricted", label: t.statusLabel.restricted, count: counts.restricted },
    { id: "prohibited", label: t.statusLabel.prohibited, count: counts.prohibited },
  ];

  return (
    <section
      id="directory"
      aria-label={t.table.territory}
      className="space-y-6 border-t border-ink pt-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
          {locale === "fr"
            ? "Les 34 territoires de l’île"
            : "All 34 territories on the island"}
        </h2>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold tracking-wide">
          {filters.map((f) => {
            const active = statusFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onStatusFilter(f.id)}
                aria-pressed={active}
                className={`cursor-pointer border-b-2 pb-0.5 transition-colors ${
                  active
                    ? "border-ink text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {f.label}{" "}
                <span className="font-mono text-[11px] font-normal text-muted">({f.count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {matches.length === 0 ? (
        <div className="border-t border-line py-8">
          <p className="text-sm font-medium text-ink">{t.search.noResultsTitle}</p>
          <p className="mt-1 max-w-lg text-sm text-muted">{t.search.noResultsBody}</p>
        </div>
      ) : isGrouped ? (
        <div className="space-y-8">
          <IndexList
            heading={`${t.groups.permittedHeading} (${permittedMatches.length})`}
            matches={permittedMatches}
            locale={locale}
            selectedSlug={selectedSlug}
            onSelect={onSelect}
          />
          <IndexList
            heading={`${t.groups.prohibitedHeading} (${prohibitedMatches.length})`}
            matches={prohibitedMatches}
            locale={locale}
            selectedSlug={selectedSlug}
            onSelect={onSelect}
          />
        </div>
      ) : (
        <IndexList
          heading={t.groups.resultsHeading(matches.length)}
          matches={matches}
          locale={locale}
          selectedSlug={selectedSlug}
          onSelect={onSelect}
        />
      )}
    </section>
  );
}

function IndexList({
  heading,
  matches,
  locale,
  selectedSlug,
  onSelect,
}: {
  heading: string;
  matches: BoroughMatch[];
  locale: Locale;
  selectedSlug: string | null;
  onSelect: (borough: Borough) => void;
}) {
  const t = getDict(locale);

  return (
    <div>
      <p className="kicker mb-2 text-ink">{heading}</p>
      <ul className="divide-y divide-line border-y border-line">
        {matches.map(({ borough, reason }) => {
          const isSelected = selectedSlug === borough.slug;
          const href = pathForRoute({ locale, boroughSlug: borough.slug });
          return (
            <li key={borough.slug}>
              <a
                href={href}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onSelect(borough);
                }}
                aria-current={isSelected ? "page" : undefined}
                className={`group grid grid-cols-1 gap-1.5 py-3 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-4 ${
                  isSelected
                    ? "bg-wash px-2.5 -mx-2.5"
                    : "hover:bg-wash/60 hover:px-2.5 hover:-mx-2.5"
                }`}
              >
                <div className="sm:col-span-5">
                  <span className="text-[15px] font-medium text-ink">{borough.name}</span>
                  {borough.kind === "city" ? (
                    <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.04em] text-muted">
                      {t.kindLabel.city}
                    </span>
                  ) : null}
                  {borough.badgeNote ? (
                    <span className="ml-2 font-mono text-[11px] text-caution">
                      ({borough.badgeNote[locale]})
                    </span>
                  ) : null}
                  {reason.kind === "neighbourhood" ? (
                    <span className="mt-0.5 block font-mono text-[11px] text-accent">
                      {t.search.matchedViaNeighbourhood(reason.value)}
                    </span>
                  ) : reason.kind === "postal" ? (
                    <span className="mt-0.5 block font-mono text-[11px] text-accent">
                      {t.search.matchedViaPostal(reason.value)}
                    </span>
                  ) : null}
                </div>

                <div className="sm:col-span-3">
                  <StatusBadge status={borough.status} locale={locale} />
                </div>

                <div className="font-mono text-xs text-ink sm:col-span-1">
                  {borough.hens
                    ? t.table.hensRange(borough.hens.min, borough.hens.max)
                    : t.table.none}
                </div>

                <div className="flex items-baseline justify-between gap-2 text-xs text-muted sm:col-span-3 sm:justify-end sm:text-right">
                  <span className="truncate">{borough.legalBasis[locale]}</span>
                  <span className="shrink-0 font-mono text-muted group-hover:text-ink" aria-hidden="true">
                    →
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

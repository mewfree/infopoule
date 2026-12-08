import { BOROUGHS } from "../data/boroughs.ts";
import type { Borough, Locale } from "../data/types.ts";
import { getDict, pathForRoute } from "../i18n.ts";
import {
  findReconstitutedCity,
  searchBoroughs,
  type BoroughMatch,
  type StatusFilter,
} from "../lib/search.ts";
import { StatusBadge } from "./status-badge.tsx";

const QUICK_PICKS = ["Rosemont", "Mile End", "Hochelaga", "NDG", "Ahuntsic", "Lachine", "Verdun"];

type Props = {
  locale: Locale;
  query: string;
  onQuery: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusFilter: (value: StatusFilter) => void;
  selectedSlug: string | null;
  onSelect: (borough: Borough) => void;
};

export function BoroughDirectory({
  locale,
  query,
  onQuery,
  statusFilter,
  onStatusFilter,
  selectedSlug,
  onSelect,
}: Props) {
  const t = getDict(locale);
  const counts = {
    all: BOROUGHS.length,
    allowed: BOROUGHS.filter((b) => b.status === "allowed").length,
    pilot: BOROUGHS.filter((b) => b.status === "pilot").length,
    prohibited: BOROUGHS.filter((b) => b.status === "prohibited").length,
  };

  const matches = searchBoroughs(query, statusFilter);
  const reconstituted = query.trim() ? findReconstitutedCity(query) : null;

  const isGrouped = !query.trim() && statusFilter === "all";
  const permittedMatches = isGrouped
    ? matches.filter((m) => m.borough.status === "allowed" || m.borough.status === "pilot")
    : [];
  const prohibitedMatches = isGrouped
    ? matches.filter((m) => m.borough.status === "prohibited")
    : [];

  const filters: { id: StatusFilter; label: string; count: number }[] = [
    { id: "all", label: t.search.allFilter, count: counts.all },
    { id: "allowed", label: t.statusLabel.allowed, count: counts.allowed },
    { id: "pilot", label: t.statusLabel.pilot, count: counts.pilot },
    { id: "prohibited", label: t.statusLabel.prohibited, count: counts.prohibited },
  ];

  return (
    <section aria-label={t.search.label} className="space-y-6">
      <div className="space-y-3">
        <label htmlFor="borough-search" className="kicker block">
          {t.search.label}
        </label>

        <div className="relative">
          <input
            id="borough-search"
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={t.search.placeholder}
            autoComplete="off"
            spellCheck={false}
            className="w-full border border-line bg-paper px-4 py-3 pr-20 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none sm:text-base"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer px-2 py-1 font-mono text-[11px] uppercase tracking-[0.04em] text-muted transition-colors hover:text-ink"
            >
              {t.search.clear}
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold tracking-wide">
            {filters.map((f) => {
              const active = statusFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onStatusFilter(f.id)}
                  aria-pressed={active}
                  className={`cursor-pointer border-b-2 pb-1 transition-colors ${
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

          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.04em]">
              {t.search.quickPicksLabel}
            </span>
            {QUICK_PICKS.map((pick) => (
              <button
                key={pick}
                type="button"
                onClick={() => {
                  onStatusFilter("all");
                  onQuery(pick);
                }}
                className="cursor-pointer border border-line px-2 py-0.5 text-xs text-muted transition-colors hover:border-ink hover:text-ink"
              >
                {pick}
              </button>
            ))}
          </div>
        </div>
      </div>

      {reconstituted ? (
        <div className="border-l-2 border-accent bg-wash/60 px-4 py-3.5 text-sm">
          <p className="font-semibold text-ink">{t.search.reconstitutedTitle(reconstituted.name)}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
            {t.search.reconstitutedBody(reconstituted.name)}
          </p>
        </div>
      ) : null}

      {matches.length === 0 ? (
        <div className="border-t border-line py-10 text-center">
          <p className="text-base font-medium text-ink">{t.search.noResultsTitle}</p>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
            {t.search.noResultsBody}
          </p>
        </div>
      ) : isGrouped ? (
        <div className="space-y-10">
          <DirectoryTable
            heading={`${t.groups.permittedHeading} (${permittedMatches.length})`}
            matches={permittedMatches}
            locale={locale}
            selectedSlug={selectedSlug}
            onSelect={onSelect}
          />
          <DirectoryTable
            heading={`${t.groups.prohibitedHeading} (${prohibitedMatches.length})`}
            matches={prohibitedMatches}
            locale={locale}
            selectedSlug={selectedSlug}
            onSelect={onSelect}
          />
        </div>
      ) : (
        <DirectoryTable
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

function DirectoryTable({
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
      <div className="flex items-baseline justify-between border-b border-ink pb-2">
        <h2 className="kicker text-ink">{heading}</h2>
      </div>

      <div className="hidden grid-cols-12 gap-4 border-b border-line py-2 sm:grid">
        <span className="kicker col-span-5">{t.table.borough}</span>
        <span className="kicker col-span-3">{t.table.status}</span>
        <span className="kicker col-span-1">{t.table.hens}</span>
        <span className="kicker col-span-3 text-right">{t.table.basis}</span>
      </div>

      <ul className="divide-y divide-line border-b border-line">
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
                className={`group grid grid-cols-1 gap-2 py-3.5 transition-colors sm:grid-cols-12 sm:items-center sm:gap-4 ${
                  isSelected ? "bg-wash/80 px-3 -mx-3" : "hover:bg-wash/50 hover:px-3 hover:-mx-3"
                }`}
              >
                <div className="sm:col-span-5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-sm font-medium text-ink sm:text-[15px]">
                      {borough.name}
                    </span>
                    {borough.badgeNote ? (
                      <span className="font-mono text-[10px] uppercase tracking-[0.03em] text-caution">
                        · {borough.badgeNote[locale]}
                      </span>
                    ) : null}
                  </div>
                  {reason.kind === "neighbourhood" ? (
                    <p className="mt-0.5 font-mono text-[11px] text-accent">
                      {t.search.matchedViaNeighbourhood(reason.value)}
                    </p>
                  ) : reason.kind === "postal" ? (
                    <p className="mt-0.5 font-mono text-[11px] text-accent">
                      {t.search.matchedViaPostal(reason.value)}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:block">
                  <StatusBadge status={borough.status} locale={locale} />
                  <span className="font-mono text-xs text-muted sm:hidden">
                    {borough.hens
                      ? t.table.hensRange(borough.hens.min, borough.hens.max)
                      : t.table.none}
                  </span>
                </div>

                <div className="hidden font-mono text-xs text-ink sm:col-span-1 sm:block">
                  {borough.hens
                    ? t.table.hensRange(borough.hens.min, borough.hens.max)
                    : t.table.none}
                </div>

                <div className="flex items-center justify-between gap-2 text-xs text-muted sm:col-span-3 sm:justify-end sm:text-right">
                  <span className="truncate">{borough.legalBasis[locale]}</span>
                  <span
                    className="shrink-0 font-mono text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                    aria-hidden="true"
                  >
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

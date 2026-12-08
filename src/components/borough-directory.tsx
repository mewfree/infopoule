import { BOROUGHS } from "../data/boroughs.ts";
import type { Borough, Locale } from "../data/types.ts";
import { getDict, pathForRoute } from "../i18n.ts";
import type { BoroughMatch, StatusFilter } from "../lib/search.ts";
import { HenIcon } from "./chicken-art.tsx";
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
    prohibited: BOROUGHS.filter((b) => b.status === "prohibited").length,
  };

  const isGrouped = !query.trim() && statusFilter === "all";
  const permittedMatches = isGrouped
    ? matches.filter((m) => m.borough.status === "allowed" || m.borough.status === "pilot")
    : [];
  const prohibitedMatches = isGrouped
    ? matches.filter((m) => m.borough.status === "prohibited")
    : [];

  const filters: { id: StatusFilter; label: string; count: number; dot?: string }[] = [
    { id: "all", label: t.search.allFilter, count: counts.all },
    { id: "allowed", label: t.statusLabel.allowed, count: counts.allowed, dot: "bg-positive" },
    { id: "pilot", label: t.statusLabel.pilot, count: counts.pilot, dot: "bg-yolk" },
    {
      id: "prohibited",
      label: t.statusLabel.prohibited,
      count: counts.prohibited,
      dot: "bg-negative",
    },
  ];

  return (
    <section id="directory" aria-label={t.table.borough} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => {
            const active = statusFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onStatusFilter(f.id)}
                aria-pressed={active}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-card text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {f.dot ? (
                  <span className={`h-1.5 w-1.5 rounded-full ${f.dot}`} aria-hidden="true" />
                ) : null}
                <span>{f.label}</span>
                <span className="font-mono text-[11px] opacity-75">{f.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {matches.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line bg-card/60 px-6 py-10 text-center">
          <p className="text-base font-semibold text-ink">{t.search.noResultsTitle}</p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">{t.search.noResultsBody}</p>
        </div>
      ) : isGrouped ? (
        <div className="space-y-8">
          <div>
            <h2 className="kicker mb-3 text-ink">
              {t.groups.permittedHeading} ({permittedMatches.length})
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {permittedMatches.map((m) => (
                <BoroughCard
                  key={m.borough.slug}
                  match={m}
                  locale={locale}
                  isSelected={selectedSlug === m.borough.slug}
                  onSelect={onSelect}
                  featured
                />
              ))}
            </div>
          </div>

          <div>
            <h2 className="kicker mb-3 text-muted">
              {t.groups.prohibitedHeading} ({prohibitedMatches.length})
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {prohibitedMatches.map((m) => (
                <BoroughCard
                  key={m.borough.slug}
                  match={m}
                  locale={locale}
                  isSelected={selectedSlug === m.borough.slug}
                  onSelect={onSelect}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="kicker mb-3 text-ink">{t.groups.resultsHeading(matches.length)}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((m) => (
              <BoroughCard
                key={m.borough.slug}
                match={m}
                locale={locale}
                isSelected={selectedSlug === m.borough.slug}
                onSelect={onSelect}
                featured={m.borough.status !== "prohibited"}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function BoroughCard({
  match,
  locale,
  isSelected,
  onSelect,
  featured = false,
}: {
  match: BoroughMatch;
  locale: Locale;
  isSelected: boolean;
  onSelect: (borough: Borough) => void;
  featured?: boolean;
}) {
  const { borough, reason } = match;
  const t = getDict(locale);
  const href = pathForRoute({ locale, boroughSlug: borough.slug });

  const accentBorder = isSelected
    ? "border-ink ring-1 ring-ink"
    : borough.status === "allowed"
      ? "border-positive/40 hover:border-positive"
      : borough.status === "pilot"
        ? "border-caution/40 hover:border-caution"
        : "border-line hover:border-ink/60";

  return (
    <a
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        onSelect(borough);
      }}
      aria-current={isSelected ? "page" : undefined}
      className={`group flex flex-col justify-between rounded-xl border bg-card transition-all hover:-translate-y-0.5 ${
        featured ? "p-4" : "p-3.5"
      } ${accentBorder}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <StatusBadge status={borough.status} locale={locale} />
          {borough.hens ? (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink">
              <span className={borough.status === "allowed" ? "text-positive" : "text-caution"}>
                <HenIcon className="h-3.5 w-3.5" />
              </span>
              {t.table.hensRange(borough.hens.min, borough.hens.max)}
            </span>
          ) : (
            <span className="font-mono text-[11px] text-muted">{borough.code}</span>
          )}
        </div>

        <p className={`mt-2 font-semibold text-ink ${featured ? "text-base" : "text-sm"}`}>
          {borough.name}
        </p>

        {featured ? (
          <p className="mt-1 text-xs leading-relaxed text-muted">{borough.legalBasis[locale]}</p>
        ) : null}

        {borough.badgeNote ? (
          <p className="mt-1.5 font-mono text-[11px] text-caution">
            {borough.badgeNote[locale]}
          </p>
        ) : null}

        {reason.kind === "neighbourhood" ? (
          <p className="mt-1.5 font-mono text-[11px] text-accent">
            {t.search.matchedViaNeighbourhood(reason.value)}
          </p>
        ) : reason.kind === "postal" ? (
          <p className="mt-1.5 font-mono text-[11px] text-accent">
            {t.search.matchedViaPostal(reason.value)}
          </p>
        ) : null}
      </div>

      {featured ? (
        <div className="mt-3 flex items-center justify-between border-t border-line/70 pt-2.5 text-xs text-muted">
          <span>
            {borough.coopCap != null
              ? t.detail.coopCapValue(borough.coopCap)
              : t.detail.coopCapNone}
          </span>
          <span className="font-mono text-ink transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </div>
      ) : null}
    </a>
  );
}

import { useState } from "react";
import { BOROUGH_SHAPES, MAP_HEIGHT, MAP_WIDTH } from "../data/borough-paths.ts";
import { BOROUGHS } from "../data/boroughs.ts";
import type { Borough, ChickenStatus, Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";
import { StatusBadge } from "./status-badge.tsx";

const FILL_BASE: Record<ChickenStatus, string> = {
  allowed: "fill-positive/85 hover:fill-positive",
  pilot: "fill-yolk/85 hover:fill-yolk",
  prohibited: "fill-wash hover:fill-line",
};

const FILL_SELECTED: Record<ChickenStatus, string> = {
  allowed: "fill-positive",
  pilot: "fill-yolk",
  prohibited: "fill-negative/25",
};

type Props = {
  locale: Locale;
  selectedSlug: string | null;
  highlightedSlugs: Set<string> | null;
  onSelect: (borough: Borough) => void;
};

export function MontrealMap({
  locale,
  selectedSlug,
  highlightedSlugs,
  onSelect,
}: Props) {
  const t = getDict(locale);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const previewSlug = hoveredSlug ?? selectedSlug;
  const previewBorough = previewSlug
    ? (BOROUGHS.find((b) => b.slug === previewSlug) ?? null)
    : null;

  return (
    <section
      aria-label={locale === "fr" ? "Carte interactive des 19 arrondissements de Montréal" : "Interactive map of Montréal’s 19 boroughs"}
      className="overflow-hidden rounded-xl border border-line bg-card shadow-[0_1px_0_var(--color-line)]"
    >
      {/* Top interactive status bar */}
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-line bg-wash/45 px-4 py-2.5 sm:px-5">
        {previewBorough ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <StatusBadge status={previewBorough.status} locale={locale} />
            <span className="text-sm font-semibold text-ink">{previewBorough.name}</span>
            {previewBorough.hens ? (
              <span className="font-mono text-xs text-muted">
                · {t.table.hensRange(previewBorough.hens.min, previewBorough.hens.max)}{" "}
                {locale === "fr" ? "poules" : "hens"}
              </span>
            ) : previewBorough.badgeNote ? (
              <span className="font-mono text-xs text-caution">
                · {previewBorough.badgeNote[locale]}
              </span>
            ) : null}
          </div>
        ) : (
          <p className="text-xs text-muted sm:text-sm">
            {locale === "fr"
              ? "Cliquez un arrondissement sur la carte pour voir son verdict et ses règles."
              : "Click any borough on the map to see its verdict and rules."}
          </p>
        )}

        <span className="hidden font-mono text-[11px] uppercase tracking-[0.04em] text-muted sm:inline">
          {locale === "fr" ? "19 arrondissements" : "19 boroughs"}
        </span>
      </div>

      {/* SVG Map Canvas */}
      <div className="map-dots relative px-2 py-4 sm:px-6 sm:py-5">
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="mx-auto block h-auto w-full max-w-4xl select-none"
          role="img"
          aria-label={
            locale === "fr"
              ? "Carte des arrondissements de Montréal indiquant où les poules sont permises"
              : "Map of Montréal boroughs showing where backyard chickens are allowed"
          }
        >
          <defs>
            {/* Subtle diagonal hatch for Lachine (pilot requested Oct 2026) */}
            <pattern
              id="lachine-hatch"
              width="8"
              height="8"
              patternTransform="rotate(45)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="8" height="8" fill="var(--color-wash)" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="var(--color-caution)"
                strokeWidth="2"
                strokeOpacity="0.45"
              />
            </pattern>
          </defs>

          {/* Subtle river labels in STM island orientation */}
          <text
            x="230"
            y="42"
            className="fill-muted/55 font-mono text-[11px] uppercase tracking-[0.14em]"
          >
            {locale === "fr" ? "Rivière des Prairies" : "Rivière des Prairies"}
          </text>
          <text
            x="555"
            y="418"
            className="fill-muted/55 font-mono text-[11px] uppercase tracking-[0.14em]"
          >
            {locale === "fr" ? "Fleuve Saint-Laurent" : "St. Lawrence River"}
          </text>

          {/* Borough polygons */}
          {BOROUGHS.map((borough) => {
            const shape = BOROUGH_SHAPES[borough.slug];
            if (!shape) return null;
            const isSelected = selectedSlug === borough.slug;
            const isHovered = hoveredSlug === borough.slug;
            const isDimmed =
              highlightedSlugs !== null && !highlightedSlugs.has(borough.slug) && !isSelected;
            const isLachine = borough.slug === "lachine" && !isSelected;

            const fillClass = isSelected
              ? FILL_SELECTED[borough.status]
              : isLachine
                ? ""
                : FILL_BASE[borough.status];

            return (
              <g
                key={borough.slug}
                className="cursor-pointer focus:outline-none"
                tabIndex={0}
                role="button"
                aria-label={`${borough.name} — ${t.statusLabel[borough.status]}`}
                aria-pressed={isSelected}
                onMouseEnter={() => setHoveredSlug(borough.slug)}
                onMouseLeave={() => setHoveredSlug((cur) => (cur === borough.slug ? null : cur))}
                onFocus={() => setHoveredSlug(borough.slug)}
                onBlur={() => setHoveredSlug((cur) => (cur === borough.slug ? null : cur))}
                onClick={() => onSelect(borough)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(borough);
                  }
                }}
              >
                <path
                  d={shape.d}
                  fill={isLachine ? "url(#lachine-hatch)" : undefined}
                  className={`transition-all duration-150 ${fillClass}`}
                  stroke={isSelected || isHovered ? "var(--color-ink)" : "var(--color-paper)"}
                  strokeWidth={isSelected ? 2.6 : isHovered ? 2 : 1.4}
                  strokeLinejoin="round"
                  opacity={isDimmed ? 0.32 : 1}
                />
              </g>
            );
          })}

          {/* Pins & short labels for the 4 open boroughs (always visible!) */}
          {BOROUGHS.filter((b) => b.status === "allowed" || b.status === "pilot").map((borough) => {
            const shape = BOROUGH_SHAPES[borough.slug];
            if (!shape) return null;
            const isSelected = selectedSlug === borough.slug;
            const isDimmed =
              highlightedSlugs !== null && !highlightedSlugs.has(borough.slug) && !isSelected;

            // Fine-tune pin positions slightly so neighbouring RPP & MHM never crowd
            const dx =
              borough.slug === "rosemont-la-petite-patrie"
                ? -6
                : borough.slug === "mercier-hochelaga-maisonneuve"
                  ? 10
                  : 0;
            const dy =
              borough.slug === "riviere-des-prairies-pointe-aux-trembles" ? 6 : 0;

            const x = shape.cx + dx;
            const y = shape.cy + dy;
            const tag =
              borough.slug === "rosemont-la-petite-patrie"
                ? "RPP"
                : borough.slug === "ahuntsic-cartierville"
                  ? "AC"
                  : borough.slug === "mercier-hochelaga-maisonneuve"
                    ? "MHM"
                    : "RDP–PAT";

            return (
              <g
                key={`pin-${borough.slug}`}
                transform={`translate(${x}, ${y})`}
                className="pointer-events-none transition-opacity duration-150"
                opacity={isDimmed ? 0.3 : 1}
              >
                <circle
                  r={isSelected ? 15 : 13}
                  fill="var(--color-card)"
                  stroke="var(--color-ink)"
                  strokeWidth={isSelected ? 2.2 : 1.6}
                />
                {/* Mini hen glyph centered inside badge */}
                <g transform="translate(-8.5, -8.5) scale(0.72)">
                  <path
                    fill={
                      borough.status === "allowed"
                        ? "var(--color-positive)"
                        : "var(--color-caution)"
                    }
                    d="M15.4 5.2c0-.9.7-1.6 1.6-1.6.5 0 1 .3 1.3.7.3-.2.6-.3 1-.3.9 0 1.6.7 1.6 1.6 0 .7-.5 1.3-1.1 1.5v.5c0 1.1-.4 2.1-1.2 2.8l1.5.9-1.5.8c-.4 2.8-2.7 5.2-6 5.2-3.4 0-6-2.2-6.6-5.4-.5.2-1 .3-1.6.3v-1.7c1.2 0 2-.6 2.4-1.5.6 1.2 1.9 1.9 3.6 1.9 2.2 0 3.8-1.5 4.4-3.8.2-.7.6-1.3.6-1.9Z"
                  />
                  <path
                    d="M10.8 17.4v2.6m3.2-2.6v2.6"
                    stroke="var(--color-ink)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </g>
                <text
                  y={25}
                  textAnchor="middle"
                  className="fill-ink font-mono text-[10px] font-semibold"
                  paintOrder="stroke"
                  stroke="var(--color-paper)"
                  strokeWidth="3.5"
                >
                  {tag}
                </text>
              </g>
            );
          })}

          {/* Subtle rotated compass rose (True North vs Montréal North) */}
          <g transform="translate(766, 392)" className="pointer-events-none opacity-65">
            <circle r="18" fill="var(--color-paper)" stroke="var(--color-line)" strokeWidth="1.2" />
            <g transform="rotate(34)">
              <polygon points="0,-12 3.5,2 0,-1 -3.5,2" fill="var(--color-ink)" />
              <polygon points="0,12 3.5,-2 0,1 -3.5,-2" fill="var(--color-line)" />
            </g>
            <text
              x="0"
              y="30"
              textAnchor="middle"
              className="fill-muted font-mono text-[9px] uppercase"
            >
              N
            </text>
          </g>
        </svg>
      </div>

      {/* Legend strip */}
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-line bg-wash/35 px-4 py-2.5 text-xs text-muted sm:px-5">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-xs bg-positive" aria-hidden="true" />
            <span className="text-ink font-medium">{t.statusLabel.allowed}</span>
            <span className="font-mono text-[11px]">(1)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-xs bg-yolk" aria-hidden="true" />
            <span className="text-ink font-medium">{t.statusLabel.pilot}</span>
            <span className="font-mono text-[11px]">(3)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-xs border border-line bg-wash" aria-hidden="true" />
            <span>{t.statusLabel.prohibited}</span>
            <span className="font-mono text-[11px]">(15)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-xs border border-caution/60"
              style={{
                background:
                  "repeating-linear-gradient(45deg, var(--color-wash), var(--color-wash) 2px, color-mix(in oklab, var(--color-caution) 40%, transparent) 2px, color-mix(in oklab, var(--color-caution) 40%, transparent) 4px)",
              }}
              aria-hidden="true"
            />
            <span>
              {locale === "fr" ? "Pilote demandé (Lachine)" : "Pilot requested (Lachine)"}
            </span>
          </span>
        </div>

        <span className="font-mono text-[11px] text-muted">
          {locale === "fr" ? "Zones blanches = villes liées" : "White gaps = independent cities"}
        </span>
      </div>
    </section>
  );
}

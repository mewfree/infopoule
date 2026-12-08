import { useState } from "react";
import { BOROUGH_SHAPES, MAP_HEIGHT, MAP_WIDTH } from "../data/borough-paths.ts";
import { BOROUGHS } from "../data/boroughs.ts";
import type { Borough, ChickenStatus, Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";

const FILL_BASE: Record<ChickenStatus, string> = {
  allowed: "fill-positive/85 hover:fill-positive",
  pilot: "fill-yolk/85 hover:fill-yolk",
  prohibited: "fill-wash hover:fill-line",
};

const FILL_SELECTED: Record<ChickenStatus, string> = {
  allowed: "fill-positive",
  pilot: "fill-yolk",
  prohibited: "fill-negative/30",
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

  const hovered = hoveredSlug
    ? (BOROUGHS.find((b) => b.slug === hoveredSlug) ?? null)
    : null;

  return (
    <div className="space-y-3">
      {/* Minimal hover readout line */}
      <div className="flex min-h-5 items-baseline justify-between gap-4 font-mono text-xs">
        {hovered ? (
          <p className="text-ink">
            <span className="font-medium">{hovered.name}</span>
            <span className="text-muted"> — {t.statusLabel[hovered.status]}</span>
          </p>
        ) : (
          <p className="text-muted">
            {locale === "fr"
              ? "Cliquez un arrondissement sur la carte."
              : "Click a borough on the map."}
          </p>
        )}
      </div>

      {/* Frameless SVG map directly on paper */}
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="block h-auto w-full select-none"
        role="img"
        aria-label={
          locale === "fr"
            ? "Carte des 19 arrondissements de Montréal"
            : "Map of Montréal’s 19 boroughs"
        }
      >
        <defs>
          <pattern
            id="lachine-hatch"
            width="7"
            height="7"
            patternTransform="rotate(45)"
            patternUnits="userSpaceOnUse"
          >
            <rect width="7" height="7" fill="var(--color-wash)" />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="7"
              stroke="var(--color-caution)"
              strokeWidth="1.8"
              strokeOpacity="0.5"
            />
          </pattern>
        </defs>

        <text
          x="220"
          y="42"
          className="fill-muted/50 font-mono text-[10px] uppercase tracking-[0.14em]"
        >
          Rivière des Prairies
        </text>
        <text
          x="545"
          y="418"
          className="fill-muted/50 font-mono text-[10px] uppercase tracking-[0.14em]"
        >
          {locale === "fr" ? "Fleuve Saint-Laurent" : "St. Lawrence River"}
        </text>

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
                className={`transition-colors duration-100 ${fillClass}`}
                stroke={isSelected || isHovered ? "var(--color-ink)" : "var(--color-paper)"}
                strokeWidth={isSelected ? 2.5 : isHovered ? 1.8 : 1.3}
                strokeLinejoin="round"
                opacity={isDimmed ? 0.25 : 1}
              />
            </g>
          );
        })}

        {/* Clean map callout codes on the 4 open boroughs */}
        {BOROUGHS.filter((b) => b.status === "allowed" || b.status === "pilot").map((borough) => {
          const shape = BOROUGH_SHAPES[borough.slug];
          if (!shape) return null;
          const isSelected = selectedSlug === borough.slug;
          const isDimmed =
            highlightedSlugs !== null && !highlightedSlugs.has(borough.slug) && !isSelected;

          const dx =
            borough.slug === "rosemont-la-petite-patrie"
              ? -4
              : borough.slug === "mercier-hochelaga-maisonneuve"
                ? 8
                : 0;
          const dy = borough.slug === "riviere-des-prairies-pointe-aux-trembles" ? 6 : 0;

          const tag =
            borough.slug === "rosemont-la-petite-patrie"
              ? "RPP"
              : borough.slug === "ahuntsic-cartierville"
                ? "AC"
                : borough.slug === "mercier-hochelaga-maisonneuve"
                  ? "MHM"
                  : "RDP";

          return (
            <text
              key={`lbl-${borough.slug}`}
              x={shape.cx + dx}
              y={shape.cy + dy + 4}
              textAnchor="middle"
              className="pointer-events-none fill-paper font-mono text-[11px] font-medium"
              paintOrder="stroke"
              stroke="var(--color-ink)"
              strokeWidth="2.5"
              opacity={isDimmed ? 0.25 : 1}
            >
              {tag}
            </text>
          );
        })}

        {/* Minimal compass arrow (Montréal 34° orientation) */}
        <g transform="translate(772, 392)" className="pointer-events-none opacity-55">
          <g transform="rotate(34)">
            <line x1="0" y1="12" x2="0" y2="-12" stroke="var(--color-ink)" strokeWidth="1.4" />
            <polygon points="0,-14 3.5,-6 -3.5,-6" fill="var(--color-ink)" />
          </g>
          <text x="0" y="25" textAnchor="middle" className="fill-muted font-mono text-[9px]">
            N
          </text>
        </g>
      </svg>

      {/* Flat inline legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-line pt-2.5 font-mono text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 bg-positive" aria-hidden="true" />
          <span className="text-ink">{t.statusLabel.allowed}</span> (1)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 bg-yolk" aria-hidden="true" />
          <span className="text-ink">{t.statusLabel.pilot}</span> (3)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 border border-line bg-wash" aria-hidden="true" />
          <span>{t.statusLabel.prohibited}</span> (15)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 border border-caution/60"
            style={{
              background:
                "repeating-linear-gradient(45deg, var(--color-wash), var(--color-wash) 2px, color-mix(in oklab, var(--color-caution) 45%, transparent) 2px, color-mix(in oklab, var(--color-caution) 45%, transparent) 4px)",
            }}
            aria-hidden="true"
          />
          <span>{locale === "fr" ? "Pilote demandé (Lachine)" : "Pilot requested (Lachine)"}</span>
        </span>
      </div>
    </div>
  );
}

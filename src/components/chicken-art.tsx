import type { ChickenStatus } from "../data/types.ts";

/** Crisp small hen silhouette used in counters, cards, and map pins. */
export function HenIcon({
  className = "h-4 w-4",
  filled = true,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill={filled ? "currentColor" : "none"}
        stroke={filled ? "none" : "currentColor"}
        strokeWidth={filled ? 0 : 1.75}
        strokeLinejoin="round"
        d="M15.4 5.2c0-.9.7-1.6 1.6-1.6.5 0 1 .3 1.3.7.3-.2.6-.3 1-.3.9 0 1.6.7 1.6 1.6 0 .7-.5 1.3-1.1 1.5v.5c0 1.1-.4 2.1-1.2 2.8l1.5.9-1.5.8c-.4 2.8-2.7 5.2-6 5.2-3.4 0-6-2.2-6.6-5.4-.5.2-1 .3-1.6.3v-1.7c1.2 0 2-.6 2.4-1.5.6 1.2 1.9 1.9 3.6 1.9 2.2 0 3.8-1.5 4.4-3.8.2-.7.6-1.3.6-1.9Z"
      />
      <path
        d="M10.8 17.4v2.6m3.2-2.6v2.6m-4.4 0h2.4m.8 0h2.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Little egg icon for the egg harvest calculator. */
export function EggIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M10 1.5C6.2 1.5 2.5 8.4 2.5 14.2 2.5 19.1 5.8 22.5 10 22.5s7.5-3.4 7.5-8.3C17.5 8.4 13.8 1.5 10 1.5Z"
      />
      <ellipse cx="7.4" cy="10.2" rx="1.4" ry="2.7" fill="var(--color-card)" opacity="0.45" />
    </svg>
  );
}

/** Expressive status mascot illustration for the Verdict card. */
export function VerdictMascot({
  status,
  hopping = false,
}: {
  status: ChickenStatus;
  hopping?: boolean;
}) {
  if (status === "allowed") {
    return (
      <svg
        viewBox="0 0 112 112"
        className={`h-24 w-24 shrink-0 sm:h-28 sm:w-28 ${hopping ? "animate-hen-hop" : ""}`}
        aria-hidden="true"
      >
        <circle cx="56" cy="56" r="52" fill="var(--color-positive-soft)" />
        {/* Sparkles */}
        <path
          d="M22 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Zm68-6l1.5 3.5L95 29l-3.5 1.5L90 34l-1.5-3.5L85 29l3.5-1.5L90 24Z"
          fill="var(--color-yolk)"
        />
        {/* Comb */}
        <path
          d="M59 27c0-4 3-7 6.5-7 2 0 3.8 1 5 2.5 1.2-.8 2.6-1.2 4.2-1.2 3.4 0 6 2.6 6 5.8 0 2.7-1.9 5-4.5 5.6L59 33v-6Z"
          fill="var(--color-negative)"
        />
        {/* Body */}
        <path
          d="M62 32c8.5 0 14.5 6.4 14.5 15.2 0 3.3-.6 6.2-1.7 8.9-3 12-13.2 21.4-27.5 21.4-14.2 0-24.2-8.4-26-21.5-2.6.6-5.2.7-7.8.2l1.8-6.8c4.4.4 7.7-1.6 9.4-5.4 3 4.8 8.3 7.4 14.8 7.4 9.2 0 15.4-5.9 17.5-14.8.8-3 2.5-4.6 5-4.6Z"
          fill="var(--color-card)"
          stroke="var(--color-ink)"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Wing */}
        <path
          d="M36 56c2.5 8.5 11.2 12 19.5 8.6 3.5-1.4 6.2-4.2 7.2-7.8"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Beak */}
        <path
          d="M76 44l10 3.8-10 4.2V44Z"
          fill="var(--color-yolk)"
          stroke="var(--color-ink)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Wattle */}
        <path
          d="M74 52c2.5 0 4.2 1.8 4.2 4.2 0 2.2-1.6 3.8-3.5 3.8-1.8 0-3.2-1.5-3.2-3.5"
          fill="var(--color-negative)"
          stroke="var(--color-ink)"
          strokeWidth="2"
        />
        {/* Happy eye */}
        <path
          d="M64 43.5c1.5-2.2 4.5-2.2 6 0"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Cheek */}
        <circle cx="66.5" cy="48.5" r="2.6" fill="var(--color-negative)" opacity="0.35" />
        {/* Legs */}
        <path
          d="M44 77.5V88m0 0-5 2m5-2 4 2.5M58 77.5V88m0 0-4 2.5m4-2.5 5 2"
          stroke="var(--color-caution)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Little eggs at her feet */}
        <ellipse
          cx="82"
          cy="83"
          rx="6.2"
          ry="7.8"
          fill="var(--color-yolk)"
          stroke="var(--color-ink)"
          strokeWidth="2.2"
        />
        <ellipse
          cx="92"
          cy="85"
          rx="5.2"
          ry="6.6"
          fill="var(--color-card)"
          stroke="var(--color-ink)"
          strokeWidth="2.2"
        />
      </svg>
    );
  }

  if (status === "pilot") {
    return (
      <svg
        viewBox="0 0 112 112"
        className={`h-24 w-24 shrink-0 sm:h-28 sm:w-28 ${hopping ? "animate-hen-hop" : ""}`}
        aria-hidden="true"
      >
        <circle cx="56" cy="56" r="52" fill="var(--color-caution-soft)" />
        {/* Body */}
        <path
          d="M62 36c8.2 0 14 6 14 14.5 0 3.1-.6 6-1.6 8.5-3 11.4-12.8 20.5-26.6 20.5-13.8 0-23.5-8-25.2-20.5-2.5.6-5 .7-7.4.2l1.8-6.6c4.2.4 7.4-1.5 9-5.2 3 4.6 8 7.2 14.4 7.2 8.9 0 14.9-5.7 16.9-14.2.7-2.9 2.3-4.4 4.7-4.4Z"
          fill="var(--color-card)"
          stroke="var(--color-ink)"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Hard hat (pilot project!) */}
        <path
          d="M51 37c1-10.5 9-16.5 18-15.5 8 .9 13.5 7.5 13.5 16H51Z"
          fill="var(--color-yolk)"
          stroke="var(--color-ink)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M47 37h39"
          stroke="var(--color-ink)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path d="M66 21.5v15" stroke="var(--color-ink)" strokeWidth="2" />
        {/* Wing */}
        <path
          d="M36 58c2.4 8 10.6 11.4 18.8 8.2 3.3-1.3 5.8-4 6.8-7.4"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Beak */}
        <path
          d="M75.5 47l9.5 3.6-9.5 4v-7.6Z"
          fill="var(--color-yolk)"
          stroke="var(--color-ink)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Curious eye */}
        <circle cx="67.5" cy="46.5" r="2.7" fill="var(--color-ink)" />
        <circle cx="68.4" cy="45.6" r="0.9" fill="var(--color-card)" />
        {/* Legs */}
        <path
          d="M44 79.5V89m0 0-5 2m5-2 4 2.5M58 79.5V89m0 0-4 2.5m4-2.5 5 2"
          stroke="var(--color-caution)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Prohibited: Quebec road-sign style "no chickens" sign!
  return (
    <svg
      viewBox="0 0 112 112"
      className="h-24 w-24 shrink-0 sm:h-28 sm:w-28"
      aria-hidden="true"
    >
      <circle
        cx="56"
        cy="56"
        r="49"
        fill="var(--color-card)"
        stroke="var(--color-negative)"
        strokeWidth="9"
      />
      {/* Hen silhouette inside sign */}
      <path
        d="M61 34c0-2.6 2-4.6 4.5-4.6 1.5 0 2.8.8 3.6 2 .9-.5 1.8-.8 2.9-.8 2.4 0 4.4 1.9 4.4 4.2 0 1.9-1.2 3.5-3 4v1.1c0 3-1.2 5.7-3.2 7.6l4 2.5-4 2c-1 7.4-7.1 13.7-15.8 13.7-9.2 0-16.1-5.8-17.6-14.4-1.4.4-2.8.6-4.4.6v-4.4c3.2 0 5.3-1.5 6.4-3.9 1.7 3.2 5.1 5 9.6 5 5.9 0 10.3-4 11.8-10 .5-1.9 1.3-3.4 1.3-4.6Z"
        fill="var(--color-ink)"
        opacity="0.88"
      />
      <path
        d="M48 66v9m9-9v9m-12 0h6m3 0h6"
        stroke="var(--color-ink)"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.88"
      />
      {/* Diagonal prohibition bar */}
      <line
        x1="22"
        y1="22"
        x2="90"
        y2="90"
        stroke="var(--color-negative)"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  );
}

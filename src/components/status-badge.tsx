import type { ChickenStatus, Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";

const SWATCH: Record<ChickenStatus, string> = {
  allowed: "bg-positive",
  pilot: "bg-yolk",
  restricted: "bg-yolk",
  prohibited: "bg-negative",
};

const TEXT: Record<ChickenStatus, string> = {
  allowed: "text-positive",
  pilot: "text-caution",
  restricted: "text-caution",
  prohibited: "text-negative",
};

export function StatusBadge({
  status,
  locale,
}: {
  status: ChickenStatus;
  locale: Locale;
}) {
  const t = getDict(locale);
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.05em] ${TEXT[status]}`}
    >
      <span className={`h-2 w-2 shrink-0 ${SWATCH[status]}`} aria-hidden="true" />
      {t.statusLabel[status]}
    </span>
  );
}

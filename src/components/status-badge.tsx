import type { ChickenStatus, Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";

const DOT: Record<ChickenStatus, string> = {
  allowed: "bg-positive",
  pilot: "bg-caution",
  prohibited: "bg-negative",
};

const TEXT: Record<ChickenStatus, string> = {
  allowed: "text-positive",
  pilot: "text-caution",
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
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] ${TEXT[status]}`}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${DOT[status]}`} aria-hidden="true" />
      {t.statusLabel[status]}
    </span>
  );
}

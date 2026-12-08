import { BOROUGHS } from "../data/boroughs.ts";
import type { Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";

export function StatGrid({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const total = BOROUGHS.length;
  const openCount = BOROUGHS.filter((b) => b.status === "allowed" || b.status === "pilot").length;
  const prohibitedCount = total - openCount;

  const items = [
    {
      label: t.stats.allowedLabel,
      value: `${openCount} / ${total}`,
      sub: t.stats.allowedSub,
      tone: "text-positive",
    },
    {
      label: t.stats.prohibitedLabel,
      value: `${prohibitedCount} / ${total}`,
      sub: t.stats.prohibitedSub,
      tone: "text-ink",
    },
    {
      label: t.stats.hensLabel,
      value: locale === "fr" ? "2–5" : "2–5",
      sub: t.stats.hensSub,
      tone: "text-ink",
    },
    {
      label: t.stats.roostersLabel,
      value: "0",
      sub: t.stats.roostersSub,
      tone: "text-negative",
    },
  ];

  return (
    <section
      aria-label={locale === "fr" ? "Résumé chiffré" : "Summary figures"}
      className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4"
    >
      {items.map((item) => (
        <div key={item.label} className="border-t border-ink pt-3">
          <p className="kicker">{item.label}</p>
          <p className={`numeral mt-2 text-3xl sm:text-4xl ${item.tone}`}>{item.value}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.sub}</p>
        </div>
      ))}
    </section>
  );
}

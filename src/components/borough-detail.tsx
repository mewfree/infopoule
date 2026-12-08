import { useState } from "react";
import type { Borough, ChickenStatus, Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";
import { EggIcon, HenIcon, VerdictMascot } from "./chicken-art.tsx";
import { StatusBadge } from "./status-badge.tsx";

const VERDICT_BIG: Record<ChickenStatus, { fr: string; en: string; color: string }> = {
  allowed: { fr: "Oui !", en: "Yes!", color: "text-positive" },
  pilot: { fr: "Oui, projet pilote", en: "Yes, pilot project", color: "text-caution" },
  prohibited: { fr: "Non…", en: "Nope…", color: "text-negative" },
};

const TOP_BAR: Record<ChickenStatus, string> = {
  allowed: "bg-positive",
  pilot: "bg-yolk",
  prohibited: "bg-negative",
};

type Props = {
  borough: Borough;
  locale: Locale;
  onClose: () => void;
  onShowOpen?: () => void;
};

export function BoroughDetail({ borough, locale, onClose, onShowOpen }: Props) {
  const t = getDict(locale);
  const [copied, setCopied] = useState(false);
  const [henCount, setHenCount] = useState(() => borough.hens?.max ?? 2);
  const [hopTick, setHopTick] = useState(0);

  function triggerHop() {
    setHopTick((n) => n + 1);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  }

  const verdict = VERDICT_BIG[borough.status];
  const minEggs = henCount * 100;
  const maxEggs = henCount * 250;
  const avgDozens = Math.round((henCount * 175) / 12);
  const avgOmelettes = Math.round((henCount * 175) / 3);

  const henChoices = borough.hens
    ? Array.from(
        { length: borough.hens.max - borough.hens.min + 1 },
        (_, i) => borough.hens!.min + i,
      )
    : [];

  return (
    <section
      id="verdict"
      aria-labelledby="borough-verdict-title"
      className="overflow-hidden rounded-xl border border-line bg-card shadow-[0_2px_0_var(--color-line)]"
    >
      <div className={`h-1.5 w-full ${TOP_BAR[borough.status]}`} />

      <div className="p-5 sm:p-7">
        {/* Top verdict header with expressive mascot */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <button
              type="button"
              onClick={triggerHop}
              disabled={borough.status === "prohibited"}
              title={
                borough.status === "prohibited"
                  ? undefined
                  : locale === "fr"
                    ? "Cot-cot !"
                    : "Cluck!"
              }
              className={
                borough.status === "prohibited"
                  ? "cursor-default"
                  : "cursor-pointer transition-transform active:scale-95"
              }
            >
              <VerdictMascot key={hopTick} status={borough.status} hopping={hopTick > 0} />
            </button>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={borough.status} locale={locale} />
                {borough.badgeNote ? (
                  <span className="font-mono text-[11px] text-caution">
                    · {borough.badgeNote[locale]}
                  </span>
                ) : null}
              </div>

              <h2
                id="borough-verdict-title"
                className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl"
              >
                <span className={`mr-2.5 ${verdict.color}`}>{verdict[locale]}</span>
                <span className="text-ink">{borough.name}</span>
              </h2>

              <p className="max-w-2xl text-sm leading-relaxed text-muted">
                {borough.summary[locale]}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 text-xs font-medium">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="cursor-pointer rounded-md border border-line bg-paper px-2.5 py-1.5 text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {copied ? t.detail.copied : t.detail.copyLink}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.detail.close}
              className="cursor-pointer rounded-md border border-line bg-paper px-2.5 py-1.5 text-muted transition-colors hover:border-ink hover:text-ink"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Optional contextual callout (Lachine, MHM, Verdun, Sud-Ouest, Ville-Marie) */}
        {borough.note ? (
          <div className="mt-5 rounded-lg border-l-3 border-caution bg-caution-soft/55 px-4 py-3 text-xs leading-relaxed text-ink sm:text-sm">
            {borough.note[locale]}
          </div>
        ) : null}

        {/* Interactive Egg Harvest Calculator (for allowed & pilot boroughs!) */}
        {borough.hens ? (
          <div className="mt-6 rounded-xl border border-line bg-wash/55 p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="kicker">
                  {locale === "fr" ? "Simulateur de récolte" : "Egg harvest estimator"}
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {locale === "fr"
                    ? "Combien de poules dans votre cour ?"
                    : "How many hens in your backyard?"}
                </p>
              </div>

              <div className="flex items-center gap-1.5" role="group" aria-label={t.detail.hensLabel}>
                {henChoices.map((count) => {
                  const active = henCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => {
                        setHenCount(count);
                        triggerHop();
                      }}
                      aria-pressed={active}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold transition-all ${
                        active
                          ? "border-ink bg-ink text-paper shadow-xs"
                          : "border-line bg-card text-ink hover:border-ink"
                      }`}
                    >
                      <HenIcon className="h-3.5 w-3.5" />
                      {count}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 grid gap-3 border-t border-line/80 pt-4 sm:grid-cols-3">
              <div key={`eggs-${henCount}`} className="animate-egg-pop flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-yolk/20 text-caution">
                  <EggIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="numeral text-lg text-ink">
                    {minEggs}–{maxEggs} {locale === "fr" ? "œufs / an" : "eggs / yr"}
                  </p>
                  <p className="text-[11px] text-muted">
                    {locale === "fr"
                      ? "100 à 250 / poule (Ville de Montréal)"
                      : "100–250 / hen (City of Montréal)"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center -space-x-1 text-positive">
                  {Array.from({ length: henCount }).map((_, i) => (
                    <HenIcon key={i} className="h-6 w-6" />
                  ))}
                </div>
                <div>
                  <p className="numeral text-lg text-ink">
                    ~{avgDozens} {locale === "fr" ? "douzaines" : "dozens"}
                  </p>
                  <p className="text-[11px] text-muted">
                    {locale === "fr" ? "en moyenne par année" : "per year on average"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-positive-soft font-mono text-sm font-bold text-positive">
                  ×3
                </div>
                <div>
                  <p className="numeral text-lg text-ink">
                    ~{avgOmelettes} {locale === "fr" ? "omelettes" : "omelettes"}
                  </p>
                  <p className="text-[11px] text-muted">
                    {locale === "fr" ? "vente d’œufs interdite — à partager !" : "no selling eggs — share them!"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : onShowOpen ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-wash/45 px-4 py-3 text-sm">
            <span className="text-muted">
              {locale === "fr"
                ? "Envie d’œufs frais quand même ? 4 arrondissements montréalais l’autorisent."
                : "Still dreaming of fresh eggs? 4 Montréal boroughs allow backyard hens."}
            </span>
            <button
              type="button"
              onClick={onShowOpen}
              className="cursor-pointer font-medium text-positive underline decoration-positive/40 underline-offset-4 transition-colors hover:decoration-positive"
            >
              {locale === "fr" ? "Voir les 4 arrondissements ouverts →" : "See the 4 open boroughs →"}
            </button>
          </div>
        ) : null}

        {/* Quick visual spec tiles */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-line bg-paper/80 p-3">
            <p className="kicker">{t.detail.hensLabel}</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              {borough.hens ? (
                <>
                  <span className="numeral text-base text-ink">
                    {t.table.hensRange(borough.hens.min, borough.hens.max)}
                  </span>
                  <span className="flex text-positive">
                    {Array.from({ length: borough.hens.max }).map((_, i) => (
                      <HenIcon key={i} className="h-3.5 w-3.5" />
                    ))}
                  </span>
                </>
              ) : (
                <span className="numeral text-base text-negative">0</span>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-paper/80 p-3">
            <p className="kicker">{t.detail.roostersLabel}</p>
            <p className="mt-1.5 text-sm font-semibold text-negative">{t.detail.roostersNo}</p>
          </div>

          <div className="rounded-lg border border-line bg-paper/80 p-3">
            <p className="kicker">
              {borough.status === "prohibited" ? t.detail.effectiveLabel : t.detail.coopCapLabel}
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">
              {borough.status === "prohibited"
                ? "2021 (21-012)"
                : borough.coopCap != null
                  ? t.detail.coopCapValue(borough.coopCap)
                  : t.detail.coopCapNone}
            </p>
          </div>

          <div className="rounded-lg border border-line bg-paper/80 p-3">
            <p className="kicker">{t.detail.legalBasisLabel}</p>
            <p className="mt-1.5 text-xs font-medium leading-snug text-ink">
              {borough.legalBasis[locale]}
            </p>
          </div>
        </div>

        {/* Rules + Official Sources */}
        <div className="mt-6 grid gap-6 border-t border-line pt-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h3 className="kicker text-ink">{t.detail.rulesHeading}</h3>
            <ul className="space-y-2 text-sm leading-relaxed text-ink">
              {borough.rules.map((rule, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      borough.status === "allowed"
                        ? "bg-positive"
                        : borough.status === "pilot"
                          ? "bg-yolk"
                          : "bg-line"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{rule[locale]}</span>
                </li>
              ))}
            </ul>

            {borough.placement || borough.dimensions ? (
              <details className="rounded-lg border border-line bg-paper/70 px-3.5 py-2.5 text-xs">
                <summary className="cursor-pointer font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-ink">
                  {locale === "fr"
                    ? "Détails : inscription, marges et dimensions"
                    : "Details: registration, setbacks & coop sizing"}
                </summary>
                <div className="mt-3 space-y-2.5 text-muted">
                  {borough.registration ? (
                    <p>
                      <strong className="text-ink">{t.detail.registrationLabel} :</strong>{" "}
                      {borough.registration[locale]}
                    </p>
                  ) : null}
                  {borough.placement ? (
                    <p>
                      <strong className="text-ink">{t.detail.placementLabel} :</strong>{" "}
                      {borough.placement[locale]}
                    </p>
                  ) : null}
                  {borough.dimensions ? (
                    <p>
                      <strong className="text-ink">{t.detail.dimensionsLabel} :</strong>{" "}
                      {borough.dimensions[locale]}
                    </p>
                  ) : null}
                </div>
              </details>
            ) : null}

            <p className="text-xs text-muted">
              <span className="font-mono uppercase tracking-[0.04em]">
                {t.detail.neighbourhoodsLabel} :
              </span>{" "}
              {borough.neighbourhoods.join(" · ")}
            </p>
          </div>

          <div className="lg:col-span-5">
            <h3 className="kicker text-ink">{t.detail.sourcesHeading}</h3>
            <ul className="mt-3 divide-y divide-line rounded-lg border border-line bg-paper/70 px-3.5">
              {borough.sources.map((src) => (
                <li key={src.url} className="py-2.5">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-3 text-xs sm:text-sm"
                  >
                    <span>
                      <span className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors group-hover:decoration-ink">
                        {src.title[locale]}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] text-muted">
                        {src.publisher[locale]}
                        {src.updatedAt
                          ? ` · ${t.detail.updatedPrefix} ${src.updatedAt[locale]}`
                          : ""}
                      </span>
                    </span>
                    <span
                      className="shrink-0 font-mono text-xs text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

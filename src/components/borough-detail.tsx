import { useState } from "react";
import type { Borough, ChickenStatus, Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";

const VERDICT_WORD: Record<ChickenStatus, { fr: string; en: string; color: string }> = {
  allowed: { fr: "Oui.", en: "Yes.", color: "text-positive" },
  pilot: { fr: "Projet pilote.", en: "Pilot project.", color: "text-caution" },
  restricted: { fr: "Zone restreinte.", en: "Restricted zone.", color: "text-caution" },
  prohibited: { fr: "Non.", en: "No.", color: "text-negative" },
};

type Props = {
  borough: Borough;
  locale: Locale;
  onClose: () => void;
};

export function BoroughDetail({ borough, locale, onClose }: Props) {
  const t = getDict(locale);
  const [copied, setCopied] = useState(false);
  const [henCount, setHenCount] = useState(() => borough.hens?.max ?? 2);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  }

  const verdict = VERDICT_WORD[borough.status];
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
      className="border-t-2 border-ink pt-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="kicker mb-1.5">{t.kindFull[borough.kind]}</p>
          <p
            className={`font-display text-4xl font-semibold leading-none tracking-tight sm:text-5xl ${verdict.color}`}
          >
            {verdict[locale]}
          </p>
          <h2 id="borough-verdict-title" className="mt-2.5 text-xl font-semibold tracking-tight text-ink">
            {borough.name}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-muted">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="cursor-pointer underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            {copied ? t.detail.copied : t.detail.copyLink}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.detail.close}
            className="cursor-pointer px-1 text-muted transition-colors hover:text-ink"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: summary + key facts */}
        <div className="lg:col-span-5">
          <p className="text-sm leading-relaxed text-muted">{borough.summary[locale]}</p>

          {borough.note ? (
            <p className="mt-3 border-l-2 border-caution pl-3 text-xs leading-relaxed text-ink">
              {borough.note[locale]}
            </p>
          ) : null}

          <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="kicker">{t.detail.hensLabel}</dt>
              <dd className="font-mono text-sm font-medium text-ink">
                {borough.hens
                  ? t.table.hensRange(borough.hens.min, borough.hens.max)
                  : "0"}
              </dd>
            </div>

            {borough.hens ? (
              <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <dt className="kicker">
                  {locale === "fr" ? "Œufs estimés / an" : "Est. eggs / year"}
                </dt>
                <dd className="flex items-center gap-3 font-mono text-xs">
                  <span
                    className="inline-flex items-center gap-1"
                    role="group"
                    aria-label={t.detail.hensLabel}
                  >
                    {henChoices.map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setHenCount(n)}
                        aria-pressed={henCount === n}
                        className={`cursor-pointer border px-1.5 py-0.5 transition-colors ${
                          henCount === n
                            ? "border-ink bg-ink text-paper"
                            : "border-line text-muted hover:border-ink hover:text-ink"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </span>
                  <span className="font-medium text-ink">
                    ≈ {henCount * 100}–{henCount * 250}
                  </span>
                </dd>
              </div>
            ) : null}

            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="kicker">{t.detail.roostersLabel}</dt>
              <dd className="font-mono text-xs font-medium text-negative">{t.detail.roostersNo}</dd>
            </div>

            {borough.status !== "prohibited" ? (
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="kicker">{t.detail.coopCapLabel}</dt>
                <dd className="text-right text-xs text-ink">
                  {borough.coopCap != null
                    ? t.detail.coopCapValue(borough.coopCap)
                    : t.detail.coopCapNone}
                </dd>
              </div>
            ) : null}

            <div className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="kicker">{t.detail.legalBasisLabel}</dt>
              <dd className="text-right text-xs text-ink">{borough.legalBasis[locale]}</dd>
            </div>
          </dl>
        </div>

        {/* Right column: rules + official sources */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <h3 className="kicker text-ink">{t.detail.rulesHeading}</h3>
            <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-ink">
              {borough.rules.map((rule, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="select-none text-muted" aria-hidden="true">
                    —
                  </span>
                  <span>{rule[locale]}</span>
                </li>
              ))}
            </ul>

            {borough.registration || borough.placement || borough.dimensions ? (
              <details className="mt-3.5 border-t border-line pt-2.5 text-xs text-muted">
                <summary className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.05em] text-ink">
                  {locale === "fr"
                    ? "Inscription, marges et dimensions"
                    : "Registration, setbacks & dimensions"}
                </summary>
                <div className="mt-2.5 space-y-2 leading-relaxed">
                  {borough.registration ? (
                    <p>
                      <strong className="font-medium text-ink">{t.detail.registrationLabel} :</strong>{" "}
                      {borough.registration[locale]}
                    </p>
                  ) : null}
                  {borough.placement ? (
                    <p>
                      <strong className="font-medium text-ink">{t.detail.placementLabel} :</strong>{" "}
                      {borough.placement[locale]}
                    </p>
                  ) : null}
                  {borough.dimensions ? (
                    <p>
                      <strong className="font-medium text-ink">{t.detail.dimensionsLabel} :</strong>{" "}
                      {borough.dimensions[locale]}
                    </p>
                  ) : null}
                </div>
              </details>
            ) : null}
          </div>

          <div className="border-t border-line pt-4">
            <h3 className="kicker text-ink">{t.detail.sourcesHeading}</h3>
            <ul className="mt-2 space-y-2">
              {borough.sources.map((src) => (
                <li key={src.url} className="text-xs leading-snug">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    {src.title[locale]} ↗
                  </a>
                  <span className="ml-1.5 font-mono text-[11px] text-muted">
                    {src.publisher[locale]}
                    {src.updatedAt ? ` · ${t.detail.updatedPrefix} ${src.updatedAt[locale]}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

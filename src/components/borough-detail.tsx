import { useState } from "react";
import type { Borough, ChickenStatus, Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";
import { StatusBadge } from "./status-badge.tsx";

const VERDICT_COLOR: Record<ChickenStatus, string> = {
  allowed: "text-positive",
  pilot: "text-caution",
  prohibited: "text-negative",
};

const BORDER_ACCENT: Record<ChickenStatus, string> = {
  allowed: "border-positive",
  pilot: "border-caution",
  prohibited: "border-negative",
};

type Props = {
  borough: Borough;
  locale: Locale;
  onClose: () => void;
};

export function BoroughDetail({ borough, locale, onClose }: Props) {
  const t = getDict(locale);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  }

  return (
    <section
      id="verdict"
      aria-labelledby="borough-verdict-title"
      className={`border-t-2 bg-wash/45 px-5 py-6 sm:px-7 sm:py-8 ${BORDER_ACCENT[borough.status]}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={borough.status} locale={locale} />
            <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-muted">
              {borough.code}
            </span>
            {borough.badgeNote ? (
              <span className="border border-line bg-paper px-2 py-0.5 font-mono text-[11px] text-muted">
                {borough.badgeNote[locale]}
              </span>
            ) : null}
          </div>

          <h2 id="borough-verdict-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className={`mr-3 ${VERDICT_COLOR[borough.status]}`}>
              {t.verdict[borough.status]}
            </span>
            <span className="text-line" aria-hidden="true">
              /
            </span>{" "}
            <span>{borough.name}</span>
          </h2>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="cursor-pointer text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            {copied ? t.detail.copied : t.detail.copyLink}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            {t.detail.close}
          </button>
        </div>
      </div>

      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink sm:text-base">
        {borough.summary[locale]}
      </p>

      {borough.note ? (
        <div className="mt-5 border-l-2 border-caution bg-paper/70 px-4 py-3 text-xs leading-relaxed text-ink sm:text-sm">
          {borough.note[locale]}
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="kicker">{t.detail.hensLabel}</p>
          <p className="numeral mt-1 text-base font-medium text-ink">
            {borough.hens
              ? t.table.hensRange(borough.hens.min, borough.hens.max)
              : t.table.none}
          </p>
        </div>

        <div>
          <p className="kicker">{t.detail.roostersLabel}</p>
          <p className="mt-1 text-sm font-medium text-negative">{t.detail.roostersNo}</p>
        </div>

        <div>
          <p className="kicker">{t.detail.legalBasisLabel}</p>
          <p className="mt-1 text-sm text-ink">{borough.legalBasis[locale]}</p>
        </div>

        <div>
          <p className="kicker">
            {borough.status === "prohibited" ? t.detail.effectiveLabel : t.detail.coopCapLabel}
          </p>
          <p className="mt-1 text-sm text-ink">
            {borough.status === "prohibited"
              ? "2021 (21-012)"
              : borough.coopCap != null
                ? t.detail.coopCapValue(borough.coopCap)
                : t.detail.coopCapNone}
          </p>
        </div>
      </div>

      {borough.registration || borough.placement || borough.dimensions ? (
        <div className="mt-5 grid gap-5 border-t border-line pt-5 md:grid-cols-3">
          {borough.registration ? (
            <div>
              <p className="kicker">{t.detail.registrationLabel}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                {borough.registration[locale]}
              </p>
            </div>
          ) : null}

          {borough.placement ? (
            <div>
              <p className="kicker">{t.detail.placementLabel}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                {borough.placement[locale]}
              </p>
            </div>
          ) : null}

          {borough.dimensions ? (
            <div>
              <p className="kicker">{t.detail.dimensionsLabel}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                {borough.dimensions[locale]}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mt-6 grid gap-8 border-t border-line pt-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="kicker text-ink">{t.detail.rulesHeading}</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
            {borough.rules.map((rule, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                <span>{rule[locale]}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <p className="kicker">{t.detail.neighbourhoodsLabel}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {borough.neighbourhoods.join(" · ")}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <h3 className="kicker text-ink">{t.detail.sourcesHeading}</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {borough.sources.map((src) => (
              <li key={src.url} className="py-2.5">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-3 text-sm"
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
    </section>
  );
}

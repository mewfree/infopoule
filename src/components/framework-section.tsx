import { RECONSTITUTED_CITIES, REFERENCE_SOURCES } from "../data/sources.ts";
import type { Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";

export function FrameworkSection({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section
      aria-labelledby="framework-heading"
      className="border-t border-ink pt-8"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <p className="kicker">{t.framework.kicker}</p>
          <h2 id="framework-heading" className="text-xl font-semibold tracking-tight sm:text-2xl">
            {t.framework.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted">{t.framework.body1}</p>
          <p className="text-sm leading-relaxed text-muted">{t.framework.body2}</p>

          <div className="border-t border-line pt-4">
            <h3 className="text-sm font-semibold text-ink">{t.framework.reconstitutedHeading}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {t.framework.reconstitutedIntro}
            </p>
            <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
              {RECONSTITUTED_CITIES.map((c) => c.name).join(" · ")}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <h3 className="kicker text-ink">{t.framework.sourcesHeading}</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {REFERENCE_SOURCES.map((src) => (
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

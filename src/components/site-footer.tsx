import { DATA_VERIFIED_AT } from "../data/sources.ts";
import type { Locale } from "../data/types.ts";
import { getDict } from "../i18n.ts";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <footer className="mt-20 border-t border-ink pb-12 pt-8">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:grid-cols-2 sm:px-6">
        <div className="space-y-3">
          <h2 className="kicker text-ink">{t.footer.aboutTitle}</h2>
          <p className="text-sm leading-relaxed text-muted">{t.footer.aboutBody}</p>
          <p className="text-xs leading-relaxed text-muted">{t.footer.verifyReminder}</p>
        </div>

        <div className="space-y-3">
          <h2 className="kicker text-ink">{t.footer.legalTitle}</h2>
          <p className="text-sm text-muted">
            <a
              className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
              href={t.footer.sourcesUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t.footer.sourcesLink}
            </a>
            {". "}
            {t.footer.sourcesText}
          </p>
          <p className="text-xs leading-relaxed text-muted">
            {t.footer.notOfficial} ({t.verifiedPrefix.toLowerCase()} {DATA_VERIFIED_AT[locale]}).
          </p>
        </div>
      </div>
    </footer>
  );
}

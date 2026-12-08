import { useEffect, useState } from "react";
import { BOROUGHS } from "./data/boroughs.ts";
import { DATA_VERIFIED_AT } from "./data/sources.ts";
import type { Borough } from "./data/types.ts";
import { BoroughDetail } from "./components/borough-detail.tsx";
import { BoroughDirectory } from "./components/borough-directory.tsx";
import { FrameworkSection } from "./components/framework-section.tsx";
import { Header } from "./components/header.tsx";
import { SiteFooter } from "./components/site-footer.tsx";
import { StatGrid } from "./components/stat-grid.tsx";
import { getDict, pathForRoute, routeFromPath, type Route } from "./i18n.ts";
import type { StatusFilter } from "./lib/search.ts";
import { applyTheme, readTheme, type Theme } from "./lib/theme.ts";

export function App() {
  const [route, setRoute] = useState<Route>(() => routeFromPath(window.location.pathname));
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const { locale, boroughSlug } = route;
  const t = getDict(locale);
  const selectedBorough: Borough | null = boroughSlug
    ? (BOROUGHS.find((b) => b.slug === boroughSlug) ?? null)
    : null;

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en-CA" : "fr-CA";
    document.title = selectedBorough
      ? t.boroughPageTitle(selectedBorough.name)
      : t.pageTitle;

    const description = selectedBorough
      ? `${selectedBorough.name} : ${selectedBorough.summary[locale]}`
      : t.pageDescription;

    const set = (selector: string, attr: string, value: string) =>
      document.head.querySelector(selector)?.setAttribute(attr, value);

    const path = pathForRoute(route);
    set('meta[name="description"]', "content", description);
    set('meta[property="og:title"]', "content", document.title);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:locale"]', "content", locale === "en" ? "en_CA" : "fr_CA");
    set('link[rel="canonical"]', "href", `${window.location.origin}${path}`);
  }, [locale, route, selectedBorough, t]);

  useEffect(() => {
    const onPop = () => setRoute(routeFromPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function navigate(next: Route) {
    const nextPath = pathForRoute(next);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setRoute(next);
  }

  function handleSelectBorough(borough: Borough) {
    navigate({ locale, boroughSlug: borough.slug });
    window.requestAnimationFrame(() => {
      document.getElementById("verdict")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <Header route={route} theme={theme} onTheme={setTheme} onRoute={navigate} />

      <main className="mx-auto max-w-5xl px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
        <div>
          <p className="kicker flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-positive" aria-hidden="true" />
            {t.heroKicker}
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {t.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {t.heroLead}
          </p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.04em] text-muted">
            {t.verifiedPrefix}{" "}
            <time dateTime={DATA_VERIFIED_AT.iso} className="text-ink">
              {DATA_VERIFIED_AT[locale]}
            </time>
          </p>
        </div>

        <div className="mt-10 space-y-12 sm:mt-12 sm:space-y-14">
          <StatGrid locale={locale} />

          {selectedBorough ? (
            <BoroughDetail
              borough={selectedBorough}
              locale={locale}
              onClose={() => navigate({ locale, boroughSlug: null })}
            />
          ) : null}

          <BoroughDirectory
            locale={locale}
            query={query}
            onQuery={setQuery}
            statusFilter={statusFilter}
            onStatusFilter={setStatusFilter}
            selectedSlug={boroughSlug}
            onSelect={handleSelectBorough}
          />

          <FrameworkSection locale={locale} />
        </div>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}

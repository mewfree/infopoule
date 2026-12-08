import { useEffect, useState } from "react";
import { BOROUGHS } from "./data/boroughs.ts";
import { DATA_VERIFIED_AT } from "./data/sources.ts";
import type { Borough } from "./data/types.ts";
import { BoroughDetail } from "./components/borough-detail.tsx";
import { BoroughDirectory } from "./components/borough-directory.tsx";
import { FrameworkSection } from "./components/framework-section.tsx";
import { Header } from "./components/header.tsx";
import { MontrealMap } from "./components/montreal-map.tsx";
import { SiteFooter } from "./components/site-footer.tsx";
import { getDict, pathForRoute, routeFromPath, type Route } from "./i18n.ts";
import { findReconstitutedCity, searchBoroughs, type StatusFilter } from "./lib/search.ts";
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

  const matches = searchBoroughs(query, statusFilter);
  const reconstituted = query.trim() ? findReconstitutedCity(query) : null;
  const hasFilter = Boolean(query.trim()) || statusFilter !== "all";
  const highlightedSlugs = hasFilter ? new Set(matches.map((m) => m.borough.slug)) : null;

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
  }

  function handleQueryChange(next: string) {
    setQuery(next);
    if (!next.trim()) return;
    const nextMatches = searchBoroughs(next, statusFilter);
    if (nextMatches.length === 1) {
      navigate({ locale, boroughSlug: nextMatches[0].borough.slug });
    }
  }

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <Header route={route} theme={theme} onTheme={setTheme} onRoute={navigate} />

      <main className="mx-auto max-w-5xl px-4 pb-4 pt-9 sm:px-6 sm:pt-12">
        {/* Direct editorial title + single search bar */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {t.heroTitle}
            </h1>
            <p className="font-mono text-[11px] uppercase tracking-[0.05em] text-muted">
              {t.verifiedPrefix}{" "}
              <time dateTime={DATA_VERIFIED_AT.iso} className="text-ink">
                {DATA_VERIFIED_AT[locale]}
              </time>
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-muted">
            {locale === "fr"
              ? "4 arrondissements sur 19 l’autorisent, aucun coq nulle part."
              : "4 of 19 boroughs allow hens, zero roosters anywhere."}
          </p>

          <div className="relative max-w-xl pt-1">
            <label htmlFor="borough-search" className="sr-only">
              {t.search.label}
            </label>
            <input
              id="borough-search"
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={t.search.placeholder}
              autoComplete="off"
              spellCheck={false}
              className={`w-full border border-ink/35 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none sm:text-base ${
                query ? "pr-20" : ""
              }`}
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer px-2 py-1 font-mono text-[11px] uppercase tracking-[0.04em] text-muted hover:text-ink"
              >
                {t.search.clear}
              </button>
            ) : null}
          </div>

          {reconstituted ? (
            <div className="max-w-xl border-l-2 border-accent pl-3.5 text-sm">
              <p className="font-semibold text-ink">
                {t.search.reconstitutedTitle(reconstituted.name)}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {t.search.reconstitutedBody(reconstituted.name)}
              </p>
            </div>
          ) : null}
        </div>

        {/* Full-width interactive map + verdict underneath */}
        <div className="mt-8 space-y-10">
          <MontrealMap
            locale={locale}
            selectedSlug={boroughSlug}
            highlightedSlugs={highlightedSlugs}
            onSelect={handleSelectBorough}
          />

          {selectedBorough ? (
            <BoroughDetail
              key={selectedBorough.slug}
              borough={selectedBorough}
              locale={locale}
              onClose={() => navigate({ locale, boroughSlug: null })}
            />
          ) : null}
        </div>

        {/* Full 19-borough index + legal framework */}
        <div className="mt-14 space-y-14">
          <BoroughDirectory
            locale={locale}
            query={query}
            statusFilter={statusFilter}
            onStatusFilter={setStatusFilter}
            matches={matches}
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

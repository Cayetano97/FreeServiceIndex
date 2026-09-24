import { useEffect, useMemo } from "preact/hooks";
import { memo } from "preact/compat";
import Header from "./components/Header";
import CategoryScroll from "./components/CategoryScroll";
import PlatformScroll from "./components/PlatformScroll";
import SearchInput from "./components/ui/search-input/SearchInput";
import ServiceGrid from "./components/ServiceGrid";
import ErrorBoundary from "./components/ErrorBoundary";
import servicesData from "./db/services.json";
import { useUrlParam } from "@/lib/utils";
import { filterServices, getCategoryName, getPlatforms, normalizeCategory, normalizePlatform, parseCatalog } from "@/lib/catalog";
import { formatResultCount, LanguageProvider, useLang } from "@/lib/i18n";
import { ALL_CATEGORY, ALL_PLATFORM } from "@/lib/types";

const Home = memo(() => {
  const { lang, t } = useLang();
  const catalog = useMemo(() => parseCatalog(servicesData), []);
  const [searchQuery, setSearchQuery] = useUrlParam("search", "");
  const [selectedCategory, setSelectedCategory] = useUrlParam("category", ALL_CATEGORY);
  const [selectedPlatform, setSelectedPlatform] = useUrlParam("platform", ALL_PLATFORM);
  const platforms = useMemo(() => getPlatforms(catalog.services), [catalog.services]);
  const effectiveCategory = useMemo(
    () => normalizeCategory(selectedCategory, catalog.categories),
    [catalog.categories, selectedCategory],
  );
  const effectivePlatform = useMemo(
    () => normalizePlatform(selectedPlatform),
    [selectedPlatform],
  );

  useEffect(() => {
    if (selectedCategory !== effectiveCategory) setSelectedCategory(effectiveCategory);
  }, [effectiveCategory, selectedCategory, setSelectedCategory]);

  useEffect(() => {
    if (selectedPlatform !== effectivePlatform) setSelectedPlatform(effectivePlatform);
  }, [effectivePlatform, selectedPlatform, setSelectedPlatform]);

  const filteredServices = useMemo(
    () =>
      filterServices(catalog, {
        query: searchQuery,
        category: effectiveCategory,
        platform: effectivePlatform,
      }),
    [catalog, effectiveCategory, effectivePlatform, searchQuery],
  );

  const hasActiveFilters = Boolean(
    searchQuery.trim() || effectiveCategory !== ALL_CATEGORY || effectivePlatform !== ALL_PLATFORM,
  );
  const categoryName = getCategoryName(catalog.categories, effectiveCategory, lang);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory(ALL_CATEGORY);
    setSelectedPlatform(ALL_PLATFORM);
  };

  return (
    <>
      <div className="discovery-controls">
        <SearchInput value={searchQuery} onChange={setSearchQuery} />
        <div className="filters-layout">
          <CategoryScroll
            categories={catalog.categories}
            selectedCategory={effectiveCategory}
            onSelectCategory={setSelectedCategory}
          />
          <PlatformScroll
            platforms={platforms}
            selectedPlatform={effectivePlatform}
            onSelectPlatform={setSelectedPlatform}
          />
        </div>
      </div>

      <section className="results-summary" id="service-results" aria-labelledby="results-title">
        <div className="results-summary__heading">
          <h2 id="results-title">{t("results.title")}</h2>
          <p aria-live="polite" aria-atomic="true">
            {formatResultCount(filteredServices.length, lang)}
          </p>
        </div>
        {hasActiveFilters && (
          <div className="results-summary__filters" aria-label={t("results.active")}>
            <span className="results-summary__label">{t("results.active")}</span>
            {searchQuery.trim() && (
              <span className="filter-token">
                {t("results.search")}: {searchQuery.trim()}
              </span>
            )}
            {effectiveCategory !== ALL_CATEGORY && (
              <span className="filter-token">
                {t("results.category")}: {categoryName}
              </span>
            )}
            {effectivePlatform !== ALL_PLATFORM && (
              <span className="filter-token">
                {t("results.platform")}: {effectivePlatform}
              </span>
            )}
            <button type="button" className="button button--quiet" onClick={resetFilters}>
              {t("results.clearAll")}
            </button>
          </div>
        )}
      </section>

      <ServiceGrid
        categories={catalog.categories}
        services={filteredServices}
        onReset={resetFilters}
        emptyContext={hasActiveFilters ? t("empty.filtered") : undefined}
      />
    </>
  );
});

const SkipLink = () => {
  const { t } = useLang();
  return (
    <a
      href="#main-content"
      className="skip-link"
      onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content")?.focus();
      }}
    >
      {t("skipLink")}
    </a>
  );
};

const App = () => (
  <LanguageProvider>
    <ErrorBoundary>
      <SkipLink />
      <div className="app-shell">
        <Header />
        <main id="main-content" className="container main" tabIndex={-1}>
          <Home />
        </main>
      </div>
    </ErrorBoundary>
  </LanguageProvider>
);

export default App;

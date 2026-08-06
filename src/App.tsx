import { useMemo } from "preact/hooks";
import { memo } from "preact/compat";
import Header from "./components/Header";
import CategoryScroll from "./components/CategoryScroll";
import PlatformScroll from "./components/PlatformScroll";
import SearchInput from "./components/ui/search-input/SearchInput";
import ServiceGrid from "./components/ServiceGrid";
import ErrorBoundary from "./components/ErrorBoundary";
import servicesData from "./db/services.json";
import { useUrlParam } from "@/lib/utils";
import { pick, LanguageProvider, useLang } from "@/lib/i18n";
import { ALL_CATEGORY } from "@/lib/types";
import type { Service } from "@/lib/types";

const Home = memo(() => {
  const { lang, t } = useLang();
  const [searchQuery, setSearchQuery] = useUrlParam("search", "");
  const [selectedCategory, setSelectedCategory] = useUrlParam(
    "category",
    ALL_CATEGORY,
  );
  const [selectedPlatform, setSelectedPlatform] = useUrlParam(
    "platform",
    "Universal",
  );

  const platforms = useMemo(() => {
    const set = new Set<string>();
    servicesData.services.forEach((s) => {
      if (s.platform) set.add(s.platform);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, []);

  const effectiveCategory = useMemo(() => {
    if (selectedCategory === ALL_CATEGORY) return ALL_CATEGORY;
    return servicesData.categories.some((c) => c.key === selectedCategory)
      ? selectedCategory
      : ALL_CATEGORY;
  }, [selectedCategory]);

  const filteredServices = useMemo<Service[]>(() => {
    const query = searchQuery.trim().toLowerCase();

    const bySearch: Service[] = query
      ? servicesData.services.filter((service) => {
          const title = service.title.toLowerCase();
          const description = pick(service.description, lang).toLowerCase();
          const category = servicesData.categories.find(
            (c) => c.key === service.category,
          );
          const categoryName = pick(category?.name, lang).toLowerCase();
          return (
            title.includes(query) ||
            description.includes(query) ||
            categoryName.includes(query)
          );
        })
      : servicesData.services;

    const byCategory: Service[] =
      effectiveCategory === ALL_CATEGORY
        ? bySearch
        : bySearch.filter((s) => s.category === effectiveCategory);

    const byPlatform: Service[] =
      selectedPlatform === "Universal"
        ? byCategory
        : byCategory.filter((s) => s.platform === selectedPlatform);

    return byPlatform.sort((a, b) => a.title.localeCompare(b.title));
  }, [effectiveCategory, selectedPlatform, searchQuery, lang]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory(ALL_CATEGORY);
    setSelectedPlatform("Universal");
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t("skipLink")}
      </a>
      <div className="stack stack--lg">
        <div className="stack stack--md">
          <CategoryScroll
            categories={servicesData.categories}
            selectedCategory={effectiveCategory}
            onSelectCategory={setSelectedCategory}
          />
          <PlatformScroll
            platforms={platforms}
            selectedPlatform={selectedPlatform}
            onSelectPlatform={setSelectedPlatform}
          />
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder={t("search.placeholder")}
          />
        </div>
        <ServiceGrid
          services={filteredServices}
          totalFiltered={filteredServices.length}
          onReset={resetFilters}
        />
      </div>
    </>
  );
});

const App = () => (
  <LanguageProvider>
    <ErrorBoundary>
      <div className="app-shell">
        <Header />
        <main id="main-content" className="container main">
          <Home />
        </main>
      </div>
    </ErrorBoundary>
  </LanguageProvider>
);

export default App;
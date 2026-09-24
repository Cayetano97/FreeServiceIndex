import {
  ALL_CATEGORY,
  ALL_PLATFORM,
  PLATFORM_VALUES,
  type CatalogData,
  type Category,
  type LocalizedText,
  type Platform,
  type Service,
} from "./types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isLocalizedText(value: unknown): value is LocalizedText {
  return isRecord(value) && isNonEmptyString(value.es) && isNonEmptyString(value.en);
}

function isPlatform(value: unknown): value is Platform {
  return typeof value === "string" && (PLATFORM_VALUES as readonly string[]).includes(value);
}

function parseCategory(value: unknown, index: number): Category {
  if (!isRecord(value) || !isNonEmptyString(value.key) || !isLocalizedText(value.name)) {
    throw new TypeError(`Invalid category at index ${index}`);
  }

  return { key: value.key, name: value.name };
}

function parseService(
  value: unknown,
  index: number,
  categoryKeys: ReadonlySet<string>,
): Service {
  if (!isRecord(value)) {
    throw new TypeError(`Invalid service at index ${index}`);
  }

  const validHttpsUrl = (() => {
    if (!isNonEmptyString(value.downloadLink)) return false;
    try {
      return new URL(value.downloadLink).protocol === "https:";
    } catch {
      return false;
    }
  })();

  if (
    !Number.isInteger(value.id) ||
    (value.id as number) <= 0 ||
    !isNonEmptyString(value.title) ||
    !isLocalizedText(value.description) ||
    !isNonEmptyString(value.category) ||
    !categoryKeys.has(value.category) ||
    !validHttpsUrl ||
    !isNonEmptyString(value.icon) ||
    value.icon !== `/icons/${String(value.id)}.webp` ||
    !isPlatform(value.platform)
  ) {
    throw new TypeError(`Invalid service at index ${index}`);
  }

  return {
    id: value.id as number,
    title: value.title,
    description: value.description,
    category: value.category,
    downloadLink: value.downloadLink as string,
    icon: value.icon,
    platform: value.platform,
  };
}

export function parseCatalog(value: unknown): CatalogData {
  if (!isRecord(value) || !Array.isArray(value.categories) || !Array.isArray(value.services)) {
    throw new TypeError("Catalog must contain categories and services arrays");
  }

  const categories = value.categories.map(parseCategory);
  const categoryKeys = new Set(categories.map((category) => category.key));
  if (categoryKeys.size !== categories.length) {
    throw new TypeError("Category keys must be unique");
  }

  const services = value.services.map((service, index) =>
    parseService(service, index, categoryKeys),
  );
  const usedCategories = new Set(services.map((service) => service.category));
  if ([...categoryKeys].some((key) => !usedCategories.has(key))) {
    throw new TypeError("Every category must reference at least one service");
  }
  const serviceIds = new Set(services.map((service) => service.id));
  if (serviceIds.size !== services.length) {
    throw new TypeError("Service IDs must be unique");
  }

  return { categories, services };
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase();
}

export function normalizeCategory(value: string, categories: readonly Category[]): string {
  if (value === ALL_CATEGORY || categories.some((category) => category.key === value)) {
    return value;
  }
  return ALL_CATEGORY;
}

export function normalizePlatform(value: string): Platform | typeof ALL_PLATFORM {
  return isPlatform(value) ? value : ALL_PLATFORM;
}

export function getPlatforms(services: readonly Service[]): Platform[] {
  return Array.from(new Set(services.map((service) => service.platform))).sort((a, b) =>
    a.localeCompare(b),
  );
}

export function filterServices(
  catalog: CatalogData,
  filters: {
    query: string;
    category: string;
    platform: string;
  },
): Service[] {
  const normalizedQuery = normalizeSearchText(filters.query.trim());
  const effectiveCategory = normalizeCategory(filters.category, catalog.categories);
  const effectivePlatform = normalizePlatform(filters.platform);
  const categories = new Map(catalog.categories.map((category) => [category.key, category]));

  return catalog.services
    .filter((service) => {
      const category = categories.get(service.category);
      const searchableText = normalizeSearchText(
        [
          service.title,
          service.description.es,
          service.description.en,
          category?.name.es ?? "",
          category?.name.en ?? "",
          service.platform,
        ].join(" "),
      );

      return (
        (!normalizedQuery || searchableText.includes(normalizedQuery)) &&
        (effectiveCategory === ALL_CATEGORY || service.category === effectiveCategory) &&
        (effectivePlatform === ALL_PLATFORM || service.platform === effectivePlatform)
      );
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getCategoryName(
  categories: readonly Category[],
  key: string,
  lang: "es" | "en",
): string {
  return categories.find((category) => category.key === key)?.name[lang] ?? key;
}

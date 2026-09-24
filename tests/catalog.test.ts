import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import servicesData from "../src/db/services.json";
import {
  filterServices,
  getPlatforms,
  normalizePlatform,
  normalizeSearchText,
  parseCatalog,
} from "../src/lib/catalog";
import { ALL_CATEGORY, ALL_PLATFORM } from "../src/lib/types";

const catalog = parseCatalog(servicesData);

describe("catalog", () => {
  it("parses the complete catalog", () => {
    expect(catalog.services).toHaveLength(27);
    expect(catalog.categories).toHaveLength(6);
    expect(new Set(catalog.services.map((service) => service.id)).size).toBe(27);
  });

  it("uses secure links and local icons", () => {
    const publicDirectory = fileURLToPath(new URL("../public/", import.meta.url));
    for (const service of catalog.services) {
      expect(new URL(service.downloadLink).protocol).toBe("https:");
      expect(service.icon).toBe(`/icons/${service.id}.webp`);
      expect(existsSync(join(publicDirectory, service.icon))).toBe(true);
    }
  });

  it("rejects mismatched icons and unused categories", () => {
    const wrongIcon = structuredClone(servicesData) as {
      categories: Array<{ key: string; name: { es: string; en: string } }>;
      services: Array<{ icon: string }>;
    };
    wrongIcon.services[0].icon = "/icons/2.webp";
    expect(() => parseCatalog(wrongIcon)).toThrow();

    const unusedCategory = structuredClone(servicesData) as {
      categories: Array<{ key: string; name: { es: string; en: string } }>;
      services: Array<unknown>;
    };
    unusedCategory.categories.push({
      key: "unused",
      name: { es: "Sin usar", en: "Unused" },
    });
    expect(() => parseCatalog(unusedCategory)).toThrow();
  });

  it("keeps current service names and canonical links", () => {
    const byId = new Map(catalog.services.map((service) => [service.id, service]));
    expect(byId.get(12)?.title).toBe("Pear Desktop");
    expect(byId.get(12)?.downloadLink).toBe(
      "https://github.com/pear-devs/pear-desktop/releases",
    );
    expect(byId.get(22)?.downloadLink).toBe("https://tizentube.app/");
  });

  it("exposes universal services separately from the all sentinel", () => {
    expect(filterServices(catalog, {
      query: "",
      category: ALL_CATEGORY,
      platform: ALL_PLATFORM,
    })).toHaveLength(27);
    expect(filterServices(catalog, {
      query: "",
      category: ALL_CATEGORY,
      platform: "Universal",
    })).toHaveLength(13);
    expect(getPlatforms(catalog.services)).toEqual(["Android", "Mac", "PC", "TV", "Universal"]);
  });

  it("normalizes invalid URL state", () => {
    expect(normalizePlatform("unknown")).toBe(ALL_PLATFORM);
    expect(normalizePlatform("Android")).toBe("Android");
  });
});

describe("search", () => {
  it("ignores diacritics", () => {
    expect(normalizeSearchText("MúsICÁ")).toBe("musica");
  });

  it("searches both languages and visible metadata", () => {
    expect(filterServices(catalog, {
      query: "musica",
      category: ALL_CATEGORY,
      platform: ALL_PLATFORM,
    })).toHaveLength(6);

    const androidPlatformResults = filterServices(catalog, {
      query: "",
      category: ALL_CATEGORY,
      platform: "Android",
    });
    const androidSearchResults = filterServices(catalog, {
      query: "Android",
      category: ALL_CATEGORY,
      platform: ALL_PLATFORM,
    });
    expect(androidSearchResults.length).toBeGreaterThanOrEqual(androidPlatformResults.length);
    expect(androidSearchResults.map((service) => service.id)).toEqual(
      expect.arrayContaining(androidPlatformResults.map((service) => service.id)),
    );
  });

  it("does not mutate catalog order", () => {
    const originalFirst = catalog.services[0].title;
    const result = filterServices(catalog, {
      query: "",
      category: ALL_CATEGORY,
      platform: ALL_PLATFORM,
    });
    expect(result).not.toBe(catalog.services);
    expect(catalog.services[0].title).toBe(originalFirst);
  });
});

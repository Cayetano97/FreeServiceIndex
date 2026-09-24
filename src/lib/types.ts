export interface LocalizedText {
  es: string;
  en: string;
}

export interface Category {
  key: string;
  name: LocalizedText;
}

export const ALL_CATEGORY = "all";
export const ALL_PLATFORM = "all";

export const PLATFORM_VALUES = ["Universal", "Android", "Mac", "PC", "TV"] as const;
export type Platform = (typeof PLATFORM_VALUES)[number];

export interface Service {
  id: number;
  title: string;
  description: LocalizedText;
  category: string;
  downloadLink: string;
  icon: string;
  platform: Platform;
}

export interface CatalogData {
  categories: Category[];
  services: Service[];
}

export interface LocalizedText {
  es: string;
  en: string;
}

export interface Category {
  key: string;
  name: LocalizedText;
}

export interface Service {
  id: number;
  title: string;
  description: LocalizedText;
  category: string;
  downloadLink: string;
  icon: string;
  platform?: string;
}

export const ALL_CATEGORY = "all";
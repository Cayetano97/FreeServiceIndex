import { createContext } from "preact";
import { useContext, useEffect, useMemo, useState } from "preact/hooks";
import type { ComponentChildren } from "preact";
import type { LocalizedText } from "./types";

type Lang = "es" | "en";

export const LANGUAGES: { code: Lang; label: string; name: string }[] = [
  { code: "es", label: "ES", name: "Español" },
  { code: "en", label: "EN", name: "English" },
];

const STORAGE_KEY = "fsi-lang";

const ES = {
  "skipLink": "Saltar al contenido",
  "header.subtitle": "Más en FMHY",
  "header.subtitleExternal": "Más en FMHY; se abre en una pestaña nueva",
  "filter.categories": "Categorías",
  "filter.platforms": "Plataformas",
  "filter.all": "Todas",
  "platform.all": "Todas",
  "search.label": "Buscar servicios",
  "search.placeholder": "Nombre, categoría o plataforma",
  "search.clear": "Limpiar búsqueda",
  "results.title": "Resultados",
  "results.search": "Búsqueda",
  "results.category": "Categoría",
  "results.platform": "Plataforma",
  "results.active": "Filtros activos",
  "results.clearAll": "Limpiar todo",
  "empty.title": "No se encontraron servicios",
  "empty.text": "Prueba con otros términos de búsqueda.",
  "empty.filtered": "Ningún servicio coincide con la búsqueda y los filtros activos.",
  "empty.reset": "Restablecer filtros",
  "lang.label": "Seleccionar idioma",
  "card.opensNewTab": "Se abre en una pestaña nueva",
  "error.title": "No pudimos mostrar el catálogo",
  "error.text": "El contenido no se pudo preparar. Inténtalo de nuevo o recarga la página.",
  "error.retry": "Intentar de nuevo",
  "error.reload": "Recargar página",
} as const;

type TranslationKey = keyof typeof ES;
type Dictionary = Record<TranslationKey, string>;

const EN: Dictionary = {
  "skipLink": "Skip to content",
  "header.subtitle": "More on FMHY",
  "header.subtitleExternal": "More on FMHY; opens in a new tab",
  "filter.categories": "Categories",
  "filter.platforms": "Platforms",
  "filter.all": "All",
  "platform.all": "All",
  "search.label": "Search services",
  "search.placeholder": "Name, category, or platform",
  "search.clear": "Clear search",
  "results.title": "Results",
  "results.search": "Search",
  "results.category": "Category",
  "results.platform": "Platform",
  "results.active": "Active filters",
  "results.clearAll": "Clear all",
  "empty.title": "No services found",
  "empty.text": "Try a different search term.",
  "empty.filtered": "No services match the active search and filters.",
  "empty.reset": "Reset filters",
  "lang.label": "Select language",
  "card.opensNewTab": "Opens in a new tab",

  "error.title": "The catalog could not be displayed",
  "error.text": "The content could not be prepared. Try again or reload the page.",
  "error.retry": "Try again",
  "error.reload": "Reload page",
};

const DICTIONARIES: Record<Lang, Dictionary> = { es: ES, en: EN };

function translate(dict: Dictionary, key: TranslationKey): string {
  return dict[key];
}

function readStoredLanguage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function detectLanguage(): Lang {
  const stored = readStoredLanguage();
  if (stored === "es" || stored === "en") return stored;
  const browser = navigator.languages?.[0] ?? navigator.language ?? "en";
  return browser.toLowerCase().startsWith("es") ? "es" : "en";
}

function persistLanguage(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    return;
  }
}

export function pick(text: LocalizedText | undefined, lang: Lang): string {
  return text ? text[lang] : "";
}

export function formatResultCount(count: number, lang: Lang): string {
  const formatted = new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-GB").format(count);
  if (lang === "es") return `${formatted} ${count === 1 ? "servicio" : "servicios"}`;
  return `${formatted} ${count === 1 ? "service" : "services"}`;
}

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  t: (key) => EN[key],
});

export function LanguageProvider({ children }: { children: ComponentChildren }) {
  const [lang, setLang] = useState<Lang>(() => {
    const initialLanguage = detectLanguage();
    document.documentElement.lang = initialLanguage;
    return initialLanguage;
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    persistLanguage(lang);
  }, [lang]);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (key) => translate(DICTIONARIES[lang], key),
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  return useContext(LangContext);
}

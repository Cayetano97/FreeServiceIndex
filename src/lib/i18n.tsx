import { createContext } from "preact";
import { useContext, useEffect, useMemo, useState } from "preact/hooks";
import type { JSX } from "preact";
import type { LocalizedText } from "./types";

export type Lang = "es" | "en";

export const LANGUAGES: { code: Lang; label: string; name: string }[] = [
  { code: "es", label: "ES", name: "Español" },
  { code: "en", label: "EN", name: "English" },
];

const STORAGE_KEY = "fsi-lang";

type Vars = Record<string, string | number>;

const DICTS: Record<Lang, Record<string, string>> = {
  es: {
    "skipLink": "Saltar al contenido",
    "header.subtitle": "Más en FMHY",
    "filter.categories": "Categorías",
    "filter.platforms": "Plataformas",
"filter.all": "Todos",
    "search.placeholder": "Buscar servicios...",
    "search.clear": "Limpiar búsqueda",
    "results.count": "{count} servicios encontrados",
    "empty.title": "No se encontraron servicios",
    "empty.text": "Prueba con otros filtros o términos de búsqueda.",
    "empty.reset": "Limpiar filtros",
    "lang.label": "Seleccionar idioma",
    "lang.es": "Español",
    "lang.en": "English",
    "card.externalLink": "Abrir {title} en una pestaña nueva",
  },
  en: {
    "skipLink": "Skip to content",
    "header.subtitle": "More on FMHY",
    "filter.categories": "Categories",
    "filter.platforms": "Platforms",
"filter.all": "All",
    "search.placeholder": "Search services...",
    "search.clear": "Clear search",
    "results.count": "{count} services found",
    "empty.title": "No services found",
    "empty.text": "Try adjusting your filters or search terms.",
    "empty.reset": "Clear filters",
    "lang.label": "Select language",
    "lang.es": "Spanish",
    "lang.en": "English",
    "card.externalLink": "Open {title} in a new tab",
  },
};

export function translate(dict: Record<string, string>, key: string, vars?: Vars): string {
  let str = dict[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, String(v));
    }
  }
  return str;
}

export function detectLanguage(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "es" || stored === "en") return stored;
  } catch {
    /* persistence unavailable */
  }
  const browser = navigator.languages?.[0] ?? navigator.language ?? "en";
  return browser.toLowerCase().startsWith("es") ? "es" : "en";
}

function persistLanguage(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* persistence unavailable */
  }
}

export function pick(text: LocalizedText | undefined, lang: Lang): string {
  if (!text) return "";
  return text[lang] ?? text.en ?? text.es ?? "";
}

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Vars) => string;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: JSX.Element }) {
  const [lang, setLang] = useState<Lang>(detectLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    persistLanguage(lang);
  }, [lang]);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => translate(DICTS[lang], key, vars),
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  return useContext(LangContext);
}
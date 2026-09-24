import { HugeiconsIcon } from "@hugeicons/react";
import ExternalLinkIcon from "@hugeicons/core-free-icons/ExternalLinkIcon";
import ZapIcon from "@hugeicons/core-free-icons/ZapIcon";
import { LANGUAGES, useLang } from "@/lib/i18n";

function LanguageSelector() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang-switcher" role="group" aria-label={t("lang.label")}>
      {LANGUAGES.map((language) => {
        const isSelected = lang === language.code;
        return (
          <button
            key={language.code}
            type="button"
            lang={language.code}
            aria-label={`${language.label} — ${language.name}`}
            aria-pressed={isSelected}
            title={language.name}
            className={`lang-switcher__btn ${isSelected ? "is-active" : ""}`}
            onClick={() => setLang(language.code)}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}

export default function Header() {
  const { t } = useLang();
  return (
    <header className="app-header">
      <div className="container header-content">
        <div className="header-brand">
          <div className="logo-mark" aria-hidden="true">
            <HugeiconsIcon icon={ZapIcon} size={17} className="logo-icon" />
          </div>
          <div className="header-titles">
            <h1 className="logo-title">FreeServiceIndex</h1>
            <p className="logo-subtitle">
              <a
                href="https://fmhy.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="header-fmhy-link"
                aria-label={t("header.subtitleExternal")}
              >
                <span>{t("header.subtitle")}</span>
                <HugeiconsIcon icon={ExternalLinkIcon} size={13} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
        <LanguageSelector />
      </div>
    </header>
  );
}

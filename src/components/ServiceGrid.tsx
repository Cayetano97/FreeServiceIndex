import ServiceCard from "./ServiceCard";
import type { CSSProperties } from "preact/compat";
import { useLang, pick } from "@/lib/i18n";
import servicesData from "@/db/services.json";
import type { Service } from "@/lib/types";

interface ServiceGridProps {
  services: Service[];
  totalFiltered?: number;
  onReset?: () => void;
}

const ServiceGrid = ({ services, totalFiltered, onReset }: ServiceGridProps) => {
  const { lang, t } = useLang();

  if (services.length === 0) {
    return (
      <>
        <span className="sr-only" aria-live="polite">
          {t("results.count", { count: totalFiltered ?? 0 })}
        </span>
        <div className="empty-state">
          <p className="empty-state__title">{t("empty.title")}</p>
          <p className="empty-state__text">{t("empty.text")}</p>
          {onReset && (
            <button type="button" className="chip" onClick={onReset}>
              {t("empty.reset")}
            </button>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <span className="sr-only" aria-live="polite">
        {t("results.count", { count: totalFiltered ?? services.length })}
      </span>
      <div className="service-grid">
        {services.map((service, i) => (
          <div
            key={service.id || service.title}
            className="service-grid__item"
            style={{ "--i": i + 1 } as CSSProperties}
          >
            <ServiceCard
              {...service}
              categoryName={categoryLabel(service.category, lang)}
              description={pick(service.description, lang)}
            />
          </div>
        ))}
      </div>
    </>
  );
};

function categoryLabel(key: string, lang: "es" | "en"): string {
  const cat = servicesData.categories.find((c) => c.key === key);
  return pick(cat?.name, lang) ?? key;
}

export default ServiceGrid;
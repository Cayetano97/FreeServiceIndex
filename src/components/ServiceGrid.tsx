import ServiceCard from "./ServiceCard";
import { useLang } from "@/lib/i18n";
import { getCategoryName } from "@/lib/catalog";
import type { Category, Service } from "@/lib/types";

interface ServiceGridProps {
  categories: Category[];
  services: Service[];
  onReset?: () => void;
  emptyContext?: string;
}

const ServiceGrid = ({ categories, services, onReset, emptyContext }: ServiceGridProps) => {
  const { lang, t } = useLang();

  if (services.length === 0) {
    return (
      <div className="empty-state" role="status">
        <h2 className="empty-state__title">{t("empty.title")}</h2>
        <p className="empty-state__text">{emptyContext ?? t("empty.text")}</p>
        {onReset && (
          <button type="button" className="button button--primary" onClick={onReset}>
            {t("empty.reset")}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="service-grid">
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          {...service}
          categoryName={getCategoryName(categories, service.category, lang)}
        />
      ))}
    </div>
  );
};

export default ServiceGrid;

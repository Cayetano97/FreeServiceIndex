import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { memo } from "preact/compat";
import { HugeiconsIcon } from "@hugeicons/react";
import { ExternalLinkIcon } from "@hugeicons/core-free-icons";
import { useLang } from "@/lib/i18n";

interface ServiceCardProps {
  title: string;
  description: string;
  categoryName: string;
  icon: string;
  downloadLink: string;
  platform?: string;
}

const ServiceCard = memo(function ServiceCard({
  title,
  description,
  categoryName,
  icon,
  downloadLink,
  platform,
}: ServiceCardProps) {
  const { t } = useLang();
  return (
    <a
      href={downloadLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("card.externalLink", { title })}
      className="service-card-link"
    >
      <Card className="service-card">
        <CardHeader className="service-card__header">
          <div className="service-card__top">
            <div className="service-card__icon">
              <img
                src={icon}
                alt=""
                aria-hidden="true"
                className="service-card__icon-img"
                loading="lazy"
                decoding="async"
                width="64"
                height="64"
              />
            </div>
            <HugeiconsIcon
              icon={ExternalLinkIcon}
              size={16}
              className="service-card__link-icon"
              aria-hidden="true"
            />
          </div>

          <div className="service-card__meta">
            <h2 className="service-card__title">{title}</h2>
            <div className="service-card__badges">
              <Badge variant="secondary">{categoryName}</Badge>
              {platform && <Badge variant="outline">{platform}</Badge>}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <p className="service-card__description">{description}</p>
        </CardContent>
      </Card>
    </a>
  );
});

export default ServiceCard;
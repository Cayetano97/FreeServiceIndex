import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { memo } from "preact/compat";
import { useState } from "preact/hooks";
import { HugeiconsIcon } from "@hugeicons/react";
import ExternalLinkIcon from "@hugeicons/core-free-icons/ExternalLinkIcon";
import { pick, useLang } from "@/lib/i18n";
import type { LocalizedText } from "@/lib/types";

interface ServiceCardProps {
  id: number;
  title: string;
  description: LocalizedText;
  categoryName: string;
  icon: string;
  downloadLink: string;
  platform: string;
}

const ServiceCard = memo(function ServiceCard({
  id,
  title,
  description,
  categoryName,
  icon,
  downloadLink,
  platform,
}: ServiceCardProps) {
  const { lang, t } = useLang();
  const [imageFailed, setImageFailed] = useState(false);
  const titleId = `service-${id}-title`;
  const descriptionId = `service-${id}-description`;
  const badgesId = `service-${id}-badges`;
  const newTabId = `service-${id}-new-tab`;
  const describedBy = [descriptionId, badgesId]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      href={downloadLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-labelledby={`${titleId} ${newTabId}`}
      aria-describedby={describedBy}
      className="service-card-link"
    >
      <Card className="service-card">
        <CardHeader className="service-card__header">
          <div className="service-card__top">
            <div className="service-card__icon" aria-hidden="true">
              {imageFailed ? (
                <span className="service-card__fallback">{title.charAt(0).toUpperCase()}</span>
              ) : (
                <img
                  src={icon}
                  alt=""
                  className="service-card__icon-img"
                  loading="lazy"
                  decoding="async"
                  width="64"
                  height="64"
                  onError={() => setImageFailed(true)}
                />
              )}
            </div>
            <HugeiconsIcon
              icon={ExternalLinkIcon}
              size={16}
              className="service-card__link-icon"
              aria-hidden="true"
            />
          </div>
          <span id={newTabId} className="sr-only">
            {t("card.opensNewTab")}
          </span>
          <div className="service-card__meta">
            <h2 id={titleId} className="service-card__title">
              {title}
            </h2>
            <div id={badgesId} className="service-card__badges">
              <Badge variant="secondary">{categoryName}</Badge>
              <Badge variant="outline">{platform}</Badge>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <p id={descriptionId} className="service-card__description">
            {pick(description, lang)}
          </p>
        </CardContent>
      </Card>
    </a>
  );
});

export default ServiceCard;

import type { ReactNode } from "preact/compat";
import { useLang } from "@/lib/i18n";

interface PlatformScrollProps {
  platforms: string[];
  selectedPlatform: string;
  onSelectPlatform: (platform: string) => void;
}

interface PlatformButtonProps {
  platform: string;
  isSelected: boolean;
  onClick: () => void;
}

const PlatformButton = ({
  platform,
  isSelected,
  onClick,
}: PlatformButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={isSelected}
    className={`chip ${isSelected ? "is-active" : ""}`}
  >
    {platform}
  </button>
);

const PlatformScroll = ({
  platforms,
  selectedPlatform = "Universal",
  onSelectPlatform,
}: PlatformScrollProps) => {
  const { t } = useLang();
  return (
    <div className="filter-group">
      <div className="filter-title">{t("filter.platforms")}</div>
      <div className="filter-chips" aria-label={t("filter.platforms")}>
        <PlatformButton
          platform="Universal"
          isSelected={selectedPlatform === "Universal"}
          onClick={() => onSelectPlatform("Universal")}
        />
        {platforms.reduce<ReactNode[]>((acc, platform) => {
          if (platform !== "Universal") {
            acc.push(
              <PlatformButton
                key={platform}
                platform={platform}
                isSelected={selectedPlatform === platform}
                onClick={() => onSelectPlatform(platform)}
              />,
            );
          }
          return acc;
        }, [])}
      </div>
    </div>
  );
};

export default PlatformScroll;
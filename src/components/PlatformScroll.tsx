import { useLang } from "@/lib/i18n";
import { ALL_PLATFORM, type Platform } from "@/lib/types";

interface PlatformScrollProps {
  platforms: Platform[];
  selectedPlatform: string;
  onSelectPlatform: (platform: string) => void;
}

interface PlatformButtonProps {
  platform: string;
  label?: string;
  isSelected: boolean;
  onClick: () => void;
}

const PlatformButton = ({
  platform,
  label,
  isSelected,
  onClick,
}: PlatformButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={isSelected}
    className={`chip ${isSelected ? "is-active" : ""}`}
  >
    {label ?? platform}
  </button>
);

const PlatformScroll = ({
  platforms,
  selectedPlatform,
  onSelectPlatform,
}: PlatformScrollProps) => {
  const { t } = useLang();
  return (
    <fieldset className="filter-group">
      <legend className="filter-title">{t("filter.platforms")}</legend>
      <div className="filter-chips">
        <PlatformButton
          platform={ALL_PLATFORM}
          label={t("platform.all")}
          isSelected={selectedPlatform === ALL_PLATFORM}
          onClick={() => onSelectPlatform(ALL_PLATFORM)}
        />
        {platforms.map((platform) => (
          <PlatformButton
            key={platform}
            platform={platform}
            isSelected={selectedPlatform === platform}
            onClick={() => onSelectPlatform(platform)}
          />
        ))}
      </div>
    </fieldset>
  );
};

export default PlatformScroll;

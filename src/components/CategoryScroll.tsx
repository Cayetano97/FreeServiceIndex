import { useLang, pick } from "@/lib/i18n";
import { ALL_CATEGORY } from "@/lib/types";
import type { Category } from "@/lib/types";

interface CategoryScrollProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryButton = ({
  label,
  isSelected,
  onClick,
}: {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={isSelected}
    className={`chip ${isSelected ? "is-active" : ""}`}
  >
    {label}
  </button>
);

const CategoryScroll = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryScrollProps) => {
  const { lang, t } = useLang();

  return (
    <div className="filter-group">
      <div className="filter-title">{t("filter.categories")}</div>
      <div className="filter-chips" aria-label={t("filter.categories")}>
        <CategoryButton
          label={t("filter.all")}
          isSelected={selectedCategory === ALL_CATEGORY}
          onClick={() => onSelectCategory(ALL_CATEGORY)}
        />
        {categories.map((category) => (
          <CategoryButton
            key={category.key}
            label={pick(category.name, lang)}
            isSelected={selectedCategory === category.key}
            onClick={() => onSelectCategory(category.key)}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryScroll;
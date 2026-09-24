import { HugeiconsIcon } from "@hugeicons/react";
import Search01Icon from "@hugeicons/core-free-icons/Search01Icon";
import Cancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon";
import { memo, type ChangeEvent, type KeyboardEvent } from "preact/compat";
import { useCallback, useRef } from "preact/hooks";
import { useLang } from "@/lib/i18n";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchInput = memo(function SearchInput({
  value,
  onChange,
}: SearchInputProps) {
  const { t } = useLang();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onChange(event.currentTarget.value);
    },
    [onChange],
  );

  const clearAndFocus = useCallback(() => {
    onChange("");
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [onChange]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Escape" && value) {
        event.preventDefault();
        clearAndFocus();
      }
    },
    [clearAndFocus, value],
  );

  return (
    <div className="search-control">
      <label className="search-control__label" htmlFor="service-search">
        {t("search.label")}
      </label>
      <div className="search-input">
        <HugeiconsIcon
          icon={Search01Icon}
          size={18}
          className="search-input__icon"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id="service-search"
          type="search"
          className="search-input__field"
          placeholder={t("search.placeholder")}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          aria-label={t("search.label")}
          aria-controls="service-results"
          autoComplete="off"
          enterKeyHint="search"
          spellcheck={false}
        />
        <button
          type="button"
          className="search-input__clear"
          onClick={clearAndFocus}
          aria-label={t("search.clear")}
          disabled={!value}
          tabIndex={value ? 0 : -1}
        >
          <HugeiconsIcon
            icon={Cancel01Icon}
            size={16}
            className="search-input__clear-icon"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
});

export default SearchInput;

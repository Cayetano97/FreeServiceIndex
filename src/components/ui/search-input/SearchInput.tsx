import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { memo, type ChangeEvent, type KeyboardEvent } from "preact/compat";
import { useCallback } from "preact/hooks";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const SearchInput = memo(function SearchInput({
  value,
  onChange,
  placeholder = "Buscar servicios...",
  className = "",
}: SearchInputProps) {
  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      onChange((e.target as HTMLInputElement).value);
    },
    [onChange],
  );

  const handleClear = useCallback(() => {
    onChange("");
  }, [onChange]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Escape" && value) {
        onChange("");
      }
    },
    [value, onChange],
  );

  return (
    <div className="filter-group">
      <div className={`search-input ${className}`}>
        <HugeiconsIcon icon={Search01Icon} size={18} className="search-input__icon" aria-hidden="true" />
        <input
          type="text"
          className="search-input__field"
          placeholder={placeholder}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          aria-label={placeholder}
        />
        {value && (
          <button
            type="button"
            className="search-input__clear"
            onClick={handleClear}
            aria-label="Limpiar búsqueda"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={16} className="search-input__clear-icon" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
});

export default SearchInput;

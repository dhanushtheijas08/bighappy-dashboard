import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { DEFAULT_METRICS, METRIC_CATEGORIES } from "@/lib/conts";

const ALL_METRIC_OPTIONS = METRIC_CATEGORIES.flatMap(
  (category) => category.options,
);

type MetricsMultiSelectProps = {
  value: string[];
  onChange: (value: string[]) => void;
};

const MetricsMultiSelect = ({ value, onChange }: MetricsMultiSelectProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [hoveredValue, setHoveredValue] = useState<string | null>(null);

  const selectedLabels = useMemo(
    () =>
      ALL_METRIC_OPTIONS.filter((option) => value.includes(option.value))
        .map((option) => option.label)
        .join(", "),
    [value],
  );

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return METRIC_CATEGORIES;

    return METRIC_CATEGORIES.map((category) => ({
      ...category,
      options: category.options.filter((option) =>
        option.label.toLowerCase().includes(query),
      ),
    })).filter((category) => category.options.length > 0);
  }, [search]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter((item) => item !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  const handleClear = () => {
    setSearch("");
    onChange([]);
    inputRef.current?.focus();
  };

  const handleInputFocus = () => {
    setIsOpen(true);
  };

  const showSelectedLabels = !isOpen && !search && value.length > 0;

  return (
    <div ref={containerRef} className="relative w-full sm:w-[280px]">
      <label
        htmlFor="metrics-filter-input"
        className="absolute -top-2 left-2.5 z-10 bg-white px-1 text-[10px] font-semibold text-text-primary"
      >
        Metrics
      </label>

      <div className="flex min-h-10 items-center rounded border border-text-primary bg-white px-3 py-2">
        <input
          ref={inputRef}
          id="metrics-filter-input"
          type="text"
          value={showSelectedLabels ? selectedLabels : search}
          onChange={(event) => {
            setSearch(event.target.value);
            setIsOpen(true);
          }}
          onFocus={handleInputFocus}
          className="min-w-0 flex-1 bg-transparent text-sm text-text-primary outline-none"
          role="combobox"
          aria-label="Metrics"
          aria-expanded={isOpen}
          aria-controls={isOpen ? listboxId : undefined}
          aria-autocomplete="list"
        />

        {(search || value.length > 0) && (
          <button
            type="button"
            onClick={handleClear}
            className="ml-2 shrink-0 text-text-muted hover:text-text-primary"
            aria-label="Clear metrics"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Metric options"
          aria-multiselectable="true"
          className="absolute z-50 mt-1 w-full overflow-hidden rounded border border-border-soft bg-white shadow-lg"
        >
          {filteredCategories.map((category, categoryIndex) => (
            <section key={category.title} aria-label={category.title}>
              {categoryIndex > 0 && (
                <div className="border-t border-border-soft" />
              )}

              <div className="px-3 pb-1 pt-2 text-xs font-medium text-text-muted">
                {category.title}
              </div>

              {category.options.map((option) => {
                const isSelected = value.includes(option.value);
                const isHovered = hoveredValue === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => toggleOption(option.value)}
                    onMouseEnter={() => setHoveredValue(option.value)}
                    onMouseLeave={() => setHoveredValue(null)}
                    role="option"
                    aria-selected={isSelected}
                    className={`flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left text-sm text-text-strong ${
                      isSelected
                        ? "bg-surface-soft"
                        : isHovered
                          ? "bg-surface-neutral"
                          : "bg-white"
                    }`}
                  >
                    <span
                      className={`flex size-4 shrink-0 items-center justify-center rounded-sm border ${
                        isSelected
                          ? "border-text-primary bg-text-primary"
                          : "border-border-default bg-white"
                      }`}
                    >
                      {isSelected && (
                        <Check className="size-3 text-white" strokeWidth={3} />
                      )}
                    </span>

                    <span
                      className="size-3 shrink-0 rounded-sm"
                      style={{ backgroundColor: option.color }}
                    />

                    <span>{option.label}</span>
                  </button>
                );
              })}
            </section>
          ))}

          {filteredCategories.length === 0 && (
            <div role="status" className="px-3 py-4 text-sm text-text-muted">
              No metrics found
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const MetricsFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.has("metrics")) return;

    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("metrics", DEFAULT_METRICS.join(","));
      return next;
    });
  }, [searchParams, setSearchParams]);

  const metrics =
    searchParams.get("metrics")?.split(",").filter(Boolean) ?? DEFAULT_METRICS;

  const handleChange = (values: string[]) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (values.length) {
        next.set("metrics", values.join(","));
      } else {
        next.delete("metrics");
      }

      return next;
    });
  };

  return <MetricsMultiSelect value={metrics} onChange={handleChange} />;
};

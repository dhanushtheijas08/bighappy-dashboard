import { useEffect, useMemo, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";

type MetricOption = {
  label: string;
  value: string;
  color: string;
};

type MetricCategory = {
  title: string;
  options: MetricOption[];
};

const METRIC_CATEGORIES: MetricCategory[] = [
  {
    title: "Big Happy Data",
    options: [
      { label: "Impressions", value: "impressions", color: "#2e3563" },
      { label: "Clicks", value: "clicks", color: "#c9a227" },
      { label: "QR Clicks", value: "qr-clicks", color: "#8b6914" },
      { label: "CTR", value: "ctr", color: "#f5c842" },
      { label: "VCR", value: "vcr", color: "#7bc67e" },
      { label: "Time Spent", value: "time-spent", color: "#4a90e2" },
    ],
  },
  {
    title: "Third Party Data",
    options: [
      { label: "SSP Spend", value: "ssp-spend", color: "#b8b8b8" },
      { label: "SSP Impressions", value: "ssp-impressions", color: "#4a5568" },
      { label: "Revenue", value: "revenue", color: "#1a2744" },
    ],
  },
];

const ALL_METRIC_OPTIONS = METRIC_CATEGORIES.flatMap(
  (category) => category.options,
);
const DEFAULT_METRICS = ["impressions", "ctr"];

type MetricsMultiSelectProps = {
  value: string[];
  onChange: (value: string[]) => void;
};

const MetricsMultiSelect = ({ value, onChange }: MetricsMultiSelectProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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
        className="absolute -top-2 left-2.5 z-10 bg-white px-1 text-[10px] font-semibold text-[#2e3563]"
      >
        Metrics
      </label>

      <div className="flex min-h-10 items-center rounded border border-[#2e3563] bg-white px-3 py-2">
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
          className="min-w-0 flex-1 bg-transparent text-sm text-[#2e3563] outline-none"
        />

        {(search || value.length > 0) && (
          <button
            type="button"
            onClick={handleClear}
            className="ml-2 shrink-0 text-[#6b7280] hover:text-[#2e3563]"
            aria-label="Clear metrics"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full overflow-hidden rounded border border-[#e5e7eb] bg-white shadow-lg">
          {filteredCategories.map((category, categoryIndex) => (
            <div key={category.title}>
              {categoryIndex > 0 && (
                <div className="border-t border-[#e5e7eb]" />
              )}

              <div className="px-3 pb-1 pt-2 text-xs font-medium text-[#9ca3af]">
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
                    className={`flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left text-sm text-[#111827] ${
                      isSelected
                        ? "bg-[#eef2fb]"
                        : isHovered
                          ? "bg-[#f3f4f6]"
                          : "bg-white"
                    }`}
                  >
                    <span
                      className={`flex size-4 shrink-0 items-center justify-center rounded-sm border ${
                        isSelected
                          ? "border-[#2e3563] bg-[#2e3563]"
                          : "border-[#d1d5db] bg-white"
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
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div className="px-3 py-4 text-sm text-[#9ca3af]">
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

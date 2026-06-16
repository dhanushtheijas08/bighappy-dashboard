import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ListFilterIcon, XIcon } from "lucide-react";
import { cn } from "../../lib/utils";
import type { FilterOptions } from "./utils/types";

// ─── Dimension configuration ──────────────────────────────────────────────────

type DimensionDef = {
  /** URL search-param key */
  paramKey: string;
  label: string;
  optionsKey: keyof FilterOptions;
};

const DIMENSIONS: DimensionDef[] = [
  { paramKey: "pkg", label: "Packages",   optionsKey: "packages"   },
  { paramKey: "pla", label: "Placements", optionsKey: "placements" },
  { paramKey: "tgt", label: "Targeting",  optionsKey: "targeting"  },
  { paramKey: "cre", label: "Creative",   optionsKey: "creatives"  },
  { paramKey: "fmt", label: "Product",    optionsKey: "products"   },
];

// ─── Checkbox dropdown (shared by every chip) ─────────────────────────────────

type FilterDropdownProps = {
  options: { id: string; name: string }[];
  selectedIds: string[];
  onToggle: (id: string) => void;
};

const FilterDropdown = ({ options, selectedIds, onToggle }: FilterDropdownProps) => (
  <div className="absolute left-0 top-full z-50 mt-1 max-h-56 min-w-[200px] max-w-[320px] overflow-y-auto rounded-lg border border-[#cdccda] bg-white py-1 shadow-lg">
    {options.map((opt) => {
      const checked = selectedIds.includes(opt.id);
      return (
        <button
          key={opt.id}
          type="button"
          onClick={() => onToggle(opt.id)}
          className="flex w-full items-start gap-2.5 px-3 py-2 text-left text-sm hover:bg-[#f5f7fa]"
        >
          {/* Custom checkbox */}
          <span
            className={cn(
              "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
              checked ? "border-[#2e3563] bg-[#2e3563]" : "border-[#cdccda]",
            )}
          >
            {checked && (
              <svg className="h-2.5 w-2.5 text-white" viewBox="0 0 10 10" fill="none">
                <path
                  d="M2 5l2.5 2.5L8 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
          <span className="leading-tight text-[#2e3563]">{opt.name}</span>
        </button>
      );
    })}
  </div>
);

// ─── Single filter chip ───────────────────────────────────────────────────────

type FilterChipProps = {
  label: string;
  paramKey: string;
  options: { id: string; name: string }[];
};

const FilterChip = ({ label, paramKey, options }: FilterChipProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selectedIds = searchParams.get(paramKey)?.split(",").filter(Boolean) ?? [];
  const isActive = selectedIds.length > 0;

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const toggleOption = (id: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      const current = next.get(paramKey)?.split(",").filter(Boolean) ?? [];
      const updated = current.includes(id)
        ? current.filter((v) => v !== id)
        : [...current, id];
      if (updated.length > 0) next.set(paramKey, updated.join(","));
      else next.delete(paramKey);
      return next;
    });
  };

  const clearFilter = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete(paramKey);
      return next;
    });
    setIsOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
          isActive
            ? "bg-[#2e3563] text-white"
            : "border border-[#cdccda] bg-white text-[#2e3563] hover:bg-[#f5f7fa]",
        )}
      >
        <span>
          {label}
          {isActive ? ` (${selectedIds.length})` : ""}
        </span>
        {isActive ? (
          <XIcon className="size-3.5" onClick={clearFilter} />
        ) : (
          <ListFilterIcon className="size-3.5 text-[#5a6289]" />
        )}
      </button>

      {isOpen && (
        <FilterDropdown
          options={options}
          selectedIds={selectedIds}
          onToggle={toggleOption}
        />
      )}
    </div>
  );
};

// ─── FilterChipsBar ───────────────────────────────────────────────────────────

type FilterChipsBarProps = {
  filterOptions: FilterOptions;
};

export const FilterChipsBar = ({ filterOptions }: FilterChipsBarProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const hasAnyFilter = DIMENSIONS.some((d) => searchParams.has(d.paramKey));

  const clearAll = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      DIMENSIONS.forEach((d) => next.delete(d.paramKey));
      return next;
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {DIMENSIONS.map((dim) => (
        <FilterChip
          key={dim.paramKey}
          label={dim.label}
          paramKey={dim.paramKey}
          options={filterOptions[dim.optionsKey]}
        />
      ))}

      {hasAnyFilter && (
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex items-center gap-1 text-sm font-medium text-[#5a6289] hover:text-[#2e3563]"
        >
          <XIcon className="size-3.5" />
          Clear All
        </button>
      )}
    </div>
  );
};

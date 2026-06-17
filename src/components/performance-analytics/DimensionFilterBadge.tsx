import { ListFilterIcon, XIcon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PERFORMANCE_DATA_MAPPING } from "@/lib/conts";
import {
  type PerformanceData,
} from "@/lib/filter-performance-data";
import { cn } from "@/lib/utils";

type DimensionFilterBadgeProps = {
  name: keyof PerformanceData;
  data: PerformanceData[keyof PerformanceData];
  isDisabled?: boolean;
};

export const DimensionFilterBadge = ({
  name,
  data,
  isDisabled = false,
}: DimensionFilterBadgeProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  const containerRef = useRef<HTMLDivElement>(null);
  const paramKey = PERFORMANCE_DATA_MAPPING[name].paramKey;
  const idField = PERFORMANCE_DATA_MAPPING[name].id;
  const nameField = PERFORMANCE_DATA_MAPPING[name].name;

  const selectedIds =
    searchParams.get(paramKey)?.split(",").filter(Boolean) ?? [];
  const isActive = selectedIds.length > 0;

  const handleToggle = (
    item: PerformanceData[keyof PerformanceData][number],
  ) => {
    const itemRecord = item as Record<string, unknown>;
    const itemId = String(itemRecord[idField]);

    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      const current = next.get(paramKey)?.split(",").filter(Boolean) ?? [];
      const updated = current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];

      if (updated.length > 0) {
        next.set(paramKey, updated.join(","));
      } else {
        next.delete(paramKey);
      }

      return next;
    });
  };

  const clearFilter = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete(paramKey);
      return next;
    });
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => {
          if (!isDisabled) {
            setIsOpen((prev) => !prev);
          }
        }}
        className={cn(
          "capitalize flex items-center gap-2 px-2.5 py-1 text-sm rounded-md",
          isActive ? "bg-text-primary text-white" : "bg-primary",
          isDisabled && "cursor-not-allowed opacity-50",
        )}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        aria-label={`Filter by ${name.split("_")[0]}`}
      >
        <span>
          {name.split("_")[0]}
          {isActive ? ` (${selectedIds.length})` : ""}
        </span>

        {!isActive && <ListFilterIcon className="size-3.5" aria-hidden="true" />}
      </button>
      {isActive && (
        <button
          type="button"
          className="ml-1 rounded p-1 text-text-primary hover:bg-surface-soft"
          onClick={clearFilter}
          aria-label={`Clear ${name.split("_")[0]} filter`}
        >
          <XIcon className="size-3.5" aria-hidden="true" />
        </button>
      )}

      {isOpen && !isDisabled && (
        <div
          id={menuId}
          role="menu"
          aria-label={`${name.split("_")[0]} options`}
          className="absolute top-8 left-1 z-10 rounded-md border border-border-default bg-white shadow-xs"
        >
          {data.map((item: PerformanceData[keyof PerformanceData][number]) => {
            const itemRecord = item as Record<string, unknown>;
            const itemId = String(itemRecord[idField]);
            const isSelected = selectedIds.includes(itemId);

            return (
              <button
                key={itemId}
                type="button"
                onClick={() => handleToggle(item)}
                role="menuitemcheckbox"
                aria-checked={isSelected}
                className={cn(
                  "flex w-full items-start gap-2.5 px-3 py-2 text-left text-sm hover:bg-surface-hover",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                    isSelected
                      ? "border-text-primary bg-text-primary"
                      : "border-border-default",
                  )}
                >
                  {isSelected && (
                    <svg
                      className="h-2.5 w-2.5 text-white"
                      viewBox="0 0 10 10"
                      fill="none"
                    >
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

                <span className="text-sm text-nowrap">
                  {String(itemRecord[nameField] ?? "")}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

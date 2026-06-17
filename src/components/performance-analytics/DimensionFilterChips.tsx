import { ListFilterIcon, XIcon } from "lucide-react";
import {
  useFilteredPerformanceData,
  type PerformanceData,
} from "../../lib/filter-performance-data";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PERFORMANCE_DATA_MAPPING } from "../../lib/conts";
import { cn } from "../../lib/utils";

type BadgeProps = {
  name: keyof PerformanceData;
  data: PerformanceData[keyof PerformanceData];
  isDisabled?: boolean;
};

const Badge = ({ name, data, isDisabled = false }: BadgeProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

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

  const clearFilter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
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
    <div ref={containerRef} className="relative">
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
          isActive ? "bg-[#2e3563] text-white" : "bg-primary",
          isDisabled && "cursor-not-allowed opacity-50",
        )}
      >
        <span>
          {name.split("_")[0]}
          {isActive ? ` (${selectedIds.length})` : ""}
        </span>

        {isActive ? (
          <button
            type="button"
            className="hover:text-white/80"
            onClick={clearFilter}
          >
            <XIcon className="size-3.5" />
          </button>
        ) : (
          <ListFilterIcon className="size-3.5" />
        )}
      </button>

      {isOpen && !isDisabled && (
        <div className="absolute top-8 left-1 bg-white shadow-xs rounded-md border border-[#cdccda]">
          {data.map((item: PerformanceData[keyof PerformanceData][number]) => {
            const itemRecord = item as Record<string, unknown>;
            const itemId = String(itemRecord[idField]);
            const isSelected = selectedIds.includes(itemId);

            return (
              <button
                key={itemId}
                type="button"
                onClick={() => handleToggle(item)}
                className={cn(
                  "flex w-full items-start gap-2.5 px-3 py-2 text-left text-sm hover:bg-[#f5f7fa]",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                    isSelected
                      ? "border-[#2e3563] bg-[#2e3563]"
                      : "border-[#cdccda]",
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

export const DimensionFilterChips = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filteredData, isLoading, error } = useFilteredPerformanceData();
  const data = Object.entries(filteredData);

  const clearAll = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.values(PERFORMANCE_DATA_MAPPING).forEach(({ paramKey }) => {
        next.delete(paramKey);
      });
      return next;
    });
  };

  const activeDimensionKey = Object.entries(PERFORMANCE_DATA_MAPPING).find(
    ([, { paramKey }]) =>
      (searchParams.get(paramKey)?.split(",").filter(Boolean) ?? []).length > 0,
  )?.[0];

  const hasAnyFilter = Object.entries(PERFORMANCE_DATA_MAPPING).some(
    ([, { paramKey }]) =>
      (searchParams.get(paramKey)?.split(",").filter(Boolean) ?? []).length > 0,
  );

  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-2 sm:gap-3">
        <div className="h-8 w-28 animate-pulse rounded-md bg-[#e8eaf3]" />
        <div className="h-8 w-24 animate-pulse rounded-md bg-[#e8eaf3]" />
        <div className="h-8 w-32 animate-pulse rounded-md bg-[#e8eaf3]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md border border-[#f1c7c7] bg-[#fff3f3] px-3 py-2 text-sm text-[#9f3a3a]">
        {error}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2 sm:gap-3">
      {data
        .filter((val) => val[1].length)
        .map((val) => {
          const dimensionKey = val[0] as keyof PerformanceData;

          return (
            <Badge
              name={dimensionKey}
              key={val[0]}
              data={val[1]}
              isDisabled={
                activeDimensionKey !== undefined &&
                activeDimensionKey !== dimensionKey
              }
            />
          );
        })}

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

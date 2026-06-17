import { XIcon } from "lucide-react";
import {
  useFilteredPerformanceData,
  type PerformanceData,
} from "@/lib/filter-performance-data";
import { useSearchParams } from "react-router-dom";
import { PERFORMANCE_DATA_MAPPING } from "@/lib/conts";
import { DimensionFilterBadge } from "@/components/performance-analytics/DimensionFilterBadge";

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
      <div className="flex flex-wrap gap-2 sm:gap-3" aria-live="polite">
        <div
          aria-hidden="true"
          className="h-8 w-28 animate-pulse rounded-md bg-surface-soft"
        />
        <div
          aria-hidden="true"
          className="h-8 w-24 animate-pulse rounded-md bg-surface-soft"
        />
        <div
          aria-hidden="true"
          className="h-8 w-32 animate-pulse rounded-md bg-surface-soft"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-md border border-border-danger bg-danger-bg px-3 py-2 text-sm text-danger"
      >
        {error}
      </div>
    );
  }

  return (
    <section aria-label="Dimension filters" className="flex flex-wrap gap-2 sm:gap-3">
      {data
        .filter((val) => val[1].length)
        .map((val) => {
          const dimensionKey = val[0] as keyof PerformanceData;

          return (
            <DimensionFilterBadge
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
          className="inline-flex items-center gap-1 text-sm font-medium text-text-secondary hover:text-text-primary"
          aria-label="Clear all dimension filters"
        >
          <XIcon className="size-3.5" aria-hidden="true" />
          Clear All
        </button>
      )}
    </section>
  );
};

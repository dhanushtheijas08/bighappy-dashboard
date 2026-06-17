import { useSearchParams } from "react-router-dom";
import { ChevronDownIcon } from "lucide-react";
import { DateRangePicker } from "@/components/performance-analytics/DateRangePicker";
import type { TimeType } from "@/components/performance-analytics/types";
import { TIME_TYPE_OPTIONS } from "@/lib/conts";
import { sortDateRange } from "@/lib/utils";

const VALID_TIME_TYPES = new Set(
  TIME_TYPE_OPTIONS.map((option) => option.value),
);

const parseTimeType = (raw: string | null, hasDateRange: boolean): TimeType => {
  if (raw && VALID_TIME_TYPES.has(raw as TimeType)) return raw as TimeType;
  return hasDateRange ? "range" : "week";
};

const setDateParam = (
  params: URLSearchParams,
  key: "from" | "to",
  value: string,
) => {
  if (value) params.set(key, value);
  else params.delete(key);
};

export const TimeFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const from = searchParams.get("from") ?? "";
  const to = searchParams.get("to") ?? "";
  const hasDateRange = Boolean(from || to);
  const timeType = parseTimeType(searchParams.get("period"), hasDateRange);

  const updateSearchParams = (updater: (next: URLSearchParams) => void) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      updater(next);
      return next;
    });
  };

  const applyDateRange = (
    next: URLSearchParams,
    nextFrom: string,
    nextTo: string,
  ) => {
    setDateParam(next, "from", nextFrom);
    setDateParam(next, "to", nextTo);

    if (!nextFrom || !nextTo) return;

    const sortedRange = sortDateRange(nextFrom, nextTo);
    next.set("from", sortedRange.from);
    next.set("to", sortedRange.to);
  };

  const handlePeriodChange = (value: TimeType) => {
    updateSearchParams((next) => {
      next.set("period", value);

      if (value !== "range") {
        next.delete("from");
        next.delete("to");
      }
    });
  };

  const handleRangeChange = (nextFrom: string, nextTo: string) => {
    updateSearchParams((next) => {
      next.set("period", "range");
      applyDateRange(next, nextFrom, nextTo);
    });
  };

  const handleRangeClear = () => {
    updateSearchParams((next) => {
      next.set("period", "range");
      next.delete("from");
      next.delete("to");
    });
  };

  return (
    <section
      aria-label="Time controls"
      className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:flex-nowrap"
    >
      <div className="relative w-full sm:w-auto">
        <label
          htmlFor="time-filter"
          className="absolute -top-2 left-2.5 z-10 bg-white px-1 text-[10px] font-semibold text-text-secondary"
        >
          Time Period
        </label>
        <select
          id="time-filter"
          value={timeType}
          onChange={(event) =>
            handlePeriodChange(event.target.value as TimeType)
          }
          aria-label="Time period"
          className="w-full cursor-pointer appearance-none rounded border border-border-default bg-white py-2 pl-3 pr-8 text-sm text-text-primary hover:border-text-secondary focus:border-text-primary focus:outline-none sm:min-w-[140px]"
        >
          {TIME_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-text-secondary"
        />
      </div>

      {timeType === "range" && (
        <DateRangePicker
          from={from}
          to={to}
          onChange={handleRangeChange}
          onClear={handleRangeClear}
        />
      )}
    </section>
  );
};

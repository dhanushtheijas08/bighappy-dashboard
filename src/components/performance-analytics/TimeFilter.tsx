import { useSearchParams } from "react-router-dom";
import { ChevronDownIcon } from "lucide-react";
import { DateRangePicker } from "./DateRangePicker";
import type { TimeType } from "./utils/types";

const TIME_TYPE_OPTIONS: { value: TimeType; label: string }[] = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "quarter", label: "Quarter" },
  { value: "day_of_week", label: "Day of Week" },
  { value: "range", label: "Custom Range" },
];

const VALID_TIME_TYPES = new Set(
  TIME_TYPE_OPTIONS.map((option) => option.value),
);

function parseTimeType(raw: string | null, hasDateRange: boolean): TimeType {
  if (raw && VALID_TIME_TYPES.has(raw as TimeType)) {
    return raw as TimeType;
  }
  if (hasDateRange) {
    return "range";
  }
  return "week";
}

function sortDateRange(from: string, to: string): { from: string; to: string } {
  if (from <= to) {
    return { from, to };
  }
  return { from: to, to: from };
}

export const TimeFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const from = searchParams.get("from") ?? "";
  const to = searchParams.get("to") ?? "";
  const hasDateRange = Boolean(from || to);
  const timeType = parseTimeType(searchParams.get("period"), hasDateRange);

  const handlePeriodChange = (value: TimeType) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("period", value);

      if (value !== "range") {
        next.delete("from");
        next.delete("to");
      }

      return next;
    });
  };

  const handleRangeChange = (nextFrom: string, nextTo: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("period", "range");

      if (nextFrom) next.set("from", nextFrom);
      else next.delete("from");

      if (nextTo) next.set("to", nextTo);
      else next.delete("to");

      if (nextFrom && nextTo) {
        const sorted = sortDateRange(nextFrom, nextTo);
        next.set("from", sorted.from);
        next.set("to", sorted.to);
      }

      return next;
    });
  };

  const handleRangeClear = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("period", "range");
      next.delete("from");
      next.delete("to");
      return next;
    });
  };

  return (
    <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:flex-nowrap">
      <div className="relative w-full sm:w-auto">
        <label
          htmlFor="time-filter"
          className="absolute -top-2 left-2.5 z-10 bg-white px-1 text-[10px] font-semibold text-[#5a6289]"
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
          className="w-full cursor-pointer appearance-none rounded border border-[#cdccda] bg-white py-2 pl-3 pr-8 text-sm text-[#2e3563] hover:border-[#5a6289] focus:border-[#2e3563] focus:outline-none sm:min-w-[140px]"
        >
          {TIME_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-[#5a6289]" />
      </div>

      {timeType === "range" && (
        <DateRangePicker
          from={from}
          to={to}
          onChange={handleRangeChange}
          onClear={handleRangeClear}
        />
      )}
    </div>
  );
};

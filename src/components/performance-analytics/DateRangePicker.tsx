import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  addDays,
  addMonths,
  endOfMonth,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isWithinInterval,
  parseISO,
  startOfMonth,
  subMonths,
} from "date-fns";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type DateRangePickerProps = {
  from: string;
  to: string;
  onChange: (from: string, to: string) => void;
  onClear: () => void;
};

const WEEKDAY_LABELS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function toDateString(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

function parseDate(value: string): Date | null {
  if (!value) return null;
  const parsed = parseISO(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatDisplayDate(value: string): string {
  const date = parseDate(value);
  return date ? format(date, "M/d/yyyy") : "";
}

function buildCalendarDays(viewMonth: Date): (Date | null)[] {
  const monthStart = startOfMonth(viewMonth);
  const monthEnd = endOfMonth(viewMonth);
  const leadingEmpty = (monthStart.getDay() + 6) % 7;
  const days: (Date | null)[] = Array.from(
    { length: leadingEmpty },
    () => null,
  );

  let current = monthStart;
  while (!isAfter(current, monthEnd)) {
    days.push(current);
    current = addDays(current, 1);
  }

  return days;
}

export const DateRangePicker = ({
  from,
  to,
  onChange,
  onClear,
}: DateRangePickerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const popoverId = useId();
  const helperTextId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(
    () => parseDate(from) ?? parseDate(to) ?? new Date(),
  );

  const fromDate = parseDate(from);
  const toDate = parseDate(to);
  const calendarDays = useMemo(() => buildCalendarDays(viewMonth), [viewMonth]);

  const displayValue =
    from && to
      ? `${formatDisplayDate(from)} - ${formatDisplayDate(to)}`
      : from
        ? `${formatDisplayDate(from)} - ...`
        : "";

  const helperText = !from
    ? "Select start date"
    : !to
      ? "Select end date"
      : `${formatDisplayDate(from)} - ${formatDisplayDate(to)}`;

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleDayClick = (day: Date) => {
    const clicked = toDateString(day);

    if (!from || (from && to)) {
      onChange(clicked, "");
      return;
    }

    if (isBefore(day, fromDate!)) {
      onChange(clicked, "");
      return;
    }

    onChange(from, clicked);
    setIsOpen(false);
  };

  const isInRange = (day: Date) => {
    if (!fromDate || !toDate) return false;
    return isWithinInterval(day, { start: fromDate, end: toDate });
  };

  const handleClear = () => {
    onClear();
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Date range"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls={isOpen ? popoverId : undefined}
        aria-describedby={helperTextId}
        className={cn(
          "flex min-w-[180px] items-center justify-between gap-2 rounded border border-border-default bg-white px-3 py-2 text-sm hover:border-text-secondary",
          isOpen && "border-text-primary",
        )}
      >
        <span
          className={cn(
            "truncate text-left",
            displayValue ? "text-text-primary" : "text-border-default",
          )}
        >
          {displayValue || "Date Range"}
        </span>
        <CalendarIcon className="size-4 shrink-0 text-text-secondary" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          id={popoverId}
          role="dialog"
          aria-modal="false"
          aria-label="Select date range"
          className="absolute right-0 top-full z-50 mt-1 w-[280px] rounded-lg border border-border-default bg-white p-4 shadow-lg"
        >
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setViewMonth((month) => subMonths(month, 1))}
              aria-label="Previous month"
              className="rounded p-1 text-text-secondary hover:bg-surface-hover"
            >
              <ChevronLeftIcon className="size-4" />
            </button>

            <span className="text-sm font-semibold text-text-primary">
              {format(viewMonth, "MMMM yyyy")}
            </span>

            <button
              type="button"
              onClick={() => setViewMonth((month) => addMonths(month, 1))}
              aria-label="Next month"
              className="rounded p-1 text-text-secondary hover:bg-surface-hover"
            >
              <ChevronRightIcon className="size-4" />
            </button>
          </div>

          <div className="mb-2 grid grid-cols-7 gap-1">
            {WEEKDAY_LABELS.map((label) => (
              <span
                key={label}
                className="py-1 text-center text-xs font-medium text-text-muted"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, index) => {
              if (!day) {
                return <span key={`empty-${index}`} />;
              }

              const isStart = fromDate ? isSameDay(day, fromDate) : false;
              const isEnd = toDate ? isSameDay(day, toDate) : false;
              const inRange = isInRange(day);

              return (
                <button
                  key={toDateString(day)}
                  type="button"
                  onClick={() => handleDayClick(day)}
                  aria-label={format(day, "MMMM d, yyyy")}
                  aria-pressed={isStart || isEnd}
                  className={cn(
                    "mx-auto flex size-8 items-center justify-center rounded-full text-sm transition-colors",
                    inRange &&
                      !isStart &&
                      !isEnd &&
                      "bg-surface-soft text-text-primary",
                    (isStart || isEnd) && "bg-text-primary text-white",
                    !inRange &&
                      !isStart &&
                      !isEnd &&
                      "text-text-primary hover:bg-surface-card",
                  )}
                >
                  {format(day, "d")}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p id={helperTextId} className="text-xs text-text-muted">
              {helperText}
            </p>
            <button
              type="button"
              onClick={handleClear}
              className="text-xs font-semibold text-text-primary hover:underline"
              aria-label="Clear selected date range"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

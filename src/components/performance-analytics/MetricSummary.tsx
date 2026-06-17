import { formatSummaryValue, useValues } from "@/lib/data-transforms";

export const MetricSummary = () => {
  const { summaryMetrics, isLoading, error } = useValues();

  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-3" aria-live="polite">
        <div
          aria-hidden="true"
          className="h-[88px] min-w-[160px] flex-1 animate-pulse rounded-lg bg-[#edf0f7]"
        />
        <div
          aria-hidden="true"
          className="h-[88px] min-w-[160px] flex-1 animate-pulse rounded-lg bg-[#edf0f7]"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-md border border-[#f1c7c7] bg-[#fff3f3] px-3 py-2 text-sm text-[#9f3a3a]"
      >
        {error}
      </div>
    );
  }

  if (summaryMetrics.length === 0) {
    return null;
  }

  return (
    <ul className="flex flex-wrap gap-3" aria-label="Metric summary">
      {summaryMetrics.map((metric) => (
        <li
          key={metric.name}
          className="min-w-[160px] flex-1 rounded-lg px-4 py-3"
          style={{ backgroundColor: metric.cardBg }}
        >
          <div className="mb-2 flex items-center gap-2">
            <span
              className="size-2.5 shrink-0 rounded-sm"
              style={{ backgroundColor: metric.color }}
            />
            <span className="text-sm font-medium text-[#5a6289]">
              {metric.label}
            </span>
          </div>

          <p className="text-2xl font-bold text-[#2e3563]">
            {formatSummaryValue(metric.type, metric.value)}
          </p>
        </li>
      ))}
    </ul>
  );
};

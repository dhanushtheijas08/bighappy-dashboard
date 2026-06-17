import { formatSummaryValue, useValues } from "@/lib/data-transforms";

export const MetricSummary = () => {
  const { summaryMetrics, isLoading, error } = useValues();

  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-3" aria-live="polite">
        <div
          aria-hidden="true"
          className="h-[88px] min-w-[160px] flex-1 animate-pulse rounded-lg bg-surface-soft"
        />
        <div
          aria-hidden="true"
          className="h-[88px] min-w-[160px] flex-1 animate-pulse rounded-lg bg-surface-soft"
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
            <span className="text-sm font-medium text-text-secondary">
              {metric.label}
            </span>
          </div>

          <p className="text-2xl font-bold text-text-primary">
            {formatSummaryValue(metric.type, metric.value)}
          </p>
        </li>
      ))}
    </ul>
  );
};

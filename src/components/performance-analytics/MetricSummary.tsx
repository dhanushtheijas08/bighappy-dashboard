import { formatSummaryValue, useValues } from "./utils/data-transforms";

export const MetricSummary = () => {
  const { summaryMetrics } = useValues();

  if (summaryMetrics.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {summaryMetrics.map((metric) => (
        <div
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
        </div>
      ))}
    </div>
  );
};

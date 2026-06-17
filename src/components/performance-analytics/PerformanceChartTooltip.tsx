import { formatSummaryValue } from "@/lib/data-transforms";
import type { ChartDataPoint, ChartMetricConfig } from "@/components/performance-analytics/types";

type PerformanceChartTooltipProps = {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: ChartDataPoint }>;
  metricConfigs: ChartMetricConfig[];
  showBreakdown: boolean;
};

export const PerformanceChartTooltip = ({
  active,
  payload,
  metricConfigs,
  showBreakdown,
}: PerformanceChartTooltipProps) => {
  if (!active || !payload?.length) return null;

  const point = payload[0]?.payload as ChartDataPoint | undefined;
  if (!point) return null;

  const breakdown = point.breakdown ?? [];

  return (
    <div
      role="tooltip"
      className="min-w-[260px] rounded-lg border border-[#e3e7ef] bg-white px-4 py-3 shadow-lg"
    >
      <p className="mb-3 text-sm font-semibold text-[#2e3563]">{point.label}</p>

      <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1" aria-label="Metric values">
        {metricConfigs.map((metric) => (
          <li key={metric.key} className="flex items-center gap-2 text-sm">
            <span
              className="size-2.5 shrink-0 rounded-sm"
              style={{ backgroundColor: metric.color }}
            />
            <span className="text-[#5a6289]">{metric.label}</span>
            <span className="font-semibold text-[#2e3563]">
              {formatSummaryValue(metric.type, Number(point[metric.key] ?? 0))}
            </span>
          </li>
        ))}
      </ul>

      {showBreakdown && breakdown.length > 0 && (
        <div className="space-y-2 border-t border-[#e8eef7] pt-3">
          {breakdown.map((entry) => (
            <div key={entry.name}>
              <p className="mb-1 text-xs font-medium text-[#5a6289]">
                {entry.name}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {metricConfigs.map((metric) => (
                  <div
                    key={`${entry.name}-${metric.key}`}
                    className="flex items-center gap-1.5 text-xs"
                  >
                    <span
                      className="size-2 shrink-0 rounded-sm"
                      style={{ backgroundColor: metric.color }}
                    />
                    <span className="font-medium text-[#2e3563]">
                      {formatSummaryValue(
                        metric.type,
                        Number(entry[metric.key] ?? 0),
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatSummaryValue, useValues } from "./utils/data-transforms";
import type { ChartDataPoint, ChartMetricConfig } from "./utils/types";

const formatCountAxisTick = (value: number) => {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(0)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}k`;
  return String(value);
};

const formatPercentAxisTick = (value: number) => `${value.toFixed(1)}%`;

type ChartTooltipProps = {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: ChartDataPoint }>;
  metricConfigs: ChartMetricConfig[];
};

const ChartTooltip = ({
  active,
  payload,
  metricConfigs,
}: ChartTooltipProps) => {
  if (!active || !payload?.length) return null;

  const point = payload[0]?.payload as ChartDataPoint | undefined;
  if (!point) return null;

  const breakdown = point.breakdown ?? [];

  return (
    <div className="min-w-[260px] rounded-lg border border-[#e3e7ef] bg-white px-4 py-3 shadow-lg">
      <p className="mb-3 text-sm font-semibold text-[#2e3563]">{point.label}</p>

      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1">
        {metricConfigs.map((metric) => (
          <div key={metric.key} className="flex items-center gap-2 text-sm">
            <span
              className="size-2.5 shrink-0 rounded-sm"
              style={{ backgroundColor: metric.color }}
            />
            <span className="text-[#5a6289]">{metric.label}</span>
            <span className="font-semibold text-[#2e3563]">
              {formatSummaryValue(metric.type, Number(point[metric.key] ?? 0))}
            </span>
          </div>
        ))}
      </div>

      {breakdown.length > 0 && (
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

export const PerformanceChart = () => {
  const { chartData, chartMetricConfigs } = useValues();

  const numberMetrics = chartMetricConfigs.filter(
    (metric) => metric.type === "number",
  );
  const percentageMetrics = chartMetricConfigs.filter(
    (metric) => metric.type === "percentage",
  );

  if (chartData.length === 0) {
    return (
      <div className="flex h-[360px] items-center justify-center rounded-lg border border-dashed border-[#cdccda] text-sm text-[#5a6289]">
        No performance data for the selected filters.
      </div>
    );
  }

  const percentValues = chartData.flatMap((point) =>
    percentageMetrics.map((metric) => Number(point[metric.key] ?? 0)),
  );
  const maxPercent = Math.max(...percentValues, 0);
  const percentDomainMax = Math.max(Math.ceil(maxPercent / 10) * 10, 10);

  return (
    <div className="h-[400px] w-full pt-2">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={chartData}
          margin={{ top: 12, right: 24, left: 8, bottom: 8 }}
        >
          <CartesianGrid
            stroke="#e8eef7"
            strokeDasharray="0"
            vertical={false}
          />

          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#5a6289", fontSize: 12 }}
            dy={8}
          />

          {numberMetrics.length > 0 && (
            <YAxis
              yAxisId="count"
              orientation="left"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#5a6289", fontSize: 12 }}
              tickFormatter={formatCountAxisTick}
              label={{
                value: "Count",
                angle: -90,
                position: "insideLeft",
                fill: "#5a6289",
                fontSize: 12,
              }}
            />
          )}

          {percentageMetrics.length > 0 && (
            <YAxis
              yAxisId="percent"
              orientation="right"
              axisLine={false}
              tickLine={false}
              domain={[0, percentDomainMax]}
              tick={{ fill: "#5a6289", fontSize: 12 }}
              tickFormatter={formatPercentAxisTick}
              label={{
                value: "%",
                angle: 90,
                position: "insideRight",
                fill: "#5a6289",
                fontSize: 12,
              }}
            />
          )}

          <Tooltip
            cursor={{
              stroke: "#b8bfd4",
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
            content={<ChartTooltip metricConfigs={chartMetricConfigs} />}
          />

          {numberMetrics.map((metric) => (
            <Bar
              key={metric.key}
              yAxisId="count"
              dataKey={metric.key}
              fill={metric.color}
              barSize={48}
              radius={[8, 8, 0, 0]}
            />
          ))}

          {percentageMetrics.map((metric) => (
            <Line
              key={metric.key}
              yAxisId="percent"
              type="monotone"
              dataKey={metric.key}
              stroke={metric.color}
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={{
                r: 5,
                fill: metric.color,
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 6,
                fill: metric.color,
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

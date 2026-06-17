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
import { useValues } from "@/lib/data-transforms";
import { ChartZoomControls, PerformanceBrush } from "@/components/performance-analytics/ChartZoomControls";
import { PerformanceChartTooltip } from "@/components/performance-analytics/PerformanceChartTooltip";

const formatCountAxisTick = (value: number) => {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(0)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}k`;
  return String(value);
};

const formatPercentAxisTick = (value: number) => `${value.toFixed(1)}%`;

export const PerformanceChart = () => {
  const { chartData, chartMetricConfigs, dimensionFilter, isLoading, error } =
    useValues();
  const showBreakdown = Boolean(dimensionFilter);
  const totalPoints = chartData.length;

  const numberMetrics = chartMetricConfigs.filter(
    (metric) => metric.type === "number",
  );
  const percentageMetrics = chartMetricConfigs.filter(
    (metric) => metric.type === "percentage",
  );

  if (isLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-[360px] items-center justify-center rounded-lg border border-border-soft bg-surface-empty text-sm font-medium text-text-secondary"
      >
        Loading performance analytics...
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex h-[360px] items-center justify-center rounded-lg border border-border-danger bg-danger-bg text-sm text-danger"
      >
        {error}
      </div>
    );
  }

  if (chartData.length === 0) {
    return (
      <div
        role="status"
        className="flex h-[360px] items-center justify-center rounded-lg border border-dashed border-border-default text-sm text-text-secondary"
      >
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
    <ChartZoomControls totalPoints={totalPoints}>
      {({
        startIndex,
        endIndex,
        canZoomIn,
        canZoomOut,
        onZoomIn,
        onZoomOut,
        onBrushChange,
      }) => (
        <section className="w-full space-y-3 pt-2" aria-label="Performance trend chart">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onZoomIn}
              disabled={!canZoomIn}
              aria-label="Zoom in chart"
              className="rounded-md border border-brand px-4 py-1.5 text-sm font-medium text-brand transition hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-50"
            >
              Zoom in
            </button>
            <button
              type="button"
              onClick={onZoomOut}
              disabled={!canZoomOut}
              aria-label="Zoom out chart"
              className="rounded-md border border-brand px-4 py-1.5 text-sm font-medium text-brand transition hover:bg-surface-soft disabled:cursor-not-allowed disabled:opacity-50"
            >
              Zoom out
            </button>
          </div>

          <figure
            className="h-[400px] w-full"
            aria-label="Performance analytics chart with selectable metrics"
          >
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 12, right: 24, left: 8, bottom: 28 }}
              >
                <CartesianGrid
                  stroke="var(--color-surface-soft)"
                  strokeDasharray="0"
                  vertical={false}
                />

                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                  dy={8}
                  interval="preserveStartEnd"
                />

                {numberMetrics.length > 0 && (
                  <YAxis
                    yAxisId="count"
                    orientation="left"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                    tickFormatter={formatCountAxisTick}
                    label={{
                      value: "Count",
                      angle: -90,
                      position: "insideLeft",
                      fill: "var(--color-text-secondary)",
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
                    tick={{ fill: "var(--color-text-secondary)", fontSize: 12 }}
                    tickFormatter={formatPercentAxisTick}
                    label={{
                      value: "%",
                      angle: 90,
                      position: "insideRight",
                      fill: "var(--color-text-secondary)",
                      fontSize: 12,
                    }}
                  />
                )}

                <Tooltip
                  cursor={{
                    stroke: "var(--color-border-default)",
                    strokeWidth: 1,
                    strokeDasharray: "4 4",
                  }}
                  content={
                    <PerformanceChartTooltip
                      metricConfigs={chartMetricConfigs}
                      showBreakdown={showBreakdown}
                    />
                  }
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
                      stroke: "var(--color-white)",
                      strokeWidth: 2,
                    }}
                    activeDot={{
                      r: 6,
                      fill: metric.color,
                      stroke: "var(--color-white)",
                      strokeWidth: 2,
                    }}
                  />
                ))}

                {totalPoints > 1 && (
                  <PerformanceBrush
                    startIndex={startIndex}
                    endIndex={endIndex}
                    onChange={onBrushChange}
                  />
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </figure>
        </section>
      )}
    </ChartZoomControls>
  );
};

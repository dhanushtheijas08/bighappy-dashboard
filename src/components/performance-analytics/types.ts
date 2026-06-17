export type TimeType = "week" | "month" | "quarter" | "day_of_week" | "range";

export type MetricType = "number" | "percentage";

export type MetricRow = {
  date: string;
  impressions?: number;
  clicks?: number;
  qr_clicks?: number;
  ctr?: number;
  vcr?: number;
  time_spent?: number;
  ssp_spend?: number;
  ssp_impressions?: number;
  revenue?: number;
  [metricKey: string]: string | number | undefined;
};

export type AggregatedMetric = {
  name: string;
  label: string;
  value: number;
  type: MetricType;
  color: string;
  cardBg: string;
};

export type PackageItem = {
  package_id: number;
  package_name: string;
  metrics: MetricRow[];
  aggregated_data?: AggregatedMetric[];
};

export type PlacementItem = {
  placement_id: number;
  placement_name: string;
  dsp_provider: string;
  deal_id: number;
  deal_name: string;
  metrics: MetricRow[];
  aggregated_data?: AggregatedMetric[];
};

export type CreativeItem = {
  creative_id: number;
  creative_name: string;
  metrics: MetricRow[];
  aggregated_data?: AggregatedMetric[];
};

export type TargetingItem = {
  targeting_applied: string;
  metrics: MetricRow[];
  aggregated_data?: AggregatedMetric[];
};

export type FormatItem = {
  format: string;
  metrics: MetricRow[];
  aggregated_data?: AggregatedMetric[];
};

export type PerformanceDataSet = {
  package_metrics: PackageItem[];
  placement_metrics: PlacementItem[];
  creative_metrics: CreativeItem[];
  targeting_metrics: TargetingItem[];
  format_metrics: FormatItem[];
};

export type PerformanceDataResponse = {
  status: string;
  message: string;
  data: PerformanceDataSet;
};

export type DimensionKey =
  | "package_metrics"
  | "placement_metrics"
  | "creative_metrics"
  | "targeting_metrics"
  | "format_metrics";

export type DimensionFilter = {
  dimensionKey: DimensionKey;
  selectedIds: string[];
};

export type PerformanceFilters = {
  metricsFilter: string[];
  from: string | null;
  to: string | null;
  dimensionFilter: DimensionFilter | null;
};

type BreakdownEntry = {
  name: string;
  [metricKey: string]: string | number;
};

export type ChartDataPoint = {
  label: string;
  sortKey: string;
  breakdown: BreakdownEntry[];
  [metricKey: string]: string | number | BreakdownEntry[];
};

export type ChartMetricConfig = {
  key: string;
  label: string;
  type: MetricType;
  color: string;
};

// ─── Time & filter enums ──────────────────────────────────────────────────────

export type TimeType = "week" | "month" | "quarter" | "day_of_week" | "range";

// ─── Raw JSON data shapes (mirrors test.json) ─────────────────────────────────

export type RawMetricEntry = {
  date: string;
  impressions: number;
  clicks: number;
  qr_clicks: number;
  vcr: number;
  time_spent: number;
  ssp_spend: number;
  ssp_impressions: number;
  revenue: number;
};

export type PackageItem = {
  package_id: number;
  package_name: string;
  metrics: RawMetricEntry[];
};

export type PlacementItem = {
  placement_id: number;
  placement_name: string;
  dsp_provider: string;
  deal_id: number;
  deal_name: string;
  metrics: RawMetricEntry[];
};

export type CreativeItem = {
  creative_id: number;
  creative_name: string;
  metrics: RawMetricEntry[];
};

export type TargetingItem = {
  targeting_applied: string;
  metrics: RawMetricEntry[];
};

export type FormatItem = {
  format: string;
  metrics: RawMetricEntry[];
};

export type AnalyticsRawData = {
  package_metrics: PackageItem[];
  placement_metrics: PlacementItem[];
  creative_metrics: CreativeItem[];
  targeting_metrics: TargetingItem[];
  format_metrics: FormatItem[];
};

// ─── Processed chart data ─────────────────────────────────────────────────────

/** Per-item breakdown shown in the tooltip. */
export type BreakdownEntry = {
  name: string;
  [metricKey: string]: string | number;
};

/** One data point on the chart (one bar/column). */
export type ChartDataPoint = {
  label: string;
  sortKey: string;
  breakdown: BreakdownEntry[];
  [metricKey: string]: string | number | BreakdownEntry[];
};

export type ChartMetricConfig = {
  key: string;
  label: string;
  type: "number" | "percentage";
  color: string;
};

// ─── Metric key union ─────────────────────────────────────────────────────────

export type MetricKey =
  | "impressions"
  | "clicks"
  | "qr_clicks"
  | "ctr"
  | "vcr"
  | "time_spent"
  | "ssp_spend"
  | "ssp_impressions"
  | "revenue";

// ─── Filter state (decoded from URL params) ───────────────────────────────────

export type FilterState = {
  packages: number[];
  placements: number[];
  targeting: string[];
  creatives: number[];
  products: string[];
};

/** Flat option used in each filter chip dropdown. */
export type FilterOption = {
  id: string;
  name: string;
};

export type FilterOptions = {
  packages: FilterOption[];
  placements: FilterOption[];
  targeting: FilterOption[];
  creatives: FilterOption[];
  products: FilterOption[];
};

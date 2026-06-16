import type { MetricKey } from "./types";

// ─── Types ────────────────────────────────────────────────────────────────────

export type MetricType = "count" | "percent" | "amount" | "duration";

/** Which recharts YAxis this metric binds to. */
export type YAxisId = "count" | "percent";

export type MetricDef = {
  key: MetricKey;
  label: string;
  /** Color used for chart bars/lines and colored squares in the UI. */
  chartColor: string;
  /** Very light tint used as background for the summary card. */
  cardBg: string;
  type: MetricType;
  yAxisId: YAxisId;
};

// ─── Metric definitions ───────────────────────────────────────────────────────

const METRIC_DEFS: MetricDef[] = [
  {
    key: "impressions",
    label: "Impressions",
    chartColor: "#1e2d5e",
    cardBg: "#f0f2f8",
    type: "count",
    yAxisId: "count",
  },
  {
    key: "clicks",
    label: "Clicks",
    chartColor: "#F59E0B",
    cardBg: "#fffbeb",
    type: "count",
    yAxisId: "count",
  },
  {
    key: "qr_clicks",
    label: "QR Clicks",
    chartColor: "#B45309",
    cardBg: "#fef3c7",
    type: "count",
    yAxisId: "count",
  },
  {
    key: "ctr",
    label: "CTR",
    chartColor: "#EAB308",
    cardBg: "#fffbeb",
    type: "percent",
    yAxisId: "percent",
  },
  {
    key: "vcr",
    label: "VCR",
    chartColor: "#22C55E",
    cardBg: "#f0fdf4",
    type: "percent",
    yAxisId: "percent",
  },
  {
    key: "time_spent",
    label: "Time Spent",
    chartColor: "#93C5FD",
    cardBg: "#eff6ff",
    type: "duration",
    yAxisId: "count",
  },
  {
    key: "ssp_spend",
    label: "SSP Spend",
    chartColor: "#9CA3AF",
    cardBg: "#f9fafb",
    type: "amount",
    yAxisId: "count",
  },
  {
    key: "ssp_impressions",
    label: "SSP Impressions",
    chartColor: "#4B5563",
    cardBg: "#f3f4f6",
    type: "count",
    yAxisId: "count",
  },
  {
    key: "revenue",
    label: "Revenue",
    chartColor: "#374151",
    cardBg: "#f9fafb",
    type: "amount",
    yAxisId: "count",
  },
];

// ─── Grouped for the Metrics dropdown ────────────────────────────────────────

export const METRIC_GROUPS: { group: string; keys: MetricKey[] }[] = [
  {
    group: "Big Happy Data",
    keys: ["impressions", "clicks", "qr_clicks", "ctr", "vcr", "time_spent"],
  },
  {
    group: "Third Party Data",
    keys: ["ssp_spend", "ssp_impressions", "revenue"],
  },
];

export const DEFAULT_METRICS: MetricKey[] = ["impressions", "ctr"];

// ─── Accessors ────────────────────────────────────────────────────────────────

export function getMetricDef(key: MetricKey): MetricDef {
  return METRIC_DEFS.find((m) => m.key === key)!;
}

export function getAllMetricDefs(): MetricDef[] {
  return METRIC_DEFS;
}

/** Parse the `?metrics=` URL param into a validated MetricKey array. */
export function parseSelectedMetrics(raw: string | null): MetricKey[] {
  if (!raw) return DEFAULT_METRICS;
  const valid = new Set(METRIC_DEFS.map((m) => m.key));
  const parsed = raw
    .split(",")
    .filter((k) => valid.has(k as MetricKey)) as MetricKey[];
  return parsed.length > 0 ? parsed : DEFAULT_METRICS;
}

// ─── Value formatters ─────────────────────────────────────────────────────────

export function formatMetricValue(key: MetricKey, value: number): string {
  const { type } = getMetricDef(key);
  switch (type) {
    case "count":
      return new Intl.NumberFormat("en-US").format(Math.round(value));
    case "percent":
      return `${value.toFixed(1)}%`;
    case "amount":
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(value);
    case "duration":
      return `${Math.round(value)}s`;
  }
}

/** Y-axis tick label for the left (count) axis. */
export function formatYAxisCount(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(0)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(0)}k`;
  return String(value);
}

/** Y-axis tick label for the right (percentage) axis. */
export function formatYAxisPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

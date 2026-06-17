import uLogo from "../assets/u-logo.svg";
import sampleData from "../data/sample-data.json";
import type {
  PerformanceDataResponse,
  PerformanceDataSet,
} from "../components/performance-analytics/types";

export const data = sampleData as PerformanceDataResponse;
export type { PerformanceDataResponse, PerformanceDataSet };

export const SIDEBAR_ITEMS = [
  {
    label: "Sales",
    icon: uLogo,
    href: "/",
  },
  {
    label: "Strategy",
    icon: uLogo,
    href: "/",
  },
  {
    label: "AM",
    icon: uLogo,
    href: "/",
  },
  {
    label: "PAS",
    icon: uLogo,
    href: "/",
  },
  {
    label: "Creative Gallery",
    icon: uLogo,
    href: "/",
  },
  {
    label: "Park Ranger",
    icon: uLogo,
    href: "/",
  },
  {
    label: "Benchmarks",
    icon: uLogo,
    href: "/",
  },
  {
    label: "Sync",
    icon: uLogo,
    href: "/",
  },
  {
    label: "User Admin",
    icon: uLogo,
    href: "/",
  },
  {
    label: "Activity Logs",
    icon: uLogo,
    href: "/",
  },
];

export const DEAL_DETAILS = [
  { label: "Boostr Deal ID", value: "1999227", isLink: true },
  { label: "Advertiser", value: "Crexont" },
  { label: "Agency", value: "Good Apple" },
  { label: "Deal Dates", value: "01/01/2026-03/31/2026" },
  { label: "Deal Budget", value: "$26,250" },
  { label: "IO Dates", value: "01/01/2026-06/30/2026" },
  { label: "IO Budget", value: "$52,250" },
  { label: "Type", value: "Managed Service" },
];

export const DEAL_HEADER = {
  TITLE: "Crexont_Good Apple_Crexont 2026",
  DATE_RANGE: "DTC_01/01/2026-03/31/2026",
};

export const DEAL_STATUS_OPTIONS = [
  {
    value: "live",
    label: "Live",
    selectClassName: "bg-[#e6f4ea] text-[#1b7a3e]",
    iconClassName: "text-[#1b7a3e]",
  },
  {
    value: "draft",
    label: "Draft",
    selectClassName: "bg-[#f2f3f7] text-[#6b7280]",
    iconClassName: "text-[#6b7280]",
  },
  {
    value: "paused",
    label: "Paused",
    selectClassName: "bg-[#fff4e5] text-[#b45309]",
    iconClassName: "text-[#b45309]",
  },
  {
    value: "completed",
    label: "Completed",
    selectClassName: "bg-[#eef2ff] text-[#3730a3]",
    iconClassName: "text-[#3730a3]",
  },
];

export const STATUS_OPTIONS = [
  { value: "100", label: "100%" },
  { value: "75", label: "75%" },
  { value: "50", label: "50%" },
  { value: "25", label: "25%" },
  { value: "0", label: "0%" },
];

export const IMPRESSIONSDATA = {
  COUNT: 1_317_004,
  TREND: 6.7,
  BENCHMARK: null,
};
export const PERFORMANCE_DATA = {
  TREND: 0,
  METRICS: [
    {
      label: "Big Scroller",
      value: "0.0%",
      backgroundColor: "bg-[#fff8e1]",
      className: "lg:col-span-2",
    },
    {
      label: "Sunrise",
      value: "0.0%",
      backgroundColor: "bg-[#eceff1]",
      className: "lg:col-span-2",
    },
    {
      label: "Avg CTR",
      value: "0.7%",
      backgroundColor: "bg-[#e8f5e9]",
      className: "lg:col-span-2",
    },
    {
      label: "Avg Time Spent",
      value: "166s",
      backgroundColor: "bg-[#e3f2fd]",
      className: "lg:col-span-3",
    },
    {
      label: "Avg VCR",
      value: "0.0%",
      backgroundColor: "bg-[#fff3e0]",
      className: "lg:col-span-3",
    },
  ],
};

export const DELIVERY_DATA = {
  DELIVERED_COUNT: 1_317_004,
  DELIVERED_LABEL: "Delivered",
  DELIVERED_COLOR: "#5B9DFF",
  CONTRACTED_COUNT: 1_448_704,
  CONTRACTED_LABEL: "Contracted",
  CONTRACTED_COLOR: "#EEF2F7",
};

export type IOBudgetMetric = {
  icon: string;
  label: string;
  val: number;
  type: string;
};

export type IOBudgetChart = {
  VALUE: number;
  MIN: number;
  MAX: number;
};

export const IO_BUDGET_DATA = {
  FLIGHTS: "No Results",
  CHART: {
    VALUE: 132,
    MIN: 0,
    MAX: 172,
  },
  VISIBLE_METRICS: [
    {
      icon: "target",
      label: "Average Pacing",
      val: 90.9,
      type: "trend",
    },
    {
      icon: "globe",
      label: "Projected Pacing",
      val: 95.5,
      type: "trend",
    },
  ],
  EXPANDED_METRIC_GROUPS: [
    [
      {
        icon: "scale",
        label: "Even Daily Spend",
        val: 3_219,
        type: "currency",
      },
      {
        icon: "bar-chart-2",
        label: "Average Daily Spend",
        val: 2_439,
        type: "currency",
      },
      {
        icon: "calendar",
        label: "Daily Spend for Bud...",
        val: 780,
        type: "currency",
      },
    ],
    [
      {
        icon: "dollar-sign",
        label: "Total Budget",
        val: 173_844,
        type: "currency",
      },
      {
        icon: "dollar-sign",
        label: "Remaining Budget",
        val: 42_144,
        type: "currency",
      },
      {
        icon: "dollar-sign",
        label: "Daily Increase Needed",
        val: 0,
        type: "currency",
      },
    ],
  ],
};

export const DEAL_BUDGET_DATA = {
  FLIGHTS: "No Results",
  CHART: {
    VALUE: 131,
    MIN: 0,
    MAX: 174,
  },
  VISIBLE_METRICS: [
    {
      icon: "target",
      label: "Average Pacing",
      val: 90.9,
      type: "trend",
    },
    {
      icon: "globe",
      label: "Projected Pacing",
      val: 95.5,
      type: "trend",
    },
  ],
  EXPANDED_METRIC_GROUPS: [
    [
      {
        icon: "scale",
        label: "Even Daily Spend",
        val: 3_219,
        type: "currency",
      },
      {
        icon: "bar-chart-2",
        label: "Average Daily Spend",
        val: 2_439,
        type: "currency",
      },
      {
        icon: "calendar",
        label: "Daily Spend for Bud...",
        val: 780,
        type: "currency",
      },
    ],
    [
      {
        icon: "dollar-sign",
        label: "Total Budget",
        val: 173_844,
        type: "currency",
      },
      {
        icon: "dollar-sign",
        label: "Remaining Budget",
        val: 42_144,
        type: "currency",
      },
      {
        icon: "dollar-sign",
        label: "Daily Increase Needed",
        val: 0,
        type: "currency",
      },
    ],
  ],
};

export const METRICS_DATA_MAPPING = {
  impressions: "impressions",
  clicks: "clicks",
  "qr-clicks": "qr_clicks",
  vcr: "vcr",
  "time-spent": "time_spent",
  "ssp-spend": "ssp_spend",
  "ssp-impressions": "ssp_impressions",
  revenue: "revenue",
};
export const DERIVED_METRICS = ["ctr"];

export const PERFORMANCE_DATA_MAPPING = {
  package_metrics: {
    name: "package_name",
    id: "package_id",
    paramKey: "pkg",
  },
  placement_metrics: {
    name: "placement_name",
    id: "placement_id",
    paramKey: "pla",
  },
  creative_metrics: {
    name: "creative_name",
    id: "creative_id",
    paramKey: "cre",
  },
  targeting_metrics: {
    name: "targeting_applied",
    id: "targeting_applied",
    paramKey: "tgt",
  },
  format_metrics: {
    name: "format",
    id: "format",
    paramKey: "fmt",
  },
};
export const METRICS_TYPE = [
  {
    name: "impressions",
    label: "Impressions",
    type: "number",
    color: "#1e2d5e",
    cardBg: "#f0f2f8",
  },
  {
    name: "clicks",
    label: "Clicks",
    type: "number",
    color: "#F59E0B",
    cardBg: "#fffbeb",
  },
  {
    name: "qr_clicks",
    label: "QR Clicks",
    type: "number",
    color: "#B45309",
    cardBg: "#fef3c7",
  },
  {
    name: "revenue",
    label: "Revenue",
    type: "number",
    color: "#374151",
    cardBg: "#f9fafb",
  },
  {
    name: "time-spent",
    label: "Time Spent",
    type: "number",
    color: "#93C5FD",
    cardBg: "#eff6ff",
  },
  {
    name: "ssp-spend",
    label: "SSP Spend",
    type: "number",
    color: "#9CA3AF",
    cardBg: "#f9fafb",
  },
  {
    name: "ssp-impressions",
    label: "SSP Impressions",
    type: "number",
    color: "#4B5563",
    cardBg: "#f3f4f6",
  },
  {
    name: "vcr",
    label: "VCR",
    type: "percentage",
    color: "#22C55E",
    cardBg: "#f0fdf4",
  },
  {
    name: "ctr",
    label: "CTR",
    type: "percentage",
    color: "#EAB308",
    cardBg: "#fffbeb",
  },
];
export const TIME_TYPE_OPTIONS = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "quarter", label: "Quarter" },
  { value: "day_of_week", label: "Day of Week" },
  { value: "range", label: "Custom Range" },
];

export const METRIC_CATEGORIES = [
  {
    title: "Big Happy Data",
    options: [
      { label: "Impressions", value: "impressions", color: "#2e3563" },
      { label: "Clicks", value: "clicks", color: "#c9a227" },
      { label: "QR Clicks", value: "qr-clicks", color: "#8b6914" },
      { label: "CTR", value: "ctr", color: "#f5c842" },
      { label: "VCR", value: "vcr", color: "#7bc67e" },
      { label: "Time Spent", value: "time-spent", color: "#4a90e2" },
    ],
  },
  {
    title: "Third Party Data",
    options: [
      { label: "SSP Spend", value: "ssp-spend", color: "#b8b8b8" },
      { label: "SSP Impressions", value: "ssp-impressions", color: "#4a5568" },
      { label: "Revenue", value: "revenue", color: "#1a2744" },
    ],
  },
];

export const DEFAULT_METRICS = ["impressions", "ctr"];

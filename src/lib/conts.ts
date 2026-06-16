import uLogo from "../assets/u-logo.svg";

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

export const CampaignDeliveryData = [
  {
    name: "Delivered",
    value: 91,
    count: 1_317_004,
    color: "#5B9DFF",
    fill: "url(#progressGradient)",
  },
  {
    name: "Contracted",
    value: 9,
    count: 1_448_704,
    color: "#EEF2F7",
    fill: "url(#progressGradient)",
  },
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

export type IOBudgetMetricType = "trend" | "currency";

export type IOBudgetMetric = {
  icon: string;
  label: string;
  val: number;
  type: IOBudgetMetricType;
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
  } satisfies IOBudgetChart,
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
  ] satisfies IOBudgetMetric[],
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
  ] satisfies IOBudgetMetric[][],
};

export const DEAL_BUDGET_DATA = {
  FLIGHTS: "No Results",
  CHART: {
    VALUE: 131,
    MIN: 0,
    MAX: 174,
  } satisfies IOBudgetChart,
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
  ] satisfies IOBudgetMetric[],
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
  ] satisfies IOBudgetMetric[][],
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
} as const;
export const DERIVED_METRICS = new Set(["ctr"]);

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

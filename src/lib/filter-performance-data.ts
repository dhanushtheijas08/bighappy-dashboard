import { isAfter, isBefore, parseISO } from "date-fns";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { DERIVED_METRICS, METRICS_DATA_MAPPING } from "@/lib/conts";
import { usePerformanceContext } from "@/context/usePerformanceContext";
import type {
  CreativeItem,
  FormatItem,
  MetricRow,
  PackageItem,
  PerformanceDataSet,
  PlacementItem,
  TargetingItem,
} from "@/components/performance-analytics/types";

export type PerformanceData = PerformanceDataSet;
type MetricsEntity =
  | PackageItem
  | PlacementItem
  | CreativeItem
  | TargetingItem
  | FormatItem;

type PerformanceFilters = {
  selectedMetrics: string[];
  from: string;
  to: string;
};

const EMPTY_PERFORMANCE_DATA: PerformanceData = {
  package_metrics: [],
  placement_metrics: [],
  creative_metrics: [],
  targeting_metrics: [],
  format_metrics: [],
};

const METRIC_KEY_MAP: Record<string, string> = METRICS_DATA_MAPPING;

function getDataKey(filterKey: string): string | undefined {
  return METRIC_KEY_MAP[filterKey];
}

function hasMetricInRow(row: MetricRow, filterKey: string): boolean {
  if (DERIVED_METRICS.includes(filterKey)) {
    return (
      row.impressions != null && row.clicks != null && row.qr_clicks != null
    );
  }

  const dataKey = getDataKey(filterKey);
  if (!dataKey) return false;

  return row[dataKey] != null;
}

function rowMatchesAllMetrics(
  row: MetricRow,
  selectedMetrics: string[],
): boolean {
  if (selectedMetrics.length === 0) return true;
  return selectedMetrics.every((metric) => hasMetricInRow(row, metric));
}

function isDateInRange(date: string, from: string, to: string): boolean {
  const targetDate = parseISO(date);

  if (from && isBefore(targetDate, parseISO(from))) return false;
  if (to && isAfter(targetDate, parseISO(to))) return false;

  return true;
}

function buildFilteredRow(
  row: MetricRow,
  selectedMetrics: string[],
): MetricRow {
  if (selectedMetrics.length === 0) return row;

  const filtered: MetricRow = { date: String(row.date) };

  for (const filterKey of selectedMetrics) {
    if (DERIVED_METRICS.includes(filterKey)) {
      const impressions = Number(row.impressions ?? 0);
      const clicks = Number(row.clicks ?? 0);
      const qrClicks = Number(row.qr_clicks ?? 0);
      filtered.ctr =
        impressions > 0
          ? Number((((clicks + qrClicks) / impressions) * 100).toFixed(2))
          : 0;
      continue;
    }

    const dataKey = getDataKey(filterKey);
    if (dataKey) {
      if (dataKey === "impressions") filtered.impressions = row.impressions;
      if (dataKey === "clicks") filtered.clicks = row.clicks;
      if (dataKey === "qr_clicks") filtered.qr_clicks = row.qr_clicks;
      if (dataKey === "vcr") filtered.vcr = row.vcr;
      if (dataKey === "time_spent") filtered.time_spent = row.time_spent;
      if (dataKey === "ssp_spend") filtered.ssp_spend = row.ssp_spend;
      if (dataKey === "ssp_impressions")
        filtered.ssp_impressions = row.ssp_impressions;
      if (dataKey === "revenue") filtered.revenue = row.revenue;
    }
  }

  return filtered;
}

function filterEntityMetrics(
  entity: MetricsEntity,
  filters: PerformanceFilters,
): MetricsEntity {
  const applyDateFilter = Boolean(filters.from || filters.to);

  const filteredMetrics = entity.metrics
    .filter((row) => {
      if (!rowMatchesAllMetrics(row, filters.selectedMetrics)) {
        return false;
      }

      if (
        applyDateFilter &&
        !isDateInRange(row.date, filters.from, filters.to)
      ) {
        return false;
      }

      return true;
    })
    .map((row) => buildFilteredRow(row, filters.selectedMetrics));

  return { ...entity, metrics: filteredMetrics };
}

function filterMetricsCollection(
  collection: MetricsEntity[],
  filters: PerformanceFilters,
): MetricsEntity[] {
  return collection
    .map((entity) => filterEntityMetrics(entity, filters))
    .filter((entity) => entity.metrics.length > 0);
}

const filterPerformanceData = (
  data: PerformanceData,
  filters: PerformanceFilters,
): PerformanceData => {
  const packageMetrics = filterMetricsCollection(data.package_metrics, filters);
  const placementMetrics = filterMetricsCollection(
    data.placement_metrics,
    filters,
  );
  const creativeMetrics = filterMetricsCollection(
    data.creative_metrics,
    filters,
  );
  const targetingMetrics = filterMetricsCollection(
    data.targeting_metrics,
    filters,
  );
  const formatMetrics = filterMetricsCollection(data.format_metrics, filters);

  return {
    package_metrics: packageMetrics.filter(
      (item): item is PackageItem => "package_id" in item,
    ),
    placement_metrics: placementMetrics.filter(
      (item): item is PlacementItem => "placement_id" in item,
    ),
    creative_metrics: creativeMetrics.filter(
      (item): item is CreativeItem => "creative_id" in item,
    ),
    targeting_metrics: targetingMetrics.filter(
      (item): item is TargetingItem => "targeting_applied" in item,
    ),
    format_metrics: formatMetrics.filter(
      (item): item is FormatItem => "format" in item,
    ),
  };
};

const parsePerformanceFilters = (
  searchParams: URLSearchParams,
): PerformanceFilters => {
  const selectedMetrics =
    searchParams.get("metrics")?.split(",").filter(Boolean) ?? [];

  return {
    selectedMetrics,
    from: searchParams.get("from") ?? "",
    to: searchParams.get("to") ?? "",
  };
};

export const useFilteredPerformanceData = () => {
  const [searchParams] = useSearchParams();
  const { performanceData, isLoading, error } = usePerformanceContext();

  const filteredData = useMemo(() => {
    if (!performanceData) {
      return EMPTY_PERFORMANCE_DATA;
    }

    const filters = parsePerformanceFilters(searchParams);
    return filterPerformanceData(performanceData, filters);
  }, [searchParams, performanceData]);

  return {
    filteredData,
    isLoading,
    error,
  };
};

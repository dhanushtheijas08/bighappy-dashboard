import { isAfter, isBefore, parseISO } from "date-fns";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import testData from "../../../data/test.json";
import { DERIVED_METRICS, METRICS_DATA_MAPPING } from "../../../lib/conts";

export type MetricRow = {
  date: string;
  [key: string]: string | number;
};

export type MetricsEntity = {
  metrics: MetricRow[];
  [key: string]: unknown;
};

export type PerformanceData = typeof testData.data;

export type PerformanceFilters = {
  selectedMetrics: string[];
  from: string;
  to: string;
};

function getDataKey(filterKey: string): string | undefined {
  return METRICS_DATA_MAPPING[filterKey as keyof typeof METRICS_DATA_MAPPING];
}

function hasMetricInRow(row: MetricRow, filterKey: string): boolean {
  if (DERIVED_METRICS.has(filterKey)) {
    return (
      row.impressions != null && row.clicks != null && row.qr_clicks !== null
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

  const filtered: MetricRow = { date: row.date };

  for (const filterKey of selectedMetrics) {
    if (DERIVED_METRICS.has(filterKey)) {
      const impressions = Number(row.impressions);
      const clicks = Number(row.clicks);
      filtered.ctr =
        impressions > 0 ? Number(((clicks / impressions) * 100).toFixed(2)) : 0;
      continue;
    }

    const dataKey = getDataKey(filterKey);
    if (dataKey) {
      filtered[dataKey] = row[dataKey];
    }
  }

  return filtered;
}

function filterEntityMetrics<T extends MetricsEntity>(
  entity: T,
  filters: PerformanceFilters,
): T {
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

function filterMetricsCollection<T extends MetricsEntity>(
  collection: T[],
  filters: PerformanceFilters,
): T[] {
  return collection
    .map((entity) => filterEntityMetrics(entity, filters))
    .filter((entity) => entity.metrics.length > 0);
}

export function filterPerformanceData(
  data: PerformanceData,
  filters: PerformanceFilters,
): PerformanceData {
  return {
    package_metrics: filterMetricsCollection(data.package_metrics, filters),
    placement_metrics: filterMetricsCollection(data.placement_metrics, filters),
    creative_metrics: filterMetricsCollection(data.creative_metrics, filters),
    targeting_metrics: filterMetricsCollection(data.targeting_metrics, filters),
    format_metrics: filterMetricsCollection(data.format_metrics, filters),
  };
}

export function parsePerformanceFilters(
  searchParams: URLSearchParams,
): PerformanceFilters {
  return {
    selectedMetrics:
      searchParams.get("metrics")?.split(",").filter(Boolean) ?? [],
    from: searchParams.get("from") ?? "",
    to: searchParams.get("to") ?? "",
  };
}

export function useFilteredPerformanceData() {
  const [searchParams] = useSearchParams();

  return useMemo(() => {
    const filters = parsePerformanceFilters(searchParams);
    return filterPerformanceData(testData.data, filters);
  }, [searchParams]);
}

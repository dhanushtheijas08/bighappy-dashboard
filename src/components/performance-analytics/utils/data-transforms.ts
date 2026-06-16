/* eslint-disable @typescript-eslint/no-explicit-any */
import { useSearchParams } from "react-router-dom";
import {
  METRICS_DATA_MAPPING,
  METRICS_TYPE,
  PERFORMANCE_DATA_MAPPING,
} from "../../../lib/conts";

import data from "../../../data/test.json";
import {
  endOfDay,
  format,
  getDay,
  getDate,
  getQuarter,
  isAfter,
  isBefore,
  isWithinInterval,
  parseISO,
  startOfDay,
} from "date-fns";
import type { ChartDataPoint, ChartMetricConfig, TimeType } from "./types";

export const isDateBetween = (
  from: string | null | undefined,
  to: string | null | undefined,
  targetDate: string,
) => {
  if (!from && !to) return true;

  const target = parseISO(targetDate);

  if (from && to) {
    return isWithinInterval(target, {
      start: startOfDay(parseISO(from)),
      end: endOfDay(parseISO(to)),
    });
  }

  if (from) {
    return !isBefore(target, startOfDay(parseISO(from)));
  }

  return !isAfter(target, endOfDay(parseISO(to!)));
};

type DimensionFilter = {
  dimensionKey: keyof typeof PERFORMANCE_DATA_MAPPING;
  selectedIds: string[];
};

export const parseDimensionFilter = (
  searchParams: URLSearchParams,
): DimensionFilter | null => {
  for (const [dimensionKey, mapping] of Object.entries(
    PERFORMANCE_DATA_MAPPING,
  ) as [
    keyof typeof PERFORMANCE_DATA_MAPPING,
    (typeof PERFORMANCE_DATA_MAPPING)[keyof typeof PERFORMANCE_DATA_MAPPING],
  ][]) {
    const selectedIds =
      searchParams.get(mapping.paramKey)?.split(",").filter(Boolean) ?? [];

    if (selectedIds.length > 0) {
      return { dimensionKey, selectedIds };
    }
  }

  return null;
};

type AggregatedMetric = {
  name: string;
  label: string;
  value: number;
  type: "number" | "percentage";
  color: string;
  cardBg: string;
};

export const getMetricConfig = (metricKey: string) => {
  return METRICS_TYPE.find(
    (metric) =>
      metric.name === metricKey ||
      METRICS_DATA_MAPPING[metric.name as keyof typeof METRICS_DATA_MAPPING] ===
        metricKey,
  );
};

export const getChartMetricConfigs = (
  metricsFilter: string[],
): ChartMetricConfig[] => {
  return metricsFilter.map((metricKey) => {
    const config = getMetricConfig(metricKey);
    return {
      key: metricKey,
      label: config?.label ?? metricKey,
      type: getMetricType(metricKey),
      color: config?.color ?? "#2e3563",
    };
  });
};

const VALID_TIME_TYPES = new Set<TimeType>([
  "week",
  "month",
  "quarter",
  "day_of_week",
  "range",
]);

export const parseTimePeriod = (
  raw: string | null,
  hasDateRange: boolean,
): TimeType => {
  if (raw && VALID_TIME_TYPES.has(raw as TimeType)) {
    return raw as TimeType;
  }
  if (hasDateRange) {
    return "range";
  }
  return "week";
};

type BucketInfo = {
  key: string;
  label: string;
  sortKey: string;
};

const DAY_OF_WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const getBucketInfo = (dateStr: string, timeType: TimeType): BucketInfo => {
  const date = parseISO(dateStr);

  switch (timeType) {
    case "month":
      return {
        key: format(date, "yyyy-MM"),
        label: format(date, "MMM yyyy"),
        sortKey: format(date, "yyyy-MM"),
      };
    case "quarter": {
      const quarter = getQuarter(date);
      const year = format(date, "yyyy");
      return {
        key: `${year}-Q${quarter}`,
        label: `Q${quarter} ${year}`,
        sortKey: `${year}-0${quarter}`,
      };
    }
    case "day_of_week": {
      const dayIndex = getDay(date);
      const monFirstIndex = dayIndex === 0 ? 6 : dayIndex - 1;
      return {
        key: String(monFirstIndex),
        label: DAY_OF_WEEK_LABELS[monFirstIndex],
        sortKey: String(monFirstIndex).padStart(2, "0"),
      };
    }
    case "week": {
      const monthYear = format(date, "MMM yyyy");
      const yearMonth = format(date, "yyyy-MM");
      const weekOfMonth = Math.ceil(getDate(date) / 7);

      return {
        key: `${yearMonth}-W${weekOfMonth}`,
        label: `Week ${weekOfMonth} - ${monthYear}`,
        sortKey: `${yearMonth}-W${String(weekOfMonth).padStart(2, "0")}`,
      };
    }
    case "range":
    default:
      return {
        key: dateStr,
        label: format(date, "MMM d, yyyy"),
        sortKey: dateStr,
      };
  }
};

type FlatMetricRow = {
  entityName: string;
  date: string;
  values: Record<string, number>;
};

const flattenEntityRows = (
  filteredData: ReturnType<typeof filterPerformanceData>,
  dimensionFilter: DimensionFilter | null,
): FlatMetricRow[] => {
  const collectionKeys = dimensionFilter
    ? [dimensionFilter.dimensionKey]
    : (Object.keys(
        PERFORMANCE_DATA_MAPPING,
      ) as (keyof typeof PERFORMANCE_DATA_MAPPING)[]);

  return collectionKeys.flatMap((collectionKey) => {
    const mapping = PERFORMANCE_DATA_MAPPING[collectionKey];
    const entities = filteredData[collectionKey] ?? [];

    return entities.flatMap((entity) => {
      const entityName = String(entity[mapping.name] ?? "Unknown");

      return (entity.metrics as Record<string, string | number>[]).map(
        (row) => ({
          entityName,
          date: String(row.date),
          values: Object.fromEntries(
            Object.entries(row)
              .filter(([key]) => key !== "date")
              .map(([key, value]) => [key, Number(value)]),
          ),
        }),
      );
    });
  });
};

const aggregateBucketValues = (
  rows: FlatMetricRow[],
  metricsFilter: string[],
): Record<string, number> => {
  const result: Record<string, number> = {};

  for (const metricKey of metricsFilter) {
    if (metricKey === "ctr") {
      const impressions = rows.reduce(
        (sum, row) => sum + (row.values.impressions ?? 0),
        0,
      );
      const clicks = rows.reduce(
        (sum, row) => sum + (row.values.clicks ?? 0),
        0,
      );
      const qrClicks = rows.reduce(
        (sum, row) => sum + (row.values.qr_clicks ?? 0),
        0,
      );

      result.ctr =
        impressions > 0
          ? Number((((clicks + qrClicks) / impressions) * 100).toFixed(2))
          : 0;
      continue;
    }

    if (getMetricType(metricKey) === "percentage") {
      const values = rows
        .map((row) => row.values[metricKey])
        .filter((value) => value !== undefined);

      result[metricKey] =
        values.length > 0
          ? Number(
              (
                values.reduce((sum, value) => sum + value, 0) / values.length
              ).toFixed(2),
            )
          : 0;
      continue;
    }

    result[metricKey] = rows.reduce(
      (sum, row) => sum + (row.values[metricKey] ?? 0),
      0,
    );
  }

  return result;
};

export const buildChartData = (
  filteredData: ReturnType<typeof filterPerformanceData>,
  timeType: TimeType,
  metricsFilter: string[],
  dimensionFilter: DimensionFilter | null,
): ChartDataPoint[] => {
  const flatRows = flattenEntityRows(filteredData, dimensionFilter);
  if (flatRows.length === 0) return [];

  const bucketMap = new Map<
    string,
    { label: string; sortKey: string; rows: FlatMetricRow[] }
  >();

  for (const row of flatRows) {
    const bucket = getBucketInfo(row.date, timeType);

    if (!bucketMap.has(bucket.key)) {
      bucketMap.set(bucket.key, {
        label: bucket.label,
        sortKey: bucket.sortKey,
        rows: [],
      });
    }

    bucketMap.get(bucket.key)!.rows.push(row);
  }

  return Array.from(bucketMap.values())
    .sort((left, right) => left.sortKey.localeCompare(right.sortKey))
    .map(({ label, sortKey, rows }) => {
      const metrics = aggregateBucketValues(rows, metricsFilter);

      const entityMap = new Map<string, FlatMetricRow[]>();
      for (const row of rows) {
        if (!entityMap.has(row.entityName)) {
          entityMap.set(row.entityName, []);
        }
        entityMap.get(row.entityName)!.push(row);
      }

      const breakdown = Array.from(entityMap.entries()).map(
        ([name, entityRows]) => ({
          name,
          ...aggregateBucketValues(entityRows, metricsFilter),
        }),
      );

      return {
        label,
        sortKey,
        ...metrics,
        breakdown,
      };
    });
};

const getMetricType = (metricKey: string): "number" | "percentage" => {
  return getMetricConfig(metricKey)?.type === "percentage"
    ? "percentage"
    : "number";
};

export const formatSummaryValue = (
  type: "number" | "percentage",
  value: number,
) => {
  if (type === "percentage") {
    return `${value.toFixed(1)}%`;
  }

  return new Intl.NumberFormat("en-US").format(Math.round(value));
};

const aggregateMetrics = (
  rows: Record<string, string | number>[],
  metricsFilter: string[],
): AggregatedMetric[] => {
  if (rows.length === 0 || metricsFilter.length === 0) return [];

  return metricsFilter.map((metricKey) => {
    const config = getMetricConfig(metricKey);
    const type = getMetricType(metricKey);

    const total = rows.reduce(
      (sum, row) => sum + Number(row[metricKey] ?? 0),
      0,
    );

    const value =
      type === "percentage"
        ? rows.length > 0
          ? Number((total / rows.length).toFixed(2))
          : 0
        : total;

    return {
      name: config?.name ?? metricKey,
      label: config?.label ?? metricKey,
      value,
      type,
      color: config?.color ?? "#2e3563",
      cardBg: config?.cardBg ?? "#f0f2f8",
    };
  });
};

export const buildSummaryMetrics = (
  filteredData: ReturnType<typeof filterPerformanceData>,
  metricsFilter: string[],
  dimensionFilter: DimensionFilter | null,
): AggregatedMetric[] => {
  const collectionKeys = dimensionFilter
    ? [dimensionFilter.dimensionKey]
    : (Object.keys(
        PERFORMANCE_DATA_MAPPING,
      ) as (keyof typeof PERFORMANCE_DATA_MAPPING)[]);

  const allRows = collectionKeys.flatMap((collectionKey) => {
    const entities = filteredData[collectionKey] ?? [];

    return entities.flatMap(
      (entity) => entity.metrics as Record<string, string | number>[],
    );
  });

  return aggregateMetrics(allRows, metricsFilter);
};

export const filterMetricsCollection = (
  data: any[],
  filters: FilterType,
  entityFilter?: { idField: string; selectedIds: string[] },
) => {
  const result: any[] = [];
  const applyDateFilter = Boolean(filters.from || filters.to);

  data.forEach((metric: Record<string, any>) => {
    if (entityFilter) {
      const entityId = String(metric[entityFilter.idField]);
      if (!entityFilter.selectedIds.includes(entityId)) {
        return;
      }
    }

    const filteredRows = metric.metrics.filter(
      (row: Record<string, string>) => {
        if (!applyDateFilter) return true;
        return isDateBetween(filters.from, filters.to, row["date"]);
      },
    );

    const tempVal = filteredRows.map((row: Record<string, string | number>) => {
      const vals: Record<string, string | number> = { date: row["date"] };

      filters.metricsFilter.forEach((metricKey) => {
        if (metricKey === "ctr") {
          const impressions = Number(row["impressions"] ?? 0);

          vals["ctr"] =
            impressions > 0
              ? Number(
                  (
                    ((Number(row["clicks"]) + Number(row["qr_clicks"])) /
                      impressions) *
                    100
                  ).toFixed(2),
                )
              : 0;

          vals["impressions"] = impressions;
          vals["clicks"] = Number(row["clicks"] ?? 0);
          vals["qr_clicks"] = Number(row["qr_clicks"] ?? 0);
        } else {
          vals[metricKey] = row[metricKey];
        }
      });

      return vals;
    });

    if (tempVal.length > 0) {
      result.push({
        ...metric,
        metrics: tempVal,
        aggregated_data: aggregateMetrics(tempVal, filters.metricsFilter),
      });
    }
  });

  return result;
};

type FilterType = {
  metricsFilter: string[];
  from: string | null;
  to: string | null;
  dimensionFilter: DimensionFilter | null;
};

export function filterPerformanceData(data: any, filters: FilterType) {
  const filterCollection = (
    dimensionKey: keyof typeof PERFORMANCE_DATA_MAPPING,
    collection: any[],
  ) => {
    if (
      filters.dimensionFilter &&
      filters.dimensionFilter.dimensionKey !== dimensionKey
    ) {
      return [];
    }

    const entityFilter = filters.dimensionFilter
      ? {
          idField: PERFORMANCE_DATA_MAPPING[dimensionKey].id,
          selectedIds: filters.dimensionFilter.selectedIds,
        }
      : undefined;

    return filterMetricsCollection(collection, filters, entityFilter);
  };

  return {
    package_metrics: filterCollection("package_metrics", data.package_metrics),
    placement_metrics: filterCollection(
      "placement_metrics",
      data.placement_metrics,
    ),
    creative_metrics: filterCollection(
      "creative_metrics",
      data.creative_metrics,
    ),
    targeting_metrics: filterCollection(
      "targeting_metrics",
      data.targeting_metrics,
    ),
    format_metrics: filterCollection("format_metrics", data.format_metrics),
  };
}

export const useValues = () => {
  const [searchParams] = useSearchParams();
  const selectedMetrics = searchParams.get("metrics")?.split(",") ?? [
    "impressions",
    "ctr",
  ];
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const hasDateRange = Boolean(from || to);
  const period = parseTimePeriod(searchParams.get("period"), hasDateRange);
  const dimensionFilter = parseDimensionFilter(searchParams);

  const metricsVal = selectedMetrics.map((val) =>
    val === "ctr"
      ? "ctr"
      : METRICS_DATA_MAPPING[val as keyof typeof METRICS_DATA_MAPPING],
  );

  const newVal = filterPerformanceData(data.data, {
    metricsFilter: metricsVal,
    from,
    to,
    dimensionFilter,
  });

  const summaryMetrics = buildSummaryMetrics(
    newVal,
    metricsVal,
    dimensionFilter,
  );

  const chartData = buildChartData(newVal, period, metricsVal, dimensionFilter);

  const chartMetricConfigs = getChartMetricConfigs(metricsVal);

  return {
    metricsVal,
    newVal,
    summaryMetrics,
    chartData,
    chartMetricConfigs,
    period,
  };
};

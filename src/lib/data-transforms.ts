import { useSearchParams } from "react-router-dom";
import {
  METRICS_DATA_MAPPING,
  METRICS_TYPE,
  PERFORMANCE_DATA_MAPPING,
} from "@/lib/conts";
import { usePerformanceContext } from "@/context/usePerformanceContext";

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
import type {
  AggregatedMetric,
  ChartDataPoint,
  ChartMetricConfig,
  DimensionFilter,
  DimensionKey,
  FormatItem,
  MetricRow,
  MetricType,
  PackageItem,
  PerformanceDataSet,
  PlacementItem,
  CreativeItem,
  TargetingItem,
  PerformanceFilters,
  TimeType,
} from "@/components/performance-analytics/types";

type MetricsEntity =
  | PackageItem
  | PlacementItem
  | CreativeItem
  | TargetingItem
  | FormatItem;

type MetricConfig = {
  name: string;
  label: string;
  type: MetricType;
  color: string;
  cardBg: string;
};

type DimensionConfig = {
  dimensionKey: DimensionKey;
  nameField: string;
  idField: string;
  paramKey: string;
};

const METRIC_KEY_MAP: Record<string, string> = METRICS_DATA_MAPPING;
const toMetricType = (value: string): MetricType => {
  return value === "percentage" ? "percentage" : "number";
};
const METRIC_CONFIGS: MetricConfig[] = METRICS_TYPE.map((metric) => ({
  name: metric.name,
  label: metric.label,
  type: toMetricType(metric.type),
  color: metric.color,
  cardBg: metric.cardBg,
}));
const DIMENSION_CONFIGS: DimensionConfig[] = [
  {
    dimensionKey: "package_metrics",
    nameField: PERFORMANCE_DATA_MAPPING.package_metrics.name,
    idField: PERFORMANCE_DATA_MAPPING.package_metrics.id,
    paramKey: PERFORMANCE_DATA_MAPPING.package_metrics.paramKey,
  },
  {
    dimensionKey: "placement_metrics",
    nameField: PERFORMANCE_DATA_MAPPING.placement_metrics.name,
    idField: PERFORMANCE_DATA_MAPPING.placement_metrics.id,
    paramKey: PERFORMANCE_DATA_MAPPING.placement_metrics.paramKey,
  },
  {
    dimensionKey: "creative_metrics",
    nameField: PERFORMANCE_DATA_MAPPING.creative_metrics.name,
    idField: PERFORMANCE_DATA_MAPPING.creative_metrics.id,
    paramKey: PERFORMANCE_DATA_MAPPING.creative_metrics.paramKey,
  },
  {
    dimensionKey: "targeting_metrics",
    nameField: PERFORMANCE_DATA_MAPPING.targeting_metrics.name,
    idField: PERFORMANCE_DATA_MAPPING.targeting_metrics.id,
    paramKey: PERFORMANCE_DATA_MAPPING.targeting_metrics.paramKey,
  },
  {
    dimensionKey: "format_metrics",
    nameField: PERFORMANCE_DATA_MAPPING.format_metrics.name,
    idField: PERFORMANCE_DATA_MAPPING.format_metrics.id,
    paramKey: PERFORMANCE_DATA_MAPPING.format_metrics.paramKey,
  },
];

const DIMENSION_KEYS: DimensionKey[] = [
  "package_metrics",
  "placement_metrics",
  "creative_metrics",
  "targeting_metrics",
  "format_metrics",
];

const isDateBetween = (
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

const parseDimensionFilter = (
  searchParams: URLSearchParams,
): DimensionFilter | null => {
  for (const config of DIMENSION_CONFIGS) {
    const selectedIds =
      searchParams.get(config.paramKey)?.split(",").filter(Boolean) ?? [];

    if (selectedIds.length > 0) {
      return { dimensionKey: config.dimensionKey, selectedIds };
    }
  }

  return null;
};

const getMetricConfig = (metricKey: string) => {
  return METRIC_CONFIGS.find((metric) => {
    const mappedMetricName = METRIC_KEY_MAP[metric.name];
    return metric.name === metricKey || mappedMetricName === metricKey;
  });
};

const getChartMetricConfigs = (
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

const isValidTimeType = (value: string): value is TimeType => {
  return (
    value === "week" ||
    value === "month" ||
    value === "quarter" ||
    value === "day_of_week" ||
    value === "range"
  );
};

const parseTimePeriod = (
  raw: string | null,
  hasDateRange: boolean,
): TimeType => {
  if (raw && isValidTimeType(raw)) {
    return raw;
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

const getEntityName = (entity: MetricsEntity) => {
  if ("package_name" in entity) return String(entity.package_name);
  if ("placement_name" in entity) return String(entity.placement_name);
  if ("creative_name" in entity) return String(entity.creative_name);
  if ("targeting_applied" in entity) return String(entity.targeting_applied);
  return String(entity.format);
};

const getCollectionByDimension = (
  data: PerformanceDataSet,
  dimensionKey: DimensionKey,
): MetricsEntity[] => {
  if (dimensionKey === "package_metrics") return data.package_metrics;
  if (dimensionKey === "placement_metrics") return data.placement_metrics;
  if (dimensionKey === "creative_metrics") return data.creative_metrics;
  if (dimensionKey === "targeting_metrics") return data.targeting_metrics;
  return data.format_metrics;
};

const getEntityId = (entity: MetricsEntity) => {
  if ("package_id" in entity) return String(entity.package_id);
  if ("placement_id" in entity) return String(entity.placement_id);
  if ("creative_id" in entity) return String(entity.creative_id);
  if ("targeting_applied" in entity) return String(entity.targeting_applied);
  return String(entity.format);
};

const flattenEntityRows = (
  filteredData: PerformanceDataSet,
  dimensionFilter: DimensionFilter | null,
): FlatMetricRow[] => {
  const collectionKeys = dimensionFilter
    ? [dimensionFilter.dimensionKey]
    : DIMENSION_KEYS;

  return collectionKeys.flatMap((collectionKey) => {
    const entities = getCollectionByDimension(filteredData, collectionKey);

    return entities.flatMap((entity) => {
      const entityName = getEntityName(entity);

      return entity.metrics.map((row) => ({
        entityName,
        date: String(row.date),
        values: Object.fromEntries(
          Object.entries(row)
            .filter(([key]) => key !== "date")
            .map(([key, value]) => [key, Number(value)]),
        ),
      }));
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

const buildChartData = (
  filteredData: PerformanceDataSet,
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
  rows: MetricRow[],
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

const buildSummaryMetrics = (
  filteredData: PerformanceDataSet,
  metricsFilter: string[],
  dimensionFilter: DimensionFilter | null,
): AggregatedMetric[] => {
  const collectionKeys = dimensionFilter
    ? [dimensionFilter.dimensionKey]
    : DIMENSION_KEYS;

  const allRows = collectionKeys.flatMap((collectionKey) => {
    const entities = getCollectionByDimension(filteredData, collectionKey);
    return entities.flatMap((entity) => entity.metrics);
  });

  return aggregateMetrics(allRows, metricsFilter);
};

const filterMetricsCollection = (
  data: MetricsEntity[],
  filters: PerformanceFilters,
  entityFilter?: { dimensionKey: DimensionKey; selectedIds: string[] },
) => {
  const result: MetricsEntity[] = [];
  const applyDateFilter = Boolean(filters.from || filters.to);

  data.forEach((metric) => {
    if (entityFilter) {
      const entityId = getEntityId(metric);
      if (!entityFilter.selectedIds.includes(entityId)) {
        return;
      }
    }

    const filteredRows = metric.metrics.filter((row) => {
      if (!applyDateFilter) return true;
      return isDateBetween(filters.from, filters.to, String(row.date));
    });

    const tempVal = filteredRows.map((row) => {
      const vals: MetricRow = { date: String(row.date) };

      filters.metricsFilter.forEach((metricKey) => {
        if (metricKey === "ctr") {
          const impressions = Number(row.impressions ?? 0);

          vals.ctr =
            impressions > 0
              ? Number(
                  (
                    ((Number(row.clicks ?? 0) + Number(row.qr_clicks ?? 0)) /
                      impressions) *
                    100
                  ).toFixed(2),
                )
              : 0;

          vals.impressions = impressions;
          vals.clicks = Number(row.clicks ?? 0);
          vals.qr_clicks = Number(row.qr_clicks ?? 0);
        } else {
          vals[metricKey] = Number(row[metricKey] ?? 0);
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

const filterPerformanceData = (
  data: PerformanceDataSet,
  filters: PerformanceFilters,
): PerformanceDataSet => {
  const filterCollection = (
    dimensionKey: DimensionKey,
    collection: MetricsEntity[],
  ) => {
    if (
      filters.dimensionFilter &&
      filters.dimensionFilter.dimensionKey !== dimensionKey
    ) {
      return [];
    }

    const entityFilter = filters.dimensionFilter
      ? {
          dimensionKey,
          selectedIds: filters.dimensionFilter.selectedIds,
        }
      : undefined;

    return filterMetricsCollection(collection, filters, entityFilter);
  };

  const packageMetrics = filterCollection(
    "package_metrics",
    data.package_metrics,
  );
  const placementMetrics = filterCollection(
    "placement_metrics",
    data.placement_metrics,
  );
  const creativeMetrics = filterCollection(
    "creative_metrics",
    data.creative_metrics,
  );
  const targetingMetrics = filterCollection(
    "targeting_metrics",
    data.targeting_metrics,
  );
  const formatMetrics = filterCollection("format_metrics", data.format_metrics);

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

const EMPTY_FILTERED_DATA: PerformanceDataSet = {
  package_metrics: [],
  placement_metrics: [],
  creative_metrics: [],
  targeting_metrics: [],
  format_metrics: [],
};

export const useValues = () => {
  const [searchParams] = useSearchParams();
  const { performanceData, isLoading, error } = usePerformanceContext();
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
    val === "ctr" ? "ctr" : (METRIC_KEY_MAP[val] ?? val),
  );

  const newVal = performanceData
    ? filterPerformanceData(performanceData, {
        metricsFilter: metricsVal,
        from,
        to,
        dimensionFilter,
      })
    : EMPTY_FILTERED_DATA;

  const summaryMetrics = performanceData
    ? buildSummaryMetrics(newVal, metricsVal, dimensionFilter)
    : [];

  const chartData = performanceData
    ? buildChartData(newVal, period, metricsVal, dimensionFilter)
    : [];

  const chartMetricConfigs = getChartMetricConfigs(metricsVal);

  return {
    metricsVal,
    newVal,
    summaryMetrics,
    chartData,
    chartMetricConfigs,
    dimensionFilter,
    period,
    isLoading,
    error,
  };
};

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/common/Card";
import { DimensionFilterChips } from "@/components/performance-analytics/DimensionFilterChips";
import { ExportPerformanceAnalytics } from "@/components/performance-analytics/ExportPerformanceAnalytics";
import { MetricsFilter } from "@/components/performance-analytics/MetricsFilter";
import { MetricSummary } from "@/components/performance-analytics/MetricSummary";
import { PerformanceChart } from "@/components/performance-analytics/PerformanceChart";
import { TimeFilter } from "@/components/performance-analytics/TimeFilter";
import { PerformanceContextProvider } from "@/context/usePerformanceContext";

export const PerformanceSection = () => {
  return (
    <PerformanceContextProvider>
      <Card
        className="mt-4 h-auto"
        aria-labelledby="performance-analytics-title"
      >
        <CardHeader className="flex-wrap items-start justify-between gap-3 p-4 sm:p-6">
          <CardTitle
            id="performance-analytics-title"
            className="text-xl font-bold text-text-primary sm:text-2xl"
          >
            Performance Analytics
          </CardTitle>

          <div
            role="toolbar"
            aria-label="Performance analytics controls"
            className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-3"
          >
            <TimeFilter />
            <MetricsFilter />
            <ExportPerformanceAnalytics />
          </div>
        </CardHeader>

        <CardContent className="space-y-3 p-4 pt-0 sm:space-y-2 sm:p-6 sm:pt-0">
          <DimensionFilterChips />
          <MetricSummary />
          <PerformanceChart />
        </CardContent>
      </Card>
    </PerformanceContextProvider>
  );
};

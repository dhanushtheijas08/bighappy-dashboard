import { Card, CardContent, CardHeader, CardTitle } from "../Card";
import { DimensionFilterChips } from "./DimensionFilterChips";
import { ExportPerformanceAnalytics } from "./ExportPerformanceAnalytics";
import { MetricsFilter } from "./MetricsFilter";
import { MetricSummary } from "./MetricSummary";
import { PerformanceChart } from "./PerformanceChart";
import { TimeFilter } from "./TimeFilter";

export const PerformanceSection = () => {
  return (
    <Card className="mt-4 min-h-screen">
      <CardHeader className="flex-wrap items-start justify-between gap-3 p-4 sm:p-6">
        <CardTitle className="text-xl font-bold text-[#2e3563] sm:text-2xl">
          Performance Analytics
        </CardTitle>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-3">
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
  );
};

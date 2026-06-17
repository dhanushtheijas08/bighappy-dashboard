import { ActivityIcon, ChartNoAxesColumnDecreasingIcon } from "lucide-react";
import { PerformanceMetric } from "@/components/analytics/PerformanceMetric";
import { TrendIndicator } from "@/components/analytics/TrendIndicator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/common/Card";
import { IconBadge } from "@/components/analytics/IconBadge";
import { PERFORMANCE_DATA } from "@/lib/conts";

export const PerformanceCard = () => {
  return (
    <Card>
      <CardHeader className="flex-wrap gap-2 p-4 sm:flex-nowrap sm:p-6">
        <IconBadge>
          <ActivityIcon className="size-4 text-[#2e3563]" strokeWidth={2.5} />
        </IconBadge>
        <CardTitle className="mr-auto text-sm sm:text-base">
          Performance
        </CardTitle>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="rounded-xs bg-[#1d295b] p-0.5"
            aria-label="Show benchmark info"
          >
            <ChartNoAxesColumnDecreasingIcon
              className="size-3.5 text-primary"
              strokeWidth={4.5}
            />
          </button>
          <TrendIndicator
            value={PERFORMANCE_DATA.TREND}
            className="text-xs sm:text-sm"
          />
        </div>
      </CardHeader>
      {PERFORMANCE_DATA.METRICS && (
        <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-2.5">
            {PERFORMANCE_DATA.METRICS.map((metric) => (
              <PerformanceMetric
                key={metric.label}
                label={metric.label}
                value={metric.value}
                backgroundColor={metric.backgroundColor}
                className={metric.className}
              />
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
};

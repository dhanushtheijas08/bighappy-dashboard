import { ChartNoAxesColumnDecreasingIcon, EyeIcon } from "lucide-react";
import { TrendIndicator } from "@/components/analytics/TrendIndicator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/common/Card";
import { IMPRESSIONSDATA } from "@/lib/conts";
import { formatNumber } from "@/lib/utils";
import { IconBadge } from "@/components/analytics/IconBadge";

export const ImpressionsCard = () => {
  return (
    <Card>
      <CardHeader className="flex-wrap gap-2 p-4 sm:p-6">
        <IconBadge>
          <EyeIcon className="size-4 text-[#1b7a3e]" strokeWidth={2.5} />
        </IconBadge>
        <CardTitle className="mr-auto text-sm sm:text-base">
          Impressions
        </CardTitle>
        <TrendIndicator
          value={IMPRESSIONSDATA.TREND}
          className="text-xs sm:text-sm"
        />
      </CardHeader>
      <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="leading-none text-2xl font-bold text-[#2e3563] sm:text-3xl">
            {formatNumber(IMPRESSIONSDATA.COUNT)}
          </p>

          <div className="relative group">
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

            <p className="absolute left-0 top-full z-10 mt-1 hidden max-w-[220px] rounded-md bg-[#1d295b] px-3 py-2 text-xs font-medium text-white shadow-md group-hover:block group-focus-within:block sm:whitespace-nowrap">
              {IMPRESSIONSDATA.BENCHMARK
                ? formatNumber(IMPRESSIONSDATA.BENCHMARK)
                : "No benchmark values available."}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

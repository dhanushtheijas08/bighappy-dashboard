import { ChartNoAxesColumnDecreasingIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/common/Card";
import { IconBadge } from "@/components/analytics/IconBadge";
import { DELIVERY_DATA } from "@/lib/conts";
import { DeliveryChart } from "@/components/analytics/DeliveryChart";
import { formatNumber, percentageFinder } from "@/lib/utils";
const data = [
  {
    name: DELIVERY_DATA.DELIVERED_LABEL,
    value: percentageFinder(
      DELIVERY_DATA.DELIVERED_COUNT,
      DELIVERY_DATA.CONTRACTED_COUNT,
    ),
    count: DELIVERY_DATA.DELIVERED_COUNT,
    color: DELIVERY_DATA.DELIVERED_COLOR,
    fill: "url(#progressGradient)",
  },
];

const LEGEND_DATA = [
  {
    name: DELIVERY_DATA.DELIVERED_LABEL,
    count: DELIVERY_DATA.DELIVERED_COUNT,
    color: DELIVERY_DATA.DELIVERED_COLOR,
  },
  {
    name: DELIVERY_DATA.CONTRACTED_LABEL,
    count: DELIVERY_DATA.CONTRACTED_COUNT,
    color: DELIVERY_DATA.CONTRACTED_COLOR,
  },
];

export const CampaignDelivery = () => {
  return (
    <Card>
      <CardHeader className="p-4 sm:p-6">
        <IconBadge>
          <ChartNoAxesColumnDecreasingIcon
            className="size-4 text-text-primary"
            strokeWidth={4.5}
          />
        </IconBadge>
        <CardTitle>Campaign Delivery</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
        <div className="flex flex-col items-center">
          <DeliveryChart data={data} />

          <div className="mt-4 flex w-full flex-col gap-3">
            {LEGEND_DATA.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`size-2.5 shrink-0 rounded-full ${item.color}`}
                  />
                  <span className="truncate text-sm font-medium text-text-secondary">
                    {item.name}
                  </span>
                </div>
                <span className="shrink-0 text-sm font-semibold text-text-primary">
                  {formatNumber(item.count)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

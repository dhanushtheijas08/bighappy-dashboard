import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { formatNumber } from "@/lib/utils";

type DeliveryChartDataSeries = {
  name: string;
  value: string;
  count: number;
  color: string;
  fill: string;
}[];

type DeliveryTooltipProps = {
  data: DeliveryChartDataSeries[number];
};

const DeliveryTooltip = ({ data }: DeliveryTooltipProps) => {
  if (!data) return null;
  return (
    <div className="rounded-xl border border-border-soft bg-white px-3 py-2.5 shadow-md">
      <div className="mb-1.5 flex items-center gap-2">
        <span
          className="size-2.5 shrink-0 rounded-sm"
          style={{ backgroundColor: data.color }}
        />
        <span className="text-sm font-medium text-text-secondary">
          {data.name}
        </span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-lg font-bold text-text-primary">
          {formatNumber(data.count)}
        </span>
        <span className="text-sm text-text-muted">{data.value}%</span>
      </div>
    </div>
  );
};

export const DeliveryChart = ({ data }: { data: DeliveryChartDataSeries }) => {
  return (
    <div className="relative aspect-square w-full max-w-[250px]">
      <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold sm:text-4xl">{data[0].value}%</span>
        <span className="text-sm text-muted-foreground sm:text-base">
          {data[0].name}
        </span>
      </div>

      <div className="relative z-10 h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            innerRadius="75%"
            outerRadius="100%"
            data={data}
            startAngle={270}
            endAngle={-90}
          >
            <defs>
              <linearGradient id="progressGradient">
                <stop offset="0%" stopColor="var(--color-surface-soft)" />
                <stop offset="100%" stopColor="var(--color-chart-blue)" />
              </linearGradient>
            </defs>

            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />

            <RadialBar
              dataKey="value"
              fill="url(#progressGradient)"
              cornerRadius={20}
              background={{
                fill: "var(--color-surface-muted)",
              }}
            />

            <Tooltip
              content={<DeliveryTooltip data={data[0]} />}
              cursor={false}
              wrapperStyle={{ zIndex: 20, outline: "none" }}
            />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { IOBudgetChart } from "@/lib/conts";
import { cn, formatNumber, percentageFinder } from "@/lib/utils";

type BudgetChartProps = {
  chart: IOBudgetChart;
};

type BudgetTooltipData = {
  value: string;
  amount: number;
  color: string;
};

type BudgetTooltipProps = {
  data: BudgetTooltipData;
};

const BudgetTooltip = ({ data }: BudgetTooltipProps) => {
  if (!data) return null;
  return (
    <div className="rounded-xl border border-border-soft bg-white px-3 py-2.5 shadow-md">
      <div className="flex items-baseline gap-2">
        <span
          className="mb-1.5 block size-2.5 shrink-0 rounded-sm"
          style={{ backgroundColor: data.color }}
        />
        <span className="text-lg font-bold text-text-primary">
          {formatNumber(data.amount)}
        </span>
        <span className="text-sm text-text-muted">{data.value}%</span>
      </div>
    </div>
  );
};

export const BudgetChart = ({ chart }: BudgetChartProps) => {
  const { VALUE, MIN, MAX } = chart;
  const percentage = percentageFinder(VALUE, MAX);

  const chartData = [
    {
      value: percentage,
      amount: (Number(percentage) / 100) * MAX * 1000,
      color: "var(--color-chart-blue)",
      fill: "url(#ioBudgetGradient)",
    },
  ];

  return (
    <div className={cn("relative mx-auto w-full max-w-[170px] max-h-[80px]")}>
      <div className="relative z-10 h-full w-full">
        <div className="aspect-3/2 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="60%"
              outerRadius="85%"
              data={chartData}
              startAngle={180}
              endAngle={0}
              margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient
                  id="ioBudgetGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="var(--color-surface-soft)" />
                  <stop offset="100%" stopColor="var(--color-chart-blue)" />
                </linearGradient>
              </defs>

              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />

              <RadialBar
                dataKey="value"
                fill="url(#ioBudgetGradient)"
                cornerRadius={20}
                background={{ fill: "var(--color-surface-muted)" }}
              />

              <Tooltip
                content={<BudgetTooltip data={chartData[0]} />}
                cursor={false}
                wrapperStyle={{ zIndex: 20, outline: "none" }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 z-0 flex flex-col items-center">
        <span className="font-bold leading-none text-text-primary">{VALUE}k</span>
      </div>

      <div className="pointer-events-none absolute flex w-full items-center justify-between text-xs font-medium text-text-secondary bottom-0 px-8">
        <span>{MIN}</span>
        <span>{MAX}k</span>
      </div>
    </div>
  );
};

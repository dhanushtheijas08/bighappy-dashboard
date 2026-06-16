import { RadialBar, RadialBarChart, PolarAngleAxis } from "recharts";
import { cn } from "../../lib/utils";

type RadialGaugeChartProps = {
  value: number;
  max: number;
  centerLabel: string;
  minLabel?: string;
  maxLabel?: string;
  gradientId?: string;
  size?: "default" | "sm";
  className?: string;
  chartClassName?: string;
};

const CHART_SIZES = {
  default: {
    width: 250,
    height: 128,
    outerRadius: 112,
    innerRadius: 85,
    labelOffset: 28,
    centerLabelClass: "text-4xl",
    cornerRadius: 20,
  },
  sm: {
    width: 154,
    height: 79,
    outerRadius: 75,
    innerRadius: 53,
    labelOffset: 17,
    centerLabelClass: "text-2xl",
    cornerRadius: 13,
  },
} as const;

const DEFAULT_GRADIENT_ID = "radialGaugeGradient";

export const RadialGaugeChart = ({
  value,
  max,
  centerLabel,
  minLabel = "0",
  maxLabel,
  gradientId = DEFAULT_GRADIENT_ID,
  size = "default",
  className,
  chartClassName,
}: RadialGaugeChartProps) => {
  const chartSize = CHART_SIZES[size];
  const percentage = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const data = [{ value: percentage, fill: `url(#${gradientId})` }];
  const centerX = chartSize.width / 2;
  const centerY = chartSize.height;

  return (
    <div
      className={cn("relative mx-auto", className)}
      style={{
        width: chartSize.width,
        height: chartSize.height + chartSize.labelOffset,
      }}
    >
      <RadialBarChart
        className={chartClassName}
        width={chartSize.width}
        height={chartSize.height}
        cx={centerX}
        cy={centerY}
        innerRadius={chartSize.innerRadius}
        outerRadius={chartSize.outerRadius}
        data={data}
        startAngle={180}
        endAngle={0}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DCEBFF" />
            <stop offset="100%" stopColor="#5B9DFF" />
          </linearGradient>
        </defs>

        <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />

        <RadialBar
          dataKey="value"
          fill={`url(#${gradientId})`}
          cornerRadius={chartSize.cornerRadius}
          background={{ fill: "#EEF2F7" }}
        />
      </RadialBarChart>

      <div
        className="pointer-events-none absolute left-1/2 flex -translate-x-1/2 flex-col items-center"
        style={{ bottom: chartSize.labelOffset }}
      >
        <span
          className={cn(
            "font-bold leading-none text-[#2e3563]",
            chartSize.centerLabelClass,
          )}
        >
          {centerLabel}
        </span>
      </div>

      <div
        className="pointer-events-none absolute flex w-full items-center justify-between text-xs font-medium text-[#5a6289]"
        style={{
          bottom: 0,
          paddingLeft: centerX - chartSize.outerRadius,
          paddingRight: centerX - chartSize.outerRadius,
        }}
      >
        <span>{minLabel}</span>
        {maxLabel ? <span>{maxLabel}</span> : null}
      </div>
    </div>
  );
};

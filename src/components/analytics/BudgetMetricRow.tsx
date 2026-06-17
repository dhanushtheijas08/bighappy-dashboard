import {
  BarChart2Icon,
  CalendarIcon,
  DollarSignIcon,
  GlobeIcon,
  ScaleIcon,
  TargetIcon,
  type LucideIcon,
} from "lucide-react";
import { type IOBudgetMetric } from "@/lib/conts";
import { formatCurrency } from "@/lib/utils";
import { TrendIndicator } from "@/components/analytics/TrendIndicator";

const ICON_MAP: Record<string, LucideIcon> = {
  target: TargetIcon,
  globe: GlobeIcon,
  scale: ScaleIcon,
  "bar-chart-2": BarChart2Icon,
  calendar: CalendarIcon,
  "dollar-sign": DollarSignIcon,
};

export const BudgetMetricRow = ({ icon, label, val, type }: IOBudgetMetric) => {
  const Icon = ICON_MAP[icon] ?? TargetIcon;

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2">
        <span className="flex size-5 shrink-0 items-center justify-center text-text-secondary">
          <Icon className="size-4" strokeWidth={2.25} />
        </span>
        <span className="truncate text-xs font-medium text-text-secondary sm:text-sm">
          {label}
        </span>
      </div>
      {type === "trend" ? (
        <TrendIndicator
          value={val}
          className="shrink-0 text-xs font-semibold sm:text-sm"
          dir="left"
        />
      ) : (
        <span className="shrink-0 text-xs font-semibold text-text-primary sm:text-sm">
          {formatCurrency(val)}
        </span>
      )}
    </div>
  );
};

import type { ReactNode } from "react";
import { TrendingUpIcon } from "lucide-react";
import { cn } from "../../lib/utils";

type MetricRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
  showTrendUp?: boolean;
  className?: string;
};

export const MetricRow = ({
  icon,
  label,
  value,
  showTrendUp = false,
  className,
}: MetricRowProps) => {
  return (
    <div className={cn("flex items-center justify-between gap-3", className)}>
      <div className="flex min-w-0 items-center gap-2">
        <span className="flex size-5 shrink-0 items-center justify-center text-[#5a6289]">
          {icon}
        </span>
        <span className="truncate text-sm font-medium text-[#5a6289]">
          {label}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <span className="text-sm font-semibold text-[#2e3563]">{value}</span>
        {showTrendUp ? (
          <TrendingUpIcon className="size-4 text-[#1b7a3e]" />
        ) : null}
      </div>
    </div>
  );
};

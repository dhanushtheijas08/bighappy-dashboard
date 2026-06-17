import { TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type TrendIndicatorProps = {
  value: number;
  className?: string;
  dir?: "left" | "right";
};

export const TrendIndicator = ({
  value,
  className,
  dir = "right",
}: TrendIndicatorProps) => {
  const isPositive = value > 0;
  const isNegative = value < 0;
  const formattedValue = `${Math.abs(value).toFixed(1)}%`;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-sm font-medium",
        isPositive && "text-success",
        isNegative && "text-danger",
        !isPositive && !isNegative && "text-success",
        className,
      )}
    >
      {dir === "left" && formattedValue}
      {isNegative ? (
        <TrendingDownIcon className="size-3.5" />
      ) : (
        <TrendingUpIcon className="size-3.5" />
      )}

      {dir === "right" && formattedValue}
    </span>
  );
};

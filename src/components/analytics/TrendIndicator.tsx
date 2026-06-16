import { TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import { cn } from "../../lib/utils";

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
        isPositive && "text-[#1b7a3e]",
        isNegative && "text-[#c62828]",
        !isPositive && !isNegative && "text-[#1b7a3e]",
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

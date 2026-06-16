import { cn } from "../../lib/utils";

type PerformanceMetricProps = {
  label: string;
  value: string;
  backgroundColor: string;
  className?: string;
};

export const PerformanceMetric = ({
  label,
  value,
  backgroundColor,
  className,
}: PerformanceMetricProps) => {
  return (
    <div
      className={cn(
        "flex min-h-[72px] flex-col justify-center rounded-md px-2.5 py-2 sm:px-3 sm:py-2.5",
        backgroundColor,
        className,
      )}
    >
      <p className="text-[11px] font-medium leading-tight text-[#5a6289] sm:text-xs">
        {label}
      </p>
      <p className="mt-1 text-base font-bold leading-tight text-[#2e3563] sm:text-lg">
        {value}
      </p>
    </div>
  );
};

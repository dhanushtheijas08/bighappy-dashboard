import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type AnalyticsCardProps = {
  icon: ReactNode;
  title: string;
  headerExtra?: ReactNode;
  className?: string;
  children: ReactNode;
};

export const AnalyticsCard = ({
  icon,
  title,
  headerExtra,
  className,
  children,
}: AnalyticsCardProps) => {
  return (
    <div className={cn("", className)}>
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#e8eef7]">
            {icon}
          </div>
          <h3 className="text-base font-bold text-[#2e3563] truncate">
            {title}
          </h3>
          {headerExtra && (
            <div className="flex items-center gap-2 shrink-0">
              {headerExtra}
            </div>
          )}
        </div>
      </div>
      {children}
    </div>
  );
};

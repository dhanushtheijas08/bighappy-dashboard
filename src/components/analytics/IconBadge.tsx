import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type IconBadgeProps = {
  children: ReactNode;
  className?: string;
};

export const IconBadge = ({ children, className }: IconBadgeProps) => {
  return (
    <div
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-md bg-[#e8eef7]",
        className,
      )}
    >
      {children}
    </div>
  );
};

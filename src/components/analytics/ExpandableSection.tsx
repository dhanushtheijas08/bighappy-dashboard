import { useState, type ReactNode } from "react";
import { cn } from "../../lib/utils";

type ExpandableSectionProps = {
  children: ReactNode;
  defaultExpanded?: boolean;
  expandedLabel?: string;
  collapsedLabel?: string;
  className?: string;
};

export const ExpandableSection = ({
  children,
  defaultExpanded = true,
  expandedLabel = "See Less",
  collapsedLabel = "See More",
  className,
}: ExpandableSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <button
        type="button"
        onClick={() => setIsExpanded((current) => !current)}
        className="self-start text-sm font-semibold text-[#2e3563] hover:opacity-80"
      >
        {isExpanded ? expandedLabel : collapsedLabel}
      </button>
      {isExpanded ? children : null}
    </div>
  );
};

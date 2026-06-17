import { useState } from "react";
import { DEAL_BUDGET_DATA } from "@/lib/conts";
import { cn } from "@/lib/utils";
import { BudgetCard } from "@/components/analytics/BudgetCard";
import { BudgetChart } from "@/components/analytics/BudgetChart";
import { BudgetMetricRow } from "@/components/analytics/BudgetMetricRow";
export const DealBudget = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <BudgetCard
      title="Deal Budget"
      filterLabel="Flights"
      filterContent={DEAL_BUDGET_DATA.FLIGHTS}
    >
      <div
        className={cn(
          "mt-10 flex flex-col gap-10 sm:mt-0 sm:gap-3",
          isExpanded && "mt-0 gap-2",
        )}
      >
        <BudgetChart chart={DEAL_BUDGET_DATA.CHART} />

        <div className="flex flex-col gap-1.5">
          {DEAL_BUDGET_DATA.VISIBLE_METRICS.map((metric) => (
            <BudgetMetricRow key={metric.label} {...metric} />
          ))}

          <div className="border-t border-border-soft" />

          <button
            type="button"
            onClick={() => setIsExpanded((current) => !current)}
            className="self-start text-sm font-semibold text-text-primary hover:opacity-80"
          >
            {isExpanded ? "See Less" : "See More"}
          </button>

          {isExpanded && (
            <div className="flex flex-col gap-1">
              {DEAL_BUDGET_DATA.EXPANDED_METRIC_GROUPS[0].map((metric) => (
                <BudgetMetricRow key={metric.label} {...metric} />
              ))}
            </div>
          )}

          {isExpanded && (
            <>
              <div className="border-t border-border-soft" />

              <div className="flex flex-col gap-1">
                {DEAL_BUDGET_DATA.EXPANDED_METRIC_GROUPS[1].map((metric) => (
                  <BudgetMetricRow key={metric.label} {...metric} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </BudgetCard>
  );
};

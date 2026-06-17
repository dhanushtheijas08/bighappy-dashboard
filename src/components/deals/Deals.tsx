import { useState } from "react";
import { cn } from "@/lib/utils";
import { DealDetailItem } from "@/components/deals/DealDetailItem";
import { Card, CardContent, CardHeader } from "@/components/common/Card";
import { DEAL_DETAILS, DEAL_HEADER } from "@/lib/conts";
import { DealsActions } from "@/components/deals/DealsActions";

export const Deals = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <Card>
      <CardHeader className="block px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold leading-tight text-text-primary sm:text-xl lg:text-2xl">
              {DEAL_HEADER.TITLE}
            </h2>

            <p className="mt-1 truncate text-base font-bold text-text-primary sm:text-lg lg:text-xl">
              {DEAL_HEADER.DATE_RANGE}
            </p>
          </div>

          <DealsActions
            isExpanded={isExpanded}
            onToggleExpanded={() => setIsExpanded((expanded) => !expanded)}
          />
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-in-out",
            isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div
              className={cn(
                "transition-opacity",
                isExpanded
                  ? "opacity-100 duration-500"
                  : "opacity-0 duration-100",
              )}
            >
              <div className="border-t border-border-soft hidden md:block" />

              <div className="grid grid-cols-2 gap-3 px-4 py-4 sm:px-5 md:grid-cols-9 md:gap-x-4 md:gap-y-2">
                {DEAL_DETAILS.map((detail) => (
                  <DealDetailItem
                    key={detail.label}
                    label={detail.label}
                    value={detail.value}
                    isLink={detail.isLink ?? false}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

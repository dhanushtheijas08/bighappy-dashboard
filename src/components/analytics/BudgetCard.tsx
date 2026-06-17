import { ChartPieIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/common/Card";
import { FilterChip } from "@/components/analytics/FilterChip";
import { IconBadge } from "@/components/analytics/IconBadge";

type BudgetCardProps = {
  children: React.ReactNode;
  title: string;
  filterLabel: string;
  filterContent: string;
  totalBudgetLabel?: string;
};

export const BudgetCard = ({
  children,
  title,
  filterLabel,
  filterContent,
}: BudgetCardProps) => {
  return (
    <Card>
      <CardHeader className="flex-wrap justify-between gap-3 p-4 sm:flex-nowrap sm:p-6">
        <div className="flex items-center gap-2.5">
          <IconBadge>
            <ChartPieIcon
              className="size-4 text-text-primary"
              strokeWidth={2.25}
            />
          </IconBadge>
          <CardTitle>{title}</CardTitle>
        </div>

        <FilterChip
          label={filterLabel}
          content={filterContent}
          className="ml-auto sm:ml-0"
        />
      </CardHeader>
      <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">{children}</CardContent>
    </Card>
  );
};

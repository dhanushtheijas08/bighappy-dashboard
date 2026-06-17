import { CampaignDelivery } from "@/components/analytics/CampaignDelivery";
import { DealBudget } from "@/components/analytics/DealBudget";
import { ImpressionsCard } from "@/components/analytics/ImpressionsCard";
import { IOBudget } from "@/components/analytics/IOBudget";
import { PerformanceCard } from "@/components/analytics/PerformanceCard";

export const AnalyticsSection = () => {
  return (
    <section className="mt-4" aria-labelledby="analytics-section-heading">
      <h2 id="analytics-section-heading" className="sr-only">
        Campaign analytics overview
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="flex h-full flex-col gap-4">
          <ImpressionsCard />
          <PerformanceCard />
        </div>
        <CampaignDelivery />
        <IOBudget />
        <DealBudget />
      </div>
    </section>
  );
};

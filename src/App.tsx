import { AnalyticsSection } from "@/components/analytics/AnalyticsSection";
import { Deals } from "@/components/deals/Deals";
import { Header } from "@/components/common/Header";
import { PerformanceSection } from "@/components/performance-analytics/PerformanceSection";
import { Sidebar } from "@/components/common/Sidebar";

function App() {
  return (
    <div className="bg-primary flex min-h-screen flex-col overflow-x-hidden lg:h-screen lg:overflow-hidden">
      <Header />
      <div className="flex min-h-0 flex-1 flex-col px-3 py-4 sm:px-4 sm:py-6 lg:flex-row lg:px-3 lg:py-10">
        <Sidebar />
        <main className="flex min-h-0 flex-1 flex-col lg:pl-5 lg:pr-2">
          <div className="mb-3">
            <Deals />
          </div>
          <div className="lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0">
            <AnalyticsSection />
            <PerformanceSection />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

import { AnalyticsSection } from "@/components/analytics/AnalyticsSection";
import { Deals } from "@/components/deals/Deals";
import { Header } from "@/components/common/Header";
import { PerformanceSection } from "@/components/performance-analytics/PerformanceSection";
import { Sidebar } from "@/components/common/Sidebar";

function App() {
  return (
    <div className="bg-primary">
      <Header />
      <div className="flex px-3 py-10">
        <Sidebar />
        <main className="flex-1 flex flex-col md:pl-5 md:pr-2 overflow-x-hidden">
          <Deals />
          <AnalyticsSection />
          <PerformanceSection />
        </main>
      </div>
    </div>
  );
}

export default App;

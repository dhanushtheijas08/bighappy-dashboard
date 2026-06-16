import { AnalyticsSection } from "./components/AnalyticsSection";
import { Deals } from "./components/Deals";
import { Header } from "./components/Header";
import { PerformanceSection } from "./components/performance-analytics/PerformanceSection";
import { Sidebar } from "./components/Sidebar";

function App() {
  return (
    <div className="bg-primary">
      <Header />
      <div className="flex px-3 py-10">
        <Sidebar />
        <main className="flex-1 flex flex-col md:pl-5 md:pr-2">
          <Deals />
          <AnalyticsSection />
          <PerformanceSection />
        </main>
      </div>
    </div>
  );
}

export default App;

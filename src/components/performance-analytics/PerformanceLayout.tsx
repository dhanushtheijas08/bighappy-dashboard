import { useState } from "react";
import { ChevronUpIcon, ChevronDownIcon } from "lucide-react";
import { TimeFilter } from "./TimeFilter";
import { MetricsFilter } from "./MetricsFilter";
import { FilterChipsBar } from "./FilterChipsBar";
import { MetricSummary } from "./MetricSummary";
import { PerformanceChart } from "./PerformanceChart";

// ─── Static data (imported once at module level) ──────────────────────────────

import rawJson from "../../data/sample-data.json";

const analyticsData = rawJson.data;

function getFilterOptions(data: typeof analyticsData) {
  return {
    packages: data.package_metrics.map((item) => ({
      id: String(item.package_id),
      name: item.package_name,
    })),
    placements: data.placement_metrics.map((item) => ({
      id: String(item.placement_id),
      name: item.placement_name,
    })),
    targeting: data.targeting_metrics.map((item) => ({
      id: item.targeting_applied,
      name: item.targeting_applied,
    })),
    creatives: data.creative_metrics.map((item) => ({
      id: String(item.creative_id),
      name: item.creative_name,
    })),
    products: data.format_metrics.map((item) => ({
      id: item.format,
      name: item.format,
    })),
  };
}

const filterOptions = getFilterOptions(analyticsData);

// ─── URL param parsers ────────────────────────────────────────────────────────

// ─── PerformanceLayout ────────────────────────────────────────────────────────

export const PerformanceLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <section className="mt-4">
      {/* ── Header row ─────────────────────────────────────────────────── */}
      <div
        className={`flex items-center justify-between gap-4 border border-[#cdccda] bg-white px-5 py-4 ${
          isCollapsed ? "rounded-2xl" : "rounded-t-2xl"
        }`}
      >
        <h2 className="shrink-0 text-base font-bold text-[#2e3563]">
          Performance Analytics
        </h2>

        <div className="flex items-center gap-3">
          <TimeFilter />
          <MetricsFilter />

          <button
            type="button"
            className="rounded bg-[#2e3563] px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            Export
          </button>

          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            aria-label={isCollapsed ? "Expand section" : "Collapse section"}
            className="flex size-8 shrink-0 items-center justify-center rounded border border-[#cdccda] text-[#5a6289] hover:bg-[#e8eef7]"
          >
            {isCollapsed ? (
              <ChevronDownIcon className="size-4" />
            ) : (
              <ChevronUpIcon className="size-4" />
            )}
          </button>
        </div>
      </div>

      {/* ── Content area ───────────────────────────────────────────────── */}
      {!isCollapsed && (
        <div className="space-y-4 rounded-b-2xl border-x border-b border-[#cdccda] bg-white p-5">
          {/* Filter chips: Packages | Placements | Targeting | Creative | Product */}
          <FilterChipsBar filterOptions={filterOptions} />

          {/* Metric summary cards (one per selected metric) */}
          <MetricSummary />

          {/* Combo chart: bar (count) + dashed line (percentage) */}
          <PerformanceChart />
        </div>
      )}
    </section>
  );
};

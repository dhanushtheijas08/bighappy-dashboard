import { data } from "@/lib/conts";

const downloadPerformanceData = () => {
  const serializedData = JSON.stringify(data, null, 2);
  const file = new Blob([serializedData], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = "performance-analytics-data.json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(downloadUrl);
};

export const ExportPerformanceAnalytics = () => {
  return (
    <button
      type="button"
      onClick={downloadPerformanceData}
      className="w-full rounded bg-text-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-90 sm:w-auto"
      aria-label="Export performance analytics data"
    >
      Export
    </button>
  );
};

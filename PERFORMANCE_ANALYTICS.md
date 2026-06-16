# Performance Analytics — Implementation Summary

## Overview

The **Performance Analytics** section is a fully interactive dashboard built inside `PerformanceLayout.tsx`. It reads all its state from URL search params, so the exact view is shareable and persists on page refresh.

---

## Data Source

**File:** `src/data/test.json`

The JSON has a top-level `data` object containing **five dimension arrays**, each holding a list of items. Every item carries its own `metrics` array with one entry per date.

```
test.json
└── data
    ├── package_metrics      → ad packages (campaigns)
    ├── placement_metrics    → where the ad was placed
    ├── creative_metrics     → which creative (banner/video) was used
    ├── targeting_metrics    → audience targeting segments
    └── format_metrics       → ad format type (VIDEO / DISPLAY)
```

### Date Range in the Sample Data

All five arrays share the same date window: **2026-01-15 → 2026-01-18** (4 days, Thu–Sun).

---

## The Five Dimensions

### 1. `package_metrics` — Ad Packages

| Field | Type | Description |
|---|---|---|
| `package_id` | number | Unique identifier (101, 102) |
| `package_name` | string | Human-readable campaign name |
| `metrics[]` | array | Daily metric entries (see below) |

**Packages in the sample data:**
| ID | Name |
|---|---|
| 101 | ISI Sunrise Q1 Campaign |
| 102 | Healthcare Brand Awareness |

---

### 2. `placement_metrics` — Ad Placements

| Field | Type | Description |
|---|---|---|
| `placement_id` | number | Unique identifier (201–203) |
| `placement_name` | string | Where the ad appeared |
| `dsp_provider` | string | Demand-side platform (Xandr, Trade Desk) |
| `deal_id` | number | Associated deal identifier |
| `deal_name` | string | Deal display name |
| `metrics[]` | array | Daily metric entries |

**Placements in the sample data:**
| ID | Name | DSP |
|---|---|---|
| 201 | Homepage Hero Banner | Xandr |
| 202 | In-Feed Video | Trade Desk |
| 203 | Sidebar Display | Xandr |

---

### 3. `creative_metrics` — Ad Creatives

| Field | Type | Description |
|---|---|---|
| `creative_id` | number | Unique identifier (401–403) |
| `creative_name` | string | Creative asset name |
| `metrics[]` | array | Daily metric entries |

**Creatives in the sample data:**
| ID | Name |
|---|---|
| 401 | Video Ad 30s – Spring |
| 402 | Static Banner 300x250 – Healthcare |
| 403 | Animated Leaderboard 728x90 |

---

### 4. `targeting_metrics` — Audience Segments

| Field | Type | Description |
|---|---|---|
| `targeting_applied` | string | Segment name (used as the ID) |
| `metrics[]` | array | Daily metric entries |

**Segments in the sample data:**
- Health Enthusiasts 35-54
- In-Market Healthcare
- Premium Content Readers

---

### 5. `format_metrics` — Ad Formats (Product)

| Field | Type | Description |
|---|---|---|
| `format` | string | Format type — `"VIDEO"` or `"DISPLAY"` |
| `metrics[]` | array | Daily metric entries |

---

## Metric Columns (inside every `metrics[]` entry)

Every metrics entry across all five dimensions has the **exact same nine columns**:

| Column | Type | Unit | What it means | How used in chart |
|---|---|---|---|---|
| `date` | string | `YYYY-MM-DD` | The calendar date of the measurement | X-axis label (after time-bucketing) |
| `impressions` | number | count | Total ad views served that day | **Dark navy bar** on left Y-axis (Count) |
| `clicks` | number | count | Number of times the ad was clicked | Optional bar; shown in summary card |
| `qr_clicks` | number | count | Clicks via QR code specifically | Optional bar; shown in summary card |
| `vcr` | number | percent (0–100) | Video Completion Rate — % of video ads watched fully | **Averaged** per period; dashed line on right Y-axis |
| `time_spent` | number | seconds | Average time a user spent with the ad | Shown in summary card |
| `ssp_spend` | number | USD | Amount spent on the SSP (Supply-Side Platform) | Shown in summary card |
| `ssp_impressions` | number | count | Impressions recorded by the SSP (may differ from first-party) | Shown in summary card |
| `revenue` | number | USD | Revenue generated from this ad delivery | Shown in summary card |

### Computed Column

| Column | Formula | Where it comes from |
|---|---|---|
| `ctr` | `(clicks / impressions) × 100` | **Not in the raw JSON** — computed in `data-transforms.ts` during aggregation |

CTR (Click-Through Rate) is the only metric that does not exist in the raw data. It is derived from `clicks` ÷ `impressions` after all the rows for a time period have been summed.

---

## How the Data Is Mapped to the Chart

### Step 1 — Filter by Dimension

The URL param determines which dimension array is used as the data source:

| URL Param | Key | Data Source Array | Filter Chip |
|---|---|---|---|
| `?pkg=101,102` | `pkg` | `package_metrics` | Packages |
| `?pla=201` | `pla` | `placement_metrics` | Placements |
| `?tgt=...` | `tgt` | `targeting_metrics` | Targeting |
| `?cre=401` | `cre` | `creative_metrics` | Creative |
| `?fmt=VIDEO` | `fmt` | `format_metrics` | Product |

**Default (no filter active):** all items in `package_metrics` are used.

When a specific dimension filter is active (e.g. `?pla=201`), the chart switches to that dimension's array and only includes the selected items.

---

### Step 2 — Aggregate by Time Period

Each item's `metrics[]` array (flat daily rows) is folded into a shared accumulator map, bucketed by the `?time_type` URL param:

| `time_type` | Bucket key | X-axis label | Example |
|---|---|---|---|
| `week` (or none) | `YYYY-MM-DD` | `M/D` | `1/15` |
| `month` | `YYYY-MM` | `MMM YYYY` | `Jan 2026` |
| `quarter` | `YYYY-Q#` | `Q1 2026` | `Q1 2026` |
| `day_of_week` | `0`–`6` (Mon-first) | `Mon`…`Sun` | `Thu` |
| range (`?from` + `?to`) | `YYYY-MM-DD` | `M/D` | `1/15` |

**Aggregation rules:**
- `impressions`, `clicks`, `qr_clicks`, `time_spent`, `ssp_spend`, `ssp_impressions`, `revenue` → **summed** across all items and all dates within the bucket
- `vcr` → **averaged** (sum ÷ entry count) because it is a percentage rate
- `ctr` → **recomputed** from the aggregated totals: `(total_clicks / total_impressions) × 100`

---

### Step 3 — Map to Chart Elements

| Chart element | Data field | Y-axis | Color |
|---|---|---|---|
| Dark navy bars | `impressions` (primary count metric) | Left — Count | `#1e2d5e` |
| Gold dashed line | `ctr` | Right — Percentage | `#EAB308` |
| Green dashed line | `vcr` (if selected) | Right — Percentage | `#22C55E` |
| Other bars | Any other count metric if selected | Left — Count | Metric-specific color |

---

## Metric Color & Card Mapping

| Metric Key | Label | Chart Color | Card Background | Y-axis Side |
|---|---|---|---|---|
| `impressions` | Impressions | `#1e2d5e` (dark navy) | `#f0f2f8` | Left (Count) |
| `clicks` | Clicks | `#F59E0B` (amber) | `#fffbeb` | Left (Count) |
| `qr_clicks` | QR Clicks | `#B45309` (dark amber) | `#fef3c7` | Left (Count) |
| `ctr` | CTR | `#EAB308` (yellow) | `#fffbeb` | Right (Percentage) |
| `vcr` | VCR | `#22C55E` (green) | `#f0fdf4` | Right (Percentage) |
| `time_spent` | Time Spent | `#93C5FD` (light blue) | `#eff6ff` | Left (Count) |
| `ssp_spend` | SSP Spend | `#9CA3AF` (gray) | `#f9fafb` | Left (Count) |
| `ssp_impressions` | SSP Impressions | `#4B5563` (dark gray) | `#f3f4f6` | Left (Count) |
| `revenue` | Revenue | `#374151` (charcoal) | `#f9fafb` | Left (Count) |

---

## URL Search Params — Full Reference

| Param | Example value | Controls |
|---|---|---|
| `time_type` | `week` / `month` / `quarter` / `day_of_week` | How dates are bucketed on the X-axis |
| `from` | `2026-01-15` | Start date for range filter |
| `to` | `2026-01-18` | End date for range filter |
| `metrics` | `impressions,ctr,vcr` | Which metrics appear in the chart and summary cards |
| `pkg` | `101,102` | Selected package IDs (filter chips) |
| `pla` | `201` | Selected placement IDs |
| `tgt` | `Health+Enthusiasts+35-54` | Selected targeting segment names |
| `cre` | `401,402` | Selected creative IDs |
| `fmt` | `VIDEO,DISPLAY` | Selected format/product types |

Default active metrics (when `?metrics` is absent): **`impressions,ctr`**

---

## Component File Map

```
src/components/performance-analytics/
│
├── PerformanceLayout.tsx       ← Smart hub: reads URL, computes chart data, renders all children
├── TimeFilter.tsx              ← Time dropdown + inline calendar range picker
├── MetricsFilter.tsx           ← Searchable checkbox dropdown (Big Happy Data / Third Party Data)
├── FilterChipsBar.tsx          ← Packages / Placements / Targeting / Creative / Product chips
├── MetricSummaryCards.tsx      ← One card per selected metric showing the total/average
├── PerformanceChart.tsx        ← ComposedChart: bars + dashed lines + brush scrollbar + zoom
│
└── utils/
    ├── types.ts                ← All TypeScript types (raw data shapes, ChartDataPoint, etc.)
    ├── metric-config.ts        ← Metric definitions: labels, colors, formatters
    └── data-transforms.ts      ← Aggregation logic: time bucketing, filtering, CTR computation
```

---

## Libraries Used

| Library | Version | Purpose |
|---|---|---|
| `recharts` | 3.8.x | `ComposedChart`, `Bar`, `Line`, `Brush`, `YAxis`, `Tooltip` |
| `date-fns` | 4.x | `format`, `parseISO`, `getDay`, calendar date math |
| `react-router-dom` | 7.x | `useSearchParams` — all filter state lives in the URL |
| `lucide-react` | 1.x | Icon set (chevrons, filter, X, calendar, etc.) |
| `tailwindcss` | 4.x | All styling |

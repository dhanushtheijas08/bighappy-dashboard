# Workflow, Decisions, and Challenges

## Main Workflow (Performance Analytics)

- Built the feature in steps: time/range + metric selector -> dimension filters -> data transform/filtering -> chart aggregation/rendering.
- Validated each layer before moving to the next to avoid compounding bugs.

## Decisions

- Kept URL search params as the single source of truth for all filters.
- Separated concerns clearly:
  - UI controls in filter components
  - data shaping in dedicated transformation utilities
  - chart rendering in dedicated visualization components
- Computed derived metrics (like CTR) in transformation logic, not in chart UI.
- Used dual Y-axes: left for count metrics, right for percentage metrics.

## Challenges

- Main challenge: moving from shadcn chart usage to direct Recharts implementation.
- The chart was highly dynamic (changing X-axis buckets, Y-axis values, and secondary right axis).
- Solved this by first stabilizing filter/data contracts, then mapping metrics by type, then aggregating by time buckets for chart-ready output.

## Outcome

- Final flow is modular, easier to debug, and scalable for new metrics/dimensions.

https://docs.google.com/document/d/1ObbL9c6i9y_o75nONH1pjJbHjxlsn0s-x8-QGgh9kjw/edit?usp=sharing

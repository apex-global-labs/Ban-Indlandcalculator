# Performance Audit Plan

**Status:** Workflow added on `chore/lighthouse-release-audit`; deployed-site measurements not yet collected.  
**Scope:** Read-only Lighthouse audit of the currently deployed GitHub Pages site.

## Audit coverage

The manual workflow runs Lighthouse in mobile-default and desktop-preset modes against:

- Homepage
- Area Unit Converter
- Polygon Area
- Plot Perimeter

It uploads HTML and JSON reports as a 14-day workflow artifact. It does not modify application code, change hosting, or deploy anything.

## Metrics to record

For each route and mode, record:

- Performance score
- Largest Contentful Paint (LCP)
- Total Blocking Time (TBT)
- Cumulative Layout Shift (CLS)
- First Contentful Paint (FCP)
- Speed Index
- Accessibility, Best Practices and SEO category scores

Lighthouse lab measurements are diagnostic snapshots, not real-user Core Web Vitals or CrUX field data. Do not claim field CWV compliance from this workflow alone.

## Follow-up acceptance

1. Run the workflow against the deployed URL after it is merged.
2. Preserve the raw HTML/JSON artifacts and record the exact audited URL and run ID.
3. Identify the largest repeatable mobile bottleneck before proposing a patch.
4. Make only a targeted, measurable change; do not alter calculation formulas for performance work.
5. Re-run the same routes/modes and compare the same metrics against the baseline.
6. Keep live deployment, accessibility, physical-device and privacy/security gates separate.

No performance score or Core Web Vitals status is claimed until a report has actually been generated and reviewed.

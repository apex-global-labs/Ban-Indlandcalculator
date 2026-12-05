# Performance Audit Plan

**Status:** Automated audit proposal; no deployed-site Lighthouse measurements collected yet.  
**Scope:** Read-only Lighthouse audit of the currently deployed GitHub Pages site.

## Execution triggers

The workflow supports three ways to run:

- Manual `workflow_dispatch` for an on-demand baseline or comparison.
- Automatic `workflow_run` after the `Deploy GitHub Pages` workflow completes successfully. The audit is skipped when deployment or its post-deploy smoke gate fails.
- Weekly scheduled audit every Sunday at 02:30 UTC.

The workflow checks out the default branch and audits the deployed public site. It does not deploy, modify application code, or gate/roll back a deployment. The existing deploy workflow's public smoke test remains the release acceptance gate.

## Audit coverage

Lighthouse runs in mobile-default and desktop-preset modes against:

- Homepage
- Area Unit Converter
- Polygon Area
- Plot Perimeter

It uploads HTML and JSON reports as a 14-day workflow artifact (eight reports per run). The workflow is read-only with respect to the application and uses Lighthouse 12.8.2.

## Metrics to record

For each route and mode, record:

- Performance score
- Largest Contentful Paint (LCP)
- Total Blocking Time (TBT)
- Cumulative Layout Shift (CLS)
- First Contentful Paint (FCP)
- Speed Index
- Accessibility, Best Practices and SEO category scores

Lighthouse lab measurements are diagnostic snapshots, not real-user Core Web Vitals or CrUX field data. Do not claim field CWV compliance from this workflow alone. Scores may vary with shared runner/network conditions; compare repeated runs and inspect metric details rather than treating one score as definitive.

## Follow-up acceptance

1. Preserve the raw HTML/JSON artifacts and record the exact audited commit, public URL and run ID.
2. Establish a baseline from successful reports before proposing performance changes.
3. Identify the largest repeatable mobile bottleneck before proposing a patch.
4. Make only a targeted, measurable change; do not alter calculation formulas for performance work.
5. Re-run the same routes/modes and compare the same metrics against the baseline.
6. Keep live deployment, accessibility, physical-device and privacy/security gates separate.

No performance score or Core Web Vitals status is claimed until a report has actually been generated and reviewed.

# Ban-Ind Land Calculator Pro

A Bengali-first, mobile-first land calculation web app for Bangladesh and India. Production is hosted on GitHub Pages.

**Live site:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

## Current release

- **Current main at this task's start:** 6cca16510350db6a7e100989442943f0678f047d (PR #42 merged; documentation-only).
- **Latest deployment workflow head:** 02d6c4dcac2a91bc1956a89ab0ebc99162525016 (PR #39 automation).
- **Deployed application implementation:** ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d (PR #35). PR #39 changed workflow automation; PRs #41 and #42 were documentation-only. PR #40 was closed as superseded without merging. None changed calculator formulas or runtime behavior.

The app has 13 calculator types with dedicated Bengali and English pages:

1. Area unit converter
2. Rectangle area
3. Triangle area
4. Quadrilateral area (four sides + an interior diagonal)
5. Ownership share
6. Polygon area
7. Plot perimeter
8. Rectangle perimeter
9. Plot price comparison
10. Map scale
11. Circle area
12. Trapezoid area (parallel sides + perpendicular height)
13. Multiple plot area aggregator

The app also includes the 2D Plot Designer, opt-in browser-local workspace, project history/favorites, CSV and JSON export/restore, Print / Save PDF, and a PWA shell with an offline fallback. Workspace data is stored locally in the user's browser; it is not a cloud-sync feature.

## Latest release evidence

- [Core CI on PR #41 main head](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47618722814) — Chromium, Firefox and WebKit tests/builds PASS.
- [GitHub Pages deployment and 32-route live smoke](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616585362) — PASS.
- [Three-sample live Lighthouse audit](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161) — 24 JSON + 24 HTML inspected; all reports Accessibility 100, Best Practices 100 and SEO 100; contrast and console audits PASS; TBT/CLS medians 0. Four representative routes only, lab data rather than field CWV.
- PR #42 exact-head Core CI [47620152941](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47620152941) passed all three browsers; its post-merge follow-up [47620360332](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47620360332) exposed a WebKit test-navigation race, corrected in the current PR #43 candidate and awaiting retest.
- Full metrics and artifact integrity: [Three-sample Lighthouse verification](docs/THREE_SAMPLE_LIVE_LIGHTHOUSE_2026-12-06.md).
- Android, iPhone 17, hardware keyboard, NVDA and VoiceOver acceptance is **USER-REPORTED VERIFIED PASS**. OS/browser/AT versions and detailed route/checklist logs were not supplied; not independently witnessed. See [user-reported manual acceptance](docs/USER_REPORTED_MANUAL_ACCEPTANCE_2026-12-06.md).

## Remaining release and product gates

1. Complete privacy/security/provider/legal review, including the third-party Google Fonts request and hosting/provider data-handling scope.
2. Approve jurisdiction-specific authoritative sources and test vectors before enabling Katha, Bigha, Decimal/Shotok or other regional units.
3. Verify Google Search Console URL-prefix ownership, sitemap submission/processing, indexing coverage and representative URL inspection. Lighthouse SEO scores are not indexing evidence.
4. Enrich the manual session record with device/OS/browser/AT versions, checklist IDs, routes and observed outcomes if an auditable record is required; preserve the user-reported status without overstating independent verification.
5. Continue the product roadmap after release-gate review; see [documentation reconciliation and remaining gate plan](docs/DOCUMENTATION_RECONCILIATION_2026-12-06.md).

## Important regional-unit policy

Katha, Bigha, Decimal/Shotok and other jurisdiction-dependent regional units remain disabled until their definitions have documented authoritative sources and verified test vectors. Do not assume a single conversion factor applies across all regions.

## Calculation limitations

- The quadrilateral calculator assumes the supplied diagonal lies inside the measured quadrilateral.
- The trapezoid calculator uses the perpendicular height, not a slanted side.
- The multiple-plot aggregator adds the entered plot areas; it does not infer missing geometry.
- Results are mathematical estimates only, not legal surveys, title verification, boundary certification or professional valuation.

## Development and tests

Requires Node.js 20+.

```sh
npm install
npm test
npm run build
```

For a local static preview, serve the project with an HTTP server; do not open ES-module pages through a file:// URL. The production build generates bilingual canonical/hreflang metadata and the sitemap. The live smoke test runs against the deployed GitHub Pages URL.

## Project documentation

- [Project master plan](docs/PROJECT_MASTER_PLAN.md)
- [Project state](docs/PROJECT_STATE.md)
- [Progress tracker](docs/PROGRESS_TRACKER.md)
- [QA tracker](docs/QA_TRACKER.md)
- [Manual accessibility and real-device checklist](docs/MANUAL_ACCESSIBILITY_ACCEPTANCE.md)
- [User-reported manual acceptance record](docs/USER_REPORTED_MANUAL_ACCEPTANCE_2026-12-06.md)
- [Documentation reconciliation and remaining gate plan](docs/DOCUMENTATION_RECONCILIATION_2026-12-06.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Calculator inventory](docs/CALCULATOR_INVENTORY.md)
- [Performance baseline](docs/PERFORMANCE_BASELINE_2026-12-05.md)
- [Regional unit source register](docs/REGIONAL_UNIT_SOURCES.md)

Formal progress percentages measure implementation work, not release readiness.

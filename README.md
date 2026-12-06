# Ban-Ind Land Calculator Pro

A Bengali-first, mobile-first land calculation web app for Bangladesh and India. Production is hosted on GitHub Pages.

**Live site:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

## Current release

- **Current main:** dce87dce3f2815cdc08abfbf1c4295bb66e8b2ef (PR #44 merged).
- **Latest deployment workflow head:** dce87dce3f2815cdc08abfbf1c4295bb66e8b2ef (PR #44).
- **Latest app/runtime change:** PR #43 only corrected a browser-test navigation wait; it did not change calculator formulas or product runtime. Earlier application features remain as documented.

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

- [Post-merge Core CI for PR #44](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47622189520) — Chromium, Firefox and WebKit tests/builds PASS.
- [PR #44 GitHub Pages deployment and live smoke](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47622189642) — browser release gates, deployment and live smoke PASS; 32 routes, 5 assets and 32 sitemap URLs PASS.
- [PR #43 three-sample live Lighthouse audit](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621369968) — 24 JSON + 24 HTML reports verified; all 8 route/viewport medians Performance 100, Accessibility 100, Best Practices 100, SEO 100, TBT 0 and CLS 0. See [full report](docs/PR43_LIVE_LIGHTHOUSE_2026-12-06.md).
- PR #43 corrected the WebKit test-navigation race. Its exact-head CI and post-merge Core CI passed all three browsers.
- Full metrics and artifact integrity: [Three-sample Lighthouse verification](docs/THREE_SAMPLE_LIVE_LIGHTHOUSE_2026-12-06.md).
- Android, iPhone 17, hardware keyboard, NVDA and VoiceOver acceptance is **USER-REPORTED VERIFIED PASS**. OS/browser/AT versions and detailed route/checklist logs were not supplied; not independently witnessed. See [user-reported manual acceptance](docs/USER_REPORTED_MANUAL_ACCEPTANCE_2026-12-06.md).

## Remaining release and product gates

1. Complete Gate A: dependency reproducibility/SCA controls, infrastructure/security review and qualified legal/privacy review. GitHub Pages and Google Fonts public provider documentation is now assessed and disclosed in the Bengali/English Privacy page; see [Privacy/Security Technical Review](docs/PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md).
2. Approve jurisdiction-specific authoritative sources and test vectors before enabling Katha, Bigha, Decimal/Shotok or other regional units.
3. Verify Google Search Console URL-prefix ownership, sitemap submission/processing, indexing coverage and representative URL inspection. Lighthouse SEO scores are not indexing evidence.
4. Enrich the manual session record with device/OS/browser/AT versions, checklist IDs, routes and observed outcomes if an auditable record is required; preserve the user-reported status without overstating independent verification.
5. Continue the product roadmap after release-gate review; see [documentation reconciliation and remaining gate plan](docs/DOCUMENTATION_RECONCILIATION_2026-12-06.md).

## Privacy and security disclosure

The live Privacy page now explains GitHub Pages visitor-IP logging and Google Fonts request handling in Bengali and English (PR #44). This improves transparency but does not close Gate A: site-specific provider logs/retention are not accessible to the project, dependency reproducibility/SCA and qualified legal review remain open. See [PR #44 final release evidence](docs/PR44_FINAL_RELEASE_EVIDENCE_2026-12-06.md).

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

# Ban-Ind Land Calculator Pro

A Bengali-first, mobile-first land calculation web app for Bangladesh and India. Production is hosted on GitHub Pages.

**Live site:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

## Current release

- **Current deployed commit:** `b0ee8f5d9b077e7457de0488b354d1149400351e` (PR #77).
- PR #75–#77 are merged: Plot Partition Engine, Multi-stage Subdivision/Workspace, and Complete Subdivision Reports.
- Post-merge Core CI [47804905514](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47804905514), Pages deployment/live smoke [47804905523](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47804905523), and post-deploy Lighthouse [47805577750](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47805577750) PASS.
- Live smoke verified **50 routes, 6 assets and 50 sitemap URLs**. Lighthouse artifact 16054490480 contains 24 JSON + 24 HTML reports for four representative routes and two viewports; medians A11y/BP/SEO 100, Performance 99 mobile/100 desktop, TBT/CLS 0. One mobile sample had TBT 180 ms; lab only, not field CWV.
- **PR #78 is an open follow-up**, not merged: it adds strict subdivision tree/geometry validation, same-area boundary editing and expanded report/backup tests. Do not treat it as deployed until exact-head checks and post-merge release pass.
- **Release readiness remains partial:** physical-device/AT evidence on the current build, independent security/legal/privacy review and Search Console indexing are still open.

The app has 13 calculator types with dedicated Bengali, English and Hindi pages:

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

- [PR #68 exact-head Core CI](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761181231) and [same-runner Lighthouse comparison](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761181096) PASS. The candidate resolves the homepage visible-label mismatch in all six samples; all eight accessibility medians are 100 and CLS medians are 0. Mobile performance metrics are reported without claiming an improvement.
- [PR #68 post-merge Core CI](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763363533) PASS across Chromium, Firefox and WebKit.
- [PR #68 post-deploy three-sample Lighthouse audit](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763922553) PASS: all eight route/viewport medians Performance/Accessibility/Best Practices/SEO 100; TBT/CLS 0.
- [PR #69 post-merge Core CI](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761958660) and [Pages release](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761958626) PASS.
- [PR #68 Pages deployment and live smoke](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763363486) PASS: 50 routes, 6 assets and 50 sitemap URLs.
- Android, iPhone 17, hardware keyboard, NVDA and VoiceOver acceptance is **USER-REPORTED VERIFIED PASS**. OS/browser/AT versions and detailed route/checklist logs were not supplied; not independently witnessed. See [user-reported manual acceptance](docs/USER_REPORTED_MANUAL_ACCEPTANCE_2026-12-06.md).

## Remaining release and product gates

1. Complete Gate A: dependency reproducibility/SCA controls, infrastructure/security review and qualified legal/privacy review. GitHub Pages and Google Fonts public provider documentation is now assessed and disclosed in the Bengali/English Privacy page; see [Privacy/Security Technical Review](docs/PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md).
2. Approve further jurisdiction-specific authoritative sources and test vectors before enabling additional regional units. Bangladesh Decimal/Shotok is already enabled only through the opt-in BD-04 profile; traditional Bangladesh units remain excluded.
3. Verify Google Search Console URL-prefix ownership, sitemap submission/processing, indexing coverage and representative URL inspection. Lighthouse SEO scores are not indexing evidence.
4. Enrich the manual session record with device/OS/browser/AT versions, checklist IDs, routes and observed outcomes if an auditable record is required; preserve the user-reported status without overstating independent verification.
5. Continue the product roadmap after release-gate review; see [documentation reconciliation and remaining gate plan](docs/DOCUMENTATION_RECONCILIATION_2026-12-06.md).

## Privacy and security disclosure

The live Privacy page now explains GitHub Pages visitor-IP logging and Google Fonts request handling in Bengali and English (PR #44). This improves transparency but does not close Gate A: site-specific provider logs/retention are not accessible to the project, independent infrastructure/security assessment and qualified legal review remain open. See [PR #44 final release evidence](docs/PR44_FINAL_RELEASE_EVIDENCE_2026-12-06.md).

## Important regional-unit policy

The opt-in Bangladesh profile supports published conventional factors for Decimal/Shotok (435.6 sq ft), Katha (720 sq ft), Chotak (45 sq ft) and Bigha (14,400 sq ft = 20 Katha). Kani, Gonda, Kora, Kranti and Til remain disabled because government references contain conflicting chains or locality-specific conventions. The Assam profile is separately jurisdiction-labelled. Check deeds and local land records before relying on traditional-unit conversions.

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
- [Calculator formula and edge-case audit](docs/CALCULATOR_FORMULA_AUDIT_2026-12-07.md)
- [Seven-step release roadmap audit](docs/RELEASE_ROADMAP_AUDIT_2026-12-07.md)
- [Performance baseline](docs/PERFORMANCE_BASELINE_2026-12-05.md)
- [Regional unit source register](docs/REGIONAL_UNIT_SOURCES.md)

Formal progress percentages measure implementation work, not release readiness.

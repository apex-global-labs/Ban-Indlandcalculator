# Ban-Ind Land Calculator Pro

A Bengali-first, mobile-first land calculation web app for Bangladesh and India. The production site is hosted on GitHub Pages:

**Live site:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

## Current release

Latest main commit (documentation-only PR #36): `4b4969fd37dff87145d1f020324c4ca82684ad5d`. Latest deployed application commit: `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d` (PR #35 merged).

The app currently has 13 calculator types with dedicated Bengali and English pages:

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

## Release evidence

The dated [PR #35 Post-Release Verification](docs/PR35_POST_RELEASE_ACCEPTANCE_2026-12-06.md) records the current exact-head release evidence, Lighthouse results and outstanding manual acceptance gates. The [earlier PR #32/#33 release report](docs/RELEASE_ACCEPTANCE_2026-12-06.md) remains as historical release evidence.

- [GitHub Pages deployment and public live smoke](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301846) — PASS on the current deployed application commit.
- [Cross-browser regression](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301890) — Chromium, Firefox and WebKit PASS on the same commit.
- [Fresh live Lighthouse audit](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613580748) — 8/8 JSON and 8/8 HTML reports inspected; Accessibility, Best Practices and SEO 100 in all eight. Mobile Homepage/Plot Perimeter performance score 93; see report for LCP/TBT details.
- Live smoke checks the 32-URL sitemap allowlist, route responses, canonical URLs, bilingual hreflang pairs and required CSS/JavaScript assets.
- Physical Android/iPhone, hardware-keyboard, NVDA and VoiceOver acceptance remains a separate manual gate; automated browser tests do not replace it.

## Important regional-unit policy

Katha, Bigha, Decimal/Shotok and other jurisdiction-dependent regional units are not enabled until their definitions have documented authoritative sources and verified test vectors. Do not assume a single conversion factor applies across all regions.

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

For a local static preview, serve the project with an HTTP server; do not open ES-module pages through a `file://` URL. The production build generates the bilingual canonical/hreflang metadata and the sitemap. The live smoke test is run against the deployed GitHub Pages URL by the deployment workflow.

## Project documentation

- [Project master plan](docs/PROJECT_MASTER_PLAN.md)
- [Project state](docs/PROJECT_STATE.md)
- [Progress tracker](docs/PROGRESS_TRACKER.md)
- [QA tracker](docs/QA_TRACKER.md)
- [Manual accessibility and real-device acceptance](docs/MANUAL_ACCESSIBILITY_ACCEPTANCE.md) — still NOT VERIFIED on current production commit.
- [Architecture](docs/ARCHITECTURE.md)
- [Calculator inventory](docs/CALCULATOR_INVENTORY.md)
- [Performance baseline](docs/PERFORMANCE_BASELINE_2026-12-05.md)
- [Regional unit source register](docs/REGIONAL_UNIT_SOURCE_REGISTER.md)

Formal progress percentages are maintained in the progress tracker and are implementation-work measures, not a release-readiness score.

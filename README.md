# Ban-Ind Land Calculator Pro

A Bengali-first, mobile-first land calculation web app for Bangladesh and India. The production site is hosted on GitHub Pages:

**Live site:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

## Current release

Latest verified main commit: `92530ed70516c7ba0db7313242abafbb6a02e7bc`.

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

The dated [Post-Merge Release Acceptance Report](docs/RELEASE_ACCEPTANCE_2026-12-06.md) records the exact-head evidence for PR #32 and PR #33.

- [GitHub Pages deployment and public live smoke](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637336) — PASS on the latest main commit.
- [Cross-browser regression](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637253) — Chromium, Firefox and WebKit PASS on the same commit.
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
- [Manual accessibility and real-device acceptance](docs/MANUAL_ACCESSIBILITY_ACCEPTANCE.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Calculator inventory](docs/CALCULATOR_INVENTORY.md)
- [Performance baseline](docs/PERFORMANCE_BASELINE_2026-12-05.md)
- [Regional unit source register](docs/REGIONAL_UNIT_SOURCE_REGISTER.md)

Formal progress percentages are maintained in the progress tracker and are implementation-work measures, not a release-readiness score.

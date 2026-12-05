# Ban-Ind Land Calculator Pro

A clean rebuild of the Ban-Ind Land Calculator Pro application. The project is Bengali-first, mobile-first and uses a zero-dependency calculation core.

## Current Core tools

1. Area unit converter: square metre, square foot, acre and hectare.
2. Rectangle area: length × width.
3. Triangle area: base × perpendicular height.
4. Quadrilateral area: four sides plus an interior diagonal, split into two Heron triangles. The diagonal must lie inside the measured quadrilateral.
5. Ownership share: total area × numerator / denominator.
6. Polygon area: 3–12 ordered X/Y vertices using the Shoelace formula; self-intersections and consecutive duplicate vertices are rejected.
7. Plot perimeter: sum of four side lengths.

## Important regional-unit policy

Katha, Bigha, Decimal/Shotok and other regional units are intentionally not enabled yet. Their definitions vary by jurisdiction and need documented authoritative sources and test vectors before release. The converter currently exposes only the listed international units.

## Run locally

Requires Node.js 20+ for tests.

```sh
npm test
```

For the static web app, serve this directory with any local static HTTP server; ES modules should not be opened using a `file://` URL.

## Project status

The seven calculator tools are deployed to GitHub Pages with Bengali and English homepages and 14 dedicated bilingual calculator pages. The production build generates canonical/hreflang metadata and a 20-URL sitemap. The latest verified application deployment is commit `8bc41306922d202c95e73697d4eb09b7757e6eb4`; post-deploy smoke run [47497759019](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47497759019) passed, checking 20 public routes, five CSS/JS assets, sitemap inventory, canonical metadata and eight Bengali-English hreflang pairs. Main-branch cross-browser CI run [47499245194](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47499245194) also passed Chromium, Firefox and WebKit. Lighthouse reporting is configured for manual runs, successful deployments and weekly runs. A four-route mobile/desktop baseline has now been collected and documented in `docs/PERFORMANCE_BASELINE_2026-12-05.md`; it is a lab sample, not field Core Web Vitals. The latest main-branch cross-browser CI passed on `c61188f1f8f5c81a7e040d10a23f67d8d596c281` (run `47502868903`); the latest verified Pages deployment remains the earlier app commit `8bc41306922d202c95e73697d4eb09b7757e6eb4`. Search Console processing, physical-device/touch QA, manual assistive-technology review and final privacy/security/legal review remain pending. Calculations are preliminary estimates, not legal surveys or title verification.
\n## Draft implementation batch (not deployed)\n\nDraft PR [#32](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/32) contains the next integrated batch: Rectangular Perimeter, Plot Price Comparison and Map Scale (10 calculators / 20 dedicated bilingual routes), the 2D Plot Designer, opt-in browser-local workspace, CSV and JSON backup/restore, Print / Save PDF, and a PWA offline shell. It also contains the non-blocking font-loading patch. These changes are **not part of the live GitHub Pages site** until exact-head three-browser CI, post-patch Lighthouse comparison and release gates pass. Physical-device and manual assistive-technology checks remain separate.\n
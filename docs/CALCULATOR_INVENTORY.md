# Calculator Inventory

**Status:** Seven Core tools are implemented. The merged PR head passed Chromium/Firefox/WebKit; subsequent Node 24 main-branch CI is tracked separately. GitHub Pages deployment succeeded, while live HTTP acceptance, physical-device checks and jurisdiction-specific regional-unit verification remain pending.  
**Source of initial names:** Earlier project scope notes; current implementation evidence is listed below.  
**Rule:** IMPLEMENTED means code exists, not that the calculator has passed full QA.

| ID | Calculator / feature | Known from prior archive notes | Tier proposal | Current verification |
|---|---|---|---|---|
| CALC-001 | Land Unit Converter | V2 | Core | IMPLEMENTED — international units only; regional units pending sources |
| CALC-002 | Length × Width Area | V2 | Core | IMPLEMENTED — unit and cross-browser regression covered; physical-device QA pending |
| CALC-003 | Four Sides + Diagonal | V2 | Core, subject to geometry validation | IMPLEMENTED — Heron split; diagonal must be interior; automated regression passed |
| CALC-004 | Triangle Area Calculator | V2 | Core | IMPLEMENTED — base/perpendicular height; unit and cross-browser regression passed |
| CALC-005 | Khatian Share (Ana-Gonda-Kora-Kranti) | V2 | Advanced pending regional/legal validation | NOT VERIFIED |
| CALC-006 | Irregular Polygon Area | V3 addition | Advanced | NOT VERIFIED |
| CALC-007 | Land Partition | V3 addition | Advanced | NOT VERIFIED |
| CALC-008 | Ownership Fraction | V3 addition | Core basic / Advanced extended | IMPLEMENTED — fraction calculator; unit and cross-browser regression passed |
| CALC-009 | Rectangular Perimeter | V3 addition | Advanced | NOT VERIFIED |
| CALC-010 | Plot Price Comparison | V3 addition | Advanced | NOT VERIFIED |
| CALC-011 | Map Scale Calculator | V3 addition | Advanced | IMPLEMENTED IN DRAFT PR — representative 1:N scale to ground-distance conversion; exact-head QA pending |
| CALC-012 | Four-Vertex Polygon Area | New Core addition | Core | IMPLEMENTED — Shoelace formula; blank coordinates and self-intersections rejected; cross-browser CI passed on tested PR head |
| CALC-013 | Four-Side Plot Perimeter | New Core addition | Core | IMPLEMENTED — sum of four side lengths; cross-browser CI passed on tested PR head |

## Candidate backlog — not confirmed as implemented
- Circular plot area.
- Trapezoid area.
- Multiple-plot aggregation.
- Sale/valuation estimator.
- Registration-cost estimator.
- Advanced ownership/inheritance distribution.
- GPS and coordinate-based area.

## Required audit fields for every calculator
- Source file and route.
- Input labels and units.
- Formula and derivation.
- Geometric assumptions and sufficiency of measurements.
- Valid and invalid input boundaries.
- Precision and rounding rules.
- Regional applicability and source references.
- Expected test cases and observed results.
- Mobile and desktop usability.
- Status: PLANNED / IN PROGRESS / PASS / BLOCKED / NOT VERIFIED.

Do not mark a calculator PASS until the source implementation has been inspected and calculation tests have passed.


## Reconciled implementation and route inventory — 2026-12-04

- Repository tree audited at `f36aa70a8840f2914f9c0dc1ed0215815815162e`; 19 tracked tree entries, including directories.
- Actual application entry points: `index.html`, `styles.css`, `src/app.js`, `src/calculations.js`.
- Public entry pages: Bengali homepage `index.html` and English homepage `en/index.html`.
- Dedicated static calculator routes: five Bengali pages under `calculators/` and five English pages under `en/calculators/` (ten URLs total). They share `src/app.js` and the same five calculator implementations; `body[data-tool]` selects the active tool. They are static HTML entry pages, not a client-side router.
- Each calculator page has source-level language, title, meta description, worked example, FAQ and four related-calculator links. `robots.txt` exists and permits crawling. Sitemap, canonical and hreflang are pending production-host confirmation.
- Five implemented calculator tabs: converter, rectangle, triangle, quadrilateral and ownership share. The converter exposes only m², ft², acre and hectare.
- `CALC-005` Khatian Share is not implemented; it must remain unverified until regional/legal share rules are sourced.
- `CALC-008` Ownership Fraction is implemented as a basic fraction/percentage calculator; it is not a full inheritance or legal ownership-distribution engine.
- Runtime code has no application framework, API client, database, localStorage or fetch-based persistence. Playwright is development-only.
- UI and calculator metadata currently share `src/app.js`; formula functions are isolated in `src/calculations.js`.
- Browser and calculation tests are in `tests/browser.test.js` and `tests/calculations.test.js`; CI matrix is Chromium, Firefox and WebKit.
- Third-party request: Google Fonts is referenced by `index.html`. This requires privacy disclosure or a separately reviewed self-hosting decision.
- This inventory records source presence and structure only; it does not certify all calculations, accessibility, privacy/security, performance or release readiness.


## Dedicated bilingual calculator routes — 2026-12-04

- Bengali: `calculators/area-converter.html`, `calculators/rectangle-area.html`, `calculators/triangle-area.html`, `calculators/quadrilateral-area.html`, `calculators/ownership-share.html`.
- English: `en/calculators/area-converter.html`, `en/calculators/rectangle-area.html`, `en/calculators/triangle-area.html`, `en/calculators/quadrilateral-area.html`, `en/calculators/ownership-share.html`.
- All ten pages reuse the shared calculator runtime and formulas; no duplicate calculation engine or registry was added.
- Source-level route assertions and browser rendering checks passed in Chromium, Firefox and WebKit in [Run #47365821536](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47365821536).


## Structured data and breadcrumbs — 2026-12-04

- All 12 public homepage/calculator entry pages include a static Schema.org `WebApplication` JSON-LD block with a language value matching the HTML document (`bn` or `en`).
- All ten dedicated calculator routes expose a visible, responsive breadcrumb navigation with a home link and current-page label. The homepage does not show a breadcrumb.
- JSON-LD source parsing, schema type/language and rendered breadcrumb assertions are included in the browser regression suite. CI Run #47368640622 passed Chromium, Firefox and WebKit on exact test head `5a465a31ce739473c71aa25497e7ab4dfb2e174e`.
- BreadcrumbList structured data is intentionally not added yet because its item URLs should be absolute and the production canonical hostname has not been confirmed.


## Seven-calculator / bilingual route reconciliation — 2026-12-04

- Current calculator tabs: converter, rectangle, triangle, quadrilateral, ownership share, polygon area and plot perimeter (seven total).
- New Bengali routes: `calculators/polygon-area.html`, `calculators/plot-perimeter.html`.
- New English routes: `en/calculators/polygon-area.html`, `en/calculators/plot-perimeter.html`.
- Bilingual route registry now has eight pairs including both homepages; sitemap allowlist contains 20 unique URLs.
- New tool pages use the shared `src/app.js` and calculation functions; no second formula engine or route registry has been created.
- Current cross-browser CI is pending after updating tests for the 20-route inventory. Do not mark new tools PASS until exact-head Chromium, Firefox and WebKit jobs succeed.


## Post-merge implementation verification — 2026-12-04
- PR #1 merged to `main` as `c33ed62add624a7860aec581ba1d412058a61d64`.
- Exact PR head `4734edd1bb8c2f5586a4a089dbb9d8f7839f3d5e` passed both Run #476 (push) and Run #477 (pull request): Chromium, Firefox and WebKit; each ran `npm test` and `npm run build` successfully.
- Seven homepage tools and fourteen dedicated bilingual calculator routes are present; eight bilingual pairs and 20 unique indexable URLs are configured.
- CALC-012 and CALC-013 automated cross-browser acceptance is PASS. Regional Katha/Bigha/Decimal and other unverified jurisdiction-specific conversions remain disabled.
- GitHub Pages deployment and live route/sitemap verification remain NOT VERIFIED.


## Current deployment reconciliation — 2026-12-04
- The earlier five-route/five-tool descriptions above are historical snapshots and are superseded by the seven-tool, 14-dedicated-route reconciliation below.
- PR #1 is merged. GitHub Pages deployment Run #1 succeeded and published the project site URL. Direct external HTTP validation of all routes/assets and sitemap remains NOT VERIFIED.
- The latest Node 24 main-branch CI run #480 is still in progress at the time of this update: Chromium and WebKit PASS; Firefox is installing its Playwright browser. Do not mark this run fully green until Firefox completes.
- Regional unit factors remain disabled pending jurisdiction-specific authoritative sources and internally consistent test vectors.


## Latest exact-head verification — 2026-12-05
- Main commit `392880bf27b489f45698b5ab9e3abd429382fc29` passed Core CI Run #485 ([47398466397](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47398466397)): Chromium, Firefox and WebKit each passed tests and production build.
- All seven Core calculator implementations remain implemented; this CI result confirms regression/build status, not jurisdictional suitability or survey/legal accuracy.
- Live public routes and sitemap HTTP retrieval remain NOT VERIFIED; physical-device and manual accessibility checks remain pending.


## Core form actions and polygon boundary validation — 2026-12-05
- All seven calculator forms now expose localized Reset and Copy Result actions through the existing shared form renderer; no second form framework or calculation engine was introduced.
- Reset clears current values/results and invalid state, then returns keyboard focus to the first input. Copy is available only for a current result and uses the browser Clipboard API after explicit user action.
- Duplicate consecutive polygon vertices and repeated closing points are rejected. Localized error feedback and regression coverage passed in cross-browser CI Run #47402704478.
- The bilingual About page lists all seven calculators and the new actions. Privacy disclosure explains user-triggered clipboard copying and no app-server transmission of copied results.
- Run #47403085254 passed Chromium, Firefox and WebKit including Reset/Copy and About/Privacy assertions on exact head f674aa7732a5a35d8ad730a21aeeae114b1bf609.
- A subsequent repeated-copy stability fix and regression test are committed on latest main (df00b591 / ba9b1f0) and await exact-head CI and deployment verification.


## Search & Filter and current deployment — 2026-12-05
- Shared navigation now includes bilingual Search & Filter across the homepage and all 14 dedicated calculator routes; it filters the seven implemented calculator tools without changing calculation formulas or route registries.
- Search supports localized titles/keys, live result/no-result messaging, first-match fallback, clear-to-restore, and Escape-to-clear. Automated regression is included in the browser suite.
- Exact head `5a3e0cf6b1bc8178159d7f285b244467cf2b24cb` was deployed successfully by [GitHub Pages Run #47406666610](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47406666610); Chromium, Firefox and WebKit release-verification jobs passed tests and build.
- Separate Core CI Run #47406666613 was still in progress at this checkpoint (Firefox and WebKit passed; Chromium pending).
- The configured Pages URL is `https://apex-global-labs.github.io/Ban-Indlandcalculator/`; direct public HTTP verification of the homepage, dedicated routes, assets and sitemap remains NOT VERIFIED from this execution environment.
- The seven calculator implementations and regional-unit restrictions are unchanged. Regional Katha/Bigha/Decimal factors remain disabled until jurisdictional sources and internally consistent test vectors pass review.


## Polygon editor reconciliation — 2026-12-05

- The Polygon Area calculator now accepts **3–12 boundary-ordered vertices**, not only four. The dynamic count controls preserve existing coordinates; see merged PR #5 and exact-head three-browser CI [Run #541](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47412268749).
- Browser regression was strengthened to assert coordinate preservation when adding vertices in PR #7; exact-head CI is recorded separately in the QA tracker when complete.
- The existing `polygonArea()` implementation remains the sole geometry engine. It validates finite coordinates, consecutive duplicate points, self-intersections and positive area.
- The current Polygon input is a coordinate form, **not** a visual plot editor. The separate 2D Plot Designer remains planned and is specified in `docs/2D_PLOT_DESIGNER_PLAN.md`.


## Map Scale Calculator implementation draft — 2026-12-05
- Added bilingual dedicated routes for original CALC-011 Map Scale and a shared homepage tool tab.
- Formula: ground distance (m) = map distance (cm) × representative-scale denominator ÷ 100. The denominator must be a positive safe integer; output is linear distance, not area.
- Explicit limitation: assumes a representative scale and horizontal map measurement; it does not establish parcel area, boundaries, geodetic distance or legal survey facts.
- Existing calculation module and shared form renderer are reused; no new engine or registry introduced.
- Exact-head CI and route/sitemap checks pending.


## Map Scale route/navigation reconciliation — 2026-12-05
- CALC-011 is implemented on the independent Draft PR #10 branch, not on main.
- The eight calculator tools are exposed through the shared homepage navigation and all 16 dedicated Bengali/English calculator routes.
- The bilingual route registry contains nine bilingual pairs (one homepage pair plus eight dedicated calculator pairs); verify exact counts in the route tests before treating this note as final.
- Sitemap target is 22 URLs: two homepages plus 16 calculator pages plus four informational pages. Exact build/CI verification is pending.
- No weighted implementation progress is awarded until exact-head Chromium, Firefox and WebKit CI and all acceptance checks pass.


## CALC-011 exact-head CI acceptance — 2026-12-05
- [Run #629](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47494786115) passed Chromium, Firefox and WebKit on exact head `0df488e56e55e7b6f5291b1cf5f135e040eb0b28`; each browser ran `npm test` and `npm run build` successfully.
- The preceding code/test head [Run #628](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47494698891) also passed all three browser jobs. Run #629 additionally validates the reconciled inventory documentation head.
- CALC-011 remains in open Draft PR #10. This CI PASS does not mean merged, deployed, physically device-tested or released.

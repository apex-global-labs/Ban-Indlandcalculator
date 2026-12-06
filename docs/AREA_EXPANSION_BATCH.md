# Area Expansion Batch — 2026-12-05

**Branch:** `feat/area-expansion-circular-trapezoid-aggregator`  
**Dependency:** PR #32 (`feat/full-implementation-batch-2026-12-05`)  
**Current status (2026-12-06):** PR #33 merged and deployed after PR #32. Exact-head Core CI [47609836304](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47609836304) and Lighthouse comparison [47609836257](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47609836257) passed; the Lighthouse artifact contained 48 JSON + 48 HTML reports. The later PR #47 Pages release verification [47624183565](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183565) also passed, with 32 routes, 5 assets and 32 sitemap URLs confirmed in the job log.

## CALC-014 — Circle Area

- Input: radius in metres, strictly positive and finite.
- Formula: (A=\pi r^2).
- Example: radius 7 m gives approximately 153.938040026 m².
- Assumption: the parcel is circular or intentionally approximated as a circle. This is not an accurate model for a non-circular boundary.
- Rejects blank, zero, negative, non-finite and unrepresentable results.

## CALC-015 — Trapezoid Area

- Inputs: two parallel side lengths and the perpendicular separation (height), all in metres.
- Formula: (A=\frac{(a+b)h}{2}).
- Example: parallel sides 10 m and 6 m, perpendicular height 4 m, area 32 m².
- Height is the perpendicular distance between the parallel sides, not a sloping side.
- Rejects blank, zero, negative, non-finite and unrepresentable results.

## CALC-016 — Multiple Plot Area Aggregator

- Inputs: 2–5 separate plot areas in m².
- Formula: (A_{total}=\sum_{i=1}^{n} A_i), where (2\le n\le5).
- Example: 100 + 250 + 50 = 400 m².
- Uses compensated summation to preserve small values alongside larger areas.
- Adds the values supplied by the user only. It does not detect or subtract overlaps, prove that plots are adjacent, convert mixed units, or verify surveyed/legal boundaries.

## Shared implementation and acceptance

- Uses the existing shared calculation module; no duplicate geometry engine or route registry.
- No regional Katha/Bigha/Decimal factors are introduced.
- Six Bengali/English dedicated routes are registered; sitemap target increases from 26 to 32.
- Required gates: calculation invariants, 13 calculator flows × 2 languages, unique SEO metadata, canonical/hreflang build, exact sitemap inventory, and Chromium/Firefox/WebKit browser regression.
- Manual device and assistive-technology acceptance remains a separate human evidence gate.


## Exact-head automated and Lighthouse evidence — 2026-12-05

- Candidate commit: `00df34fcaa8299885d5e053e059153f69379e709`.
- Core CI Run [#47540144343](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47540144343): Chromium, Firefox and WebKit each passed `npm test` and `npm run build`.
- Same-runner Lighthouse comparison Run [#47540144356](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47540144356) completed successfully. Baseline: PR #32 head `8760b6d30b0e260f8cdb58bedf2808560b214634`; candidate: this PR head. Artifact: `lighthouse-pr-baseline-candidate` (ID `15941465689`).
- Candidate LCP/TBT/CLS (ms / ms / score): homepage desktop 444 / 0 / 0; homepage mobile 1955 / 0 / 0; area-converter desktop 403 / 0 / 0; area-converter mobile 1803 / 27 / 0; plot-perimeter desktop 404 / 0 / 0; plot-perimeter mobile 1655 / 0 / 0; polygon-area desktop 444 / 0 / 0; polygon-area mobile 1952 / 32 / 0.
- Same-runner baseline-to-candidate mobile LCP changes: homepage -121 ms; area converter +149 ms; plot perimeter +1 ms; polygon area +147 ms. Desktop route changes were small (area converter -41 ms, homepage -3 ms, plot perimeter +1 ms, polygon area -40 ms).
- The LCP element remains the Bengali hero H1 on the two mobile routes with the higher candidate LCP. Candidate TBT is 27–32 ms, script evaluation about 31–32 ms, and CLS is zero. This does not establish a material JavaScript execution regression; the LCP phase breakdown points to render delay, and one Lighthouse sample is insufficient to distinguish repeatable regression from run variance.
- Candidate `src/app.js` payload in the uncompressed local preview is 78.6 KB versus 66.7 KB baseline (+17.8%); `src/calculations.js` is 18.3 KB versus 16.8 KB (+8.7%). The shared CSS is about 15.7 KB in both builds and is render-blocking in both. These are investigation signals, not proof of a production regression.
- **Disposition:** automated browser/build and Lighthouse workflows PASS; no code change is justified solely by this single noisy LCP comparison. Repeat the same-profile Lighthouse comparison before declaring mobile LCP regression-free. Manual Android/iPhone, keyboard-only, NVDA and VoiceOver gates remain NOT VERIFIED.


## Exact-head rerun and regional-unit evidence audit — 2026-12-05

- Application-code head: `469129cf1493f81c5f2f6c5605d33256111b82f4`.
- Core CI Run [#47540692116](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47540692116): Chromium, Firefox and WebKit browser regression and production build all PASS.
- Lighthouse comparison Run [#47540692067](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47540692067): PASS; artifact `lighthouse-pr-baseline-candidate`, ID `15941805468`, 16 reports (four routes × two viewports × baseline/candidate).
- Candidate metrics (LCP/TBT/CLS): homepage desktop 485/0/0; homepage mobile 1955/0/0; Area Converter desktop 404/0/0; Area Converter mobile 1655/0/0; Plot Perimeter desktop 445/0/0; Plot Perimeter mobile 1654/0/0; Polygon Area desktop 483/0/0; Polygon Area mobile 1953/14/0. Performance scores were 0.98–1.00.
- Same-runner mobile LCP candidate minus baseline: homepage +150 ms; Area Converter -1 ms; Plot Perimeter -2 ms; Polygon Area +151 ms. Desktop changes were +38 ms homepage, -1 ms Area Converter, +40 ms Plot Perimeter and +39 ms Polygon Area. These single-run lab comparisons are noisy; candidate CLS is zero in all eight reports and TBT is 0–14 ms. The two elevated mobile LCP routes remain a monitoring item; no speculative app.js/CSS refactor is justified from these measurements alone.
- A separate research audit was added as `docs/REGIONAL_UNIT_EVIDENCE_AUDIT_2026-12-05.md`. It records government-source discrepancies for Bangladesh Decimal/Katha/Bigha/Kani, West Bengal Katha/Bigha/Chhatak and Assam-specific units. No regional factors were enabled or changed in application code.
- Documentation-only commit: `dc04ee8ed5a6b708c0543608f61c843ae395bd43`. Application code is unchanged from the exact-head QA candidate above; no workflow was triggered for the documentation-only change.
- Manual Android/iPhone, physical keyboard, NVDA, VoiceOver, production post-deployment and regional profile approval remain NOT VERIFIED. This PR is still Draft and remains dependent on PR #32.


## Regional area-unit profile integration — 2026-12-05

- Added a source-backed, opt-in Assam, India profile to the existing Area Converter.
- Factors follow the Government of India's API Setu Annexure Tables 1.2–1.3: 1 Lessa = 144 sq ft; 1 Assam Katha = 5 Lessa = 720 sq ft; 1 Assam Bigha = 4 Katha = 2,880 sq ft.
- International units remain available in both profiles; the Assam profile is explicitly scoped and labelled “Assam, India only”.
- The selected profile is preserved when the converter is rerendered and is restored before saved from/to units are applied.
- Calculation and browser tests cover factor relationships, opt-in switching, source attribution, geographic scope and workspace restoration.
- Bangladesh and West Bengal local factors remain disabled because the evidence audit identified unresolved source discrepancies.
- Implementation is on PR #33 only. Exact-head CI and Lighthouse are pending; this is not a QA PASS, merge or deployment checkpoint.


## Regional profile exact-head QA and mobile performance investigation — 2026-12-05

- Application-code head: `0c7c2ed03bab2bfe94b7cd3b3a3422c024aff042` (Assam regional profile integration).
- Core CI Run [#47542381168](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47542381168): Chromium, Firefox and WebKit browser regression jobs all completed successfully. Each job includes the test/build gates defined by the workflow.
- Same-runner Lighthouse comparison Run [#47542381148](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47542381148): PASS; artifact `lighthouse-pr-baseline-candidate` (ID `15941614412`), 16 reports (four routes × two viewports × baseline/candidate).
- Candidate LCP/TBT/CLS (ms / ms / score): homepage desktop 489/0/0; homepage mobile 2112/26/0; area-converter desktop 446/0/0; area-converter mobile 1954/50/0; plot-perimeter desktop 406/0/0; plot-perimeter mobile 1954/37/0; polygon-area desktop 483/0/0; polygon-area mobile 2105/50/0. Candidate performance scores: 0.97–1.00.
- Same-runner mobile LCP candidate minus baseline: homepage +143 ms; area converter +150 ms; plot perimeter +150 ms; polygon area +151 ms. Mobile TBT increased by 0–50 ms; candidate CLS is zero on all eight reports. Desktop LCP changes range from -39 ms to +79 ms, with zero TBT and zero CLS.
- LCP phase breakdown attributes the mobile difference primarily to render delay (+140–151 ms), not TTFB (about 451–454 ms on both baseline and candidate). The LCP element is the Bengali hero H1. Candidate reports show `styles.css` as render-blocking and `src/app.js` with one or more ~87–101 ms long tasks; unused-JavaScript estimates are about 21–23 KB. These are diagnostic signals from a local static preview, not proof of a field regression.
- Source-size comparison: `src/app.js` grew from 53,824 to 65,704 characters (+11,880; about +22.1%) from PR #32 to this PR head; `styles.css` changed by only 51 characters. The added application code includes the three area calculators and regional profile UI/logic. This supports investigating initial JS execution and lazy-loading opportunities, but does not establish that the added code alone caused the LCP shift.
- **Disposition:** browser/build and Lighthouse workflows PASS. CLS remains zero in candidate reports. The +143–151 ms mobile LCP delta is consistent across four routes in this run and resembles the earlier comparison, so it remains an explicit performance follow-up. Do not make a speculative CSS/JS patch from one lab sample; next performance batch should run repeated same-profile samples and evaluate a minimal deferred/lazy-loaded non-critical calculator module against exact-head browser and Lighthouse gates. No calculation logic should change.
- Manual Android/iPhone, physical keyboard, NVDA, VoiceOver and public post-deployment checks remain NOT VERIFIED. This PR is still Draft, stacked on PR #32, and not deployed.


## Repeated performance-gate follow-up — Lighthouse run 47543471260

- Documentation/evidence commit under review: `02ec219232cf3f38c72c26567330a1b6c5eec27b`.
- Core CI run [#47543471285](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47543471285): completed successfully; Chromium, Firefox and WebKit browser regression jobs all PASS.
- Lighthouse comparison run [#47543471260](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47543471260): completed successfully. Artifact `lighthouse-pr-baseline-candidate`, ID `15942995761`, contains 32 JSON/HTML reports (four routes × two viewports × baseline/candidate).
- Candidate LCP/TBT/CLS (ms / ms / unitless): homepage desktop 492/0/0; homepage mobile 2113/0/0; area converter desktop 445/0/0; area converter mobile 1655/0/0; plot perimeter desktop 446/0/0; plot perimeter mobile 1953/0/0; polygon area desktop 484/0/0; polygon area mobile 2105/56/0. Performance scores are 0.97–1.00.
- Same-run baseline-to-candidate deltas (candidate minus baseline): mobile homepage +196 ms, Area Converter -148 ms, Plot Perimeter +149 ms, Polygon Area +151 ms. Mobile TBT deltas: homepage 0 ms, Area Converter -38 ms, Plot Perimeter 0 ms, Polygon Area +56 ms. Desktop LCP deltas: homepage +45 ms, Area Converter +2 ms, Plot Perimeter +39 ms, Polygon Area -2 ms. Candidate CLS is zero for every route/viewport.
- The repeated route-level signal is mixed rather than a uniform sitewide regression: Area Converter improved, while homepage, Plot Perimeter and Polygon Area were slower in this run. Mobile long-task samples show main-thread tasks around 84–106 ms on route loads; Polygon Area includes a 106 ms task attributed to `src/app.js`. These are single Lighthouse lab samples and should be interpreted as diagnostics, not field-user measurements.
- **Decision:** retain the current implementation. No evidence justifies a broad `app.js` rewrite or CSS change. The next safe optimization experiment should be a separately testable lazy-loaded non-critical tool UI module, with baseline/candidate measurements repeated on the same runner and full route-switch/workspace-restore regression coverage. Keep calculation functions and numerical logic unchanged. Manual device/AT validation and live deployment remain NOT RUN.

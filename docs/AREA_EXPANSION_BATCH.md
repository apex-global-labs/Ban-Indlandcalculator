# Area Expansion Batch — 2026-12-05

**Branch:** `feat/area-expansion-circular-trapezoid-aggregator`  
**Dependency:** PR #32 (`feat/full-implementation-batch-2026-12-05`)  
**Status:** Implementation committed; automated acceptance pending. This branch is stacked on PR #32 and is not released.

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

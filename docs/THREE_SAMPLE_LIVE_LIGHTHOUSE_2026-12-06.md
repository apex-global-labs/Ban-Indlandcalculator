# Three-sample live Lighthouse verification — 2026-12-06

**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Measured deployed commit:** `02d6c4dcac2a91bc1956a89ab0ebc99162525016`  
**Deployment workflow:** [47616585362](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616585362)  
**32-route live smoke:** PASS in deployment workflow  
**Three-sample Lighthouse workflow:** [47616833161](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161) — success on the exact deployed SHA above  
**Artifact:** `lighthouse-three-sample-mobile-desktop-reports`, ID `15973688631`  
**Artifact SHA-256:** `5e67359269828d305fd363264149448abcca99ae7bc5b03076df3a4cfbe9fc61`  
**Artifact contents:** 24 JSON + 24 HTML reports (48 files total), four routes × two viewports × three samples.

This is a production-hosted Lighthouse lab audit. It is not field Core Web Vitals, CrUX data, a Google ranking/indexing result, or a substitute for physical-device testing.

## 1. Release and artifact verification

- Core CI on the merged release commit passed Chromium, Firefox and WebKit in workflow [47616585198](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616585198).
- GitHub Pages deployment, three-browser release verification and the live smoke test passed in [47616585362](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616585362).
- The live smoke test verified all 32 allowlisted indexable routes and required assets.
- The downstream Lighthouse workflow completed successfully on exact deployed SHA `02d6c4d...`.
- The downloaded ZIP contains exactly 24 `.report.json` and 24 `.report.html` files. The locally calculated SHA-256 matches GitHub's artifact digest.

## 2. Three-sample medians

Values below are medians of three samples for each route and viewport. Times are milliseconds.

| Route | Viewport | Performance median | Accessibility | Best Practices | SEO | LCP median | TBT median | CLS median |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage | Mobile | 100 | 100 | 100 | 100 | 1,526.6 | 0 | 0 |
| Homepage | Desktop | 100 | 100 | 100 | 100 | 281.9 | 0 | 0 |
| Area Converter | Mobile | 100 | 100 | 100 | 100 | 1,529.5 | 0 | 0 |
| Area Converter | Desktop | 100 | 100 | 100 | 100 | 257.3 | 0 | 0 |
| Polygon Area | Mobile | 100 | 100 | 100 | 100 | 1,527.6 | 0 | 0 |
| Polygon Area | Desktop | 100 | 100 | 100 | 100 | 244.4 | 0 | 0 |
| Plot Perimeter | Mobile | 100 | 100 | 100 | 100 | 1,532.3 | 0 | 0 |
| Plot Perimeter | Desktop | 100 | 100 | 100 | 100 | 242.9 | 0 | 0 |

All 24 individual reports—not only their medians—have Accessibility 100, Best Practices 100 and SEO 100. All 24 have CLS 0, color-contrast audit PASS and console-error audit PASS. All 24 have TBT 0 ms.

The mobile Homepage first sample was noisier: Performance 96 and LCP 2,303.3 ms, while samples two and three had Performance 100 and LCP 1,526.6 / 1,526.3 ms. Its three-sample median is Performance 100 and LCP 1,526.6 ms. Mobile Plot Perimeter Performance samples were 100, 99 and 100; the median is 100. Preserve this sample variability when interpreting the medians.

## 3. Mobile target comparison against the recorded baseline

Baseline source: the three-sample baseline reports contained in PR #35 Lighthouse artifact `15972241733` (48 JSON + 48 HTML; SHA-256 `d7175c78f660ed60073a6866fc9bbad2d5496edf831ee39df90f45e0772bc669`). The baseline values below are the median of its three baseline samples. Delta = current median − baseline median.

| Target | Baseline median | Current median | Delta | Result |
|---|---:|---:|---:|---|
| Mobile Homepage TBT | 0 ms | 0 ms | 0 ms | Unchanged; no blocking-time regression |
| Mobile Plot Perimeter LCP | 1,654.0 ms | 1,532.3 ms | −121.7 ms | Lower in current lab sample |

For context, mobile Homepage LCP baseline median was 1,955.1 ms and current median is 1,526.6 ms (−428.5 ms). CLS remained 0 for both target route/viewport pairs. These are lab measurements from separate audit runs; differences are directional evidence, not statistical confidence intervals or proof of field-user improvement.

## 4. Acceptance interpretation and limitations

- The requested 24 JSON + 24 HTML artifact collection is complete and integrity-checked.
- The requested mobile Homepage TBT and Plot Perimeter LCP medians have been compared with the recorded three-sample baseline.
- Accessibility, Best Practices, SEO, color contrast, console-error and CLS checks passed across all 24 reports.
- The audit covers four representative routes only, not every one of the 32 live routes.
- Lighthouse scores and timings are lab data; they do not establish field Core Web Vitals, search indexing, ranking, or actual device performance.
- Physical Android/iPhone, hardware keyboard, NVDA and VoiceOver results are separately recorded as user-reported verified acceptance in `docs/USER_REPORTED_MANUAL_ACCEPTANCE_2026-12-06.md`; they were not independently observed by this automated audit.
- No calculator formulas, regional conversion factors, route registry, or runtime application code were changed for this audit.

## 5. Next gate

Keep the current production release. No performance patch is justified by these results. Retain the three-sample workflow as the repeatable post-deploy lab check, and use field/user measurements separately when available.

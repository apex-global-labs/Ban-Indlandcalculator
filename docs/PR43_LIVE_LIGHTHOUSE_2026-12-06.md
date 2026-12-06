# PR #43 Live Three-Sample Lighthouse Audit — 2026-12-06

**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Deployed main SHA:** `721b726bd544e45ce1c0dd3cd769c25f2144ece6`  
**Deployment workflow:** [47621129823](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621129823)  
**Lighthouse workflow:** [47621369968](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621369968) — success  
**Artifact:** `lighthouse-three-sample-mobile-desktop-reports`, ID `15975703041`  
**Artifact SHA-256:** `2a246ab89b136292d7910281a22c6e39bf948ce4ff8e4646d4e93a161f004343`  
**Artifact contents:** 24 JSON + 24 HTML reports (three samples × four routes × two viewports); downloaded archive hash matches GitHub's artifact digest.

## 1. Median results

All values are medians of three Lighthouse runs per route and viewport. LCP is milliseconds.

| Route | Viewport | Performance | Accessibility | Best Practices | SEO | LCP ms | TBT ms | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage | Mobile | 100 | 100 | 100 | 100 | 1,531.9 | 0 | 0 |
| Homepage | Desktop | 100 | 100 | 100 | 100 | 284.6 | 0 | 0 |
| Area Converter | Mobile | 100 | 100 | 100 | 100 | 1,528.7 | 0 | 0 |
| Area Converter | Desktop | 100 | 100 | 100 | 100 | 259.3 | 0 | 0 |
| Polygon Area | Mobile | 100 | 100 | 100 | 100 | 1,531.1 | 0 | 0 |
| Polygon Area | Desktop | 100 | 100 | 100 | 100 | 281.0 | 0 | 0 |
| Plot Perimeter | Mobile | 100 | 100 | 100 | 100 | 1,528.6 | 0 | 0 |
| Plot Perimeter | Desktop | 100 | 100 | 100 | 100 | 301.0 | 0 | 0 |

All 24 reports returned Accessibility 100, Best Practices 100 and SEO 100. The color-contrast audit and browser-console error audit scored 1 (pass) in all 24 reports. TBT and CLS were zero in every sample except one homepage-mobile sample, where TBT was 158.5 ms; the other two samples were 0 ms, so the three-sample median remains 0 ms.

## 2. Comparison with prior PR #39 live audit

Prior three-sample medians are from workflow [47616833161](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161), artifact 15973688631. Delta is current PR #43 median minus prior PR #39 median.

| Route | Viewport | Prior LCP ms | Current LCP ms | Delta ms |
|---|---|---:|---:|---:|
| Homepage | Mobile | 1,526.6 | 1,531.9 | +5.3 |
| Homepage | Desktop | 281.9 | 284.6 | +2.7 |
| Area Converter | Mobile | 1,529.5 | 1,528.7 | −0.8 |
| Area Converter | Desktop | 257.3 | 259.3 | +2.0 |
| Polygon Area | Mobile | 1,527.6 | 1,531.1 | +3.5 |
| Polygon Area | Desktop | 244.4 | 281.0 | +36.6 |
| Plot Perimeter | Mobile | 1,532.3 | 1,528.6 | −3.7 |
| Plot Perimeter | Desktop | 242.9 | 301.0 | +58.1 |

TBT and CLS medians remain 0 for all eight route/viewport pairs. All Performance medians are 100. The observed desktop LCP increases are small absolute lab differences and do not coincide with TBT/CLS or score regressions; no code change is justified by this run alone.

## 3. Scope and limitations

- Four representative routes only: homepage, Area Converter, Polygon Area and Plot Perimeter. This is not a 32-route Lighthouse audit.
- Three samples per route/viewport; lab measurements, not CrUX/field Core Web Vitals.
- These scores do not prove Google Search indexing, rankings, or real-user experience for every device/network.
- No calculator source or formulas changed in PR #43.

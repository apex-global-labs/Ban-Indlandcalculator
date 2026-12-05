# Lighthouse Performance Baseline — 2026-12-05

**Baseline commit:** `7ddde0f6106b27b1ab6d34392205b9506673f8e1`  
**Workflow:** [Lighthouse audit Run #47512142756](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47512142756)  
**Artifact:** `lighthouse-mobile-desktop-reports` (16 HTML/JSON reports; artifact ID `15928728893`)  
**Environment:** Lighthouse lab runs against the deployed GitHub Pages site. These values are a recorded lab baseline, not field/Core Web Vitals data from real users.

## 1. Route-level results

| Route | Device | Performance | Accessibility | Best Practices | SEO | LCP (ms) | TBT (ms) | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Homepage | Mobile | 88 | 96 | 96 | 100 | 3,082.9 | 0 | 0.0544 |
| Area Converter | Mobile | 88 | 96 | 96 | 100 | 3,069.6 | 0 | 0.0472 |
| Polygon Area | Mobile | 84 | 96 | 96 | 100 | 3,078.9 | 0 | 0.1190 |
| Plot Perimeter | Mobile | 87 | 96 | 96 | 100 | 2,354.1 | 0 | 0.1803 |
| Homepage | Desktop | 99 | 96 | 96 | 100 | 833.5 | 0 | 0.0363 |
| Area Converter | Desktop | 98 | 96 | 96 | 100 | 851.6 | 0 | 0.0145 |
| Polygon Area | Desktop | 98 | 96 | 96 | 100 | 869.7 | 0 | 0.0341 |
| Plot Perimeter | Desktop | 89 | 96 | 96 | 100 | 827.2 | 0 | 0.1938 |

This is a four-route sample, not a full 20-route performance audit. Each value is the reported run result; Lighthouse scores and timings can vary between lab runs.

## 2. Evidence-based findings

### Mobile LCP

- Mobile LCP ranges from **2,354 to 3,083 ms** in this sample.
- The LCP element on the inspected pages is the hero heading: `main#main-content > section.hero > div.hero-copy > h1`.
- The LCP phase breakdown attributes approximately **75–81%** of LCP to render delay; TTFB is approximately 600–614 ms on homepage/converter/polygon and approximately 600 ms on plot perimeter.
- Lighthouse flags the Google Fonts CSS request as render-blocking. Its estimated wasted time is approximately 786–792 ms on the homepage/converter/polygon mobile reports and 787 ms on plot perimeter mobile.
- The app module and calculation module are small in transfer terms (about 11 KB and 5 KB respectively in the converter sample). TBT is 0 ms in all eight reports; the reports do not establish JavaScript long tasks as the primary bottleneck.

### Cumulative layout shift

- Mobile CLS is highest on Plot Perimeter (**0.1803**) and Polygon Area (**0.1190**) in this sample.
- Desktop Plot Perimeter CLS is **0.1938**, also the highest desktop value.
- These values require a separate layout-shift source investigation. The current report does not establish that fonts alone cause the route-specific shifts; do not attribute them without a trace/element-level finding.

### Desktop

- Desktop LCP is consistently below 900 ms in the sample.
- Desktop Plot Perimeter performance score is 89 and CLS is 0.1938; it deserves priority alongside the mobile LCP work.

## 3. Prioritized remediation batch

1. **Render-blocking font stylesheet:** test a non-blocking loading strategy for the existing Google Fonts stylesheet while preserving the current Bengali/English font stack, readable fallback, and no-JavaScript behavior. Compare visual rendering and layout shift; do not remove Bengali typography without review.
2. **CLS investigation:** collect layout-shift element/source details for Polygon Area and Plot Perimeter at mobile and desktop widths. Fix only the measured cause (for example, late-inserted content or dimensions changing after load); do not guess at a CSS change.
3. **Initial app execution:** keep the existing native ES module behavior unless a trace demonstrates a real blocking task. TBT is 0 ms and the report does not currently justify a rewrite or splitting the 43 KB source module.
4. **Repeat exact comparison:** rerun the same four routes, device profiles, Lighthouse settings and workflow on the patched deployed commit. Compare LCP/TBT/CLS and scores to this baseline. A single improved lab run is not sufficient to claim a stable field improvement.

## 4. Acceptance criteria for the follow-up patch

- No regression to calculator output, all 14 bilingual calculator routes, or the 20-URL release inventory.
- Chromium, Firefox and WebKit tests and production builds pass on the exact patch head.
- Font loading remains usable with JavaScript disabled and when Google Fonts is unavailable; Bengali and English typography remains legible.
- Mobile LCP improves against the baseline on the same four routes; report exact before/after values and run conditions.
- Polygon/Plot Perimeter CLS is reduced against the baseline, with the actual shift source and fix documented.
- TBT remains at or near the current 0 ms baseline; no new long tasks.
- No WCAG, field Core Web Vitals or universal performance claim based solely on Lighthouse lab data.

## 5. Scope and limitations

- This report records a baseline only; it does not mark QA-009 as remediation PASS.
- Lighthouse Accessibility 96 is a lab audit score, not a complete accessibility acceptance or WCAG conformance statement.
- Search Console, CrUX/field data, physical-device performance, and manual screen-reader testing are outside this artifact.
- Artifact expires according to GitHub Actions retention; preserve this committed summary as the durable baseline record.

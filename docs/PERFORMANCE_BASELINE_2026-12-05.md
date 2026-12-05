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
- The report JSON layout-shifts and cls-culprits-insight details identify late Hind Siliguri web-font loads as the direct cause for the sampled Area Converter, Polygon Area and Plot Perimeter shifts. The shifted elements are the tool navigation (nav#tool-tabs) on mobile and the calculator panel on desktop Plot Perimeter.
- Element-level scores: Area Converter mobile navigation 0.02727 + 0.01991; Polygon Area mobile navigation 0.06929 + 0.02766 + 0.02204; Plot Perimeter mobile navigation 0.10387 + 0.04445 + 0.03065 plus a 0.00129 label shift; Plot Perimeter desktop calculator panel 0.17086 + 0.01352 + 0.00947. The homepage mobile report also shows a 0.04763 navigation shift without a recorded cause and a 0.00672 hero-heading shift attributed to web-font loading.
- This is sufficient evidence to prioritize font-display and non-blocking font CSS as the minimal fix. It does not prove every layout shift on every route is font-related; post-patch traces must verify the outcome.

### Desktop

- Desktop LCP is consistently below 900 ms in the sample.
- Desktop Plot Perimeter performance score is 89 and CLS is 0.1938; it deserves priority alongside the mobile LCP work.

## 3. Prioritized remediation batch

1. **Render-blocking font stylesheet (implemented in Draft PR #32):** preload the existing Google Fonts stylesheet asynchronously, use ` + "`display=optional`" + `, and retain a `<noscript>` stylesheet fallback. This is designed to prevent late font swaps from moving the navigation and calculator panel while preserving the existing Bengali/English font stack and readable system fallback. Exact-head CI and post-deployment Lighthouse comparison remain pending.
2. **CLS investigation:** collect layout-shift element/source details for Polygon Area and Plot Perimeter at mobile and desktop widths. Fix only the measured cause (for example, late-inserted content or dimensions changing after load); do not guess at a CSS change.
3. **Initial app execution:** keep the existing native ES module behavior unless a trace demonstrates a real blocking task. TBT is 0 ms and the report does not currently justify a rewrite or splitting the 43 KB source module.
4. **Repeat exact comparison:** rerun the same four routes, device profiles, Lighthouse settings and workflow on the patched deployed commit. Compare LCP/TBT/CLS and scores to this baseline. A single improved lab run is not sufficient to claim a stable field improvement.

## 4. Acceptance criteria for the follow-up patch

- No regression to calculator output, all 20 bilingual calculator routes, or the 26-URL release inventory.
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


## 6. CLS root-cause evidence and Draft remediation — 2026-12-05

- The baseline JSON's layout-shifts and cls-culprits-insight audits attribute the dominant Area Converter, Polygon Area and Plot Perimeter shifts to the Hind Siliguri web font loading after initial layout.
- The tool navigation is the shifted element on mobile; the calculator panel is the shifted element on desktop Plot Perimeter. Exact element-level scores are recorded in section 2.
- Draft PR #32 applies the asynchronous optional Hind Siliguri stylesheet only at mobile widths (max-width: 700px), with a <noscript> fallback. JavaScript-enabled desktop layouts use the system sans-serif fallback to avoid the measured late web-font swaps. It deliberately leaves src/app.js and calculation modules unsplit because the baseline reports TBT 0 ms.
- This is a testable remediation hypothesis, not a measured improvement. Re-run the same Lighthouse routes and device profiles on the deployed accepted commit; compare LCP/TBT/CLS and inspect the new layout-shift culprit details before marking QA-009 PASS.


## 7. Same-runner Draft comparison — first candidate, 2026-12-05

Workflow: [PR Lighthouse comparison #47517427782](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47517427782), candidate head `05a203fef1f1eb11e54ad4915364850d1149c72f`. Baseline and candidate were built and measured on the same runner with matching route/device profiles.

| Route | Device | Performance | LCP ms | TBT ms | CLS |
|---|---|---:|---:|---:|---:|
| Homepage | Mobile | 97 → 96 | 1,589 → 1,653 | 2 → 0 | 0.089 → 0.109 |
| Homepage | Desktop | 99 → 97 | 763 → 487 | 0 → 0 | 0.036 → 0.105 |
| Area Converter | Mobile | 95 → 99 | 2,152 → 1,653 | 0 → 0 | 0.088 → 0.044 |
| Area Converter | Desktop | 95 → 98 | 776 → 445 | 0 → 0 | 0.127 → 0.099 |
| Polygon Area | Mobile | 94 → 99 | 1,655 → 1,656 | 0 → 0 | 0.137 → 0.044 |
| Polygon Area | Desktop | 90 → 100 | 773 → 450 | 0 → 0 | 0.187 → 0.000 |
| Plot Perimeter | Mobile | 92 → 99 | 2,157 → 1,654 | 0 → 0 | 0.127 → 0.044 |
| Plot Perimeter | Desktop | 95 → 100 | 766 → 444 | 0 → 0 | 0.125 → 0.000 |

Interpretation:
- The font-loading patch substantially reduced CLS on Area Converter, Polygon Area and Plot Perimeter, and improved LCP on most sampled pages.
- Homepage CLS regressed on both device profiles. The candidate trace attributes the mobile shift to a web-font load affecting the tool navigation; the desktop shift affects the calculator panel.
- Therefore the first candidate comparison is **not an overall performance PASS**.
- Draft commit `50f91c4` adds fixed grid row geometry for the ten calculator tabs, removes the obsolete last-tab full-width mobile row, and reserves tab heights. The subsequent mobile-only font media policy prevents the external font from loading on desktop, where system fonts are used instead.
- A new exact-head same-runner Lighthouse comparison is required after that CSS adjustment. Do not claim a measured homepage CLS improvement until that artifact is inspected.


## 8. Desktop font policy adjustment — Draft follow-up

- The fixed-tab same-runner comparison still showed desktop CLS regressions on the calculator panel (notably Polygon Area 0.327) while mobile CLS was 0.000–0.044 and LCP improved strongly.
- The polygon desktop trace explicitly attributed its layout shift to web-font loads. To avoid desktop font swaps entirely, the latest Draft HTML applies the optional Hind Siliguri preload only when the viewport is at most 700 CSS pixels; desktop uses the existing system-ui/sans-serif fallback. The no-JavaScript stylesheet fallback remains present.
- This is a deliberate typography/performance trade-off. Verify Bengali glyph rendering on real Windows/macOS desktops and rerun the same-runner Lighthouse comparison on the latest head before accepting the change.

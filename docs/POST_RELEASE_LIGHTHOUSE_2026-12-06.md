# Post-release Lighthouse audit — 2026-12-06

**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Measured main commit:** `92530ed70516c7ba0db7313242abafbb6a02e7bc`  
**Workflow:** [Lighthouse audit run 47610854595](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610854595)  
**Artifact:** `lighthouse-mobile-desktop-reports`, artifact ID `15970259687` (8 JSON + 8 HTML reports; SHA-256 `45037f487a29cfb526c4eec8178a0b77e9b4b66a678d51175718c12a273fea19`).

This is a Lighthouse lab audit, not field Core Web Vitals or physical-device measurement.

## 1. Current results

| Route | Viewport | Performance | Accessibility | Best practices | SEO | LCP ms | TBT ms | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage | Mobile | 99 | 96 | 96 | 100 | 1,680 | 0 | 0 |
| Area Converter | Mobile | 100 | 96 | 96 | 100 | 1,015 | 0 | 0 |
| Polygon Area | Mobile | 99 | 96 | 96 | 100 | 1,675 | 0 | 0 |
| Plot Perimeter | Mobile | 99 | 96 | 96 | 100 | 1,678 | 0 | 0 |
| Homepage | Desktop | 100 | 96 | 96 | 100 | 321 | 0 | 0 |
| Area Converter | Desktop | 100 | 96 | 96 | 100 | 323 | 0 | 0 |
| Polygon Area | Desktop | 100 | 96 | 96 | 100 | 246 | 0 | 0 |
| Plot Perimeter | Desktop | 100 | 96 | 96 | 100 | 282 | 0 | 0 |

All eight reports have TBT 0 ms and CLS 0. SEO score is 100 in all eight reports. Performance scores are 99–100.

## 2. Comparison with the 2026-12-05 baseline

Baseline source: `docs/PERFORMANCE_BASELINE_2026-12-05.md`, commit `7ddde0f6106b27b1ab6d34392205b9506673f8e1`. Values below are current minus baseline; negative LCP/CLS is an improvement.

| Route | Viewport | Baseline LCP ms | Current LCP ms | LCP delta ms | Baseline CLS | Current CLS |
|---|---|---:|---:|---:|---:|---:|
| Homepage | Mobile | 3,082.9 | 1,680.0 | -1,402.9 | 0.0544 | 0 |
| Area Converter | Mobile | 3,069.6 | 1,014.9 | -2,054.7 | 0.0472 | 0 |
| Polygon Area | Mobile | 3,078.9 | 1,675.0 | -1,403.9 | 0.1190 | 0 |
| Plot Perimeter | Mobile | 2,354.1 | 1,678.0 | -676.1 | 0.1803 | 0 |
| Homepage | Desktop | 833.5 | 320.7 | -512.8 | 0.0363 | 0 |
| Area Converter | Desktop | 851.6 | 322.9 | -528.7 | 0.0145 | 0 |
| Polygon Area | Desktop | 869.7 | 246.1 | -623.6 | 0.0341 | 0 |
| Plot Perimeter | Desktop | 827.2 | 282.0 | -545.2 | 0.1938 | 0 |

TBT remains 0 ms for every sampled route/viewport. These are single-run lab comparisons, so treat them as strong directional evidence, not proof of field-user gains or statistical stability. Route/device profiles and Lighthouse version/settings should be kept consistent in future comparisons.

## 3. Actionable findings — accessibility and console

The Accessibility score is 96, not a clean audit. The report JSONs expose recurring issues across all sampled routes:

1. **Footer link contrast:** Lighthouse reports browser-default blue links (`#0000ee`) on the dark green footer (`#102e23`), contrast 1.55:1, below 4.5:1. This appears to be a missing/overridden footer-link style or a selector not applying to the rendered footer. Fix with a scoped footer anchor color and explicit hover/focus states; verify both themes and all page types.
2. **Accessible-name visible-label mismatch:** the header brand link uses an `aria-label` that does not include the visible brand text, and the language toggle has `aria-label="Switch language"` while its visible label is “English”. Adjust accessible names so they include the visible words, preserving the intended purpose and dynamic language state.
3. **Workspace eyebrow contrast:** homepage Lighthouse flags `#c59b48` on white at 2.57:1 for the small “LOCAL • PRIVATE” eyebrow. Use a darker token or a suitable background so the text meets 4.5:1.
4. **Missing favicon request:** all route reports log a 404 for `https://apex-global-labs.github.io/favicon.ico`. The project is hosted under `/Ban-Indlandcalculator/`; the browser's root-relative default favicon request escapes the project path. Add an explicit project-base favicon link or provide the expected asset at the correct project path and verify the request returns 200.

The first three items are actual Lighthouse accessibility findings; the favicon is a console/network hygiene finding. This report does not claim WCAG conformance.

## 4. Non-blocking performance diagnostics

Lighthouse also flags modest cache lifetime opportunities, approximately 2 KiB unminified JavaScript, and render-blocking/network dependency insights. Since TBT is 0 ms and LCP/CLS improved substantially, do not introduce a bundler, module rewrite, or risky performance refactor based only on these diagnostics. Review immutable caching only for versioned assets and retain safe update behavior for HTML/service-worker files.

## 5. Recommended next implementation batch

Create a small, separate accessibility/console-fix PR (keep this report/documentation PR isolated):
- Inspect footer CSS cascade and apply an explicit accessible link palette, including focus-visible and visited states.
- Correct the brand and language-toggle accessible names to contain their visible text.
- Correct the workspace eyebrow contrast without changing the overall palette unnecessarily.
- Fix favicon URL resolution for the GitHub Pages project subpath.
- Add regression assertions for computed footer-link contrast, header accessible names, and successful favicon response.
- Run the complete Chromium/Firefox/WebKit suite, build, deployed smoke and Lighthouse on the exact new head.

Do not change calculation formulas or regional conversion factors in this batch.

## 6. Scope limits

- Only four representative routes were measured; this is not a 13-calculator full-site Lighthouse sweep.
- Lab results do not establish CrUX/field Core Web Vitals, search ranking, Google indexing, or physical-device performance.
- The Lighthouse accessibility score is not a full WCAG audit.
- Physical Android/iPhone, hardware keyboard, NVDA and VoiceOver acceptance remains a separate manual gate.


## 7. Three-sample live release audit — PR #39 — 2026-12-06

**Measured production application commit:** `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d` (PR #35). PR #39 changed only Lighthouse/deployment workflow automation; it did not change application code. The audit workflow was triggered after the successful deployment workflow on main commit `02d6c4dcac2a91bc1956a89ab0ebc99162525016`.

- **Workflow:** [run 47616833161](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161), conclusion success; exact head `02d6c4dcac2a91bc1956a89ab0ebc99162525016`.
- **Artifact:** `lighthouse-three-sample-mobile-desktop-reports`, ID `15973688631`; 24 JSON + 24 HTML reports (3 samples × 4 routes × 2 viewports). ZIP SHA-256: `5e67359269828d305fd363264149448abcca99ae7bc5b03076df3a4cfbe9fc61`.
- **Measurement method:** median of three samples per route/viewport. All reported values below are Lighthouse lab data.

| Route | Viewport | Performance median | Accessibility | Best practices | SEO | LCP median ms | TBT median ms | CLS median |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage | Mobile | 100 | 100 | 100 | 100 | 1,526.6 | 0 | 0 |
| Area Converter | Mobile | 100 | 100 | 100 | 100 | 1,529.5 | 0 | 0 |
| Polygon Area | Mobile | 100 | 100 | 100 | 100 | 1,527.6 | 0 | 0 |
| Plot Perimeter | Mobile | 100 | 100 | 100 | 100 | 1,532.3 | 0 | 0 |
| Homepage | Desktop | 100 | 100 | 100 | 100 | 281.9 | 0 | 0 |
| Area Converter | Desktop | 100 | 100 | 100 | 100 | 257.3 | 0 | 0 |
| Polygon Area | Desktop | 100 | 100 | 100 | 100 | 244.4 | 0 | 0 |
| Plot Perimeter | Desktop | 100 | 100 | 100 | 100 | 242.9 | 0 | 0 |

All 24 reports individually have Accessibility 100, Best Practices 100 and SEO 100. Every report has a passing color-contrast audit (score 1, zero failing items) and console-error audit (score 1). TBT and CLS medians are zero in all eight route/viewport pairs. Plot Perimeter mobile Performance median is 100 (individual samples: 100, 99, 100).

### Focused comparison with the previous production candidate

The PR #35 candidate median is the correct previous-production baseline because PR #39 changed workflow automation only and left the deployed application SHA unchanged.

| Metric | Previous production median | New three-sample median | Delta |
|---|---:|---:|---:|
| Mobile Homepage TBT | 0 ms | 0 ms | 0 ms |
| Mobile Plot Perimeter LCP | 1,653.3 ms | 1,532.3 ms | -121.0 ms |
| Mobile Homepage LCP (context) | 1,954.4 ms | 1,526.6 ms | -427.8 ms |

The prior production medians are from PR #35 artifact `15972241733` (`median-summary.json`, candidate sample set); new values are computed from artifact `15973688631`. Lower LCP is generally preferable. These results show no regression in the requested TBT/Plot Perimeter LCP comparison and a lower median Plot Perimeter LCP. The individual Homepage mobile LCP samples include one higher observation; its three-sample median is reported rather than selecting the best sample.

### Interpretation and limits

- This audit samples four representative routes, not all 32 indexable URLs or every calculator interaction.
- Lighthouse scores and metrics are lab measurements, not CrUX/field Core Web Vitals.
- Three samples improve robustness over a single run but do not establish long-term field performance or a statistical guarantee.
- This audit verifies the deployed application as measured after PR #39 workflow automation; no app source or calculation behavior changed in PR #39.

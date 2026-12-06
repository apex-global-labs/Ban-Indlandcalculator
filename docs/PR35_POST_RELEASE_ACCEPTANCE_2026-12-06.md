# PR #35 Post-Release Verification — 2026-12-06

**Repository:** `apex-global-labs/Ban-Indlandcalculator`  
**Production:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Current production application commit:** `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`  
**Latest main commit (documentation-only PR #36):** `4b4969fd37dff87145d1f020324c4ca82684ad5d`  
**Merged PR:** [#35 — Lighthouse accessibility and console regressions](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/35)  
**PR #35 merge commit:** `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`

## 1. What PR #35 changes

The release resolves the measured Lighthouse issues from the preceding production audit:

- Footer link colors and focus states now use an explicit accessible palette.
- Workspace eyebrow text uses a darker light-theme color and a readable dark-theme color.
- Language-toggle visible text and accessible name are synchronized.
- The brand link's visible text supplies its accessible name; the build strips the conflicting aria-label.
- The favicon link uses the GitHub Pages project subpath.
- Plot Designer hint, keyboard hint, status and disclaimer text use `#606f66` on the `#edf3ed` surface (computed contrast 4.7045:1).
- Added `tests/release-accessibility.test.js` to cover the footer/workspace contrast tokens, language accessible name, brand accessible name and project-scoped favicon across every indexable route.

No calculation formulas, regional conversion factors, calculator registry or route inventory were changed in PR #35.

## 2. Exact-head and production release evidence

| Gate | Workflow | Result |
|---|---|---|
| PR #35 Core CI, exact head `cb8cda2dda36d08f94022eb23660cbf604ac657b` | [47612344554](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47612344554) | PASS — Chromium, Firefox, WebKit |
| PR #35 baseline/candidate Lighthouse comparison | [47612344606](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47612344606) | PASS — 48 JSON + 48 HTML reports generated and validated |
| Post-merge Core browser regression, merge head `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d` | [47613301890](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301890) | PASS — Chromium, Firefox, WebKit; 107/107 tests each |
| Post-merge Pages deployment and live smoke | [47613301846](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301846) | PASS — three-browser release verification, build, deploy, live smoke |
| Fresh production Lighthouse | [47613580748](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613580748) | PASS — 8 JSON + 8 HTML reports inspected from artifact `15972243188` |

### Live smoke scope

The deployment workflow reported:

`Live Pages smoke PASS: 32 routes, 5 assets, 32 sitemap URLs.`

The 32 URLs comprise two homepages, 26 bilingual calculator routes (13 calculator types × two languages), and four trust/policy pages. The smoke validates the approved sitemap allowlist, route responses, canonical/SEO metadata, and required assets. It is automated public-site smoke evidence, not a full manual exercise of all calculators on physical devices.

## 3. Lighthouse comparison for the PR #35 candidate

The PR comparison workflow used three same-runner samples per route, viewport and target. Its 48 JSON + 48 HTML report inventory and median summaries validated successfully.

All sampled candidate reports recorded Accessibility 100 for Homepage, Area Converter, Polygon Area and Plot Perimeter (mobile and desktop). Polygon Area's prior four contrast failures were no longer present in the six Polygon Area reports. Best Practices and SEO were 100 in all candidate reports.

Median LCP deltas (candidate minus baseline):

| Route | Mobile | Desktop |
|---|---:|---:|
| Homepage | +3.2 ms | +2.1 ms |
| Area Converter | −1.3 ms | −39.8 ms |
| Polygon Area | +1.5 ms | +41.0 ms |
| Plot Perimeter | −0.4 ms | −1.6 ms |

Median TBT delta was 0 ms for all eight route/viewport pairs except Area Converter mobile (+18 ms). Median CLS delta was 0 for all eight pairs. These are same-runner Lighthouse lab comparisons, not field Core Web Vitals or physical-device measurements.

## 4. Fresh live Lighthouse results

Artifact: `lighthouse-mobile-desktop-reports`, ID `15972243188`; SHA-256 `80f0dacc1e29db86d096cde3c8af3e67cf57457123b3271a897e274236e05169`. All 8 JSON and 8 HTML reports were present and inspected.

| Route | Viewport | Performance | Accessibility | Best practices | SEO | LCP ms | TBT ms | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage | Mobile | 93 | 100 | 100 | 100 | 1,571 | 286 | 0 |
| Area Converter | Mobile | 100 | 100 | 100 | 100 | 1,531 | 0 | 0 |
| Polygon Area | Mobile | 100 | 100 | 100 | 100 | 1,534 | 0 | 0 |
| Plot Perimeter | Mobile | 93 | 100 | 100 | 100 | 2,587 | 0 | 0 |
| Homepage | Desktop | 100 | 100 | 100 | 100 | 281 | 0 | 0 |
| Area Converter | Desktop | 100 | 100 | 100 | 100 | 278 | 0 | 0 |
| Polygon Area | Desktop | 100 | 100 | 100 | 100 | 307 | 0 | 0 |
| Plot Perimeter | Desktop | 100 | 100 | 100 | 100 | 303 | 0 | 0 |

The contrast audit and console-error audit passed in all eight reports. The previously observed Polygon Area contrast failures are absent in the live reports.

### Performance observations and limits

This is one live lab sample per route/viewport, not a repeated median and not field Core Web Vitals. Compared with the three-sample PR candidate medians, mobile Homepage LCP is lower by about 384 ms but TBT is 286 ms (candidate median 0); mobile Plot Perimeter LCP is higher by about 934 ms (candidate median about 1,653 ms). Other route LCPs are lower than the corresponding candidate medians. Treat these as signals for a repeated same-profile run, not conclusive regressions.

The Homepage mobile main-thread breakdown was about 2.4 s: Other 1,044 ms, Style/Layout 686 ms, Script Evaluation 513 ms, Parse HTML/CSS 143 ms and Rendering 57 ms. The Plot Perimeter mobile LCP element is the hero H1; its reported LCP phases were about 601 ms TTFB and 1,986 ms render delay. The sampled route/viewport reports all had CLS 0. No source change is justified from this single run alone; if repeated, inspect the route's initial render and main-thread work with a narrow, testable patch.

The remaining Lighthouse diagnostics include cache lifetime opportunities, about 2 KiB estimated JavaScript minification savings and render-blocking CSS insights. They are recorded for future review; avoid risky build/runtime refactors without repeated evidence.

## 5. Manual physical-device and assistive-technology acceptance

**Overall manual acceptance remains NOT VERIFIED.** Automated CI, Lighthouse, simulated touch contexts and live smoke do not replace physical-device or actual assistive-technology sessions.

The required target is this exact live commit: `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`.

| Manual gate | Required target | Current status |
|---|---|---|
| Android | Physical Android phone, current stable Chrome; test all 26 calculator URLs plus workspace, designer, export and PWA flows | NOT RUN / NOT VERIFIED |
| iPhone | Physical iPhone 17, current stable Safari; same route and feature coverage | NOT RUN / NOT VERIFIED |
| Hardware keyboard | Physical keyboard-only desktop session, including focus order, skip link, form errors, Designer and Workspace | NOT RUN / NOT VERIFIED |
| NVDA | Windows + current NVDA + current stable Chrome or Firefox; record actual announcements | NOT RUN / NOT VERIFIED |
| VoiceOver | macOS + current VoiceOver + current stable Safari; record actual announcements | NOT RUN / NOT VERIFIED |

A written report is acceptable; screenshots are not mandatory. Each report must include the deployed SHA, test date/time, device model, OS/browser/AT versions, exact checklist IDs, observed outcomes and reproducible defects. Classify user-supplied reports as USER-REPORTED PASS unless independently observed. Do not change NOT VERIFIED to PASS based only on CI.

Detailed executable checklist: [MANUAL_ACCESSIBILITY_ACCEPTANCE.md](MANUAL_ACCESSIBILITY_ACCEPTANCE.md).

## 6. Other open release gates

- Privacy/security/provider and legal review remains separate from source-level automated regression.
- Regional conversion factors remain disabled until jurisdiction-specific authoritative sources and test vectors are approved.
- Lighthouse lab data does not establish CrUX/field Core Web Vitals, Google indexing or search ranking.

## 7. Formal progress tracker

No weighted progress increase is claimed from this PR, its CI, deployment or Lighthouse evidence alone:

- Core Release Work: **24.5 / 60 = 40.83%**
- Full Product Vision: **24.5 / 100 = 24.5%**
- Verified release gate packages: **0 complete**

These are implementation-work percentages, not release-readiness scores. Preserve them until the existing weighted acceptance criteria justify a change.

# PR #68 / PR #69 release and QA reconciliation — 2026-12-07

## Scope and release identity

- PR #68: [Fix Lighthouse visible brand accessible name regression](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/68)
- PR #68 exact tested head: `40dc5f18a122b121bdb1e12149944bd0af212483`
- PR #68 squash merge / application release commit: `7580cacfd47fa5465484aac21bc384788ec5c663`
- Production URL: https://apex-global-labs.github.io/Ban-Indlandcalculator/
- PR #69 regional-unit consistency audit merged as `5d4747a0e07e5c8009778f1e0e7a072d89a6d318`.

## PR #68 exact-head evidence

- Core CI [run 47761181231](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761181231): PASS on exact PR head `40dc5f1...`; Chromium, Firefox and WebKit each completed `npm test` and `npm run build`.
- Same-runner Lighthouse comparison [run 47761181096](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761181096): PASS on the same exact head. Artifact ID `16034962994`; 48 JSON + 48 HTML reports (4 representative routes × 2 viewports × 3 samples × baseline/candidate).
- The previously failing `label-content-name-mismatch` audit changed from fail to pass in all three candidate homepage mobile samples and all three candidate homepage desktop samples. The other sampled routes also pass. Accessibility median remained 100 across all eight route/viewport groups.
- CLS median remained 0 for all sampled route/viewport groups.
- This was a focused accessible-name correction, not a performance patch. Median mobile LCP (baseline → candidate) was: homepage 1,955 → 1,955 ms; area converter 1,804 → 1,958 ms; polygon area 1,959 → 2,103 ms; plot perimeter 1,806 → 1,955 ms. Mobile TBT medians were 21 → 51 ms, 0 → 45 ms, 0 → 49 ms and 0 → 41 ms respectively. Desktop LCP changes were small (homepage 484 → 489 ms; area 443 → 446 ms; polygon 483 → 494 ms; perimeter 445 → 445 ms); desktop TBT stayed 0. Mobile Performance category medians were 97–98, desktop 100. These are lab measurements; do not claim a performance improvement or infer field Core Web Vitals.
- The code removes the conflicting translated `aria-label` reintroduction and its unused `data-i18n-aria-label` hook from brand anchors. Visible brand text supplies the accessible name. Formula/calculation logic is untouched.

## PR #68 merge and post-merge verification

- PR #68 marked Ready and squash-merged after exact-head CI and Lighthouse PASS.
- Merge commit: `7580cacfd47fa5465484aac21bc384788ec5c663`; main ref was read back and matched.
- Post-merge Core CI [run 47763363533](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763363533): PASS on the merge commit, all Chromium/Firefox/WebKit jobs.
- Post-merge Pages release workflow [run 47763363486](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763363486): PASS on the same merge commit. Chromium, Firefox and WebKit release-verification jobs passed; deployment passed; public live smoke output: **50 routes, 6 assets, 50 sitemap URLs**.
- Post-deploy three-sample Lighthouse audit [run 47763922553](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763922553): PASS; artifact ID `16035696578` contains 24 JSON + 24 HTML reports (4 routes × 2 viewports × 3 samples). All eight route/viewport medians scored **Performance 100, Accessibility 100, Best Practices 100 and SEO 100**. TBT and CLS medians were 0 throughout. Mobile LCP medians: homepage 1,533 ms, area converter 1,531 ms, polygon area 1,531 ms and plot perimeter 1,531 ms. Desktop LCP medians: 282, 281, 283 and 282 ms respectively. The homepage `label-content-name-mismatch` audit passes all six live samples. These are lab snapshots, not field Core Web Vitals or Google indexing evidence.

## PR #69 regional-unit audit

- Exact-head Core CI [run 47761449338](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761449338): PASS across Chromium, Firefox and WebKit.
- PR #69 squash merge: `5d4747a0e07e5c8009778f1e0e7a072d89a6d318`.
- Post-merge Core CI [run 47761958660](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761958660): PASS across all three browsers.
- Pages release [run 47761958626](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761958626): deployment and public deployed-route smoke job PASS.
- The audit confirms Bangladesh Decimal/Shotok is enabled only in the opt-in BD-04 profile. Bangladesh Katha, Bigha, Kani, Gonda, Kora, Kranti and Til remain excluded. Assam profile remains isolated; international units remain the default. No runtime formulas or conversion behavior changed.

## Backlog and limits

- PR #30 was closed as superseded by the focused PR #68 fix; its already-landed font loading, footer contrast and favicon changes were not replayed.
- The PR #20, #29 and #4 stale/duplicate items remain closed as superseded by shipped code or newer QA records.
- Physical-device/assistive-technology acceptance, independent infrastructure/security and qualified legal/privacy review, Search Console ownership/indexing, further regional source approval, PWA physical install/offline acceptance and third-language work remain open.
- Lighthouse lab scores do not prove Google indexing, field Core Web Vitals, full WCAG conformance or physical-device acceptance.
- No weighted product-progress points are awarded for this QA/documentation work alone.

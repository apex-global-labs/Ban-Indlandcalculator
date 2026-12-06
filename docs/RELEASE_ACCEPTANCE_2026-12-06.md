# Release State & Post-Merge Acceptance — 2026-12-06

**Repository:** `apex-global-labs/Ban-Indlandcalculator`  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Verified main commit:** `92530ed70516c7ba0db7313242abafbb6a02e7bc`  
**PRs:** [#32](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/32) and [#33](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/33) merged.

## 1. Exact-head release evidence

Both post-merge workflows were queried from GitHub Actions and their head SHA matched the deployed main commit above.

| Workflow | Run | Result | Scope |
|---|---:|---|---|
| Deploy GitHub Pages | [47610637336](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637336) | PASS | Three-browser release verification, build, Pages artifact/deploy, public live smoke |
| Core calculation and browser tests | [47610637253](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637253) | PASS | Chromium, Firefox and WebKit browser regression |

All three release-verification jobs completed `npm test` and `npm run build` successfully. The deploy job uploaded the Pages artifact and the GitHub Pages deployment action completed successfully. The downstream public smoke job completed successfully.

## 2. What the live smoke test verifies

The deployed smoke script `scripts/smoke-test-deployed.js` uses the approved allowlist from `scripts/generate-sitemap.js`. It checks:

- HTTP 200 for every allowlisted indexable route and each required asset.
- Exact sitemap URL count, no duplicate URLs, and exact match to the approved route allowlist.
- HTML content type, exactly one canonical URL per page, and expected `html lang`.
- Bengali/English alternate hreflang pairs on bilingual calculator pages.
- CSS/JavaScript content types for the required assets.

The current allowlist contains **32 indexable URLs**: two homepages, 26 bilingual calculator pages (13 calculator types × two languages), and four trust/policy pages. The smoke workflow's successful completion is the automated live-site evidence for these checks.

**Scope boundary:** the smoke test validates route responses and metadata; it does not exercise every calculator interaction in a real browser on the public host, measure Google indexing, or replace physical-device and assistive-technology acceptance.

## 3. Newly released calculator routes

| Calculator | Bengali | English |
|---|---|---|
| Circle Area | `calculators/circle-area.html` | `en/calculators/circle-area.html` |
| Trapezoid Area | `calculators/trapezoid-area.html` | `en/calculators/trapezoid-area.html` |
| Multiple Plot Area | `calculators/multi-plot-area.html` | `en/calculators/multi-plot-area.html` |

All six are included in the main-branch sitemap allowlist and the service-worker shell precache list.

## 4. PWA source and automated verification

The main branch contains `manifest.webmanifest`, `service-worker.js`, `offline.html`, and `icons/icon.svg`. The service worker's shell list includes the three new calculators in both languages. The PWA browser test checks manifest scope/start URL/display/icon, service-worker registration and control, shell cache creation, offline fallback, and navigation to a precached calculator while offline.

The exact-head post-merge cross-browser workflow passed, including this test suite. This is automated browser evidence; it is not a claim that installation/offline behavior has been manually accepted on each physical phone.

## 5. Manual acceptance remains open

The following still require a tester to perform them on the current live commit and report actual observations:

- Android phone, current stable Chrome.
- iPhone 17, current stable Safari.
- Physical hardware-keyboard-only navigation.
- NVDA screen-reader review.
- VoiceOver screen-reader review.
- Touch interactions, PWA installation/offline use, and the newly released tools on physical devices.

A written report is acceptable. Screenshots are not mandatory. Record device/OS/browser versions, the live URL, test date, exact flows and result. Classify the report as **user-reported** unless independently observed. Do not infer these results from CI.

## 6. Documentation audit findings

The repository's README and older QA/project-state sections contain historical statements that PR #32/#33 are still drafts or that the deployed build predates these releases. Those statements are now stale relative to the verified main commit and the two successful post-merge workflows. This report is the dated release-state record; the README is updated in this documentation change to point here.

Do not rewrite historical evidence as if it had been generated on the new commit. Keep old run IDs and their original scope intact.

## 7. Progress tracker policy

The formal weighted tracker is intentionally unchanged by this release verification:

- Core Release Work: **24.5 / 60 = 40.83%**
- Full Product Vision: **24.5 / 100 = 24.5%**
- Verified release gate packages: **0 complete**

The percentages represent weighted implementation work, not release approval. QA evidence, merged features, and a successful deploy do not automatically satisfy all package-level acceptance criteria. Reconcile the tracker only after its criteria and current evidence have been reviewed.

## 8. Next sequence

1. Complete the user-reported physical Android/iPhone, hardware keyboard, NVDA and VoiceOver acceptance on the current live build.
2. Reconcile `docs/QA_TRACKER.md`, `docs/PROJECT_STATE.md` and `docs/PROGRESS_TRACKER.md` against the exact merged commits and current workflow evidence, preserving historical run context.
3. Complete privacy/security/legal review and regional-unit source approval before enabling jurisdiction-sensitive conversions.
4. Plan the next product batch only after the release and documentation gates are reconciled.


## 9. Superseding production and documentation checkpoint — 2026-12-06

This section supersedes older statements in this file that describe PR #32/#33 as the latest release, list manual acceptance as pending, or say the three-sample Lighthouse audit is outstanding. Earlier evidence is retained as history.

- Latest main documentation commit: 2b9b13af902b13635e93d409ac0ff266834c66d0 (PR #41).
- Latest Pages deployment and 32-route live smoke: [47616585362](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616585362), workflow head 02d6c4dcac2a91bc1956a89ab0ebc99162525016.
- Three-sample Lighthouse: [47616833161](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161), artifact 15973688631, 24 JSON + 24 HTML; SHA-256 5e67359269828d305fd363264149448abcca99ae7bc5b03076df3a4cfbe9fc61. All reports A100/BP100/SEO100; contrast/console checks pass; TBT/CLS medians 0. See docs/THREE_SAMPLE_LIVE_LIGHTHOUSE_2026-12-06.md.
- Manual acceptance is USER-REPORTED VERIFIED PASS for Android/latest Chrome, iPhone 17/latest Safari, hardware keyboard, NVDA and VoiceOver. Versions and detailed logs are missing; not independently witnessed.
- Application implementation remains PR #35 SHA ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d; PR #39 changed workflow automation and PR #41 was documentation-only; PR #40 was closed as superseded without merging.
- Outstanding: privacy/security/provider/legal review; regional-unit source approval; Search Console/indexing verification; manual evidence metadata enrichment.
- Weighted progress remains Core 24.5/60 (40.83%), Full Product Vision 24.5/100 (24.5%), Verified Release Gate 0 complete packages.

See docs/DOCUMENTATION_RECONCILIATION_2026-12-06.md for the consolidated audit and ordered work.

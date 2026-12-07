# Authoritative current release state — 2026-12-07 (PR #72 / PR #73)

**Current main SHA:** `eeb852dd5a50adc98768e1bf511b138de7c657bf` (PR #80 documentation reconciliation).  
**Latest application release SHA:** `f00d2949fa21899bb9a1b375665e6b2353d0b043` (PR #73).  
**Latest application merge:** PR #73, merge commit `f00d2949fa21899bb9a1b375665e6b2353d0b043`  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

- PR #72 expanded the opt-in Bangladesh conventional area profile with Decimal/Shotok (435.6 sq ft), Katha (720 sq ft), Chotak (45 sq ft), and Bigha (14,400 sq ft = 20 Katha). Exact-head Core CI [47781500716](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47781500716) and Lighthouse comparison [47781500762](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47781500762) passed before merge. PR #72 merged as `06d24b0a5437c30fe34cf7fb53d5ae2ee21b5626`.
- PR #73 fixed stale PWA shell caching by changing the service-worker cache from v3 to v4 and adding cache-rollover regression coverage. Exact-head Core CI [47786863023](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47786863023), dependency audit [47786863094](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47786863094), and Lighthouse comparison [47786863124](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47786863124) passed before squash merge.
- PR #73 merged as `f00d2949fa21899bb9a1b375665e6b2353d0b043`. Post-merge Core CI [47788567770](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47788567770) passed Chromium, Firefox and WebKit. Pages release [47788567556](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47788567556) passed all three browser release checks, deployment and deployed route/asset/SEO smoke checks.
- The current `main` service worker source declares `ban-ind-land-shell-v4`. The user independently tested the deployed live site on 2026-12-07 and confirmed Bengali unit selection and an actual conversion work correctly: **USER-REPORTED VERIFIED PASS**. The assistant did not independently witness this session; device/browser metadata was not supplied.
- Bangladesh profile is opt-in; International remains default and Assam remains a separate jurisdiction profile. Kani, Gonda/Ganda, Kora/Kara, Kranti and Til remain excluded because source chains conflict or are locality-dependent. Users must match deeds, Khatian and local land records; this calculator is not survey/legal certification.
- Weighted progress remains Core 29.5/60 (49.17%), Advanced 26.5/30 (88.33%), Full Product Vision 56/100 (56.00%), Future 0/10, four complete weighted packages. PR #72 adds feature scope already represented by the regional-unit partial-credit assessment; PR #73 is cache/QA maintenance. No extra weighted points are awarded by PR #73 or this documentation reconciliation.
- PR #80 documentation reconciliation merged as `eeb852dd5a50adc98768e1bf511b138de7c657bf`; its exact-head three-browser CI passed. Post-merge Core CI is running; this docs-only merge does not change the deployed application SHA.  
- Phase C is being executed as an Accessibility & Manual QA workstream based on the existing manual acceptance roadmap; no earlier repository document assigned a separate formal Phase C label.  
- Phase A interactive live conversion acceptance is closed at user-reported evidence level. Phase B Android PWA acceptance PWA-01–04 is USER-REPORTED PASS (2026-12-07): the user reports installation, online launch, offline launch and offline calculation passed. Not independently witnessed; device metadata was not captured. PWA-05/06 remain unreported and PWA-07–11 remain open (newer-worker release needed for update lifecycle); automated coverage is recorded in `tests/pwa.test.js` and three-browser CI. Detailed checklist rows, independent security and qualified legal/privacy review, Search Console/indexing verification, and further regional source validation remain open.

This checkpoint supersedes earlier current-state overlays below; historical records remain for traceability.

---

# Current authoritative project state — 2026-12-07 (PR #68 / PR #69 reconciliation)

**Application release commit:** `7580cacfd47fa5465484aac21bc384788ec5c663`  
**Live site:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Release evidence:** [PR68_PR69_RELEASE_EVIDENCE_2026-12-07.md](PR68_PR69_RELEASE_EVIDENCE_2026-12-07.md)

- PR #68 fixed the Lighthouse brand accessible-name mismatch. Exact-head Core CI [47761181231](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761181231) and same-runner Lighthouse comparison [47761181096](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761181096) PASS on `40dc5f18a122b121bdb1e12149944bd0af212483`. Candidate homepage label-content-name-mismatch passes all six samples; all eight route/viewport accessibility medians are 100 and CLS medians are 0.
- PR #68 squash-merged as `7580cacfd47fa5465484aac21bc384788ec5c663`; main ref was independently read back and matched. Post-merge Core CI [47763363533](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763363533) PASS across Chromium, Firefox and WebKit.
- Post-merge Pages release [47763363486](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763363486) PASS: all three release-verification browsers, deployment and public smoke passed. Exact smoke output: **50 routes, 6 assets, 50 sitemap URLs**.
- PR #69 merged regional-unit consistency guard; exact-head Core CI [47761449338](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761449338), post-merge Core CI [47761958660](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761958660), and Pages release [47761958626](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761958626) PASS.
- Regional policy: Bangladesh Decimal/Shotok is opt-in BD-04 only; traditional Bangladesh units remain excluded; Assam remains jurisdiction-isolated; International remains default.
- Weighted totals remain Core 29.5/60 (49.17%), Advanced 26.5/30 (88.33%), Future 0/10, Full Product Vision 56/100 (56.00%). Four complete weighted packages. This documentation/QA work earns no extra implementation points.
- Remaining blockers: physical-device/AT evidence, independent security and qualified legal/privacy review, Search Console/indexing, further regional source validation, PWA manual acceptance, third language and Future scope. Overall completion is not 100%.

This checkpoint supersedes earlier dated snapshots below; they remain historical records.

---

## Latest authoritative checkpoint — post PR #55 (2026-12-06)

**Current main SHA:** 2ad4f3f76fab477b46b20e86322822418e4c21bc (PR #55).  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

- PR #53 3D preview merged as e2f91e3d8a387d52e445bb7462924624a0b9eb30; exact-head three-browser CI and 48-report Lighthouse comparison passed; post-merge Pages deploy and live smoke [47630132920](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47630132920) passed.
- PR #54 docs reconciliation merged as 051fd3ce22f16cd8297760e2fd1f6bc097ba29d5; exact-head Core CI [47629648971](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47629648971) passed.
- PR #55 local land-record dashboard merged as current main SHA. It adds bilingual land records, ownership fractions, total/owned area summaries, search, deletion, IndexedDB persistence and CSV/JSON v2 backup/restore with v1 compatibility. Editing existing records remains a known gap.
- Post-PR55 Core CI [47631613195](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47631613195) PASS. Pages deployment and live smoke [47631613107](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47631613107) PASS: 32 routes, 5 assets, 32 sitemap URLs.
- Post-deploy three-sample Lighthouse [47631929587](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47631929587) PASS; 24 JSON + 24 HTML reports. All eight page/viewport medians report Performance, Accessibility, Best Practices and SEO = 100; median CLS/TBT = 0. Mobile LCP medians range 1526.7–1538.5 ms; desktop 280.9–282.7 ms. These are lab results, not field CWV.
- Current weighted score: Core 29.5/60 = 49.17%; Advanced 26/30 = 86.67%; Full Product Vision 55.5/100 = 55.50%; Future 0/10. Three complete weighted packages: Extended calculator suite, Interactive 3D preview, Reports & exports. Dashboard 4.5/5; existing-record editing remains.
- Remaining blockers: additional language beyond Bengali/English, regional source validation beyond Assam-only profile, detailed current-build manual accessibility evidence, independent infrastructure/security and qualified legal/privacy reviews, Search Console indexing evidence, PWA update/install acceptance, and Future scope.

This checkpoint supersedes the older PR #48/PR #47 snapshots below; those entries are retained as history.

---

## Latest authoritative weighted and release checkpoint — 2026-12-06

**Main SHA after PR #48:** 717b3b5647155890a65092db853dc4d3ec926472 (PR #48 documentation reconciliation).  
**Production app SHA:** ae6255b231b88e7a6bedb7b9c5c52418e37ebfd0 (PR #47; PR #48 changes documentation only).  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

- PR #47 post-merge Pages release verification [47624183565](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183565) PASS; job log confirms 32 routes, 5 assets and 32 sitemap URLs.
- PR #47 post-merge Core CI [47624183559](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183559) PASS; dependency audit [47624183578](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183578) PASS.
- PR #48 documentation reconciliation merged as 717b3b5647155890a65092db853dc4d3ec926472; its post-merge Core CI run [47625543405](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47625543405) completed PASS across Chromium, Firefox and WebKit.
- Criteria-based audit of merged PR #32/#33 features corrects the earlier Advanced 0-point omission. A separate source-and-test audit also awards 2/10 partial Core regional-unit credit for the explicitly scoped Assam, India profile only. Current weighted score: Core 29.5/60 = 49.17%, Advanced 19.5/30 = 65%, Full Product Vision 49/100 = 49%, Future 0/10.
- One complete weighted work package: Extended calculator suite (6/6). Overall product/release readiness remains NOT VERIFIED, not 100%.
- Detailed scoring and remaining blockers: docs/ADVANCED_SCOPE_EVIDENCE_AUDIT_2026-12-06.md.

The previous PR #47 checkpoint and older chronological entries remain historical; this overlay supersedes their progress figures.

---

## Latest authoritative checkpoint — PR #47 post-merge (2026-12-06)

**Current main / deployed release candidate SHA:** `ae6255b231b88e7a6bedb7b9c5c52418e37ebfd0`  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

- PR #47 merged by squash after all exact-head required checks passed.
- Exact-head PR #47 Core browser CI [47623357388](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47623357388): Chromium, Firefox and WebKit PASS.
- Exact-head dependency audit [47623357401](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47623357401): PASS; retained audit JSON independently inspected, with zero info/low/moderate/high/critical vulnerabilities.
- Exact-head baseline/candidate Lighthouse comparison [47623357412](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47623357412): PASS; artifact contains 48 JSON + 48 HTML reports. Baseline/candidate median summaries were inspected. Homepage mobile LCP 2,105.1 → 2,104.7 ms; Plot Perimeter mobile LCP 1,952.7 → 1,953.4 ms; CLS remained 0. Small desktop LCP deltas were observed and are retained as lab-measurement variance, not described as a broad performance improvement.
- PR #47 merge commit: `ae6255b231b88e7a6bedb7b9c5c52418e37ebfd0`.
- Post-merge Core CI [47624183559](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183559): PASS, Chromium/Firefox/WebKit.
- Post-merge Pages deployment and release verification [47624183565](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183565): PASS. Deploy, npm ci, production build, all three release-verification browser jobs, and the public deployed routes/assets/SEO smoke-check step completed successfully.
- Post-merge dependency audit [47624183578](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183578): PASS.
- Main branch was independently read back and matched the merge commit SHA above.

### Dependency/release gate disposition
Reproducible npm installation is now implemented with committed npm lockfile and `npm ci` in Core CI, Pages deploy/release smoke and candidate Lighthouse workflows. Lockfile-backed npm audit is automated and the current audit reports zero known vulnerabilities. This closes the repository-side reproducible-install/SCA-control subtask for this checkpoint; it does **not** close provider-side logging/retention verification, independent infrastructure/security assessment, penetration testing, or qualified legal/privacy review. Gate A therefore remains PARTIAL / NOT VERIFIED.

### Current blockers / next work
1. Reconcile the weighted product tracker against already merged PR #32/#33 scope (13 calculator types, Plot Designer, local Workspace, exports/print, PWA, 32 indexable routes). The current Advanced table still shows 0 despite shipped features; do not invent points—define measurable subcriteria and map each to merged implementation + test/deployment evidence before changing the score.
2. Regional unit accuracy: keep unsupported Bangladesh/West Bengal/Kani chains disabled. Review the shipped Assam-only profile and official factor chain against current source/tests; define exactly which subcriteria can earn partial Core credit without implying nationwide India coverage.
3. Finish independent infrastructure/security review and qualified privacy/legal review; do not claim provider-side facts that cannot be inspected.
4. Search Console ownership/property, sitemap submission and indexing status remain unverified until direct evidence exists.
5. Expand detailed manual acceptance records (versions, routes, checklist IDs and outcomes). Existing Android/iPhone/keyboard/NVDA/VoiceOver results remain user-reported, not independently witnessed.

**No weighted progress points are awarded by this documentation/CI/deployment update alone.** Existing authoritative implementation progress remains Core 24.5/60 = 40.83%, Full Product Vision 24.5/100 = 24.5%, Verified Release Gate 0 complete packages, pending a criteria-based audit of shipped Advanced work.

---

# Project State

**Updated:** 2026-12-06  
**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Current branch:** main — PR #44 merged at `dce87dce3f2815cdc08abfbf1c4295bb66e8b2ef`  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Decision:** Clean rebuild; legacy ZIP recovery is not a prerequisite.

## Current authoritative state — PR #44

- Main/deployed SHA: `dce87dce3f2815cdc08abfbf1c4295bb66e8b2ef` (PR #44).
- PR #44 exact-head Core CI [47621915192](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621915192) and post-merge Core CI [47622189520](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47622189520): Chromium, Firefox and WebKit tests/builds PASS.
- Pages deployment [47622189642](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47622189642): deployment PASS; live smoke PASS for 32 routes, 5 assets and 32 sitemap URLs.
- Three-sample live Lighthouse [47621369968](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621369968): PASS; artifact 15975703041 (24 JSON + 24 HTML), all 8 route/viewport medians P100/A100/BP100/SEO100, TBT0, CLS0. Four representative routes only; see docs/PR43_LIVE_LIGHTHOUSE_2026-12-06.md.
- Privacy/security review: source inspection and public provider documentation assessment completed; PR #44's Bengali/English Privacy disclosures and automated assertions are now deployed. Gate A remains PARTIAL / NOT VERIFIED because provider-side logs/site-specific retention cannot be inspected, dependency reproducibility/SCA controls remain open, and qualified legal review is not complete. See `docs/PR44_FINAL_RELEASE_EVIDENCE_2026-12-06.md`.
- Product inventory remains 13 calculator types, 26 bilingual calculator pages, 32 indexable routes; 2D Plot Designer, opt-in browser-local workspace, CSV/JSON export, Print/Save PDF and PWA shell/offline fallback.
- Manual acceptance remains USER-REPORTED VERIFIED PASS for Android/latest Chrome, iPhone 17/latest Safari, hardware keyboard, NVDA and VoiceOver; OS/browser/AT versions and detailed route checklist remain absent.
- Formal progress remains Core 24.5/60 = 40.83%; Full Product Vision 24.5/100 = 24.5%; Verified Release Gate 0 complete packages.

The older PR #42 checkpoint and chronology below are retained as history, not current status.

# Historical Project State — earlier PR #42 checkpoint

**Updated:** 2026-12-06  
**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Current branch:** main — PR #42 merged at 6cca16510350db6a7e100989442943f0678f047d; PR #43 candidate is in progress  
**Decision:** Clean rebuild; legacy ZIP recovery is not a prerequisite.

## Historical authoritative state — PR #42 (superseded by current overlay above)

- Main SHA at latest reconciliation: 6cca16510350db6a7e100989442943f0678f047d (PR #42, documentation-only).
- Production URL: https://apex-global-labs.github.io/Ban-Indlandcalculator/
- Application implementation SHA: ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d (PR #35). Latest deployment workflow head: 02d6c4dcac2a91bc1956a89ab0ebc99162525016 (PR #39). PR #39 changed workflow automation; PRs #41 and #42 were documentation-only; PR #40 was closed as superseded without merging. None changed calculator runtime.
- Product inventory: 13 calculator types, 26 dedicated bilingual calculator pages, 32 indexable routes including home/policy pages; 2D Plot Designer, opt-in browser-local workspace, CSV/JSON export, Print/Save PDF and PWA shell/offline fallback.
- Core CI: PR #41 exact-head [47618722814](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47618722814) passed all three browsers. PR #42 post-merge [47620360332](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47620360332) found one WebKit test-navigation race; PR #43 retest is pending.
- Pages deploy/live smoke: [47616585362](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616585362) passed deployment and 32-route smoke.
- Three-sample Lighthouse: [47616833161](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161), artifact 15973688631, 24 JSON + 24 HTML; all reports A100/BP100/SEO100, contrast/console PASS, TBT/CLS medians 0. Four representative routes only; lab data, not field CWV.
- Manual acceptance: Android/latest Chrome, iPhone 17/latest Safari, hardware keyboard, NVDA and VoiceOver are USER-REPORTED VERIFIED PASS. Device/OS/browser/AT versions and detailed route/checklist logs are missing; not independently witnessed.
- Privacy/security source review is recorded in docs/PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md; provider/logging, dependency and qualified legal review remain open. Other open gates: regional conversion sources and jurisdictional test vectors; Search Console/indexing verification; detailed manual session metadata.
- Formal progress remains Core 24.5/60 = 40.83%; Full Product Vision 24.5/100 = 24.5%; Verified Release Gate 0 complete packages. QA/docs/CI/deployment do not automatically award implementation points.

See docs/DOCUMENTATION_RECONCILIATION_2026-12-06.md for the consolidated audit and ordered remaining gates. Older entries below are chronological history and must not override this checkpoint.

## Verified repository facts
- Public GitHub repository; default branch remains `main`.
- The documentation foundation exists on `docs/product-scope-core-advanced-future`.
- Application work was developed on `feat/core-calculator-rebuild` and merged into `main` through PR #1.
- PR #1 squash merge: `c33ed62add624a7860aec581ba1d412058a61d64` (2026-12-04). GitHub Pages deployment Run #1 succeeded; external live HTTP acceptance remains unverified.

## Rebuild implementation
| Area | Status | Evidence |
|---|---|---|
| Bengali-first responsive app shell | Targeted Chromium mobile 390×844 and desktop 1440×900 checks PASS | `index.html`, `styles.css`, run `47334864935` |
| Calculation module | PASS — exact-head `npm test` and production build across Chromium, Firefox and WebKit | `src/calculations.js`, `tests/calculations.test.js`, run `47334864935` |
| Area converter | IMPLEMENTED for m², ft², acre, hectare only | `src/calculations.js` |
| Rectangle area | IMPLEMENTED | `src/calculations.js` |
| Triangle area | IMPLEMENTED using base and perpendicular height | `src/calculations.js` |
| Four sides + interior diagonal | IMPLEMENTED with Heron formula and explicit interior-diagonal assumption | `src/calculations.js`, `src/app.js` |
| Ownership fraction | IMPLEMENTED | `src/calculations.js` |\n| Four-vertex polygon area | IMPLEMENTED — Shoelace formula; rejects blank/self-intersecting inputs; cross-browser CI passed on tested PR head | `src/calculations.js`, `src/app.js` |\n| Four-side plot perimeter | IMPLEMENTED — sums four side lengths; CI pending | `src/calculations.js`, `src/app.js` |
| Bengali/English toggle and light/dark theme | Chromium smoke PASS at mobile and desktop viewports; broader UX QA pending | `src/app.js`, `styles.css`, run `47327756945` |
| Automated test workflow | PASS — 17/17 tests per Chromium, Firefox and WebKit matrix job | `.github/workflows/core-tests.yml`, `tests/browser.test.js`, run `47337168423` |
| Keyboard/focus checks | Targeted checks PASS; full accessibility audit pending | `styles.css`, `tests/browser.test.js`, run `47327756945` |

## Deliberate limitations
- The opt-in Bangladesh profile enables source-corroborated conventional Decimal/Shotok (435.6 sq ft), Katha (720 sq ft), Chotak (45 sq ft) and Bigha (14,400 sq ft = 20 Katha). Kani/Gonda/Kora/Kranti/Til remain excluded because government references conflict or vary by locality. Assam units remain isolated in their own profile.
- The quadrilateral diagonal must be an interior diagonal. The result is a mathematical estimate, not a survey or legal boundary certification.
- No personal home address, workplace affiliation, personal contact details or maintainer identity is intentionally published in the public site UI.
- The legacy V2/V3 ZIP recovery path is discontinued by user decision; new source will be written and maintained directly in GitHub.

## Latest browser and test evidence
- Cross-browser matrix [Run #78](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47337168423), exact commit `a5f207d70eba3ee5c8d960ff241e69bc8d7f6895`: Chromium, Firefox and WebKit all PASS; each ran 17/17 tests (1 browser smoke + 16 calculation tests).
- GitHub Actions run [47335571859](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47335571859), code commit `b94a6298b2403676bb98b03c7813b66a7d81993e`: `npm test` passed (17/17); selected text contrast assertions passed at >=4.5:1 in light and dark themes.
- Playwright Chromium at 390×844 verified all five calculator flows, invalid ownership share handling, language/theme toggles and no horizontal overflow.
- At 1440×900, all five calculator flows and known-answer results passed; no horizontal overflow.
- Targeted keyboard checks passed (re-run in Run #56 after correcting Tab/Shift+Tab direction): tab-order focus, visible focus outline, Enter activation of the rectangle calculator, keyboard entry and form submission (12×8=96 m²).
- Associated labels and label-click focus were also checked.
- Additional targeted accessibility evidence: Run #73 (`47336050964`) passed reduced-motion emulation (scroll behavior auto; tab transitions zero); Run #74 (`47336223534`) passed calculator tab accessible-name/`aria-pressed`, result `role=status`, and validation `role=alert` assertions. Remaining: manual NVDA/VoiceOver screen-reader testing, broader keyboard testing, untested contrast states/components, real-device testing, performance, privacy/security, SEO, and release verification. Targeted non-text boundary contrast now passes in Chromium, Firefox and WebKit (Run #102).

## Next sequence (superseded by the 2026-12-06 checkpoint)

See docs/DOCUMENTATION_RECONCILIATION_2026-12-06.md for the current ordered release/product gate plan. The former sequence is retained as historical context.


## Release safety
PR #1 has been merged and GitHub Pages deployment Run #1 succeeded. External live HTTP acceptance remains unverified. No private contact/address publication has been performed.

## Expanded responsive regression — 2026-12-04
- [Run #79](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47338043590), implementation commit `9ff9b6ad1e2e634fa350a66f3aa773c421372447`: Chromium, Firefox and WebKit all completed successfully.
- Automated viewport coverage: 320, 360, 375, 390, 414, 430, 600, 700, 768, 820, 1024, 1280 and 1440 CSS pixels.
- Each viewport checks horizontal document overflow, header brand/action overlap, and calculator tabs/panel bounds.
- This does not replace real-device/touch testing. Manual screen-reader review, non-text contrast, performance, privacy/security, SEO and release verification remain outstanding.

## Updated next sequence
1. Expand keyboard coverage and record the manual NVDA/VoiceOver review limitation; do not claim manual testing unless actually performed.
2. Complete About, Contact, Privacy and Disclaimer pages without publishing private address or workplace affiliation.
3. Research and approve regional conversion sources before enabling local units.
4. Reconcile all QA evidence and progress percentage before any release proposal.


## Targeted non-text contrast result — 2026-12-04
- [Run #102](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47341602964), test-only commit `3b91d837f8097d6fbec7f234c44b74b9ee51108c`: Chromium, Firefox and WebKit all passed 17/17 tests, 0 failures.
- Automated >=3:1 boundary contrast assertions passed for the selected button, icon button, calculator tab, panel, input and select components in light and dark themes. A 200 ms wait allows the 150 ms theme transitions to complete before measurement.
- This is a targeted automated check only, not a complete WCAG audit. Manual screen-reader, broader keyboard, untested contrast, real-device, performance, privacy/security, SEO and release work remain open.


## Dedicated bilingual calculator routes — 2026-12-04
- Added ten static calculator entry pages: five Bengali under `calculators/` and five English under `en/calculators/`.
- Each route reuses the shared app/runtime and existing calculation functions; `body[data-tool]` activates the corresponding calculator. No duplicate formula engine or client-side router was introduced.
- Each route has its own source-level title, meta description, formula explanation, worked example, FAQ and related-calculator navigation. The homepages link to all five tools in their respective language.
- [Run #47365821536](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47365821536) passed Chromium, Firefox and WebKit, including route/source assertions, on exact head `b9ac59da298139c5f79f8a653674163eedee1bb9`.
- Static WebApplication JSON-LD is now present on both homepages and all ten calculator pages; visible breadcrumbs are present on all ten calculator pages. Canonical URLs, hreflang and sitemap remain pending; do not invent a canonical host before the production domain is confirmed. No merge or deployment has occurred.


## Structured data and breadcrumb QA — 2026-12-04
- Added Schema.org `WebApplication` JSON-LD to all 12 homepage/calculator pages, with `inLanguage` aligned to Bengali or English.
- Added visible responsive breadcrumb navigation to all ten calculator routes; homepages remain the root level.
- The first new test run exposed a malformed test regex, not an application issue. Replaced the fragile regex extraction with explicit script-tag boundary extraction.
- [Run #47368640622](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47368640622) passed Chromium, Firefox and WebKit on exact test head `5a465a31ce739473c71aa25497e7ab4dfb2e174e`.
- Sitemap, canonical URLs, hreflang and absolute BreadcrumbList URLs remain pending production-host confirmation.


## Formula/example and homepage schema regression — 2026-12-04
- [Run #47369309456](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47369309456) passed Chromium, Firefox and WebKit; all three ran `npm test` successfully on exact head `fe2771933959b0e03bff1e11b935033e6232f309`.
- Current bilingual calculator example/formula regression and English homepage WebApplication JSON-LD assertions are covered by automated tests. Independent editorial/legal review and real Google indexing evidence remain open.
- Canonical, hreflang and sitemap generation remain blocked on confirmation of the production hostname and final deployment paths.


## GitHub Pages hosting decision — 2026-12-04
- User selected GitHub Pages as the intended hosting platform.
- Reliability plan: `docs/GITHUB_PAGES_SITEMAP_PLAN.md`.
- Expected default project-site URL is `https://apex-global-labs.github.io/Ban-Indlandcalculator/`, derived from owner/repository naming; Pages settings and live availability are not yet verified.
- Sitemap, canonical, and hreflang must use the verified published URL and include the repository path.
- Project-subdirectory `robots.txt` is not the shared `github.io` host-root robots file; do not treat its Sitemap directive as discovery. Plan is direct Search Console submission using the exact URL-prefix property.
- Existing `.github/workflows/core-tests.yml` remains the cross-browser CI gate. A separate manual-only `.github/workflows/deploy-pages.yml` has been prepared; it can deploy only from `main` after Chromium/Firefox/WebKit tests and production build pass.
- The user has separately granted conditional merge/release/deployment authority. This is not immediate deployment permission: all release gates must pass, and the exact Pages URL/settings must first be verified.
- No Pages settings have been changed and no production deployment has occurred.


## Production build and release workflow — 2026-12-04
- Added `scripts/build-site.js` and `npm run build`. The staging artifact includes only public website files, 20 allowlisted routes, generated self-referencing canonical URLs, reciprocal Bengali/English hreflang on eight bilingual pairs, and the matching sitemap.
- The build uses the existing sitemap route allowlist and one shared bilingual route registry; it does not introduce a duplicate router or formula engine.
- Build requires a valid `SITEMAP_BASE_URL`; invalid host/path or missing URL stops the build. CI uses the expected Pages URL only as a fixture, not as proof of a live site.
- [Run #47378156399](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47378156399) passed `npm test` and `npm run build` in Chromium, Firefox and WebKit on exact commit `6e6a141f37f7156a6556dc811f23809aa872f05d`.
- Added manual-only Pages deployment workflow. It requires the verified URL as dispatch input, runs the three-browser quality/build matrix, and restricts deployment to the `main` branch after all checks pass. It has not been dispatched.
- The complete 16-route simulated project-subpath regression passed in [Run #47376949494](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47376949494) on commit `06299ea1d280740b933b7bef68338708a7232733`.
- Still blocked: verify Settings → Pages and live HTTPS URL; then run live route/asset and sitemap HTTP checks; then Search Console submission and fetch/processing verification. No production deployment yet.


## Release review update — 2026-12-04
- User screenshot confirms Repository Settings → Pages has Source set to **GitHub Actions** and **Enforce HTTPS** enabled. This verifies the source selection only; no deployment or public URL was shown.
- Created draft [PR #1](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/1) from `feat/core-calculator-rebuild` to `main` for controlled review (409 commits, 46 changed files; 4,738 additions, 1 deletion). It remains unmerged and in draft state.
- Latest PR head `1d4c9ef083af117d96b9369bdf3f31e26edbd684` passed [Run #47379958085](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47379958085): Chromium, Firefox and WebKit each passed `npm test` and `npm run build`.
- The live expected URL has not been verified; an external page-open attempt did not return an inspectable response. Treat public HTTP status, route availability, sitemap fetch and Search Console processing as NOT VERIFIED.
- Merge and deployment remain gated on the remaining release review, full QA, and live-site checks.


## Seven calculator / 20-route update — 2026-12-04
- Added Polygon Area and Plot Perimeter to the shared runtime and Bengali/English homepage tabs; homepage count is seven.
- Added four dedicated static pages for these tools. `BILINGUAL_PAIRS` now contains eight pairs; sitemap allowlist contains 20 unique URLs.
- New pages include distinct titles/descriptions, formula explanations, examples, FAQs, WebApplication JSON-LD, breadcrumbs, language switching and calculator tabs.
- Polygon input validation rejects blank/whitespace coordinates and self-intersecting boundaries. Calculation/browser coverage has been expanded.
- Current head `818b5af3255339c4b78f19c31078f371c0dc5b45`; exact-head CI Run #453 (`47391150890`) was in progress at last check. Earlier run #442 exposed stale test counts and short example text; those were corrected and await current-head verification.
- PR #1 remains Draft and unmerged. GitHub Pages is not deployed; no live URL or sitemap fetch is claimed.


## Current authoritative state after PR #1 merge — 2026-12-04
- `main` contains the seven-calculator Bengali/English site and 20-route build/sitemap configuration.
- Merge commit: `c33ed62add624a7860aec581ba1d412058a61d64`.
- Exact tested PR head: `4734edd1bb8c2f5586a4a089dbb9d8f7839f3d5e`; push Run #476 (`47393340668`) and PR Run #477 (`47393350449`) each passed Chromium, Firefox and WebKit, with `npm test` and `npm run build` in every browser job.
- GitHub Pages workflow remains manual-only. No deployment run or live HTTP verification is recorded; expected URL and sitemap remain unverified live.
- Outstanding release work: dispatch Pages workflow from `main` with the verified project URL, verify all 20 routes/assets and sitemap over HTTPS, then perform performance, physical-device, manual accessibility and privacy/security checks.


## Authoritative deployment state — 2026-12-04
- PR #1 is merged to `main` as `c33ed62add624a7860aec581ba1d412058a61d64`.
- GitHub Pages deployment [Run #47395417680](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47395417680) completed successfully. The deployment job published commit `f4b59fa11d4968fb7767c07b22501b48b50d487b` and GitHub Actions reported environment URL `https://apex-global-labs.github.io/Ban-Indlandcalculator/`.
- Exact deployment workflow release matrix: Chromium, Firefox and WebKit all PASS; each ran `npm test` and `npm run build`; deploy job PASS.
- Production source tree contains 20 HTML routes (2 homepages, 14 calculator pages, 4 policy/information pages). The generated build includes the 20-route sitemap and eight bilingual route pairs.
- Public URL and sitemap direct HTTP checks remain NOT VERIFIED because outbound DNS resolution failed in this execution environment. Deployment success is confirmed by GitHub Actions, but it does not independently prove every route is reachable from all networks.
- Search Console submission/processing, performance measurements, physical-device QA, manual screen-reader review and final legal/privacy review remain pending.


## Current release and CI reconciliation — 2026-12-04
- Deployment workflow Run #1 [47395417680](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47395417680) completed successfully and published the GitHub Pages project site. This supersedes earlier historical notes stating deployment had not occurred.
- Public HTTPS verification of homepage, all 20 indexable URLs, assets and sitemap could not be completed from the available network tools; status is NOT VERIFIED, not FAIL.
- Node 24 Actions update is committed on main. Run #480 [47397142088](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47397142088): Chromium PASS, WebKit PASS, Firefox still running Playwright installation at the time of update.
- Main-branch deployment workflow also uses Node 24 and current Pages actions. A fresh deployment after this workflow-only update is pending.
- Remaining: Firefox CI completion, fresh deployment workflow validation, live HTTP/sitemap checks, mobile-device testing, performance measurements, manual assistive-technology review and legal/privacy review.


## Latest CI and deployment reconciliation — 2026-12-05
- Current main commit at verification: `392880bf27b489f45698b5ab9e3abd429382fc29`.
- Core CI Run #485 ([47398466397](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47398466397)) completed successfully on the current main commit: Chromium, Firefox and WebKit each passed `npm test` and `npm run build`.
- GitHub Pages Deploy Run #3 ([47398466548](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47398466548)) completed successfully: all three release-verification browser jobs, production build, Pages artifact upload and deploy job passed. The deployed code corresponds to main commit `392880bf27b489f45698b5ab9e3abd429382fc29`.
- This supersedes earlier notes that Run #480/#484/#485 or a fresh deployment were still pending. Those earlier entries are retained as historical checkpoints.
- Public live HTTPS checks for the homepage, 20 sitemap URLs, assets and `sitemap.xml` remain **NOT VERIFIED** because DNS/network access from this execution environment has not produced a usable HTTP response. This is not evidence of site failure.
- Search Console submission/processing, physical-device QA, Lighthouse/performance measurements, manual assistive-technology review and final privacy/legal review remain pending.
- Weighted implementation progress remains **Core 24/60 = 40%** and **Full Product Vision 24/100 = 24%**. CI and deployment are QA/release evidence, not new feature implementation credit.


## Reset/Copy UX and polygon validation follow-up — 2026-12-05
- Added Bengali/English Reset and Copy Result actions to all seven calculator forms through the shared runtime. Reset clears stale results and validation state and returns focus to the first field; Copy Result is disabled until a current calculation exists and uses the browser Clipboard API only after the user activates it.
- Browser coverage includes calculation → copy, editing to invalidate the prior result, reset clearing values/results, and keyboard focus restoration. Cross-browser CI [Run #47403085254](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47403085254) passed Chromium, Firefox and WebKit with tests and production build on exact test head f674aa7732a5a35d8ad730a21aeeae114b1bf609.
- About page now lists all seven current calculators and Reset/Copy actions in Bengali and English. Privacy policy now discloses user-initiated Clipboard API behavior and clarifies that copying does not send result data to an application server. Those disclosures are asserted by the browser suite in Run #47403085254.
- Duplicate consecutive polygon vertices (including a repeated closing point) are rejected; localized error messaging and browser regression passed in [Run #47402704478](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47402704478), all three browsers and production build.
- Follow-up robustness fix stores the original result text separately so repeated copy attempts do not copy the “copied” status message. Commit df00b5913b53468cfe75393c9b630ec1a9baae4e; repeated-copy regression test added in ba9b1f092e677972254c284141b92868a94f7db3. Exact-head Core CI [Run #47403215767](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47403215767) passed Chromium, Firefox and WebKit, including npm test and production build. GitHub Pages deployment remains pending.
- Public HTTPS verification of the homepage, all 20 routes, assets and sitemap remains NOT VERIFIED; no claim of new production deployment is made here.


## Current project snapshot — 2026-12-05
- Main contains seven Core calculator tools and the existing bilingual homepage plus 14 dedicated calculator routes. The public GitHub Pages deployment has previously succeeded, but direct public HTTP acceptance remains NOT VERIFIED.
- PR #11 merged as `5c1c12cc8acbcf7b304d6b04bb093814e3127d4e`: `docs/REGIONAL_UNIT_SOURCE_REGISTER.md` records official/secondary sources and contradictions. No regional conversion factors were enabled.
- PR #12 merged as `5c504c2d2c3380b004e7008d963f2f6f7310e093`: manual, read-only Lighthouse workflow and performance audit plan are available. No Lighthouse measurements have been collected yet.
- PR #9 (2D Plot Designer) remains open Draft. Exact-head Run #594 passed Chromium, Firefox and WebKit; five Firefox full-page screenshots (320, 360, 390, 768 and 1440 CSS px) were manually reviewed. Physical touch-device and manual NVDA/VoiceOver review remain outstanding.
- PR #10 (CALC-011 Map Scale) remains open Draft on an independent branch. Exact-head Run #636 passed Chromium, Firefox and WebKit tests/builds. It is not merged or deployed; Advanced work remains gated on Core stability.
- Do not credit PR #9 or #10 as released or deployed. Do not enable local units without the source-register approval checklist.
- Main post-merge CI for PR #12, [Run #640](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47495735039), completed PASS on merge commit `5c504c2d2c3380b004e7008d963f2f6f7310e093`; Chromium, Firefox and WebKit all passed tests and production build.


## Authoritative latest state — 2026-12-05 (after PR #17)
- Current `main` commit: `c61188f1f8f5c81a7e040d10a23f67d8d596c281`.
- Post-merge Core CI [Run #47502868903](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47502868903) completed PASS in Chromium, Firefox and WebKit.
- PR #17 exact-head CI [Run #47502689441](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47502689441) passed before squash merge. Its privacy-boundary regression test is now on main; this is source-level regression protection, not a completed provider/privacy/legal review.
- Latest independently verified Pages deployment remains commit `8bc41306922d202c95e73697d4eb09b7757e6eb4`, with successful post-deploy smoke [Run #47497759019](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47497759019). PR #17 changed tests/docs only; do not claim it was deployed as a new app build.
- Lighthouse workflow is configured, but no report artifact or performance baseline has been collected. QA-009 remains NOT VERIFIED; no LCP/TBT/CLS or Lighthouse score is available to report.
- PR #9 remains Draft pending physical touch-device and manual NVDA/VoiceOver review. PR #10 remains Draft/unmerged and outside the Core release.
- Weighted progress remains Core 24.5/60 = 40.83%; Full Product Vision 24.5/100 = 24.5%. No credit is assigned for docs, test or workflow automation alone.
\n\n## Current production state — 2026-12-06 (authoritative)\n\n- Latest deployed main commit: `92530ed70516c7ba0db7313242abafbb6a02e7bc`.\n- PR #32 and PR #33 are merged. PR #33 adds Circle Area, Trapezoid Area and Multiple Plot Area Aggregator in Bengali and English.\n- GitHub Pages production URL: https://apex-global-labs.github.io/Ban-Indlandcalculator/\n- Post-merge Pages deployment/live smoke: [47610637336](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637336), PASS. Cross-browser post-merge regression: [47610637253](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637253), PASS.\n- Lighthouse post-release artifact: [47610854595](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610854595), all 8 HTML/JSON reports inspected; see `docs/POST_RELEASE_LIGHTHOUSE_2026-12-06.md`.\n- Remaining gates: resolve Lighthouse-discovered accessibility/console issues; physical Android/iPhone, hardware keyboard, NVDA and VoiceOver acceptance; privacy/legal/provider review; regional conversion source approval.\n- PR #34 is a documentation-only reconciliation and does not change the production application.\n\nOlder entries below are chronological historical notes and may describe pre-release states. Use this checkpoint for current status.\n

## Authoritative current release state — 2026-12-06 after PR #35

- Latest main SHA (documentation-only PR #36): `4b4969fd37dff87145d1f020324c4ca82684ad5d`.
- Latest deployed application SHA (PR #35): `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`; PR #36 did not modify app source or deploy a new app build.
- PR #35 merged and deployed; it resolves the measured Lighthouse accessibility/console findings without changing calculator formulas, regional conversion factors, route registry or tool inventory.
- Post-merge Core CI [47613301890](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301890) PASS: Chromium, Firefox and WebKit, 107/107 tests each.
- Pages deployment and live smoke [47613301846](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301846) PASS: 32 routes, 5 assets, 32 sitemap URLs.
- Fresh live Lighthouse [47613580748](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613580748) PASS; all 8 reports inspected. Accessibility/Best Practices/SEO are 100 throughout; CLS 0 throughout. Mobile Homepage TBT 286 ms and Plot Perimeter LCP 2,587 ms require repeated lab sampling before treating as a performance regression.
- Physical-device Android/iPhone, hardware keyboard, NVDA and VoiceOver acceptance remains NOT VERIFIED on this exact SHA. Previous device reports from pre-PR32/33/35 main do not satisfy this gate.
- Privacy/legal/provider review and regional conversion source approval remain open. See `docs/PR35_POST_RELEASE_ACCEPTANCE_2026-12-06.md`.


## Final documentation reconciliation pointer — 2026-12-06

The authoritative current-state block near the top of this file and docs/DOCUMENTATION_RECONCILIATION_2026-12-06.md control present-day interpretation. Older chronological sections remain historical.

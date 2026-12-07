# Current QA / release checkpoint — 2026-12-07 (post PR #77; PR #78 candidate in progress)

**Current deployed main SHA:** `b0ee8f5d9b077e7457de0488b354d1149400351e`  
**Current deployed PWA cache:** `ban-ind-land-shell-v4`  
**PR #78 candidate branch:** `feat/release-gates-data-integrity-audit`; latest head to verify from PR page before relying on the run list.

- PR #75 exact-head Core/Lighthouse PASS; merged as `2144c80b414c4479cf5e220848caac07b75fe304`.
- PR #76 exact-head Core CI, Lighthouse and dependency audit PASS; merged as `9e1ac9f38dd4a486484ee64a722e9f265ae9a273`. Post-merge Core [47800725341](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47800725341), Pages release [47800725299](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47800725299), Lighthouse [47801441591](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47801441591) PASS.
- PR #77 exact-head Core [47802399991](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47802399991), Lighthouse [47802400086](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47802400086), dependency audit [47802400088](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47802400088) PASS; merged as `b0ee8f5d9b077e7457de0488b354d1149400351e`.
- PR #77 post-merge Core [47804905514](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47804905514), Pages release/live smoke [47804905523](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47804905523) PASS: 50 routes, 6 assets, 50 sitemap URLs.
- Post-deploy Lighthouse [47805577750](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47805577750), artifact 16054490480: 24 JSON + 24 HTML; A11y/BP/SEO medians 100, Performance medians 99 mobile/100 desktop, TBT/CLS medians 0; one mobile Homepage sample TBT 180 ms. Lab data only.
- Calculation test inventory: 64 pure-calculation cases; browser smoke covers 13 calculators, language/theme/mobile; Hindi suite covers all 13 Hindi calculator content entries and Workspace translations; PWA suite covers offline routes and user-approved activation/cache rollover.
- PR #78 candidate now includes: standalone plot plan creation, safe edit/update of an unsplit root, disabling independent child-boundary edits until an adjacent-plot rebalancing model exists, stricter tree/area validation, cut-line-to-child-geometry reproduction, Hindi report/Print and schema v1/v2/v3 backup tests, and PWA cache v4→v5 with old-cache cleanup coverage.
- PR #78 candidate exact-head Core CI, Lighthouse and dependency audit must all PASS. Do not mark candidate code or cache v5 as deployed until merge, post-merge Core, Pages deploy/live smoke and live Lighthouse pass.
- External / NOT VERIFIED: current-build physical device and row-level assistive-technology session, independent security/penetration review, qualified legal/privacy review, Search Console ownership/sitemap processing/indexing/organic results. Old Android/iPhone/keyboard/NVDA/VoiceOver record is user-reported for an earlier SHA.

Historical release ledgers remain below.
---

# Current QA / release checkpoint — 2026-12-07 (PR #72 / PR #73)

- **Current main SHA:** `f00d2949fa21899bb9a1b375665e6b2353d0b043`.
- **PR #72 exact-head Core CI:** [47781500716](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47781500716) PASS; Chromium, Firefox and WebKit.
- **PR #72 exact-head Lighthouse comparison:** [47781500762](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47781500762) PASS; same-runner baseline/candidate artifact uploaded.
- **PR #72 merge commit:** `06d24b0a5437c30fe34cf7fb53d5ae2ee21b5626`. Post-merge Core CI [47785252381](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47785252381) PASS. Pages deployment/release [47785252241](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47785252241) PASS: browser release verification and deployed route/asset/sitemap smoke (50 routes, 6 assets, 50 sitemap URLs).
- **PR #73 exact-head Core CI:** [47786863023](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47786863023) PASS; dependency audit [47786863094](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47786863094) PASS; Lighthouse comparison [47786863124](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47786863124) PASS, artifact 16045134568.
- **PR #73 merge commit:** `f00d2949fa21899bb9a1b375665e6b2353d0b043`. Post-merge Core CI [47788567770](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47788567770) PASS in Chromium, Firefox and WebKit. Pages release [47788567556](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47788567556) PASS: all three release browser jobs, deployment, and public deployed route/asset/SEO smoke checks.
- **Service-worker cache:** current `main` source declares `ban-ind-land-shell-v4`; PR #73's regression test covers cache rollover. This is source + CI evidence. A separate live interactive browser test confirming the Bengali labels and a real conversion after the update is **NOT RUN / NOT VERIFIED**.
- **Bangladesh unit coverage:** opt-in Decimal/Shotok 435.6 sq ft, Katha 720 sq ft, Chotak 45 sq ft and Bigha 14,400 sq ft; tests cover factor/inverse conversion, Bigha:Katha, Katha:Chotak and Acre:Shotok. Kani, Gonda/Ganda, Kora/Kara, Kranti and Til remain intentionally excluded.
- **Release limitations:** route/asset/SEO smoke is not a substitute for interactive conversion, physical PWA install/offline testing, physical-device/assistive-technology acceptance, field Core Web Vitals, Search Console indexing, or independent legal/security review.

The previous PR #68/#69 checkpoint remains historical below; this section is the current release evidence overlay.

---

# Current QA / release checkpoint — 2026-12-07 (PR #68 / PR #69)

- Application release commit: `7580cacfd47fa5465484aac21bc384788ec5c663`.
- PR #68 exact-head Core CI [47761181231](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761181231): PASS on `40dc5f18a122b121bdb1e12149944bd0af212483`, Chromium/Firefox/WebKit.
- PR #68 exact-head Lighthouse [47761181096](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761181096): PASS; 48 JSON + 48 HTML reports inspected. Candidate homepage visible-label audit passes all six samples; all eight accessibility medians 100; CLS medians 0. Mobile LCP/TBT deltas are not improvements and remain lab-only.
- PR #68 post-merge Core CI [47763363533](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763363533): PASS across Chromium, Firefox and WebKit.
- PR #68 Pages deployment/release [47763363486](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763363486): PASS; all three release-verification browsers, deployment and public smoke passed. Exact smoke output: **50 routes, 6 assets, 50 sitemap URLs**.
- PR #69 exact-head CI [47761449338](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761449338), post-merge Core CI [47761958660](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761958660), and Pages release [47761958626](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47761958626): PASS.
- Land-record editing: Edit prefill, update persistence, stable ID and createdAt preservation, updatedAt change, field updates and cancel/reset are source- and browser-tested.
- Bangladesh Decimal/Shotok profile is opt-in BD-04 only; traditional Bangladesh units remain disabled. Assam profile remains isolated.
- Physical-device/AT versioned records, independent security/legal/privacy review, Search Console/indexing, PWA physical install/offline, field CWV and broader regional-source approval remain NOT VERIFIED.

Full evidence: [PR68_PR69_RELEASE_EVIDENCE_2026-12-07.md](PR68_PR69_RELEASE_EVIDENCE_2026-12-07.md).

This checkpoint supersedes older status overlays below; historical run ledgers remain.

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

# QA Tracker

## Current authoritative checkpoint — PR #43 release + PR #44 provider disclosure candidate

**Current main SHA:** `dce87dce3f2815cdc08abfbf1c4295bb66e8b2ef` (PR #44 merged).  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**PR #44 exact-head Core CI:** [47621915192](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621915192) — Chromium, Firefox and WebKit tests/builds PASS.
**PR #44 post-merge Core CI:** [47622189520](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47622189520) — Chromium, Firefox and WebKit tests/builds PASS.  
**PR #44 Pages deployment:** [47622189642](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47622189642) — browser release gates, deployment and live smoke PASS. Exact smoke output: `Live Pages smoke PASS: 32 routes, 5 assets, 32 sitemap URLs.`  
**PR #43 Lighthouse:** [47621369968](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621369968) — three-sample live audit triggered after deployment; result/artifact pending at this checkpoint.  
**Privacy/security Gate A:** PARTIAL / NOT VERIFIED. Source review and public provider documentation assessment are recorded in [PRIVACY_SECURITY_TECHNICAL_REVIEW](PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md). PR #44 is merged and deployed; Bengali/English disclosures for GitHub Pages visitor-IP logging and Google Fonts request handling are live, with automated assertions. Provider infrastructure/site-specific logs cannot be independently inspected; reproducible dependency controls and qualified legal review remain open. See `PR44_FINAL_RELEASE_EVIDENCE_2026-12-06.md`.  
**Formal progress:** Core 24.5/60 = 40.83%; Full Product Vision 24.5/100 = 24.5%; Verified Release Gate 0 complete packages.

## Current gate summary

| Area | Current status | Evidence / limitation |
|---|---|---|
| Core CI | PASS | PR #43 post-merge run 47621129770, all three browsers |
| Pages deployment/live smoke | PASS | Run 47621129823; 32 routes, 5 assets, 32 sitemap URLs |
| Three-sample Lighthouse | PASS (sampled lab scope) | Run 47621369968; artifact 15975703041, 24 JSON + 24 HTML; all 8 medians P100/A100/BP100/SEO100, TBT0, CLS0; four routes only; see PR43 report |
| Source/data-flow review | PASS (scoped) | Named source files and targeted tests; not penetration testing |
| Provider transparency | PARTIAL / disclosed | GitHub Pages and Google Fonts public docs reviewed; privacy page updated in PR #44 |
| Dependency/SCA controls | NOT VERIFIED | No committed package lock; CI currently uses npm install --no-package-lock; 0 vulnerabilities reported for one ephemeral 3-package install is only a point-in-time result |
| Qualified legal/privacy review | NOT VERIFIED | No legal opinion; jurisdictional adequacy remains open |
| Regional conversion factors | NOT VERIFIED / withheld | Jurisdiction-specific authoritative sources and test vectors not approved |
| Search Console/indexing | NOT VERIFIED | Lighthouse SEO does not prove Google indexing |
| Physical-device / AT acceptance | USER-REPORTED VERIFIED PASS | Android, iPhone 17, hardware keyboard, NVDA and VoiceOver; metadata/checklist details absent |

The historical PR #42 checkpoint and older QA matrix/ledger below are retained for traceability only; they must not override this current overlay. PR #44 final release evidence is recorded in `PR44_FINAL_RELEASE_EVIDENCE_2026-12-06.md`.

# Historical QA Tracker — earlier checkpoint

**Historical status note:** The initial 2026-12-05 PR #28/#32 status was accurate at the time but is superseded by this 2026-12-06 checkpoint and PR #32–#41 evidence.



## Gate definitions
- **PASS:** test executed against a known commit/source version and evidence recorded.
- **BLOCKED:** a known dependency or defect prevents execution or release.
- **NOT VERIFIED:** evidence is absent, incomplete, or not reproducible.
- **IN PROGRESS:** work is actively underway.

## Historical authoritative checkpoint — PR #42 (superseded by current overlay above)

**Audited main SHA at PR #42 merge:** 6cca16510350db6a7e100989442943f0678f047d (PR #42 merged; documentation-only).  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Application implementation SHA:** ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d (PR #35). PR #39 changed workflow automation; PRs #41 and #42 were documentation-only. PR #40 was closed as superseded without merging. None changed calculator runtime.  
**Latest deployment workflow head:** 02d6c4dcac2a91bc1956a89ab0ebc99162525016 (PR #39).

Post-merge Core CI [47620360332](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47620360332) passed Chromium and Firefox but failed one WebKit assertion on the trust-page language-toggle test. The failure was traced to an assertion racing full-page navigation; PR #43 carries a wait-for-navigation test correction and must pass all three browser jobs before merge. This checkpoint supersedes older draft/pending status statements in the historical log below.

| Area | Current status | Evidence and scope |
|---|---|---|
| Core CI | PASS on PR #41; PR #42 post-merge follow-up OPEN | PR #41 exact-head run [47618722814](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47618722814) passed all three browsers. PR #42 post-merge run [47620360332](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47620360332) exposed one WebKit test-navigation race; PR #43 retest pending. |
| Pages deployment/live smoke | PASS | [47616585362](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616585362), 32 routes and required assets. |
| Three-sample Lighthouse | PASS | [47616833161](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161), artifact 15973688631: 24 JSON + 24 HTML, SHA-256 5e67359269828d305fd363264149448abcca99ae7bc5b03076df3a4cfbe9fc61. All reports A100/BP100/SEO100; contrast/console PASS; TBT/CLS median 0. Four representative routes only; lab data, not field CWV. |
| QA-001 Source integrity | PASS (scoped) | Current source and route inventory documented; deeper independent audit remains separate. |
| QA-002 Formula tests | PASS (automated scope) | Current cross-browser CI passes; not independent survey/legal certification. |
| QA-003 Invalid input | PASS (automated scope) | Browser regression covers validation/recovery; broader manual/adversarial review remains. |
| QA-004 Regional conversion | NOT VERIFIED / withheld | Jurisdiction-specific authoritative sources and test vectors not approved; regional units remain disabled. |
| QA-005 Regression | PASS (automated scope) | Exact-head Chromium/Firefox/WebKit regression passes. |
| QA-006 Mobile | PASS automation + USER-REPORTED physical acceptance | Android/latest Chrome and iPhone 17/latest Safari reported verified; device/OS/browser versions and route checklist absent. |
| QA-007 Desktop | PASS automated scope | Desktop viewport and cross-browser tests pass; hardware keyboard reported verified, session metadata absent. |
| QA-008 Accessibility | PASS for tested automation; manual USER-REPORTED PASS | Lighthouse A100 and targeted checks pass; keyboard/NVDA/VoiceOver reported verified. Not a full independently audited WCAG claim. |
| QA-009 Performance | PASS for sampled lab audit | Three-sample medians in THREE_SAMPLE_LIVE_LIGHTHOUSE report; mobile Homepage TBT 0 ms, Plot Perimeter LCP 1,532.3 ms vs 1,654.0 ms baseline. Four routes only; field CWV unverified. |
| QA-010 / QA-016 PWA | PASS automated scope | Merged PR #32/#33 and CI/deployment coverage; no detailed manual install/offline session log supplied. |
| QA-011 Privacy/security | PARTIAL; overall NOT VERIFIED | Scoped source review recorded in [PRIVACY_SECURITY_TECHNICAL_REVIEW](PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md); local-data/source guards exist. Google Fonts/provider logging, dependency/security assessment, infrastructure and qualified legal review remain open. |
| QA-012 SEO | PASS technical smoke; indexing NOT VERIFIED | 32-route, canonical/hreflang/sitemap checks pass; Search Console processing/indexing and rankings not established. |
| QA-013 Deployment | PASS | Pages deploy and 32-route live smoke pass. |
| QA-014 Manual device/AT | USER-REPORTED VERIFIED PASS | Android latest Chrome, iPhone 17 latest Safari, hardware keyboard, NVDA, VoiceOver. See USER_REPORTED_MANUAL_ACCEPTANCE addendum; not independently witnessed, metadata incomplete. |
| QA-015 Workspace/export | PASS automated scope | Save/restore/history/favorites/CSV/JSON/Print regression is covered in merged CI; user report does not itemize each manual flow. |

## Current test evidence (historical run ledger follows)

The authoritative current statuses are summarized above. Older run records below are retained for traceability and do not override the current checkpoint.


- [Run #69](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47335571859), commit `b94a6298b2403676bb98b03c7813b66a7d81993e`: `npm test` PASS (17/17); selected key-text contrast assertions pass at >=4.5:1 in both light and dark themes. This is targeted coverage, not a full WCAG audit.
- [Run #62](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47334864935), commit `da636d406c54f0a3a02b0b246f2473d72eed03e2`: `npm test` PASS; hero eyebrow contrast assertion passed against both specified gradient endpoints.
- Latest verification: [Run #69](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47335571859), exact head `b94a6298b2403676bb98b03c7813b66a7d81993e`; job `test` completed successfully. `npm test` passed (17/17); selected text contrast assertions passed at >=4.5:1 in both themes.
- Run #56 re-executed the corrected keyboard focus test after the Tab/Shift+Tab direction fix. The earlier run #45 remains historical evidence for the detailed viewport/keyboard coverage.

- Latest GitHub Actions run: [47335571859](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47335571859), job `test`, conclusion `success`.
- Exact code commit tested: `b94a6298b2403676bb98b03c7813b66a7d81993e`.
- Command: `npm test` (includes `node --check src/app.js` and `node --test`).
- Result: 17 tests, 17 passed, 0 failed (1 Playwright browser smoke + 16 calculation unit tests).
- Contrast checks: selected key text in light and dark themes, including `.how-section p`, passed the automated >=4.5:1 threshold.
- Browser: Playwright Chromium headless.
- Browser checks at 390×844: all five calculator flows and invalid ownership share; Bengali/English and light/dark toggles; no mobile horizontal overflow.
- Browser checks at 1440×900: all five calculator flows and known-answer outputs; no desktop horizontal overflow.
- Accessibility checks: all generated input/select controls have non-empty associated labels; clicking rectangle length label focuses its input; keyboard tab order reaches language toggle; visible focus outline is present; Enter activates rectangle calculator and submits keyboard-entered values, returning 96 m².
- Scope limitation: this is a targeted Chromium smoke/accessibility check, not a full WCAG audit, screen-reader review, reduced-motion audit, cross-browser matrix, or real-device test.

## Release blockers
- Cross-browser automated regression: PASS in Chromium, Firefox and WebKit (Run #78); real-device regression remains unverified.
- Regional conversion factors not yet approved.
- Full keyboard/focus/screen-reader accessibility remains unverified. Selected text contrast and a targeted set of non-text component boundaries have automated assertions; this is not a complete WCAG audit.
- Performance measurements and final privacy/security/legal-copy review remain incomplete. About, Contact, Privacy and Disclaimer pages are implemented, but their content and live behavior still require final review.
- GitHub Pages deployment and the automated post-deploy live smoke gate have since passed on commit `8bc41306922d202c95e73697d4eb09b7757e6eb4` (run `47497759019`). Independent physical-device testing, full manual accessibility, performance baseline and final privacy/security review remain open.

A visual preview or successful ZIP creation is not sufficient evidence for a QA PASS.


- [Run #73](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47336050964), commit `2bbb96fbbe832173b6280cc084af57749c6e1ad8`: `npm test` PASS (17/17); reduced-motion emulation verifies document scrolling becomes `auto` and calculator tab transition duration is zero.
- [Run #74](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47336223534), commit `3678ed7b29251ed7e005d17e0d3187deb8bb8171`: `npm test` PASS (17/17); checks calculator tab accessible names and `aria-pressed` state, result `role=status`, and validation `role=alert` assertions.
- Accessibility remains a targeted automated check, not a full WCAG audit or a substitute for manual NVDA/VoiceOver testing.


## Cross-browser regression evidence — 2026-12-04
- [Run #78](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47337168423), exact code commit `a5f207d70eba3ee5c8d960ff241e69bc8d7f6895`: Chromium, Firefox and WebKit matrix jobs all completed successfully.
- Each browser job ran `npm test`: 17/17 tests passed (1 Playwright browser smoke + 16 calculation tests), 0 failures.
- The keyboard focus-ring assertion now uses keyboard Tab navigation to reach the language control; all three engines passed the same assertion.
- Scope: automated headless CI browsers only. Real-device coverage, manual NVDA/VoiceOver review, full keyboard and non-text contrast audit remain outstanding. This does not establish a release PASS.

## Expanded responsive viewport evidence — 2026-12-04
- [Run #79](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47338043590), implementation commit `9ff9b6ad1e2e634fa350a66f3aa773c421372447`: Chromium, Firefox and WebKit matrix jobs all completed successfully.
- The browser test exercised 13 viewport widths: 320, 360, 375, 390, 414, 430, 600, 700, 768, 820, 1024, 1280 and 1440 CSS pixels.
- At each width, automated assertions checked document horizontal overflow, header brand/actions overlap, and calculator navigation/panel viewport bounds.
- All three headless browser jobs passed. This is expanded responsive automation, not physical-device/touch testing and not a full accessibility or release PASS.
- Remaining: non-text contrast audit, manual NVDA/VoiceOver review, broader keyboard review, physical-device validation, performance, privacy/security, SEO and release verification.


## Targeted non-text contrast evidence — 2026-12-04
- [Run #102](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47341602964), test-only commit `3b91d837f8097d6fbec7f234c44b74b9ee51108c`: Chromium, Firefox and WebKit all completed successfully.
- Each browser job ran 17 tests with 0 failures. The targeted boundary-contrast check covers `.quiet-button`, `.icon-button`, `.tool-tab`, `.calculator-panel`, `.field input` and `.field select` in light and dark themes, requiring at least 3:1 for the tested component/adjacent-background comparisons.
- The browser test waits 200 ms after switching to dark theme so the declared 150 ms CSS transitions finish before computed colors are measured. This resolves the earlier false failures caused by sampling intermediate transition colors; it does not change calculation logic.
- Gate: targeted automated non-text contrast check PASS. Not a complete WCAG 1.4.11 audit; untested states/components, manual review, real-device checks and screen-reader review remain outstanding.


## Expanded keyboard calculator-tab evidence — 2026-12-04
- [Run #106](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47342353036), test commit `a4041f4b41014c5534506bec25cfe24075ab702a`: Chromium, Firefox and WebKit matrix jobs all completed successfully.
- Added keyboard-only traversal across all five calculator tabs using Tab and activation using Space; asserts tab order, `aria-pressed` state and exactly one selected tab.
- Scope is this targeted headless-browser keyboard test. It does not constitute a complete keyboard accessibility audit or manual assistive-technology/device review.


## Calculator form keyboard traversal and error announcement evidence — 2026-12-04
- [Run #109](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47343219974), corrected test commit `9849c0f6d6b832a9e99bdbc08ac5648ca432a4c9`: Chromium, Firefox and WebKit matrix jobs all completed successfully.
- The automated browser test checks Tab traversal through input/select controls for all five calculators, focus reaching the submit button, Enter submission and updated result output.
- Invalid ownership input is checked for a visible, non-empty validation message with `role="alert"`.
- Scope: targeted headless-browser automation only. This is not a full keyboard accessibility audit, manual screen-reader review, or physical-device validation.


## Keyboard validation recovery evidence — 2026-12-04
- [Run #111](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47343968652), test commit `47d5ed5d92c8596f4c72f2880674b41e5e7c46f0`: Chromium, Firefox and WebKit matrix jobs all completed successfully.
- Added keyboard-only ownership-form recovery coverage: submit an invalid share, assert the visible non-empty `role="alert"` message, use Shift+Tab to return to the invalid numerator, correct the value, resubmit with Enter, and assert the expected result and cleared error message.
- Scope: automated headless-browser regression only; it does not establish full accessibility conformance or replace manual screen-reader and physical-device testing.


## Automatic invalid-field focus evidence — 2026-12-04
- [Run #114](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47344414362), test commit `d782ac56ccc074a3dff48b6adfb33b2205f6581d`: Chromium, Firefox and WebKit matrix jobs all completed successfully.
- On validation failure, the form now maps the validation message to its relevant control, applies `aria-invalid="true"` and `aria-describedby="form-error"`, and moves keyboard focus to that control. When the user edits the field, the invalid/described-by markers are cleared; successful resubmission clears remaining invalid markers.
- Updated browser regression asserts that an invalid ownership numerator receives focus immediately, is exposed as invalid and associated with the alert, can be corrected using keyboard input, and submits successfully without Shift+Tab recovery.
- Scope: targeted automated headless-browser verification; field mapping is based on current validation messages and is not a complete accessibility audit or manual screen-reader/device review.


## Invalid-field focus mapping regression — 2026-12-04
- [Run #119](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47345241044), tested commit `cb68f5cb1e679300345b3851950e5745bacbf976`: Chromium, Firefox and WebKit all passed; each browser job completed `npm test` successfully.
- Added browser assertions for 13 invalid numeric fields across the five calculators: converter (1), rectangle (2), triangle (2), quadrilateral (5), ownership (3). Each case verifies focus moves to the expected field, `aria-invalid="true"` is set, and `aria-describedby="form-error"` is applied.
- Quadrilateral Heron validation now carries contextual labels for the two triangles split by the diagonal; the mathematical area formula is unchanged.
- The browser regression dispatches the calculator's custom submit event directly for this matrix so browser-native required-field validation does not intercept the intended application validation path.
- Scope: automated headless-browser tests only; not a complete WCAG audit or manual screen-reader/physical-device verification.


## Invalid-field recovery across repeated submissions — 2026-12-04
- [Run #121](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47345785829), test commit `54f60506a8c77a567020dbdedea007c429855d7a`: Chromium, Firefox and WebKit all completed successfully; each browser job's `npm test` step passed.
- Added regression coverage for successive invalid and valid rectangle submissions: editing an invalid field clears its `aria-invalid` and stale `aria-describedby`; a later error focuses the newly invalid field and clears the previous field's invalid state; a successful submission clears the alert and invalid markers and returns the expected 63 m² result; a subsequent invalid submission announces a fresh error.
- Scope: targeted automated headless-browser regression only; not a complete WCAG audit or manual assistive-technology/physical-device verification.


## Quadrilateral geometry validation and field-focus regression — 2026-12-04
- [Run #128](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47346882612), tested commit `a1176b45e6e207231a59c43cb39cd1acb83f740e`: Chromium, Firefox and WebKit matrix jobs all completed successfully; each `npm test` step passed.
- Corrected invalid-field focus mapping so a message beginning with `Side A`, `Side B`, `Side C`, `Side D` or `Diagonal` maps to the corresponding control, avoiding substring collisions where a later side's message also mentions Side A.
- The calculation formula was not changed by this focus-mapping correction.
- Scope: automated headless-browser regression only; this does not establish full WCAG conformance, manual screen-reader review or physical-device verification.


## Exact geometry boundary regression — 2026-12-04
- [Run #132](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47347873610), test commit `2bd1d14`: Chromium, Firefox and WebKit matrix jobs all completed successfully; each `npm test` step passed.
- Added exact degenerate-triangle boundary cases for Heron validation and exact diagonal boundary cases for both triangles used by the quadrilateral split, alongside valid-geometry positive/finite-area cases.
- Corrected test expectations so the lower-bound case identifies the side that violates the triangle inequality; test data for the second split triangle keeps the first triangle valid, ensuring the intended boundary is actually exercised.
- This change is test-only; the calculation formula and application logic were not changed.
- Scope: targeted automated headless-browser CI only. Other geometry combinations, real-device checks and complete accessibility/release QA remain outstanding.


## Independent calculation integrity audit — 2026-12-04

- Audited `src/calculations.js` and the existing calculation test suite against the documented Core calculator scope.
- Confirmed the implemented base equations: area conversion through square-metre factors; rectangle length × width; triangle base × perpendicular height ÷ 2; Heron area for each of the two triangles defined by the ordered quadrilateral sides and interior diagonal; and ownership area = total area × numerator ÷ denominator.
- Geometry sufficiency: four ordered side lengths plus a specified diagonal determine the two component triangles only when the diagonal is an interior diagonal connecting A to C and both triangles satisfy strict triangle inequalities. The UI explains the interior-diagonal assumption. This is not a survey/boundary validation and cannot verify that user-entered vertices correspond to a real parcel.
- Regional units remain excluded pending jurisdiction-specific verified sources.
- Numeric integrity risks identified and addressed in source:
  1. Ownership numerator/denominator now require safe integers; integer-valued Numbers outside JavaScript's exact-integer range are rejected.
  2. Area outputs from conversion, rectangle, triangle, Heron, quadrilateral and ownership calculations reject overflow and underflow rather than returning Infinity, NaN or zero for a positive mathematical area.
  3. Heron calculation now uses a scaled Kahan/Heron expression to reduce avoidable overflow and cancellation for large and near-degenerate valid triangles, while retaining the same geometric formula.
- Added tests for unsafe ownership integers, numeric overflow/underflow, large valid Heron triangles and quadrilateral sum overflow. Source commits: `d21e2ac57c7481f61570783333f8a41e2e0e365d`, `7f3d39679494ea2f9ff8033cdb1c9d99c4c34661`, `84041376256eba4c698acb4585774005aeb28e41`; test commits: `fc74ee3e986218ed9bc1d264943aba4741f00369`, `310a699e66882ad2aa9dbcf1101320987e107f3a`.
- Initial calculation-integrity CI is now verified: [Run #146](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47349673229) passed Chromium, Firefox and WebKit on head `3a1a289fe28e3aa17b69993ef338dc76af236926`. Two follow-up numerical-stability refinements were then committed (`cb1ebb4` and `1d7c6e8`) to avoid intermediate overflow in valid triangle and ownership calculations; those latest commits require a fresh exact-head CI run before they can be marked PASS.
- Remaining audit limitations: extreme floating-point precision/underflow boundaries, independent external formula review, manual scenario checks, and legal/jurisdiction interpretation remain open. This targeted change is not a full geometry proof or release QA.


## Calculation integrity regression verification — 2026-12-04

- [Run #146](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47349673229) completed successfully on test-fix head `3a1a289fe28e3aa17b69993ef338dc76af236926`.
- Chromium, Firefox and WebKit matrix jobs all completed; each `npm test` step passed.
- This verifies the current safe-integer checks, numeric-range guards, scaled Heron implementation and added large-triangle / underflow / overflow test cases on the tested head.
- Earlier intermediate runs #140–#145 included failures while the boundary expectations and precision cases were being corrected; they are retained as development history and are not treated as successful gates.
- Scope remains targeted automated regression. This does not certify every possible floating-point input, independently validate land-survey assumptions, or complete manual/device/accessibility/release QA.


- Follow-up CI runs #149 and #150 exposed one stale test expectation: the triangle case `base=1e308, height=2` had been expected to throw even though the revised divide-first calculation correctly returns the finite area `1e308`. Updated that assertion to the correct finite result; the code change itself remains as designed. New exact-head verification is pending for test commit `caaf9334f55997615af99d9ea27ba952f6825aa9`.


- Final follow-up verification: [Run #151](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47350355336) passed on test commit `caaf9334f55997615af99d9ea27ba952f6825aa9`; Chromium, Firefox and WebKit all completed successfully and each `npm test` step passed.
- The stale triangle overflow expectation was corrected to assert the mathematically valid finite result. This closes the pending automated regression check for the current numerical-stability refinements; it does not constitute exhaustive numerical proof or release approval.


## Ownership validation field-specific feedback regression — 2026-12-04

- [Run #158](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47353340589) passed on source head `b1fc908c97e6c1cf07f554759aec2b14370dd21d`: Chromium, Firefox and WebKit jobs completed successfully, and each `npm test` step passed.
- Ownership numerator and denominator validation now use distinct safe-whole-number messages; browser regression checks verify that an invalid denominator focuses the denominator field and an invalid numerator focuses the numerator field.
- Fixed the UI error-message matcher to recognize the singular phrase `whole number`, so these specific validation errors are translated/displayed rather than falling through to the generic calculation error.
- This closes the targeted automated regression for ownership safe-integer field feedback. It does not complete the full usability audit, manual accessibility/device checks, or release QA.


## Localized ownership validation feedback regression — 2026-12-04

- [Run #163](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47354093846) passed on exact test head `8b139178828bfb8920b1f5c4d39cdfdeb8309a80`.
- Chromium, Firefox and WebKit browser regression jobs all completed successfully; each `npm test` step passed.
- Browser coverage verifies the unsafe denominator message in Bengali and English, and the unsafe numerator message in English. The test explicitly switches to Bengali before asserting Bengali copy because earlier smoke checks had changed the page language.
- The prior Run #162 failure was a test setup/locale-state issue, not a calculation failure. This closes the targeted localized ownership validation regression only; broader manual accessibility/device and release QA remain open.


## Numeric input and ownership fraction validation regression — 2026-12-04

- [Run #165](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47354567190) passed on exact test head `f59bd26d1ffd12d7eef445cad2cd71bd015f07a3`.
- Chromium, Firefox and WebKit browser regression jobs all completed successfully; each `npm test` step passed.
- Added unit coverage for blank and whitespace-only values, negative values, Infinity, -Infinity, NaN, string Infinity and numeric overflow strings across area conversion and rectangle calculations.
- Added ownership fraction coverage for decimal, zero and negative numerator/denominator values, plus valid numeric-string inputs.
- This closes the targeted automated input-boundary regression only. UI-specific browser coverage for all malformed text forms, manual device checks, and full release QA remain open.


## Calculator form numeric validation browser regression — 2026-12-04

- [Run #167](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47354930065) passed on exact test head `069ba13a581087c4b80f41c0ee10efe454703d8f`.
- Chromium, Firefox and WebKit browser regression jobs all completed successfully; each `npm test` step passed.
- Browser tests verify that empty and negative rectangle dimensions focus the correct field and announce validation feedback, and that fractional ownership numerator/denominator values focus the correct share field with safe-whole-number feedback.
- This closes these targeted browser-level invalid-input scenarios only; exhaustive malformed-input coverage, manual device checks and release QA remain open.


## Area conversion intermediate-overflow regression — 2026-12-04

- [Run #170](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47355242673) passed on exact code/test head `2b1945cbd82f14b548a7435adaaf55b48186b0f7`.
- Chromium, Firefox and WebKit browser regression jobs all completed successfully; all `npm test` steps passed.
- Added coverage for converting a very large finite Acre input to Hectares where the final converted result remains finite. Conversion now forms the unit ratio before multiplying, avoiding an unnecessary intermediate square-metre overflow.
- This records the targeted numeric regression only; broader numeric-boundary review, manual device checks and release QA remain open.


## Area conversion pairwise round-trip regression — 2026-12-04

- [Run #172](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47355905225) passed on exact test head `18a3f34afd5543eebd2ef696433c5b213fab429d`.
- Chromium, Firefox and WebKit browser regression jobs all completed successfully; each `npm test` step passed.
- Added identity-conversion and pairwise forward/reverse round-trip checks for all four supported units: square metre, square foot, acre and hectare (16 source/destination pairs), using an explicit floating-point tolerance.
- No conversion factors or calculator formulas were changed. This closes the targeted conversion-pair regression only; manual device checks and full release QA remain open.

## Area result display precision regression — 2026-12-04

- [Run #47356709677](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47356709677) passed on exact test head `a6978b51b29abed20be0b1f03a249b9b97aa3daa`; Chromium, Firefox and WebKit jobs all completed successfully and each `npm test` step passed.
- Audit found that the previous four-decimal default could display a valid small positive area as `0`, despite a non-zero internal calculation.
- Updated display formatting to retain up to 12 fractional places, first normalizing to 12 significant digits to suppress avoidable binary floating-point noise. Explicit percentage formatting with two decimal places remains supported.
- Added unit tests for small positive values down to `1e-12`, significant-digit normalization, grouping and two-decimal rounding, plus a browser test proving that the minimum allowed rectangle dimensions display `0.000000000001 m²` rather than zero.
- No calculation formulas or conversion factors changed. This closes the targeted display-rounding regression only; manual device checks, locale-specific number-format review and full release QA remain open.


## Locale-specific Bengali and English result formatting — 2026-12-04

- [Run #163](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47357680729) passed on exact tested head `d02384c795249503c64c1df6e0e04925f06d840d`; Chromium, Firefox and WebKit browser regression jobs all completed successfully, and each `npm test` step passed.
- Result formatting now follows the selected interface language: Bengali uses `bn-BD` numerals and English uses `en-IN` numerals/grouping.
- Unit tests cover both locales and small Bengali-formatted values. Browser coverage verifies a Bengali result and then switches to English and verifies Indian-style digit grouping.
- Existing smoke-test expectations were updated to match the Bengali-first default UI; the tests explicitly verify locale state where required.
- No calculation formulas or conversion factors changed. This closes the targeted locale-formatting regression only; manual device checks, broader locale review and full release QA remain open.


## Locale number-formatting rounding-boundary regression — 2026-12-04

- [Workflow run #185](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47358464630) passed on exact test head `f17c60c46ae687a114807b85867c6c98375cdde5`.
- Chromium, Firefox and WebKit browser-regression jobs all completed successfully; each `npm test` step passed.
- Added explicit rounding-boundary assertions for English and Bengali locales, including values immediately below and at half-cent rounding boundaries, carry into the next integer grouping, and Indian digit grouping.
- No calculation formulas, conversion factors or calculator behavior changed; this is a targeted display-formatting regression only. Manual device checks, broader locale review and full release QA remain open.

## Public trust and policy pages — 2026-12-04
- Implemented four standalone pages: About, Contact/Feedback, Privacy Policy and Disclaimer.
- Added homepage footer links to all four pages.
- Contact route uses the repository's public GitHub Issues page; no private address, phone number or personal email is exposed.
- Privacy text reflects the current source audit: calculator inputs are processed in-browser; no app-server submission, database, account, or localStorage persistence is implemented. It discloses Google Fonts as a third-party request and distinguishes hosting/provider technical logs.
- Disclaimer explains preliminary-estimate limitations, quadrilateral assumptions, regional-unit variation, and the need for professional verification for legal/survey decisions.
- Browser regression verifies each page's H1 and home link, plus all four homepage footer links.
- Exact tested commit: `ac4b6bb8f980a142f5e2e8cee7d392b0293afb9e`.
- [GitHub Actions run #188](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47359784806): **PASS**, Chromium, Firefox and WebKit jobs completed successfully; `npm test` passed in each browser.
- Remaining: legal/privacy copy review; hosting-provider privacy/logging details; canonical public domain and deployment verification; broader SEO/indexing work. This is not a release or monetization approval.

## Bilingual calculator examples and FAQs — 2026-12-04

- Added calculator-specific worked examples and FAQs in Bengali and English for all five current tools: area converter, rectangle, triangle, quadrilateral and ownership share.
- Content states the applicable formula, units and important limitations; regional Katha/Bigha conversion remains disabled pending jurisdiction-specific source verification.
- Browser regression checks that each tool renders a Bengali example and FAQ, then switches to English and verifies English-only content.
- Corrected a Unicode-range assertion in the browser test after the first test version falsely matched English text.
- [Run #47362882734](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47362882734) passed on exact test head `c51fad25dcbb6c24fa7ac74479206f3185dd26b7`; Chromium, Firefox and WebKit all passed.
- This closes the bilingual example/FAQ rendering check only. Dedicated calculator URLs, static per-tool SEO metadata, canonical/hreflang and full indexing validation remain open.


## Dedicated bilingual calculator routes and SEO smoke checks — 2026-12-04

- Added five dedicated Bengali calculator pages and five dedicated English calculator pages, one for each implemented calculator. Shared runtime and calculation formulas are reused; no duplicate engine was introduced.
- Each page includes language-specific source title and meta description, a formula explanation, worked example, FAQ and four related-calculator links. Homepage navigation links to all five calculator pages in each language.
- Browser regression checks the ten routes, `html[lang]`, selected calculator, metadata presence, example/FAQ content and related links; source-level checks confirm content is present in static HTML rather than relying only on JavaScript-rendered text.
- [Run #47365821536](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47365821536): **PASS**, Chromium, Firefox and WebKit all completed successfully on exact test head `b9ac59da298139c5f79f8a653674163eedee1bb9`.
- Remaining: content/formula editorial review, canonical and hreflang implementation, sitemap generation after production hostname confirmation, structured data review, and actual deployment/indexing verification. Passing browser CI does not prove Google has indexed these pages.


## Unique static SEO metadata regression — 2026-12-04

- Extended the bilingual calculator route test to extract the source-level HTML title and meta description for all ten calculator URLs and assert that all ten titles and all ten descriptions are unique.
- Corrected a malformed regular-expression delimiter in the test itself; no application calculation logic changed.
- [Run #47367354565](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47367354565): **PASS**, Chromium, Firefox and WebKit all completed successfully on exact head `e2cbd9a5551b4bd73fa77fbea4177d35163dcc0c`.
- A separate follow-up adds WebApplication JSON-LD and visible breadcrumb navigation; its browser validation is pending and is not covered by this run.


## Structured data and visible breadcrumbs — 2026-12-04

- Added static Schema.org `WebApplication` JSON-LD to Bengali and English homepages and all ten calculator routes. Every block parses as JSON, has the expected schema type, and declares `inLanguage` consistent with the page language.
- Added visible responsive breadcrumb navigation to all ten calculator routes; each has exactly one navigation landmark, two ordered-list items and a current-page marker.
- Browser regression covers source HTML and rendered pages. An initial attempt failed because the test used an invalid regex literal; fixed by extracting the JSON-LD script using explicit opening/closing tag positions. Application code was not implicated in that failure.
- [Run #47368640622](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47368640622): **PASS**, Chromium, Firefox and WebKit all completed successfully on exact test head `5a465a31ce739473c71aa25497e7ab4dfb2e174e`.
- Sitemap, canonical URLs, hreflang and absolute BreadcrumbList item URLs remain pending production-host confirmation. JSON-LD presence is not a guarantee of Google rich-result display or indexing.


## Calculator formula examples and structured data regression — 2026-12-04

- Added browser-level formula/example assertions for the five implemented calculators, covering Bengali and English public routes; also verified the English homepage WebApplication JSON-LD.
- [Run #47369309456](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47369309456): **PASS**, Chromium, Firefox and WebKit all completed successfully; each browser job ran `npm test` successfully on exact head `fe2771933959b0e03bff1e11b935033e6232f309`.
- This confirms automated regression coverage for the current examples and schema. It is not a substitute for independent legal/editorial review or Search Console indexing evidence.


## Sitemap, SEO metadata, structured data and project-path QA — 2026-12-04

- [Run #47376408007](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47376408007), exact commit `ef0787aecb6a2bc25ea9c69e36100965fe77f0ec`: **PASS** across Chromium, Firefox and WebKit; `tests/indexable-seo.test.js` verifies unique non-empty titles and meta descriptions on all 16 indexable routes.
- [Run #47376658211](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47376658211): **PASS** across Chromium, Firefox and WebKit; `tests/structured-data.test.js` validates the WebApplication JSON-LD on all 12 homepage/calculator routes.
- [Run #47376949494](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47376949494), exact commit `06299ea1d280740b933b7bef68338708a7232733`: **PASS** across Chromium, Firefox and WebKit, including `npm test`. Expanded project-path browser regression exercised all 16 allowlisted routes and local CSS/JS asset prefix handling under simulated `/Ban-Indlandcalculator/` deployment path.
- The initial expanded route test found and fixed a test-server directory-index mapping issue for `/en/`; this was a test harness correction, not a product-route change.
- QA-012 remains **IN PROGRESS / NOT RELEASE VERIFIED**: metadata and structured data source checks pass, but canonical/hreflang, live sitemap fetch, live route/asset checks, and Search Console processing remain outstanding until GitHub Pages URL/configuration is confirmed.
- QA-013 deployment remains **NOT VERIFIED**. No production deployment has occurred.


## Production artifact and SEO URL build verification — 2026-12-04

- Added a deterministic production staging build that outputs only public site files, all 16 indexable routes, self-referencing canonical URLs, reciprocal `bn`/`en` alternates for six page pairs, and a matching 16-URL sitemap.
- One shared bilingual route registry is reused by the build and bilingual SEO tests; the sitemap allowlist remains the single indexable-route inventory.
- Build tests validate canonical uniqueness/self-reference, reciprocal alternate sets, sitemap count, required public assets, exclusion of docs/tests, and rejection of invalid or missing base URLs.
- [Run #47378156399](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47378156399), exact commit `6e6a141f37f7156a6556dc811f23809aa872f05d`: **PASS** in Chromium, Firefox and WebKit. Each browser job passed both `npm test` and the production `npm run build` command.
- This is build-artifact verification only. The base URL used in CI is a fixture, not proof of GitHub Pages settings or a live deployment. QA-012 remains IN PROGRESS pending live URL, HTTP, canonical/sitemap fetch and Search Console checks; QA-013 remains NOT VERIFIED.


## Controlled deployment workflow preparation — 2026-12-04

- Added `.github/workflows/deploy-pages.yml` as a manual-only deployment workflow. It requires a supplied verified base URL, runs Chromium/Firefox/WebKit test and production-build gates, and deploys only from `main` after all quality jobs pass.
- The workflow has not been dispatched; this is workflow preparation, not a production deployment. Pages settings and the live public URL remain NOT VERIFIED.


## Latest build and documentation CI confirmation — 2026-12-04
- [Run #47378905906](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47378905906), exact documentation commit `1e064d577b2e16cf0058d36fdb06e27a3d7e060f`: **PASS**. Chromium, Firefox and WebKit jobs each completed `npm test` and `npm run build` successfully.
- This confirms the latest documentation commit does not break the cross-browser test/build pipeline. It does not change the remaining live-hosting or release blockers.


## Draft release PR verification — 2026-12-04
- Draft [PR #1](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/1) created from `feat/core-calculator-rebuild` into `main`; it remains open, draft, and unmerged.
- PR head: `1d4c9ef083af117d96b9369bdf3f31e26edbd684`; [Run #47379958085](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47379958085) passed Chromium, Firefox and WebKit. Each job completed both `npm test` and `npm run build`.
- User-provided Settings screenshot confirms GitHub Pages Source = GitHub Actions and Enforce HTTPS enabled. It does not show a deployed site URL or deployment result.
- Live site and sitemap could not be inspected through the external page-open check; status remains NOT VERIFIED, not PASS or FAIL.
- PR is a review container only. No merge, release or deployment has occurred.


## SEO content and accessibility review — 2026-12-04

### SEO content review
- Reviewed all 10 dedicated calculator pages (5 Bengali + 5 English).
- Each page has a distinct title and description, a visible formula/assumption section, a worked example, and at least one relevant FAQ.
- The area converter explicitly limits supported units to m², ft², acre and hectare; regional Katha/Bigha are deferred pending jurisdiction-specific verification.
- Rectangle and triangle pages state same-unit / perpendicular-height assumptions. The quadrilateral page explains the interior diagonal, Heron split and geometry limits. Ownership share explains numerator/denominator and disclaims legal proof of ownership.
- The reviewed examples are arithmetically consistent with their stated formulas.
- This is a focused content review of the current 10 calculator pages, not a claim that all future tools or all search-quality factors are complete.

### Accessibility source review
- Browser regression contains keyboard-only navigation, visible focus, targeted text/non-text contrast checks, semantic breadcrumb/current-page checks, calculator tab state assertions, and mobile viewport overflow checks.
- Calculator fields are dynamically created with associated HTML labels; validation adds aria-invalid and aria-describedby references.
- These checks are useful targeted regression coverage, but do not constitute a complete WCAG 2.1 A/AA conformance audit. Full screen-reader testing, comprehensive component/state contrast coverage and manual assistive-technology review remain outstanding.

### Release decision
- Keep PR #1 in Draft until remaining accessibility review and final live deployment validation are complete.
- No merge or deployment has occurred.


## Accessibility audit follow-up — 2026-12-04

### Source and automated regression findings
- Semantic landmarks are present: header, main, calculator navigation, footer and breadcrumb navigation on dedicated calculator pages.
- The five calculator controls are generated with associated native label elements. Tab buttons expose aria-pressed state; calculation results use a status/live region; validation marks invalid controls with aria-invalid and associates the error text using aria-describedby.
- Keyboard regression verifies tab navigation, visible 3px focus outlines and Enter activation. Browser regression also checks targeted WCAG text contrast and non-text component boundary contrast, plus mobile viewport overflow.
- Reduced-motion preference is respected in CSS by disabling smooth scrolling and transitions.
- These are source and automated checks only. No real screen-reader session (NVDA, VoiceOver or TalkBack) was performed in this environment; dynamic form announcements and reading order therefore remain unverified with assistive technology.
- Full WCAG 2.1 A/AA conformance remains NOT CLAIMED until manual assistive-technology and broader page-state checks are completed.

### Release status
- Latest QA documentation commit: 2f478992b96b292889e18a9d8d3a18ac478ed254.
- [CI run #47382568927](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47382568927) passed all three browser jobs; each ran npm test and npm run build.
- PR #1 is merged. Manual assistive-technology review and live production verification remain pending.


## Seven calculators and 20-route QA update — 2026-12-04
- Polygon Area and Plot Perimeter now have Bengali and English static entry pages, raising dedicated calculator pages from 10 to 14 and sitemap allowlist from 16 to 20 URLs.
- Calculation tests now cover rectangle polygon known-answer area, concave polygon, reversed vertex order, blank coordinates and self-intersection rejection. Browser tests cover polygon area and perimeter in both language homepages and blank-coordinate validation.
- CI Run #442 (`47390682278`) failed on three stale expectations: bilingual pair count 6 vs 8, WebApplication route count 12 vs 16, and a browser worked-example minimum-length assertion. These are corrected in later commits; latest head Run #453 (`47391150890`) is in progress. No PASS claim until all three browsers complete successfully.
- Regional Katha/Bigha/Decimal factors remain disabled pending jurisdiction-specific authoritative verification. GitHub Pages deployment and live sitemap retrieval remain NOT VERIFIED.


## Git history normalization — 2026-12-04
- Rebased the exact feature tree onto the current `main` commit using a new single-parent commit; no tracked project files were removed or altered by the tree normalization itself.
- Previous branch ancestry was 470 commits ahead / 4 behind and GitHub reported the PR as non-mergeable. Current compare is expected to be 1 commit ahead / 0 behind; verify after branch update.
- The earlier WebKit installation was still running on the old SHA and does not validate the normalized branch. Exact-head Chromium, Firefox, WebKit, `npm test`, and `npm run build` must all pass before review/merge.


## Post-merge exact-head release checkpoint — 2026-12-04
- PR #1 merged to `main`: `c33ed62add624a7860aec581ba1d412058a61d64`.
- Final tested PR head: `4734edd1bb8c2f5586a4a089dbb9d8f7839f3d5e`.
- [Push Run #476](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47393340668) and [PR Run #477](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47393350449) both completed successfully. Each run has Chromium, Firefox and WebKit jobs; every job passed `npm test` and `npm run build`.
- Bilingual route registry: 8 pairs. Indexable sitemap allowlist: 20 unique URLs. Dedicated calculator pages: 14 (7 tools × 2 languages).
- Branch ancestry issue was repaired before merge; PR final comparison was 2 commits ahead / 0 behind and GitHub reported mergeable state `clean`.
- Pages deployment workflow was manually dispatched once and succeeded in Run #1; after the Node 24 workflow update, a fresh deployment is pending. The GitHub Pages expected URL and sitemap could not be inspected through the available web fetch; this is NOT VERIFIED, not a claimed HTTP failure.
- Remaining release gates: dispatch Pages workflow from `main` with `https://apex-global-labs.github.io/Ban-Indlandcalculator/`, verify all 20 URLs/assets and sitemap over HTTPS, then complete performance, physical-device, manual assistive-technology and privacy/security review.


## Production deployment and post-deploy verification — 2026-12-04

### QA-012 — SEO routes and sitemap
- Source/build gate: **PASS**. Production build generates canonical URLs, reciprocal hreflang for eight bilingual pairs and a unique 20-URL sitemap; main branch contains 20 HTML routes.
- GitHub Pages deployment: **PASS** in [Deploy Run #1](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47395417680), including all three browser test/build jobs.
- Live HTTPS fetch of homepage, 20 routes, static assets and `sitemap.xml`: **NOT VERIFIED**. Web fetch and local HTTP attempts could not resolve the host from this environment. Do not treat tool network failure as a site failure or a site PASS.
- Search Console submission and sitemap processing: **PENDING**.

### QA-013 — Deployment
- GitHub Actions Pages deployment: **PASS**. Run #1 completed successfully and reports the configured project URL `https://apex-global-labs.github.io/Ban-Indlandcalculator/`.
- Deployed artifact source commit: `f4b59fa11d4968fb7767c07b22501b48b50d487b`.
- Public external HTTP smoke test of the live deployment: **NOT VERIFIED** because outbound DNS resolution failed in the current environment.

### Remaining post-release QA
- Physical-device mobile testing, performance/Lighthouse measurements, manual screen-reader/assistive-technology testing and legal/privacy review remain outstanding.
- Regional Katha/Bigha/Decimal factors remain disabled pending jurisdiction-specific authoritative sources and internally consistent test vectors.


## Current CI follow-up — Node 24 workflow update — 2026-12-04
- Run #480 [47397142088](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47397142088) is on main commit `7908a49cf19b33243c4d0b5fd4096d9f4bda60cd`.
- Chromium browser regression: **PASS**. WebKit browser regression: **PASS**. Firefox browser regression: **IN PROGRESS** (Playwright installation). Overall run is not yet PASS until Firefox completes successfully.
- GitHub Pages deployment job was aligned to Node.js 24 and Actions v7. A fresh deployment is still required to validate the updated deploy job.
- Live HTTP validation of the homepage, all 20 sitemap URLs, assets and sitemap XML remains **NOT VERIFIED**; tool-side DNS/network failure is not a site failure result.


## Latest CI and deployment reconciliation — 2026-12-05
- Current main commit at verification: `392880bf27b489f45698b5ab9e3abd429382fc29`.
- Core CI Run #485 ([47398466397](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47398466397)) completed successfully on the current main commit: Chromium, Firefox and WebKit each passed `npm test` and `npm run build`.
- GitHub Pages Deploy Run #3 ([47398466548](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47398466548)) completed successfully: all three release-verification browser jobs, production build, Pages artifact upload and deploy job passed. The deployed code corresponds to main commit `392880bf27b489f45698b5ab9e3abd429382fc29`.
- This supersedes earlier notes that Run #480/#484/#485 or a fresh deployment were still pending. Those earlier entries are retained as historical checkpoints.
- Public live HTTPS checks for the homepage, 20 sitemap URLs, assets and `sitemap.xml` remain **NOT VERIFIED** because DNS/network access from this execution environment has not produced a usable HTTP response. This is not evidence of site failure.
- Search Console submission/processing, physical-device QA, Lighthouse/performance measurements, manual assistive-technology review and final privacy/legal review remain pending.
- Weighted implementation progress remains **Core 24/60 = 40%** and **Full Product Vision 24/100 = 24%**. CI and deployment are QA/release evidence, not new feature implementation credit.


## Reset/Copy, localized polygon validation and trust-page QA — 2026-12-05
- [Run #47402704478](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47402704478), exact head ec646ba06fece4e374171522940b2757dcd47947: Chromium, Firefox and WebKit all PASS; each completed tests and production build. This includes Reset/Copy workflow tests and localized duplicate-consecutive-polygon-vertex validation.
- [Run #47403085254](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47403085254), exact head f674aa7732a5a35d8ad730a21aeeae114b1bf609: Chromium, Firefox and WebKit all PASS; each completed tests and production build. About-page tool/action accuracy and Privacy-page clipboard disclosure assertions are included.
- Latest follow-up df00b591 fixes repeated-copy behavior by preserving the original calculation text; test ba9b1f0 verifies repeated copy does not copy the success message. Latest exact-head CI and GitHub Pages deploy are pending. Older failed runs were caused by test expectation/sequence issues and are superseded by the passing runs above; they are not evidence of a current production failure.
- Public HTTPS checks, Lighthouse/performance, physical-device QA, manual screen-reader review and final legal/privacy review remain outstanding.


## Repeated-copy regression verification — 2026-12-05
- [Run #47403215767](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47403215767), exact test head ba9b1f092e677972254c284141b92868a94f7db3: Chromium, Firefox and WebKit all PASS; every browser completed npm test and npm run build. The repeated-copy test confirms the copied payload remains the original result plus calculation detail even after a previous copy success message.
- This closes the current Reset/Copy code-and-test QA loop. GitHub Pages deployment workflow [Run #47403193323](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47403193323) remains pending at the time of this note. Live HTTP verification is still NOT VERIFIED.


## Search & Filter deployment verification — 2026-12-05
- Search & Filter implementation is present on all seven calculator tabs and 14 dedicated Bengali/English calculator routes. Localized search, filtering, result status, fallback selection, clear behavior and Escape-to-clear are covered by browser regression tests.
- Exact head: `5a3e0cf6b1bc8178159d7f285b244467cf2b24cb`.
- [GitHub Pages Deploy Run #47406666610](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47406666610) completed successfully. Chromium, Firefox and WebKit release-verification jobs each passed `npm test` and `npm run build`; Pages deployment succeeded.
- Separate Core CI [Run #47406666613](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47406666613) was still in progress at the time of this entry (Firefox/WebKit passed; Chromium pending).
- Deployment success does not prove external HTTP reachability. Homepage, all dedicated public routes, assets and `sitemap.xml` remain NOT VERIFIED by live HTTP from this environment.
- Remaining release acceptance: public smoke tests, physical-device checks, Lighthouse/performance, complete accessibility/manual assistive-technology review, and final privacy/legal review. Regional traditional-unit factors remain intentionally disabled pending jurisdiction-specific approval.


## Independent geometry invariant audit — 2026-12-05
- Added `tests/calculation-invariants.test.js` with an independent BigInt shoelace oracle and invariant checks for reversed winding, cyclic vertex rotation, translation and uniform scaling across rectangle, concave, irregular and triangular fixtures.
- Added permutation checks for Heron triangle inputs, rectangle quadrilateral diagonal-split invariance, and perimeter overflow/input-shape rejection.
- Exact PR head: `44e53ecf7b1bb0b7fc67f33542ec3d146a4e9368`.
- [PR CI Run #47407866598](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47407866598): Chromium, Firefox and WebKit all **PASS**; each browser job completed `npm test` and `npm run build`.
- [PR #2](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/2) merged after exact-head CI passed. Merge commit: `8a755c5e1a69800a3f39d8b2cfde6879ea5afc84`.
- Post-merge main-branch browser checks were queued at the time of this entry; their completion must be verified separately.
- Scope: tests-only. No production calculation formulas, UI, routes, unit conversion factors or runtime behavior changed. This adds independent regression confidence; it is not a formal mathematical proof or a full release QA PASS.


## Flexible Polygon vertex input — 2026-12-05
- Implemented dynamic 3–12 vertex coordinate input on the Polygon calculator, with Bengali/English Add/Remove controls, coordinate preservation when changing vertex count, and calculation over the selected ordered points.
- Updated both dedicated Polygon SEO pages and localized descriptions/FAQ to describe 3–12 vertices.
- Added browser regression coverage for default four points, add/remove boundaries (3 and 12), and a triangle calculation.
- PR #5 merged as `f833b2cfb43c0d24acd66d9f7932089e4ed45b34`: https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/5
- Exact-head CI [Run #47412268749](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47412268749): Chromium, Firefox and WebKit each passed `npm test` and `npm run build`.
- Merge is confirmed. A post-merge main-branch run and a new GitHub Pages deployment have not yet been verified; do not claim the flexible input is live until deployment succeeds and public smoke checks are performed.
- Scope is limited to Polygon input and its localized content/tests; calculation core formulas remain unchanged. This feature does not establish survey/legal parcel accuracy.


## Flexible Polygon input regression and metadata correction — 2026-12-05
- PR #7 merged to main as `cf9956cdf43e396836e8d4589179fdb2716184c5`.
- Exact-head CI [Run #544](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47412916764) passed Chromium, Firefox and WebKit. Each browser ran `npm test` and `npm run build` successfully.
- Added browser assertions that existing X/Y coordinate values remain unchanged when adding a vertex.
- Corrected Polygon page WebApplication JSON-LD: English description now identifies Polygon Area rather than Ownership Share; Bengali description now accurately states the 3–12 coordinate scope.
- This is regression/metadata QA evidence; no additional weighted implementation points are assigned. Public Pages deployment and live HTTP verification remain separate acceptance items.


## December 5 follow-up — regional sources, visual review and performance tooling
- Regional source research was merged in PR #11; [Run #637](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47495401173) passed Chromium, Firefox and WebKit tests/builds. The source register documents conflicting official Bangladesh values and state/district-specific Indian units. Runtime regional factors remain disabled.
- Read-only Lighthouse workflow was merged in PR #12. Its PR validation [Run #639](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47495598520) passed all three browsers and builds. The workflow has not yet been manually dispatched; QA-009 remains NOT VERIFIED until reports are collected and reviewed.
- PR #9 screenshot review: all five Firefox full-page widths (320/360/390/768/1440 CSS px) were inspected from [Run #593](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47492368773). This is screenshot review only, not physical-device or manual assistive-technology testing.
- PR #10 Map Scale automated acceptance: [Run #636](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47495298908) passed Chromium, Firefox and WebKit tests/builds on exact head `02c2af7c8712904702d00c7dc6324c91190788fb`. PR remains Draft/unmerged.
- Main post-merge workflow [Run #640](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47495735039) completed PASS on merge commit `5c504c2d2c3380b004e7008d963f2f6f7310e093`; all three browser jobs passed tests and production build.


## Release and performance automation reconciliation — 2026-12-05

- PR #14 merged the GitHub Pages live release smoke gate. Post-merge workflow run [#18](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47497759019) completed successfully on deployed commit `8bc41306922d202c95e73697d4eb09b7757e6eb4`.
- The smoke gate checked 20 public HTML routes, five CSS/JS assets, the 20-URL sitemap inventory, canonical metadata and eight Bengali-English hreflang pairs. QA-012 and QA-013 are therefore PASS for this automated release-gate scope; Search Console processing is separate and remains NOT VERIFIED.
- PR #15 merged as `0937c319a5eb81082c34bcbdb594a4d0b320cfc7`. It extends the read-only Lighthouse workflow with manual dispatch, weekly Sunday 02:30 UTC schedule, and an automatic trigger after successful completion of the `Deploy GitHub Pages` workflow. Failed deployment/smoke runs do not start the audit.
- Post-merge main Core CI run [#47498233649](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47498233649) passed Chromium, Firefox and WebKit, including tests and production build.
- No Lighthouse report or artifact has yet been collected. QA-009 remains NOT VERIFIED (automation ready); do not infer LCP/TBT/CLS values or performance scores.
- Remaining independent release checks: physical touch-device testing, manual NVDA/VoiceOver review and complete accessibility audit, privacy/security/legal review, and Lighthouse baseline/analysis. Automated responsive/browser tests do not replace these checks.


## Privacy boundary regression work — 2026-12-05

- Added `tests/privacy-boundary.test.js` in PR #17 to guard the current static-app privacy contract.
- The test rejects new runtime use of fetch/XHR/WebSocket/sendBeacon, local/session storage, IndexedDB, service workers, geolocation and document cookies in `src/app.js` and `pages.js`.
- It asserts public-page executable script tags remain first-party and the Google Fonts stylesheet remains an explicit third-party request.
- It verifies Clipboard API use remains behind the enabled copy-result action and uses the current calculated result only after user activation.
- These are source-level regression controls, not proof about GitHub Pages/Google Fonts provider logs, browser extensions, network infrastructure, or a substitute for legal review. QA-011 remains NOT VERIFIED pending exact-head CI and the separate provider/legal review.


## Main-branch privacy guard and CI reconciliation — 2026-12-05

- PR #17 merged to `main` as `c61188f1f8f5c81a7e040d10a23f67d8d596c281`.
- Exact PR-head CI [Run #655](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47502689441) passed Chromium, Firefox and WebKit; each browser job ran tests and production build.
- Post-merge main CI [Run #47502868903](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47502868903) also completed successfully on the merge commit across Chromium, Firefox and WebKit.
- QA-011 automated source-guard sub-scope is PASS. Overall QA-011 remains NOT VERIFIED until hosting/provider data handling and privacy/legal review are independently assessed.
- No Lighthouse artifact is present yet. QA-009 remains NOT VERIFIED; no LCP/TBT/CLS or score is claimed. The currently verified deployed app remains `8bc41306922d202c95e73697d4eb09b7757e6eb4` until a later deployment is evidenced.


## Lighthouse baseline evidence — 2026-12-05

- Downloaded and inspected artifact `lighthouse-mobile-desktop-reports` (artifact ID `15928728893`) from [Run #47512142756](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47512142756), generated against deployed commit `7ddde0f6106b27b1ab6d34392205b9506673f8e1`.
- Four routes were sampled on mobile and desktop. Mobile LCP ranged 2,354–3,083 ms; TBT was 0 ms; CLS ranged 0.047–0.180. Desktop LCP ranged 827–870 ms; TBT was 0 ms; CLS ranged 0.015–0.194.
- LCP element was the hero heading. Render delay accounted for about 75–81% of mobile LCP; Lighthouse flagged the Google Fonts stylesheet as render-blocking. Current evidence does not justify claiming app.js long tasks as the primary cause (TBT 0 ms).
- Polygon and Plot Perimeter CLS need source-level investigation; no cause is assumed. This is a lab baseline, not field Core Web Vitals or a remediation PASS.
- Detailed metrics, evidence limits and acceptance criteria are recorded in `docs/PERFORMANCE_BASELINE_2026-12-05.md`.


## Integrated Draft batch — PR #32 — 2026-12-05

- **QA-009 Performance:** baseline root-cause details now identify late Hind Siliguri web-font loads as the dominant CLS source in the sampled Area Converter, Polygon Area and Plot Perimeter reports. PR #32 uses asynchronous stylesheet preload and font-display optional with a no-JavaScript fallback. Remediation remains NOT VERIFIED until exact-head CI and same-profile Lighthouse after deployment.
- **QA-011 Privacy/security:** PR #32 adds an opt-in IndexedDB workspace and a same-origin static-asset service worker. Source-level tests now explicitly guard against network transmission from workspace code and user-data persistence in the service-worker cache. Provider/legal review remains open.
- **QA-014 Manual accessibility and real-device acceptance:** PR #29 checklist remains the evidence record. Physical Android/iPhone, keyboard-only hardware and NVDA/VoiceOver sessions are NOT RUN / NOT VERIFIED until real tester evidence is supplied.
- **QA-015 Workspace and export:** Draft implementation includes Saved Projects, History, Favorites, CSV export, JSON backup/restore and browser Print / Save PDF. Browser regression and exact-head CI pending; local-storage/privacy review remains open.
- **QA-016 PWA/offline:** Draft implementation includes manifest, icon, service-worker shell cache, offline fallback and same-origin cache boundaries. Install/offline browser regression and production-build copy assertions are included; exact-head CI pending. No installability or offline PASS is claimed yet.
- Branch-level route count is 20 dedicated calculator routes and 26 sitemap URLs; the current deployed/main release inventory remains separate until PR #32 is accepted.
\n\n## Authoritative post-merge release checkpoint — 2026-12-06\n\nThis dated section supersedes earlier status statements above that describe PR #32/#33 as drafts or the Pages deployment as pending. Those earlier entries are retained as historical records.\n\n- PR #32 merged; merge commit: `a81bddade8f51bfe59ff328170e890381a517b42`.\n- PR #33 merged; current main release commit: `92530ed70516c7ba0db7313242abafbb6a02e7bc`.\n- Post-merge Pages deploy + live smoke: [run 47610637336](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637336), PASS. It validates the 32-URL approved sitemap, page HTTP responses, canonical, hreflang and required assets.\n- Post-merge Chromium/Firefox/WebKit regression: [run 47610637253](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637253), PASS.\n- Live Lighthouse audit: [run 47610854595](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610854595), PASS as a workflow; all 8 reports inspected. LCP 246–1,680 ms, TBT 0 ms, CLS 0, SEO 100, Accessibility 96, Performance 99–100. See `docs/POST_RELEASE_LIGHTHOUSE_2026-12-06.md`.\n- Lighthouse exposed footer-link contrast, visible-label/accessibility-name mismatches, workspace eyebrow contrast and a root favicon 404. These are actionable follow-up defects, not silently treated as PASS.\n- Physical Android/iPhone, hardware keyboard, NVDA and VoiceOver acceptance remains NOT VERIFIED on this current live release.\n- Privacy/legal/provider review and jurisdictional unit source approval remain open.\n\nThe documentation-only PR #34 records this checkpoint and the detailed Lighthouse findings.\n

## PR #35 merged, deployed and verified — 2026-12-06

- PR #35 merged to main as `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`; scope is Lighthouse-discovered accessibility/console fixes and regression coverage only.
- Exact PR-head Core CI [47612344554](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47612344554) PASS; PR Lighthouse comparison [47612344606](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47612344606) PASS with 48 JSON + 48 HTML reports and median summary.
- Post-merge Core regression [47613301890](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301890) PASS in Chromium, Firefox and WebKit; each browser ran 107/107 tests.
- GitHub Pages deployment and public smoke [47613301846](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301846) PASS: 32 routes, 5 assets and 32 sitemap URLs.
- Fresh live Lighthouse [47613580748](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613580748) PASS; artifact 15972243188 inspected: 8 JSON + 8 HTML. Accessibility, Best Practices and SEO 100 in all reports; contrast and console-error audits pass. Mobile Homepage TBT 286 ms and Plot Perimeter LCP 2,587 ms are single-run signals, not confirmed regressions; see `docs/PR35_POST_RELEASE_ACCEPTANCE_2026-12-06.md`.
- Manual physical Android/iPhone, hardware keyboard, NVDA and VoiceOver acceptance remains NOT VERIFIED on this exact deployed commit. See `docs/MANUAL_ACCESSIBILITY_ACCEPTANCE.md`.
- Privacy/security/legal/provider review and jurisdiction-specific regional-unit source approval remain open.


## Documentation-only PR #36 main pointer — 2026-12-06

- PR #36 merged as `4b4969fd37dff87145d1f020324c4ca82684ad5d`; it updates release documentation and manual acceptance records only.
- The latest deployed application commit remains `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`; PR #36 did not change application code or trigger a Pages deployment.
- Post-merge Core CI on documentation commit [47614264023](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47614264023) PASS across Chromium, Firefox and WebKit.


## Reconciliation disposition — 2026-12-06

- The historical test ledger is retained; the authoritative status overlay at the top controls current interpretation.
- Manual device/AT status is USER-REPORTED VERIFIED PASS, not NOT RUN. Detailed checklist rows remain undocumented because row-level outcomes were not supplied; do not claim independent observation or full WCAG conformance.
- Lighthouse is complete for four representative routes and three samples, not all 32 routes and not field Core Web Vitals.
- Technical deployment/SEO smoke is PASS for 32 routes. Search Console processing, indexing and organic performance remain NOT VERIFIED.
- QA-011 provider/privacy/legal review and QA-004 regional-unit source approval remain open.
- Weighted progress remains Core 24.5/60 (40.83%), Full Product Vision 24.5/100 (24.5%), Verified Release Gate 0 complete packages.


## 2026-12-07 — Bangladesh conventional area-unit expansion

- The Bangladesh opt-in area profile now includes Decimal/Shotok (435.6 sq ft), Katha (720 sq ft), Chotak (45 sq ft) and Bigha (14,400 sq ft = 20 Katha).
- Factors are cross-checked against the Bangladesh Ministry of Land, Bangladesh Bank Weights & Measures appendix and Bangladesh Public Works Department Schedule of Rates.
- Calculation tests cover each factor, inverse conversions, Bigha-to-Katha, Katha-to-Chotak and Acre-to-Shotok. Browser regression checks localized Bengali labels, profile isolation and end-to-end results.
- Kani, Gonda, Kora, Kranti and Til remain intentionally unsupported because official source chains conflict or vary by locality. No guessed national factor is shipped.
- The profile is opt-in; international defaults and the separate Assam profile are unchanged.
- This is a conventional unit aid, not cadastral/legal certification. Match deeds, Khatian and local land records.

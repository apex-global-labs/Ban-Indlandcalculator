# Latest Advanced evidence reconciliation — 2026-12-07 (post PR #75–#77)

- Core: **29.5/60 = 49.17%**; Advanced: **28.0/30 = 93.33%**; Future: **0/10**; Full Product Vision: **57.5/100 = 57.50%**.
- This is weighted implementation progress, not a release-readiness score.
- Advanced breakdown: Extended calculator suite 6/6; My Land Dashboard/local storage 5/5; 2D Plot Designer 3/4; Interactive 3D preview 4/4; Reports & exports 3/3; PWA/offline 1.5/2; additional languages 1.5/2; expanded SEO 4/4.
- Four fully credited packages: Extended calculator suite, My Land Dashboard/local storage, Interactive 3D preview and Reports & exports.
- Third-language credit is partial: 13 Hindi calculator routes, Hindi SEO/formula/example/FAQ content, Hindi UI dictionary and Hindi Workspace translations are implemented and tested; the current report/edit flows still need the open PR #78 end-to-end tests to pass.
- 2D Plot Designer remains partial until the safe geometry Edit/Update follow-up is merged and tested. Same-area reshaping can preserve parent/leaf reconciliation; changing an already subdivided leaf's area requires a future adjacent-plot rebalancing workflow.
- PR #75–#77 have merged and deployed. Their post-merge Core, Pages release and live Lighthouse evidence is recorded in the current QA Tracker.
- PR #78 remains open and uncredited until exact-head Core CI, Lighthouse and security pass, then merge and post-merge deployment evidence.

---
# Latest Advanced evidence reconciliation — 2026-12-07

The dashboard score in the earlier PR #55 overlay was understated because the edit path was already present in current main and had browser regression coverage.

- My Land Dashboard and local storage: **5/5**. `src/workspace.js` provides Edit, prefilled fields, update persistence preserving ID and original creation timestamp, and Cancel/reset. `tests/workspace.test.js` verifies edit/update/cancel semantics. Post-PR66 three-browser run [47756207125](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47756207125) passed 122 tests per browser.
- Advanced total: **26.5/30 = 88.33%**.
- Core remains 29.5/60 = 49.17%; Future remains 0/10.
- Full Product Vision: **56/100 = 56.00%**.
- Four complete packages: Extended calculator suite, My Land Dashboard, Interactive 3D preview, Reports & exports.
- PR #66 release: exact-head Core [47754051169](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47754051169) and Lighthouse [47754051165](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47754051165) PASS; merge `fd754801661d95bcdf75bf0f034cf22e805e81a7`; post-merge deployment/live smoke [47756207084](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47756207084) PASS with 50 routes, 6 assets and 50 sitemap URLs.
- Bangladesh profile is limited to opt-in Decimal/Shotok; no universal traditional-unit conversion is claimed.
- Manual device/AT, security/legal, Search Console, further regional-source, PWA acceptance, third-language and Future gates remain open. This is not an overall 100% completion claim.

Full evidence: [POST_PR66_PROJECT_RECONCILIATION_2026-12-07.md](POST_PR66_PROJECT_RECONCILIATION_2026-12-07.md).

---

# Post-PR55 Advanced Evidence Reconciliation — 2026-12-06

**Audited main SHA:** 2ad4f3f76fab477b46b20e86322822418e4c21bc. This update supersedes the PR #54 score table below; prior audit evidence remains historical.

## Current weighted totals
- Core: **29.5 / 60 = 49.17%** (unchanged).
- Advanced: **26 / 30 = 86.67%**.
- Full Product Vision: **55.5 / 100 = 55.50%**.
- Future: **0 / 10**.
- Complete weighted packages: **3** — Extended calculator suite (6/6), Interactive 3D preview (4/4), Reports & exports (3/3).

## Newly verified work
- **PR #53 — Interactive 3D preview:** merged e2f91e3; exact-head Core CI [47629120162](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47629120162), Lighthouse [47629120182](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47629120182), post-merge Pages release/smoke [47630132920](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47630132920) passed. Artifact inventory: 48 JSON + 48 HTML. The visualization remains explicitly approximate and not a survey/legal boundary.
- **PR #55 — My Land Dashboard:** merged current main 2ad4f3f; Core CI [47631613195](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47631613195), deployment/smoke [47631613107](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47631613107), and Lighthouse [47631929587](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47631929587) passed. Bilingual land records, area, fractional ownership, total and owned-share aggregates, search, delete, local IndexedDB, CSV and JSON schema v2 backup/restore (including v1 compatibility) are shipped. Award **4.5/5**; editing existing records remains unimplemented.
- **Reports & exports:** PR #52 report feature is now included in a successful post-PR55 Pages deploy and live 32-route smoke, so its **3/3** package is fully release-verified.
- **Latest deployed Lighthouse:** 24 JSON + 24 HTML reports; all eight page/viewport medians have all four category scores at 100; median TBT and CLS are 0. Mobile LCP medians 1526.7–1538.5 ms; desktop 280.9–282.7 ms. Lab measurements only, not field CWV.

## Updated Advanced breakdown
| Package | Weight | Earned | Current evidence / remaining scope |
|---|---:|---:|---|
| Extended calculator suite | 6 | 6 | Complete; prior source/test/deployment evidence remains valid |
| My Land Dashboard and local storage | 5 | 4.5 | PR #55 adds bilingual land records, ownership and area totals, search, delete, local storage and backup/restore; editing existing records remains |
| 2D Plot Designer | 4 | 3 | Existing partial score; detailed device/AT and full partition workflow remain |
| Interactive 3D preview | 4 | 4 | PR #53 deployed; lazy-load and interaction tested; approximate-only disclaimer retained |
| Reports and exports | 3 | 3 | Production deploy and live smoke now pass |
| PWA/offline | 2 | 1.5 | Update UX and physical-device acceptance remain |
| Additional languages | 2 | 0 | Bengali and English only; third language not yet shipped |
| Expanded SEO | 4 | 4 | 32-route smoke passes; Search Console indexing remains separate |
| **Total** | **30** | **26** | **86.67%** |

## Open gates (no credit added)
Regional-unit approval beyond Assam, detailed current-build physical-device/assistive-technology records, independent infrastructure/security assessment, qualified privacy/legal review, Search Console indexing, third language and Future scope remain open. The project is not 100% complete or fully release-approved.

---

# Advanced Scope Evidence Audit — 2026-12-06

**Audited base:** main after PR #48 documentation reconciliation.  
**Purpose:** Correct the earlier tracker omission where PR #32/#33 shipped Advanced-scope features while the Advanced score remained 0. This is a criteria-based partial-credit audit, not an overall release approval.

## Verified evidence sources
- PR #32 merged: https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/32 — six-figure feature batch, Plot Designer, Workspace, exports and PWA.
- PR #32 exact-head Core CI [47535490083](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47535490083): Chromium, Firefox and WebKit each passed 98/98 tests and production build.
- PR #32 exact-head Lighthouse [47535490130](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47535490130): comparison PASS, 16-report artifact.
- PR #33 merged: https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/33 — Circle Area, Trapezoid Area and Multiple Plot Area.
- PR #33 exact-head Core CI [47609836304](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47609836304): three-browser PASS.
- PR #33 Lighthouse [47609836257](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47609836257): PASS; 48 JSON + 48 HTML reports inspected.
- PR #47 post-merge Pages release verification [47624183565](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183565): deploy and three browser release jobs PASS; public smoke log: Live Pages smoke PASS: 32 routes, 5 assets, 32 sitemap URLs.
- PR #47 post-merge Core CI [47624183559](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183559) and dependency audit [47624183578](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183578): PASS.
- Current source confirms 13 calculator experiences and 26 calculator URLs in scripts/bilingual-routes.js, with 32 indexable URLs in scripts/generate-sitemap.js.

## Earned score: 20.5 / 30 Advanced

| Package | Weight | Earned | Evidence and remaining scope |
|---|---:|---:|---|
| Extended calculator suite | 6 | **6** | Map Scale, Rectangular Perimeter, Plot Price Comparison (PR #32), Circle Area, Trapezoid Area and Multiple Plot Area (PR #33) shipped; formulas/validation, three-browser tests/builds, bilingual routes and live smoke verified. Complete package. |
| My Land Dashboard and local storage | 5 | **3** | Opt-in IndexedDB Workspace, saved projects, history and favorites are implemented and browser-tested. Full dashboard with land-record details, ownership totals and richer search is not evidenced. |
| 2D Plot Designer | 4 | **3** | SVG 3–12 vertex editor, pointer drag, keyboard editing, coordinate synchronization and reuse of existing polygonArea are integrated and cross-browser tested. Designer-specific physical-device/AT checklist records and a full partition workflow remain incomplete. |
| Interactive 3D preview | 4 | **0** | Not implemented. |
| Reports and exports | 3 | **3** | CSV, versioned JSON backup/restore, browser Print/Save PDF and standalone bilingual HTML report are implemented. The report includes calculator/title, timestamp, all inputs, result/detail, formula/method, worked example, FAQ and disclaimer; content is HTML-escaped. Exact-head Core CI and Lighthouse comparison passed. Pages deployment remains NOT VERIFIED pending a successful deploy and live smoke. |
| PWA and expanded offline features | 2 | **1.5** | Manifest, service worker, static shell cache, offline fallback, install prompt and automated offline navigation checks are shipped. Explicit update UX and physical install/offline evidence remain incomplete. |
| Additional language support | 2 | **0** | Bengali and English are shipped; no third language is implemented. |
| Expanded SEO content and coverage | 4 | **4** | 12 additional bilingual calculator landing pages for the six Advanced tools, unique titles/descriptions/formulas/examples/FAQs, structured data, canonical/hreflang/sitemap checks and live 32-URL smoke are verified. Search Console/indexing is an operational follow-up, not silently assumed. |
| **Total** | **30** | **20.5** | **68.33%** |

## Core QA progress recalculation: 3 / 5

The Core regression/performance/release-QA package previously had 0 points because cross-browser, performance and live deployment evidence was still open. Those exact subcriteria are now evidenced:
- 1.0 — current exact-head Chromium/Firefox/WebKit tests and production build PASS.
- 1.0 — production Pages deployment and public smoke PASS: 32 routes, 5 assets, 32 sitemap URLs.
- 1.0 — three-sample Lighthouse evidence, 48 JSON + 48 HTML baseline/candidate comparison, median review and post-release reports.
- 0 remaining — detailed current-build physical-device/AT session records, independent full WCAG audit and field Core Web Vitals are not established.

## Updated weighted totals
- Core: prior 24.5 + 3.0 QA points + 2.0 Assam regional-unit points = **29.5 / 60 = 49.17%**.
- Advanced: **20.5 / 30 = 68.33%**.
- Future: **0 / 10**.
- Full Product Vision: **29.5 + 20.5 = 50.0 / 100 = 50.00%**.
- Complete weighted work packages: **1** (Extended calculator suite).
- Overall release readiness: **NOT VERIFIED**. The product is not 100% complete.

## Additional Core regional-unit evidence
- Assam, India profile: 2/10 partial credit in the Core regional-unit package. The Government of India MDDS Annexure Table 1.3 supports Lessa 144 sq ft, Katha 5 Lessa/720 sq ft and Assam Bigha 4 Katha/2,880 sq ft. Current source and unit tests verify these relationships; browser tests confirm opt-in jurisdiction labeling, Workspace persistence and isolation from the international list. Official source: https://docs.apisetu.gov.in/document-central/mdds/Annexure.html
- This credit applies only to Assam. Bangladesh/West Bengal/Kani conflicts and other locality-specific factors remain disabled/unapproved.

## No-credit / open areas
- Regional units: remaining 8/10 points require additional jurisdiction-specific source resolution, independent review and test vectors; Bangladesh/West Bengal/Kani conflicts remain disabled.
- Privacy/security: lockfile and repository-side npm audit are complete for this checkpoint, but independent infrastructure/security assessment and qualified legal/privacy review remain open.
- Search Console: property ownership, sitemap submission and actual indexing are not evidenced.
- Manual acceptance: broad Android/iPhone/keyboard/NVDA/VoiceOver results remain USER-REPORTED VERIFIED PASS; versions, route-by-route checklist IDs and exact feature flows are incomplete.
- 3D preview, third language and Future items remain unimplemented.

No score is assigned for a design document, roadmap item or code presence without the evidence described above. The 100% target cannot be honestly reported until all remaining weighted scope and acceptance criteria are completed.


## PR #52 report export evidence — 2026-12-06

- PR #52 merged as `1e168d3122d5e3bdf01db09d966b839c73f7271f`.
- Exact-head Core CI [47627161027](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47627161027) passed Chromium, Firefox and WebKit (109/109 tests per browser; build passed).
- Exact-head Lighthouse [47627161043](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47627161043) passed. Artifact 15977928318 inspected: 48 JSON + 48 HTML reports. Mobile TBT rose by 24 ms (Homepage), 25.5 ms (Area Converter), and 53 ms (Polygon Area); mobile LCP deltas remained within 1.6 ms and CLS remained 0. These are lab measurements, not field CWV.
- The standalone HTML report includes all entered inputs, result/detail, formula/method, worked example, FAQ and disclaimer, with escaped text. It can be printed/saved as PDF after opening.
- Post-merge Core CI [47628293041](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47628293041) passed all browsers. Pages deployment [47628293054](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47628293054) failed at the Pages deployment-status step after artifact upload; retry also failed. Live smoke was skipped. Do not claim production release until a new deployment and public smoke pass.
- Reports & exports earns 3/3 implementation points. Advanced is 20.5/30 = 68.33%; Core 29.5/60 = 49.17%; Full Product Vision 50.0/100 = 50.00%. Complete weighted work packages remain 1 because live deployment verification is pending.

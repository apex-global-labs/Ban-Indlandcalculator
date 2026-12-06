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

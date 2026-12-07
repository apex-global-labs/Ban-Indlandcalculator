# Latest weighted progress — 2026-12-07 (post PR #75–#77, criteria reconciliation)

**This is an implementation score, not release readiness or acceptance completion.**

- **Core:** 29.5 / 60 = **49.17%**.
- **Advanced:** 28.0 / 30 = **93.33%**.
- **Full Product Vision:** 57.5 / 100 = **57.50%**.
- **Future:** 0 / 10.
- **Fully complete weighted packages:** 4 — Extended calculator suite (6/6), My Land Dashboard/local storage (5/5), Interactive 3D preview (4/4), Reports & exports (3/3).
- Advanced breakdown: Extended calculator suite 6/6; Dashboard/local storage 5/5; 2D Plot Designer 3/4; Interactive 3D preview 4/4; Reports & exports 3/3; PWA/offline 1.5/2; additional languages 1.5/2; expanded SEO 4/4.
- Third-language credit is partial: all 13 Hindi calculator routes, Hindi formula/example/FAQ content and Hindi Workspace copy exist; end-to-end report/edit acceptance is strengthened in open PR #78.
- The 2D Plot Designer remains 3/4 until PR #78 data-integrity/edit workflow passes and merges. Editing an unsplit root plan is supported in the candidate. Independently changing a child of an already divided plot remains disallowed until an adjacent-plot rebalancing workflow exists.
- Technical SEO scores reflect 50 generated/deployed URLs and metadata checks; they do not prove Google indexing. Search Console remains an external operational gate.
- Current-main external blockers: current-build physical device/AT checklist, independent security and qualified privacy/legal review, and Search Console property/indexing evidence.
- Historical 56.00% snapshot below predates the Hindi route coverage and PR #75–#77 scope; this new criteria reconciliation supersedes it. PR #78 earns no points before exact-head checks and merge/deploy evidence pass.

**Current implementation/release evidence:** [Release Roadmap Audit](RELEASE_ROADMAP_AUDIT_2026-12-07.md) · [Calculator Formula Audit](CALCULATOR_FORMULA_AUDIT_2026-12-07.md) · [QA Tracker](QA_TRACKER.md)

---

# Latest weighted progress — 2026-12-07 (post PR #72 / PR #73)

- **Core:** 29.5 / 60 = **49.17%**.
- **Advanced:** 26.5 / 30 = **88.33%**.
- **Full Product Vision:** 56 / 100 = **56.00%**.
- **Future:** 0 / 10.
- **Complete weighted packages:** **4** — Extended calculator suite, My Land Dashboard, Interactive 3D preview, Reports & exports.
- PR #72 delivered the opt-in Bangladesh Decimal/Shotok, Katha, Chotak and Bigha factors with source register and regression coverage. Its regional-unit contribution is represented in the existing partial Core score; no duplicate credit is added.
- PR #73 invalidated the stale service-worker shell cache (v3 → v4). Exact-head Core CI, dependency audit and Lighthouse comparison passed; post-merge Core CI and Pages deployment/release smoke also passed. Cache maintenance and QA evidence earn no additional feature points.
- **Acceptance still open:** a separate interactive live browser run must confirm Bengali labels and at least one real conversion after the service-worker update. Pages route/asset smoke does not prove that behavior.
- Product completion remains **NOT 100%**. Physical PWA install/offline acceptance, detailed manual accessibility records, independent security/legal/privacy review, Search Console/indexing, further regional source validation and remaining Future scope are open.

This snapshot supersedes the earlier PR #68/#69 top-level snapshot below; historical ledgers remain.

---

# Latest weighted progress — 2026-12-07 (post PR #68 / PR #69)

- **Core:** 29.5 / 60 = **49.17%**.
- **Advanced:** 26.5 / 30 = **88.33%**.
- **Full Product Vision:** 56 / 100 = **56.00%**.
- **Future:** 0 / 10.
- **Complete weighted packages:** **4** — Extended calculator suite (6/6), My Land Dashboard (5/5), Interactive 3D preview (4/4), Reports & exports (3/3).
- PR #68 accessible-name fix merged as application commit `7580cacfd47fa5465484aac21bc384788ec5c663`. Exact-head Core CI and Lighthouse comparison PASS; post-merge Core CI [47763363533](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47763363533) PASS.
- PR #69 regional-unit consistency guard merged as `5d4747a0e07e5c8009778f1e0e7a072d89a6d318`; exact-head and post-merge three-browser CI plus Pages release PASS.
- PR #68 Lighthouse candidate resolves the sampled homepage visible-label mismatch; all eight route/viewport accessibility medians are 100 and CLS medians 0. Mobile LCP/TBT medians varied upward in this comparison, so no performance improvement is claimed.
- Overall product completion remains **NOT 100%**. Physical-device/AT records, independent security/legal review, Search Console/indexing, additional regional profiles, third language, manual PWA acceptance and Future scope remain open.
- Evidence and caveats: [PR #68 / #69 release reconciliation](PR68_PR69_RELEASE_EVIDENCE_2026-12-07.md).

This current snapshot supersedes earlier PR #66 progress blocks below; historical ledgers remain unchanged.

---

# Latest weighted progress recalculation — 2026-12-06 (post PR #55)

This is the current authoritative snapshot and supersedes the earlier PR #54 checkpoint below. Scores use implementation and release evidence; partial credit remains explicit and no unverified scope is counted.

- **Core Release Work:** 29.5 / 60 = **49.17%**
- **Advanced:** 26.0 / 30 = **86.67%**
- **Full Product Vision:** 55.5 / 100 = **55.50%**
- **Future:** 0 / 10
- **Verified complete weighted work packages:** **3** — Extended calculator suite (6/6), Interactive 3D preview (4/4), Reports & exports (3/3). Dashboard is 4.5/5 because editing existing land records is not yet implemented.
- **Overall release disposition:** NOT VERIFIED / NOT 100%. Regional source approval, detailed manual accessibility records, independent security/legal review, additional languages and Future scope remain open.

## Latest merged and deployed evidence
- PR #53 3D preview merged as e2f91e3; exact-head Core CI [47629120162](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47629120162) and Lighthouse comparison [47629120182](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47629120182) PASS. The artifact contains 48 JSON + 48 HTML reports. Accessibility, Best Practices and SEO medians were 100; mobile Performance medians 98–99 and desktop 100. Mobile homepage LCP median changed 1955.65→1956.02 ms, TBT 0→10.5 ms, CLS stayed 0; this is a small lab variation, not a claimed improvement.
- PR #54 documentation merged as 051fd3c; exact-head Core CI [47629648971](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47629648971) PASS.
- PR #55 bilingual local land-record dashboard merged as 2ad4f3f; Core CI [47631613195](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47631613195), Pages deployment and public smoke [47631613107](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47631613107), and post-deploy Lighthouse [47631929587](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47631929587) PASS.
- Live smoke on https://apex-global-labs.github.io/Ban-Indlandcalculator/: **32 routes, 5 assets, 32 sitemap URLs** PASS.
- Latest deployed Lighthouse artifact: 24 JSON + 24 HTML reports (4 pages × 2 viewports × 3 samples). All eight page/viewport medians have Performance, Accessibility, Best Practices and SEO = 100; CLS/TBT medians = 0. Mobile LCP medians: homepage 1527.6 ms, area converter 1528.8 ms, polygon area 1538.5 ms, plot perimeter 1526.7 ms. Desktop LCP medians: 282.7, 280.9, 281.5 and 280.9 ms respectively. Lab data only; not field Core Web Vitals.

## Current Advanced score: 26 / 30
- Extended calculator suite: **6 / 6** — complete.
- My Land Dashboard and local storage: **4.5 / 5** — bilingual local records, area and fractional ownership, total/owned-area aggregates, search, delete, local IndexedDB and CSV/JSON v2 backup/restore with v1 compatibility are shipped and browser-tested. Existing-record editing remains open.
- 2D Plot Designer: **3 / 4** — existing partial score; designer-specific physical-device/AT evidence and full partition workflow remain.
- Interactive 3D preview: **4 / 4** — lazy-loaded, interactive preview; cross-browser CI, Lighthouse comparison, Pages deployment and live smoke pass. Preview is explicitly approximate, not a survey/legal boundary.
- Reports & exports: **3 / 3** — CSV, JSON backup/restore, Print/Save PDF and standalone bilingual HTML report; deployment and live smoke now pass.
- PWA/offline: **1.5 / 2** — physical install/offline acceptance and update UX remain.
- Additional languages: **0 / 2** — Bengali and English only; no third language shipped.
- Expanded SEO: **4 / 4** — current 32-route public smoke passes; Search Console indexing remains unverified.

The older dated checkpoints and ledger entries below are historical and must not override this snapshot.

## Criteria-based earned-point breakdown

### Core QA package: 3 / 5
- 1.0 — Exact-head Chromium/Firefox/WebKit regression and production build pass.
- 1.0 — GitHub Pages deployment and public smoke pass: 32 routes, 5 assets, 32 sitemap URLs (run 47624183565 job log).
- 1.0 — Three-sample Lighthouse and baseline/candidate evidence: 48 JSON + 48 HTML reports inspected; post-release lab evidence recorded.
- 0 — Full detailed physical-device/AT checklist on the current deployed build with versions, routes, checklist IDs and defects/retests is not documented. Field CWV and full independent WCAG audit are also not established.

### Advanced: 26.0 / 30
- Extended calculator suite: **6 / 6** — Map Scale, Rectangular Perimeter, Plot Price Comparison (PR #32), Circle Area, Trapezoid Area and Multiple Plot Area (PR #33); calculation/browser tests, three-browser CI, bilingual routes, and live sitemap/route verification passed.
- My Land Dashboard and local storage: **3 / 5** — opt-in IndexedDB Workspace, saved projects, History and Favorites are implemented and browser-tested. Full land-record dashboard, ownership details/totals and richer dashboard search are not implemented.
- 2D Plot Designer: **3 / 4** — 3–12 vertex SVG editor, drag/keyboard editing, coordinate synchronization and existing polygonArea reuse are implemented and cross-browser tested. Designer-specific physical-device/AT session evidence and full partition workflow are not fully documented.
- Interactive 3D preview: **0 / 4** — not implemented.
- Reports and exports: **3 / 3** — CSV, versioned JSON backup/restore, browser Print/Save PDF and a standalone bilingual HTML report with all inputs, result/detail, formula/method, worked example, FAQ and disclaimer are implemented and browser-tested. Post-merge Core CI passes; production deployment/live smoke remains pending after a failed Pages deployment attempt.
- PWA and expanded offline features: **1.5 / 2** — manifest, service worker, shell cache, offline fallback, install prompt and automated offline navigation tests pass. Explicit update UX and physical-device install/offline acceptance are not fully evidenced.
- Additional language support: **0 / 2** — no additional language beyond Bengali/English is shipped.
- Expanded SEO content and coverage: **4 / 4** — 12 additional bilingual calculator landing pages for the six Advanced tools, unique metadata/formula/example/FAQ, structured data, canonical/hreflang/sitemap build checks, and 32-route live smoke pass. Search Console indexing remains a separate unverified operational gate.

### No-credit areas retained
- Core regional unit evidence is now 2/10 for the tested Assam-only profile. This is not India-wide. Bangladesh/West Bengal/Kani conflicts and other locality-specific factors remain unapproved.
- Core privacy/trust remains 2.5/4; dependency lockfile/SCA is now closed for the repository-side subtask, but independent infrastructure/security assessment and qualified legal/privacy review remain open.
- Search Console ownership, sitemap submission and indexing remain unverified.
- Manual acceptance results remain USER-REPORTED VERIFIED PASS; versions, route-by-route checklist IDs and exact feature flows are incomplete.
- 3D preview, third language and Future items remain unimplemented.

The full evidence mapping and limitations are in docs/ADVANCED_SCOPE_EVIDENCE_AUDIT_2026-12-06.md.

---

## Latest release evidence — PR #47 (2026-12-06; no score change)

- PR #47 merged to main as `ae6255b231b88e7a6bedb7b9c5c52418e37ebfd0`.
- Exact-head Core CI [47623357388](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47623357388), dependency audit [47623357401](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47623357401), and Lighthouse comparison [47623357412](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47623357412) all PASS. Lighthouse artifact inspected: 48 JSON + 48 HTML reports.
- Post-merge Core CI [47624183559], Pages deploy/release smoke [47624183565], and dependency audit [47624183578] all PASS. Pages workflow completed npm ci, build, deploy, three-browser release verification and public route/assets/SEO smoke step.
- Repository now has a committed npm lockfile, reproducible npm ci installs and automated lockfile-backed npm audit. The retained audit JSON had zero known vulnerabilities at this run.
- This is QA/release/security-control evidence, not new calculator implementation credit. This was the pre-reconciliation score; it is superseded by the criteria-based Advanced audit below.
- Important tracker audit finding: Advanced currently records 0 points although merged PR #32/#33 delivered substantial Advanced-scope features. Next step is a criteria-based evidence mapping (not automatic credit) before any progress recalculation.

# Progress Tracker

**Updated:** 2026-12-06  
**Branch:** main (PR #1 merged; feature branch retained for traceability)  
**Measurement:** Partial points are awarded only against explicitly listed, evidence-backed subcriteria. These are implementation-work percentages, not release approval.

## Current authoritative progress snapshot — post PR #55 (2026-12-06)

This snapshot supersedes older dated progress statements later in the chronological evidence ledger. Older figures are historical checkpoints only.

- Core Release Work: **29.5 / 60 = 49.17%**
- Advanced: **26.0 / 30 = 86.67%**
- Full Product Vision: **55.5 / 100 = 55.50%**
- Future: **0 / 10**
- Verified complete work packages: **3** (Extended calculator suite, Interactive 3D preview, Reports & exports).
- Current main SHA: **2ad4f3f76fab477b46b20e86322822418e4c21bc**. PR #53, #54 and #55 are merged; PR #55 deployment, three-browser release checks and live 32-route smoke all pass.
- Physical-device and assistive-technology acceptance remains USER-REPORTED VERIFIED PASS; exact versions, routes and checklist IDs are incomplete.
- Latest deployed Lighthouse: 24 JSON + 24 HTML reports; all eight page/viewport medians have Performance, Accessibility, Best Practices and SEO 100; median TBT/CLS 0. This is lab data, not field CWV.
- Independent infrastructure/security assessment, qualified legal/privacy review, broader regional-unit evidence, Search Console indexing and a third language remain open. Overall readiness remains NOT VERIFIED / NOT 100%.

## Progress views

1. **Core Release Work Progress:** partial weighted progress within Core (60 points maximum).
2. **Full Product Vision Work Progress:** partial weighted progress across Core + Advanced + Future (100 points maximum).
3. **Verified Release Gate:** count of complete work packages whose full acceptance criteria have passed.
4. **Documentation Foundation:** planning document read-back only; never product implementation.

## Core — 60 points

| Package | Weight | Earned now | Evidence-based subcriteria / remaining work | Status |
|---|---:|---:|---|---|
| Clean rebuild baseline and repository source inventory | 5 | 2 | Separate app branch and initial source tree created; complete dependency/file audit remains | IN PROGRESS |
| Full source/code/route inventory | 5 | 2.5 | Recursive source tree, core source files, dependencies, calculator metadata and root-only route structure documented; detailed per-file review and remaining security/performance audits remain | IN PROGRESS |
| Calculation architecture and formula baseline | 5 | 2.5 | Pure calculation module, input guards and formula notes created; independent formula/edge-case review remains | IN PROGRESS |
| Regional unit evidence and conversion tests | 10 | 5 | Bangladesh opt-in profile: Decimal/Shotok 435.6 sq ft, Katha 720 sq ft, Chotak 45 sq ft, Bigha 14,400 sq ft = 20 Katha; government-source corroboration and conversion/browser tests. Kani/Gonda/Kora/Kranti/Til withheld due to conflicting/locality-specific sources. Assam remains isolated. | PARTIAL — Bangladesh core conventional units shipped; remaining locality-specific chains withheld |
| Core calculator suite and tests | 15 | 9 | Seven Core calculators implemented and exact-head Chromium/Firefox/WebKit CI passes; physical-device and broader manual edge-case checks remain | IN PROGRESS |
| Responsive UX, Bengali/English, accessibility | 8 | 4.0 | Responsive language/theme baseline plus localized Reset/Copy actions; browser tests cover clearing stale results, clipboard copy, input invalidation and focus restoration; physical-device and broader accessibility audits remain | IN PROGRESS |
| Privacy, About, Contact, Disclaimer | 4 | 2.5 | Four standalone pages implemented and linked; all four page headings/home links and homepage footer links pass Chromium/Firefox/WebKit browser CI; legal/privacy review and hosting-provider details remain | IN PROGRESS |
| Core SEO and indexable content | 3 | 2 | Homepage and fourteen static bilingual calculator routes have source titles/descriptions, formula/example/FAQ content, internal links and WebApplication JSON-LD; 20-route canonical/hreflang/sitemap build checks pass in exact-head CI; live indexing and Search Console remain unverified | IN PROGRESS |
| Core regression, performance, release QA | 5 | 3 | 1.0 cross-browser CI/build; 1.0 deployed 32-route/5-asset/32-sitemap smoke; 1.0 three-sample Lighthouse + 48+48 comparison evidence. Detailed current-build manual device/AT records, full independent WCAG and field CWV remain open | IN PROGRESS |
| **Core subtotal** | **60** | **29.5** | **49.17% weighted implementation work** | **IN PROGRESS** |

## Advanced — 30 points

| Package | Weight | Earned now | Status |
|---|---:|---:|---|
| Extended calculator suite | 6 | 6 | PASS — six tools shipped, three-browser CI/build, bilingual routes and production smoke verified |
| My Land Dashboard and local storage | 5 | 4.5 | PARTIAL — bilingual land records, fractional ownership, total/owned-area summaries, search, delete, IndexedDB and CSV/JSON v2 backup/restore shipped and cross-browser tested; editing existing records remains |
| 2D Plot Designer | 4 | 3 | PARTIAL — SVG 3–12 vertex editor, drag/keyboard, coordinate sync and polygonArea reuse tested; detailed physical/manual and full partition workflow remain |
| Interactive 3D preview | 4 | 4 | PASS — lazy-loaded interactive SVG preview; three-browser CI, Lighthouse, Pages deployment and live smoke pass; approximate-only, not survey/legal evidence |
| Reports and exports | 3 | 3 | PASS — CSV, versioned JSON backup/restore, Print/Save PDF and standalone bilingual HTML report; production deployment and live 32-route smoke now pass |
| PWA and expanded offline features | 2 | 1.5 | PARTIAL — manifest, service worker, shell cache, offline fallback and automated tests pass; update UX and physical-device install/offline evidence remain |
| Additional language support | 2 | 0 | PLANNED — Bengali/English shipped; no additional language yet |
| Expanded SEO content and coverage | 4 | 4 | PASS — 12 additional bilingual landing pages for six Advanced tools, unique metadata/formula/example/FAQ, structured data and 32-URL live smoke verified; Search Console indexing remains separate |
| **Advanced subtotal** | **30** | **26** | **86.67%** |

## Future — 10 points

| Package | Weight | Earned now | Status |
|---|---:|---:|---|
| GPS / GIS integrations | 3 | 0 | PLANNED |
| Jurisdiction-specific legal/fee research tools | 2 | 0 | PLANNED |
| Additional regional profiles and languages | 2 | 0 | PLANNED |
| Optional cloud sync and security review | 2 | 0 | PLANNED |
| Other validated user-requested research | 1 | 0 | PLANNED |
| **Future subtotal** | **10** | **0** | **0%** |

## Current calculation

- **Core Release Work Progress:** 29.5 / 60 = **49.17%**.
- **Full Product Vision Work Progress:** 55.5 / 100 = **55.50%**.
- **Verified complete work packages:** 3 (Extended calculator suite, Interactive 3D preview, Reports & exports). Overall release disposition remains NOT VERIFIED; no whole-product release PASS claimed.
- **Documentation Foundation:** 8 / 8 planning documents previously read back = **100% documentation verification** only.

Latest QA evidence: Run #73 (`47336050964`, commit `2bbb96fbbe832173b6280cc084af57749c6e1ad8`) passed 17/17 tests including reduced-motion emulation; Run #74 (`47336223534`, commit `3678ed7b29251ed7e005d17e0d3187deb8bb8171`) passed 17/17 tests including calculator tab accessible-name/`aria-pressed`, result `role=status`, and validation `role=alert` checks. Run #69 (`47335571859`) remains evidence for selected text contrast >=4.5:1 in both themes; Run #56 remains evidence for corrected keyboard focus sequence. Automated Chromium/Firefox/WebKit matrix passed in Run #78 (`47337168423`, commit `a5f207d70eba3ee5c8d960ff241e69bc8d7f6895`), with 17/17 tests per browser and 0 failures. Manual screen-reader, broader keyboard, untested contrast states/components and real-device checks remain pending; targeted non-text component boundary contrast passed in Run #102. Progress is now 22.5/60 (37.5%) Core and 22.5/100 (22.5%) Full Vision after the four public trust/policy pages were implemented and browser-verified. QA-only improvements do not independently increase implementation progress. another weighted product feature. The legacy ZIP-recovery path was replaced by the user's clean-rebuild decision.

## Rules

- Partial points require the subcriteria and evidence stated in the table.
- A code file being present does not automatically make a feature release-ready.
- IN PROGRESS, PLANNED, BLOCKED, and NOT VERIFIED are not complete work packages.
- The Verified Release Gate counts only complete packages with all acceptance criteria and evidence passed.
- Keep historical percentages and commit references so progress is auditable.
- Change weights only through a documented scope-change decision.


Latest cross-browser evidence: [Run #78](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47337168423), commit `a5f207d70eba3ee5c8d960ff241e69bc8d7f6895` — Chromium, Firefox and WebKit each passed 17/17 tests. This is QA evidence only; weighted implementation progress remains 20.5/60 (34.17%) Core and 20.5/100 (20.5%) Full Vision, with no release gate PASS.

Latest responsive QA evidence: [Run #79](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47338043590), implementation commit `9ff9b6ad1e2e634fa350a66f3aa773c421372447` — Chromium, Firefox and WebKit all passed automated checks at 13 viewport widths (320–1440 CSS px), covering horizontal overflow, header overlap, and calculator tab/panel bounds. This is headless browser evidence, not physical-device validation. Weighted progress remains 18/60 (30%) Core and 18/100 (18%) Full Vision; QA-only work does not earn additional implementation points. No release gate PASS is claimed.


Latest targeted non-text contrast evidence: [Run #102](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47341602964), test-only commit `3b91d837f8097d6fbec7f234c44b74b9ee51108c` — Chromium, Firefox and WebKit each passed 17/17 tests with 0 failures. Selected component boundaries passed >=3:1 checks in light and dark themes. This is QA evidence only; weighted implementation progress remains 20.5/60 (34.17%) Core and 20.5/100 (20.5%) Full Vision, and no release gate PASS is claimed.


## Source and route inventory update — 2026-12-04

- The recursive Git tree and application entry points were audited at head `f36aa70a8840f2914f9c0dc1ed0215815815162e`.
- `docs/ARCHITECTURE.md` now records the as-built architecture, runtime/development dependencies, root-only route structure, external Google Fonts request and audit limitations.
- `docs/CALCULATOR_INVENTORY.md` now reconciles the five implemented calculator tabs with the actual root-only route and clarifies that Khatian Share and advanced ownership distribution remain unverified.
- Partial credit of 2.5/5 is assigned to the source/code/route inventory package: the repository tree, primary source files, dependencies, calculator metadata and route structure are documented; detailed per-file review and separate security/performance audits remain open.
- Updated weighted implementation progress: Core 20.5/60 = 34.17%; Full Product Vision 20.5/100 = 20.5%. This is not a release approval; Verified Release Gate remains 0.

Latest implementation evidence: four public trust/policy pages (About, Contact, Privacy, Disclaimer) plus homepage footer navigation passed Chromium, Firefox and WebKit in [run #188](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47359784806), exact commit `ac4b6bb8f980a142f5e2e8cee7d392b0293afb9e`. Legal/privacy review, hosting-provider details, canonical domain, sitemap/robots and deployment remain outstanding.


## Dedicated bilingual calculator SEO routes — 2026-12-04

- Core SEO package increased from 0.5/3 to 1.5/3 after implementing and browser-verifying ten dedicated static calculator URLs (five Bengali and five English), unique source metadata, tool-specific formula/example/FAQ content and internal links.
- [Run #47365821536](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47365821536) passed Chromium, Firefox and WebKit on exact head `b9ac59da298139c5f79f8a653674163eedee1bb9`.
- Remaining SEO work includes content/editorial verification, canonical, hreflang, sitemap after hostname confirmation, structured data and real indexing validation. The weighted credit is partial and does not indicate release readiness.
- Updated weighted progress: Core 23.5/60 = 39.17%; Full Product Vision 23.5/100 = 23.5%. Verified Release Gate remains 0 complete work packages.


## Structured data and breadcrumb SEO work — 2026-12-04

- Core SEO package increased from 1.5/3 to 2/3 after adding and verifying WebApplication JSON-LD on 12 public entry pages and visible breadcrumb navigation on all ten calculator routes.
- [Run #47368640622](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47368640622) passed Chromium, Firefox and WebKit on exact head `5a465a31ce739473c71aa25497e7ab4dfb2e174e`.
- Remaining SEO work includes canonical, hreflang, sitemap after hostname confirmation, editorial review and real indexing validation. This partial score is not release approval.
- Updated weighted progress: Core 24/60 = 40%; Full Product Vision 24/100 = 24%. Verified Release Gate remains 0 complete work packages.


## Seven-calculator / 20-route implementation update — 2026-12-04

- The shared calculator runtime now exposes seven tools: converter, rectangle, triangle, quadrilateral, ownership share, four-vertex polygon area and four-side perimeter.
- Added four static calculator pages: Bengali/English Polygon Area and Bengali/English Plot Perimeter. `BILINGUAL_PAIRS` now contains eight pairs; `INDEXABLE_ROUTES` contains 20 URLs.
- Build and sitemap tests were updated to require all 20 routes. Browser tests now exercise polygon/perimeter in Bengali and English and reject blank polygon coordinates. Calculation tests reject blank/whitespace coordinates and self-intersecting boundaries.
- Latest head at this update: `818b5af3255339c4b78f19c31078f371c0dc5b45`. CI Run #453 (`47391150890`) is in progress; prior run #442 exposed stale hard-coded counts in structured-data and bilingual-route tests, plus a too-short worked-example assertion. Those assertions/content have been corrected in later commits and must be revalidated by the latest head.
- Weighted progress remains Core 24/60 = 40%; Full Product Vision 24/100 = 24% until current browser/build evidence passes. No release gate PASS is claimed.


## Post-merge release checkpoint — 2026-12-04

- PR #1 merged to `main` by squash commit `c33ed62add624a7860aec581ba1d412058a61d64`.
- The feature branch history was normalized before merge; final PR diff was 50 files, 2 commits ahead / 0 behind, and GitHub reported a clean merge state.
- Exact final PR head `4734edd1bb8c2f5586a4a089dbb9d8f7839f3d5e` passed push Run #476 (`47393340668`) and PR Run #477 (`47393350449`): Chromium, Firefox and WebKit all passed `npm test` and `npm run build`.
- Seven calculators, eight bilingual route pairs and 20 indexable sitemap URLs are implemented. Regional Katha/Bigha/Decimal remains withheld pending jurisdiction-specific verified factors.
- GitHub Pages workflow is manual-only and has not been dispatched. Live URL, 20 live routes, sitemap HTTP retrieval, real-device checks, performance measurements and manual assistive-technology review remain NOT VERIFIED.
- Weighted implementation progress remains Core 24/60 = 40% and Full Product Vision 24/100 = 24%; merge and CI evidence do not substitute for remaining product and release acceptance work.


## Production deployment checkpoint — 2026-12-04

- PR #1 merged to `main` as squash commit `c33ed62add624a7860aec581ba1d412058a61d64`.
- GitHub Pages deployment workflow [Run #1](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47395417680) completed with conclusion **success**. All three release verification jobs (Chromium, Firefox, WebKit) passed `npm test` and `npm run build`; deploy job also succeeded.
- GitHub Pages deployment log reports the published environment URL: `https://apex-global-labs.github.io/Ban-Indlandcalculator/`.
- Main branch contains 20 HTML routes: 2 homepages, 14 dedicated calculator pages (7 tools × 2 languages), and 4 Bengali policy/information pages. Build configuration generates 20 unique sitemap URLs and reciprocal hreflang across eight Bengali/English pairs.
- `robots.txt` currently contains only `User-agent: *` and `Allow: /`. A repository-subpath robots file is not the shared github.io origin-root robots policy; sitemap submission should be made directly in the correct Search Console URL-prefix property.
- Live HTTP checks could not be completed from this execution environment because DNS/network resolution failed; this is **NOT VERIFIED**, not evidence that the site is down. Do not claim every public route or sitemap fetch has been independently checked.
- Next acceptance: perform public HTTPS smoke checks for homepage, all 20 sitemap URLs, CSS/JS assets, canonical/hreflang and sitemap XML; then check real mobile devices, performance and manual screen-reader behavior. Search Console submission/processing remains pending.
- Weighted implementation progress remains Core 24/60 = 40% and Full Product Vision 24/100 = 24%; deployment and QA do not add implementation points by themselves.


## Latest CI and deployment reconciliation — 2026-12-05
- Current main commit at verification: `392880bf27b489f45698b5ab9e3abd429382fc29`.
- Core CI Run #485 ([47398466397](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47398466397)) completed successfully on the current main commit: Chromium, Firefox and WebKit each passed `npm test` and `npm run build`.
- GitHub Pages Deploy Run #3 ([47398466548](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47398466548)) completed successfully: all three release-verification browser jobs, production build, Pages artifact upload and deploy job passed. The deployed code corresponds to main commit `392880bf27b489f45698b5ab9e3abd429382fc29`.
- This supersedes earlier notes that Run #480/#484/#485 or a fresh deployment were still pending. Those earlier entries are retained as historical checkpoints.
- Public live HTTPS checks for the homepage, 20 sitemap URLs, assets and `sitemap.xml` remain **NOT VERIFIED** because DNS/network access from this execution environment has not produced a usable HTTP response. This is not evidence of site failure.
- Search Console submission/processing, physical-device QA, Lighthouse/performance measurements, manual assistive-technology review and final privacy/legal review remain pending.
- Weighted implementation progress remains **Core 24/60 = 40%** and **Full Product Vision 24/100 = 24%**. CI and deployment are QA/release evidence, not new feature implementation credit.


## Reset/Copy implementation credit and latest QA — 2026-12-05
- Added 0.5 implementation point to the Core responsive UX package for bilingual Reset/Copy actions and their tested interaction behavior. Core is now 24.5/60 = 40.83%; Full Product Vision is 24.5/100 = 24.5%.
- Evidence: [Run #47403085254](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47403085254), exact head f674aa7732a5a35d8ad730a21aeeae114b1bf609, all three browsers passed tests and production build. About/Privacy updates were also covered by this run.
- Repeated-copy stability enhancement earns no additional points; exact-head CI passed in Run #47403215767 across Chromium, Firefox and WebKit. GitHub Pages deployment remains pending.
- Verified Release Gate remains 0 complete work packages. This is not a Core release approval.


## Search & Filter release checkpoint — 2026-12-05
- Search & Filter is implemented in the shared navigation across the homepage and all 14 dedicated Bengali/English calculator routes. It searches localized tool titles and keys, filters the seven calculator tools, reports result/no-result state accessibly, selects the first matching tool when needed, and restores the full list when cleared. Escape clears the query and restores all tools.
- Implementation commits: `fd1be614`, `ae57fde0`, `25b967f7`, `6f6f04d1`, `7b5b0aba`, `5909eea1`, `5a3e0cf6` (latest exact head `5a3e0cf6b1bc8178159d7f285b244467cf2b24cb`).
- GitHub Pages deployment [Run #47406666610](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47406666610) completed successfully on that exact head. Chromium, Firefox and WebKit release verification each passed `npm test` and `npm run build`; Pages deploy succeeded.
- Separate Core CI [Run #47406666613](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47406666613) remains IN PROGRESS at this checkpoint: Firefox and WebKit pass; Chromium is still pending browser installation/test execution. The successful deployment workflow already provides exact-head three-browser release verification.
- Public live HTTP verification of homepage, dedicated routes, assets and `sitemap.xml` remains NOT VERIFIED: this environment could not retrieve the GitHub Pages URLs. This is a verification limitation, not evidence the site is unavailable.
- No new implementation credit is awarded for CI/deployment alone. Weighted progress remains Core 24.5/60 = 40.83%; Full Product Vision 24.5/100 = 24.5%. Verified Release Gate remains 0 complete work packages because live smoke checks, physical-device, performance, full accessibility and final privacy/legal review remain open.


## Flexible Polygon input implementation checkpoint — 2026-12-05
- PR #5 implemented 3–12 dynamic Polygon coordinate inputs with localized Add/Remove controls, preserving entered coordinates and calculating from the selected ordered vertices.
- Browser coverage includes default count, add/remove boundaries, and a triangle calculation. Exact-head CI [Run #47412268749](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47412268749) passed Chromium, Firefox and WebKit tests plus production builds.
- Merged to main as `f833b2cfb43c0d24acd66d9f7932089e4ed45b34`.
- Weighted implementation progress remains **Core 24.5/60 = 40.83%** and **Full Product Vision 24.5/100 = 24.5%** because the current tracker does not define a separately weighted subcriterion for dynamic Polygon input. No speculative points added.
- Post-merge main CI, GitHub Pages redeployment and public live smoke tests remain unverified. The verified release gate remains 0 complete work packages.


## Polygon regression/SEO metadata QA checkpoint — 2026-12-05
- PR #7 merged as `cf9956cdf43e396836e8d4589179fdb2716184c5`; exact-head CI [Run #544](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47412916764) passed Chromium, Firefox and WebKit tests and builds.
- QA now explicitly checks coordinate preservation when increasing vertex count; Polygon structured data metadata was corrected in both languages.
- QA-only changes do not alter weighted implementation progress: Core 24.5/60 (40.83%), Full Vision 24.5/100 (24.5%). Verified Release Gate remains 0 complete work packages.
- 2D Plot Designer remains planned; design constraints and acceptance criteria are documented in `docs/2D_PLOT_DESIGNER_PLAN.md`. No implementation progress is claimed for the plan.


## December 5 QA and research checkpoints — no new implementation credit
- PR #11 merged the regional-unit source register; it is research documentation and does not add calculator implementation points.
- PR #12 merged a manual read-only Lighthouse workflow and audit plan; it adds measurement capability, not performance PASS or implementation points until reports are collected and analyzed.
- PR #9 visual screenshot review at five widths is QA evidence only; physical touch and manual screen-reader checks remain open.
- PR #10 Map Scale exact-head CI passed, but it remains Advanced draft work and is not merged/deployed. No Core or full-vision implementation points are awarded at this checkpoint.
- Preserve the existing weighted figures until a previously defined work package meets its acceptance criteria; do not inflate progress from documentation or CI alone.


## Post-merge performance automation and release-gate reconciliation — 2026-12-05

- PR #15 merged to `main` as `0937c319a5eb81082c34bcbdb594a4d0b320cfc7`. It adds scheduled, post-successful-deployment and manual Lighthouse audit triggers; the workflow remains read-only and does not gate or roll back deployment.
- Exact post-merge Core CI [Run #47498233649](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47498233649) passed Chromium, Firefox and WebKit tests and production builds.
- The deployed Pages app remains at commit `8bc41306922d202c95e73697d4eb09b7757e6eb4`; post-deploy workflow [Run #47497759019](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47497759019) passed the 20-route, five-asset, sitemap, canonical and eight-pair hreflang live smoke gate. PR #15 changed only workflow/docs and did not alter deployed application code.
- QA-012 (automated live SEO smoke) and QA-013 (automated deployment/smoke) are PASS for their stated scope. Search Console processing, physical-device checks, manual assistive technology, full privacy/security review and performance measurements remain separate outstanding gates.
- QA-009 remains NOT VERIFIED: the automation is ready, but no Lighthouse report/artifact or measured baseline has been collected. No performance score or LCP/TBT/CLS value is claimed.
- Weighted implementation progress is unchanged: Core 24.5/60 = 40.83%; Full Product Vision 24.5/100 = 24.5%. Documentation and CI/release automation do not independently earn calculator implementation credit.


## PR #17 merge and post-merge verification — 2026-12-05
- PR #17 privacy-boundary regression and release documentation merged to `main` as `c61188f1f8f5c81a7e040d10a23f67d8d596c281`.
- Exact PR-head CI [Run #47502689441](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47502689441) passed Chromium, Firefox and WebKit tests/builds. Post-merge main CI [Run #47502868903](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47502868903) also passed all three browser jobs.
- The merged privacy-boundary test adds source-level regression protection; it does not complete hosting/provider or legal review. QA-011 overall remains NOT VERIFIED.
- Lighthouse workflow is configured for manual, weekly and successful-deployment triggers, but no report artifact has been collected. QA-009 remains NOT VERIFIED; no performance measurements are asserted.
- PR #9 2D Plot Designer remains Draft pending physical touch-device and manual NVDA/VoiceOver review. PR #10 Map Scale remains Draft/unmerged and outside Core credit.
- Weighted implementation progress remains **Core 24.5/60 = 40.83%** and **Full Product Vision 24.5/100 = 24.5%**. PR #17 is QA/docs work and earns no feature implementation points.
\n\n## Complete implementation batch — Draft PR #32 — 2026-12-05\n\n- Integrated performance font-loading patch and CLS mitigation based on the measured Lighthouse trace; post-patch Lighthouse comparison is not yet verified.\n- Added Rectangular Perimeter, Plot Price Comparison and Map Scale in the shared calculator runtime, bringing the draft branch to ten calculators and 20 dedicated bilingual routes.\n- Selectively integrated the current-main 2D Plot Designer rather than merging stale PR #20.\n- Integrated opt-in IndexedDB workspace (Saved Projects, History, Favorites), CSV export, versioned JSON backup/restore, browser Print / Save PDF, PWA manifest, service-worker shell cache and offline fallback.\n- PR #32 remains Draft until exact-head Chromium/Firefox/WebKit tests and builds pass, deployed Lighthouse comparison is reviewed, and release gates are reconciled.\n- Manual physical Android/iPhone, keyboard and NVDA/VoiceOver evidence remains NOT VERIFIED. Regional land-unit factors remain disabled. Weighted progress is unchanged until acceptance and merge.\n

## Integrated implementation batch — Draft PR #32 — 2026-12-05

- The candidate branch combines the font-loading/CLS remediation experiment, Map Scale integration, Rectangular Perimeter, Plot Price Comparison, 2D Plot Designer, local Workspace, CSV/JSON export, Print / Save PDF, and PWA offline caching.
- Branch-level scope: ten calculators × two languages = 20 dedicated calculator routes; sitemap inventory = 26 URLs. Main remains at seven shipped calculator tools until acceptance and merge.
- Workspace persistence is opt-in IndexedDB local to the browser profile; no account, cloud sync or application-server transfer is added. PWA cache stores only same-origin static pages/assets.
- Automated regression has been expanded for calculator routes, polygon editor interactions, local workspace persistence/export and PWA offline behavior. Exact final-head three-browser test/build is pending.
- No implementation progress points or release PASS are awarded before exact-head CI, performance comparison, public deployment smoke, and separate manual accessibility gates.
\n\n## Evidence checkpoint — 2026-12-06 (no score change)\n\n- Current deployed release commit: `92530ed70516c7ba0db7313242abafbb6a02e7bc` (PR #32/#33 merged).\n- Post-merge Pages deployment and live smoke [47610637336](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637336) PASS; cross-browser regression [47610637253](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610637253) PASS.\n- Post-release Lighthouse [47610854595](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47610854595): 8 reports inspected; performance 99–100, accessibility 96, best practices 96, SEO 100; LCP 246–1,680 ms, TBT 0 ms, CLS 0. Actionable Lighthouse findings remain open as recorded in `docs/POST_RELEASE_LIGHTHOUSE_2026-12-06.md`.\n- Core Release Work remains **24.5/60 = 40.83%**; Full Product Vision remains **24.5/100 = 24.5%**; Verified Release Gate remains **0 complete packages**. This release and QA evidence does not automatically meet the weighted package subcriteria.\n- Physical-device/accessibility acceptance, privacy/legal review and authoritative regional-unit factors remain outstanding.\n

## PR #35 release evidence checkpoint — 2026-12-06 (no score change)

- Latest main SHA (documentation-only PR #36): `4b4969fd37dff87145d1f020324c4ca82684ad5d`.
- Latest deployed application SHA (PR #35): `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`; docs-only PR #36 does not change the deployed app.
- PR #35 exact-head CI [47612344554](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47612344554) PASS; baseline/candidate Lighthouse comparison [47612344606](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47612344606) PASS with 48 JSON + 48 HTML reports.
- Post-merge Core regression [47613301890](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301890) PASS across Chromium/Firefox/WebKit (107/107 tests each). Pages deploy/live smoke [47613301846](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613301846) PASS: 32 routes, 5 assets, 32 sitemap URLs.
- Fresh live Lighthouse [47613580748](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47613580748) PASS, artifact 15972243188: 8 JSON + 8 HTML inspected. Accessibility/Best Practices/SEO 100; CLS 0; two mobile performance scores 93 and a single-sample Homepage TBT 286 ms / Plot Perimeter LCP 2,587 ms are recorded for repeat sampling.
- Core Release Work remains **24.5/60 = 40.83%**; Full Product Vision remains **24.5/100 = 24.5%**; verified release packages remain **0 complete**. No weighted credit is added for docs, QA, CI or deployment alone.
- Manual Android/iPhone, hardware keyboard, NVDA and VoiceOver acceptance remains NOT VERIFIED; privacy/legal/provider review and regional-unit source approval also remain open.


## Production QA evidence update — 2026-12-06

- PR #35 production release remains deployed at commit `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`; subsequent documentation/QA workflow changes do not alter calculator implementation.
- PR #39 introduced the post-deploy three-sample Lighthouse workflow. Deployment workflow [47616585362](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616585362) passed GitHub Pages deployment and the 32-route live smoke on commit `02d6c4dcac2a91bc1956a89ab0ebc99162525016`.
- Three-sample live Lighthouse workflow [47616833161](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161) passed on that exact deployed commit. Artifact `15973688631` was downloaded and verified: 24 JSON + 24 HTML reports; SHA-256 `5e67359269828d305fd363264149448abcca99ae7bc5b03076df3a4cfbe9fc61`.
- All 24 reports scored Accessibility 100, Best Practices 100 and SEO 100; all had CLS 0, TBT 0 ms, color-contrast audit PASS and console-error audit PASS. Mobile Homepage TBT median was 0 ms; Mobile Plot Perimeter LCP median was 1,532.3 ms, 121.7 ms lower than the recorded three-sample baseline median of 1,654.0 ms.
- Full route/viewport medians and comparison methodology are recorded in `docs/THREE_SAMPLE_LIVE_LIGHTHOUSE_2026-12-06.md`.
- This is QA evidence only. It does not award implementation points or complete a weighted package by itself. **Core Release Work remains 24.5/60 = 40.83%; Full Product Vision remains 24.5/100 = 24.5%; Verified Release Gate remains 0 complete packages.** Historical percentages and evidence above are retained; field Core Web Vitals and search indexing are not established by Lighthouse lab reports.


## Documentation reconciliation checkpoint — 2026-12-06

- Audit base: main SHA 2b9b13af902b13635e93d409ac0ff266834c66d0 (PR #41).
- Current QA/release status is reconciled in docs/QA_TRACKER.md and docs/DOCUMENTATION_RECONCILIATION_2026-12-06.md.
- Android, iPhone 17, hardware keyboard, NVDA and VoiceOver are USER-REPORTED VERIFIED PASS; OS/browser/AT versions and detailed checklist logs remain missing.
- Three-sample Lighthouse and 32-route deployment/live smoke are complete for their stated scopes. They do not automatically satisfy implementation package criteria.
- **No weighted progress change:** Core 24.5/60 = 40.83%; Full Product Vision 24.5/100 = 24.5%; Verified Release Gate 0 complete packages.


## PR #52 — standalone calculation report implementation (2026-12-06)

- PR #52 merged to main as `1e168d3122d5e3bdf01db09d966b839c73f7271f`.
- Exact-head Core CI [47627161027](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47627161027): Chromium, Firefox and WebKit each passed 109/109 tests and production build.
- Exact-head Lighthouse comparison [47627161043](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47627161043): PASS; artifact 15977928318 contains 48 JSON + 48 HTML reports. The median comparison shows mobile TBT deltas of +24 ms Homepage, +25.5 ms Area Converter, +53 ms Polygon Area; LCP deltas are within roughly 1.6 ms on mobile, CLS remains 0. This is lab evidence only and not field Core Web Vitals.
- The report is a standalone bilingual HTML export containing the selected calculator, timestamp, all inputs, result/detail, formula/method, worked example, FAQ and disclaimer; text is escaped before document generation. The user can open it and print/save as PDF.
- Post-merge Core CI [47628293041](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47628293041): PASS, all three browsers.
- Pages deployment [47628293054](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47628293054): browser release jobs PASS and Pages artifact uploaded, but GitHub Pages deployment status returned `Deployment failed, try again later`; live smoke was skipped. A retry also failed at the deployment step. Production deployment/live smoke is NOT VERIFIED and will be retried with the next successful main release.
- Reports & exports increases from 2/3 to 3/3; Advanced becomes 20.5/30 = 68.33%; Full Product Vision becomes 50.0/100 = 50.00%. Core remains 29.5/60 = 49.17%. Verified complete weighted packages remain 1; this feature package is not counted as live-release verified until Pages deployment and smoke pass.

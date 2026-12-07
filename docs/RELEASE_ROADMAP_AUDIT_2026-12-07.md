# Release Roadmap Audit — 2026-12-07

**Repository:** `apex-global-labs/Ban-Indlandcalculator`  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Audited deployed/main SHA:** `b0ee8f5d9b077e7457de0488b354d1149400351e`  
**Scope:** seven-step roadmap accepted on 2026-12-07.

## Executive result

- PR #75, #76 and #77 are merged and deployed.
- Post-merge Core CI, Pages deployment and 50-route live smoke pass.
- PR #77 post-deploy Lighthouse completed successfully (24 JSON + 24 HTML reports).
- PR #78 is an open, unmerged follow-up for subdivision geometry/data integrity, standalone root-plan creation, safe boundary edit/update, exact cut-line/child-geometry validation, PWA cache v4→v5 migration and stronger report/backup regression coverage.
- The site is deployed, but the seven-step program is **not fully closed**. Current-build physical-device/assistive-technology evidence, independent security and qualified legal/privacy reviews, and Search Console ownership/indexing evidence remain external gates.

## Seven-step status

| # | Roadmap step | Status | Evidence / remaining gate |
|---|---|---|---|
| 1 | Release Verification & Documentation | **PASS for PR #77 release** | Main SHA b0ee8f5; Core CI 47804905514; Pages release 47804905523; live smoke 50 routes, 6 assets, 50 sitemap URLs; Lighthouse 47805577750, artifact 16054490480. Trackers are reconciled in this follow-up PR. |
| 2 | Subdivision Data Integrity | **PARTIAL; PR #78 in progress** | Main has multi-stage IndexedDB plans, plot identities and area reconciliation. Follow-up tightens polygon-derived areas, connected parent/child tree, cycle/orphan and cut-history checks, same-area boundary Edit/Update and validated split saves. Exact-head CI is required before shipping. Changing a subdivided child's area still requires an adjacent-plot rebalancing model. |
| 3 | Complete Reports & Localization | **Implemented; end-to-end strengthening pending** | PR #77 provides Bengali/English/Hindi HTML reports with SVG, cut lines, plot hierarchy, coordinates, area reconciliation, limitations and Print / Save PDF. PR #78 adds Hindi report and print regression checks. PDF is browser Print/Save PDF from HTML, not a generated binary PDF. |
| 4 | Regional Accuracy & Calculator Audit | **PARTIAL** | 13 calculators are implemented; 64 pure-calculation test cases plus three-browser UI regression. Bangladesh and Assam profiles are opt-in and jurisdiction-labelled. Source chains contain rounded/contradictory local relationships; Kani/Gonda/Kora/Kranti/Til and generic India-wide factors stay disabled. Professional survey/legal correctness is not certified. |
| 5 | PWA, Accessibility & Security | **Automated gates PASS; manual/external review OPEN** | Service Worker v4; PWA tests cover install/cache/offline and explicit update activation. Dependency audit passed on PR #77 and PR #78 heads observed during this run. Current-build device/AT evidence, independent security/penetration test and qualified legal/privacy review remain NOT VERIFIED. |
| 6 | Google Search Readiness | **Technical SEO PASS; Search Console NOT VERIFIED / BLOCKED** | 50 generated/smoke-tested URLs, sitemap, robots, canonical/hreflang and page metadata checks. Search Console property is not connected; indexing cannot be inferred from Lighthouse or route smoke. The current Windsor free-plan connector account capacity is already used, and no Ban-Ind Search Console property is available in the connected OpenSEO project. Owner verification and an available Google Search Console authorization are required. |
| 7 | Final Core Release Acceptance | **NOT CLOSED** | Implementation, automated QA and deployment gates are strong, but current-build physical/AT acceptance, independent security/legal/privacy review and Search Console evidence remain external blockers. Weighted implementation progress is not release approval. |

## PR and release evidence

- [PR #75 — Plot Partition Engine + 2D UI](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/75), merge SHA `2144c80b414c4479cf5e220848caac07b75fe304`.
- [PR #76 — Multi-stage Subdivision + Local Workspace](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/76), merge SHA `9e1ac9f38dd4a486484ee64a722e9f265ae9a273`.
- [PR #77 — Complete Subdivision Report](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/77), merge/main SHA `b0ee8f5d9b077e7457de0488b354d1149400351e`.
- [PR #78 — subdivision integrity follow-up](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/78), open and not part of main at audit time.

## Post-PR #77 live Lighthouse medians

Four representative routes × desktop/mobile × three samples; report artifact 16054490480.

| Route / viewport | Performance | Accessibility | Best Practices | SEO | Median LCP | Median TBT | Median CLS |
|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage / mobile | 99 | 100 | 100 | 100 | 1,614.5 ms | 0 ms | 0 |
| Area Converter / mobile | 99 | 100 | 100 | 100 | 1,657.6 ms | 0 ms | 0 |
| Plot Perimeter / mobile | 99 | 100 | 100 | 100 | 1,633.1 ms | 0 ms | 0 |
| Polygon Area / mobile | 99 | 100 | 100 | 100 | 1,601.6 ms | 0 ms | 0 |
| Four representative routes / desktop | 100 | 100 | 100 | 100 | 280.5–310 ms | 0 ms | 0 |

One mobile Homepage sample had TBT 180 ms. This is lab Lighthouse evidence and is not field Core Web Vitals.

## Calculation and regional audit

The 13 calculator types are Area Converter, Rectangle Area, Triangle Area, Quadrilateral Area, Ownership Share, Polygon Area, Plot Perimeter, Rectangle Perimeter, Plot Price Comparison, Map Scale, Circle Area, Trapezoid Area and Multiple Plot Area Aggregator. The Node calculation suite contains 64 test cases. Browser smoke covers the 13 calculator experiences, language, theme and mobile layout.

Automated tests do not replace independent professional geometry/survey review. Documented assumptions include the quadrilateral interior-diagonal requirement, trapezoid perpendicular height and the Polygon Designer's supported exactly-two-boundary-crossing partition.

### Regional factors currently in code

- Bangladesh opt-in profile: Decimal/Shotok 435.6 sq ft; Katha 720 sq ft; Chotak 45 sq ft; Bigha 14,400 sq ft. Katha:16 Chotak and Bigha:20 Katha are exact within this selected profile. 33 Decimal/Bigha is approximate, not an exact identity.
- Assam opt-in profile: Lessa 144 sq ft; Katha 2,880 sq ft; Bigha 14,400 sq ft. This profile is Assam-specific, not an India-wide standard.
- International units remain available; regional selection is explicit.
- Kani, Gonda, Kora, Kranti, Til, generic West Bengal Katha/Bigha and other state-specific factors remain disabled until source/jurisdiction applicability is established.
- Deeds, Khatian, Jamabandi/Patta, district/Mouza records and qualified survey measurements take precedence. This app is not a legal/survey certification.

## PWA, accessibility and security

- Service Worker cache: `ban-ind-land-shell-v4`; PWA tests cover shell installation, cached routes, offline fallback and user-controlled update activation/cache rollover.
- Dependency audit: PASS on PR #77 and the PR #78 head observed during this audit.
- Accessibility: automated browser and Lighthouse evidence are recorded separately. The prior Android/iPhone 17/hardware keyboard/NVDA/VoiceOver report is explicitly user-reported against an earlier application SHA. It does not prove every current-main route or the new subdivision/report controls were exercised. Current-build checklist detail remains NOT RUN / NOT DOCUMENTED.
- Independent penetration testing, provider-specific infrastructure/log-retention review and qualified legal/privacy review remain NOT VERIFIED.

## Search Console gate

- Technical crawl readiness is verified by generated 50-URL sitemap, route/asset smoke and metadata tests.
- The intended Search Console property is the URL-prefix property `https://apex-global-labs.github.io/Ban-Indlandcalculator/`; the sitemap to submit is `https://apex-global-labs.github.io/Ban-Indlandcalculator/sitemap.xml`.
- Search Console ownership, sitemap submission/processing, indexing coverage and organic performance are **NOT VERIFIED** because the Ban-Ind site property is not connected to an authorized Search Console account. Google requires the site owner to add a property and prove ownership before it can be managed. See [Add a property to Search Console](https://support.google.com/webmasters/answer/34592?hl=en) and [Verify ownership](https://support.google.com/webmasters/answer/9008080?hl=en).
- The connected OpenSEO project named FinPulse Hub is unrelated and must not be used for this site's data.
- The current Windsor Search Console connector is constrained by the connected Free-plan account limit (GA4 and YouTube already consume the available slots). No existing connection was removed or replaced. Site-owner verification and an available authorized Search Console connection are required.
- After verification, submit the sitemap in the Search Console Sitemaps report, inspect representative Bengali/English/Hindi calculator URLs with URL Inspection, and record "last crawl", user-selected/Google-selected canonical, indexing reason and excluded coverage. Google's URL Inspection data describes its indexed view; the live test is separate, and a request for indexing is not a guarantee. See [URL Inspection](https://support.google.com/webmasters/answer/12482179?hl=en) and [Sitemaps report](https://support.google.com/webmasters/answer/7451001?hl=en).

## Weighted progress — implementation only

- Core: 29.5 / 60 = 49.17%.
- Advanced: 28.0 / 30 = 93.33%.
- Future: 0 / 10.
- Full Product Vision: 57.5 / 100 = 57.50%.

This is separate from release readiness. Four weighted packages are counted fully complete. Hindi localization is partial and 2D Plot Designer remains partial while geometry Edit/Update is in PR #78.

## Required before Final Core Release Acceptance

1. Merge PR #78 only after exact-head Chromium/Firefox/WebKit Core CI, Lighthouse and dependency audit PASS; then verify post-merge CI, Pages deployment, live smoke and live Lighthouse.
2. Run physical Android/iPhone and keyboard/NVDA/VoiceOver acceptance against the current deployed SHA, recording device/OS/browser/AT versions, routes and checklist IDs. Do not backdate prior user-reported acceptance.
3. Obtain independent security/penetration testing and qualified privacy/legal review; record scope and findings.
4. Verify Search Console property ownership with the site owner, bind the correct property, submit sitemap and record URL inspection/indexing evidence.
5. Resolve any defects and update weighted progress only from explicit acceptance criteria and recorded evidence.

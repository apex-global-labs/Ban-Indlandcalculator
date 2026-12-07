# Authoritative current release state — 2026-12-07 (post PR #77)

**Current main SHA:** `b0ee8f5d9b077e7457de0488b354d1149400351e`
**Latest deployed application merge:** PR #77, merge commit `b0ee8f5d9b077e7457de0488b354d1149400351e`
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

- PR #75 merged `2144c80b414c4479cf5e220848caac07b75fe304`: validated 2D two-part polygon partition and area reconciliation.
- PR #76 merged `9e1ac9f38dd4a486484ee64a722e9f265ae9a273`: multi-stage subdivision, IndexedDB persistence, Load/Rename/Delete and schema-v3 backup.
- PR #77 merged `b0ee8f5d9b077e7457de0488b354d1149400351e`: Bengali/English/Hindi subdivision report, SVG boundary and cut lines, area reconciliation, HTML export and Print / Save PDF.
- Post-merge Core CI [47804905514](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47804905514) PASS. Pages release [47804905523](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47804905523) PASS: release browser gates, deploy and public smoke (50 routes, 6 assets, 50 sitemap URLs).
- Post-deploy Lighthouse [47805577750](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47805577750), artifact 16054490480: 24 JSON + 24 HTML; category medians A11y/BP/SEO 100, Performance 99 mobile/100 desktop; median TBT/CLS 0. One mobile Homepage sample had TBT 180 ms; lab results only.
- Main contains 13 calculator types with Bengali, English and Hindi routes (39 calculator landing URLs); sitemap has 50 indexable URLs.
- Bangladesh opt-in profile has Decimal/Shotok, Katha, Chotak and Bigha; Assam is a separate Lessa/Katha/Bigha profile. Factors are local conversion conventions, not legal certification.
- PR #78 is an open, unmerged follow-up for polygon-derived geometry validation, single-root plan creation and safe boundary edit/update, exact cut-line-to-child geometry checks, report/backup regression coverage, and a Service Worker cache v4→v5 migration. Current deployed main remains v4 until merge/deploy; no merge/deploy credit until all exact-head checks pass.
- Current-build physical-device/AT checklist, independent security and qualified legal/privacy review, and Search Console ownership/indexing remain NOT VERIFIED. Formula/test inventory: [Calculator Formula Audit](CALCULATOR_FORMULA_AUDIT_2026-12-07.md); seven-step evidence ledger: [Release Roadmap Audit](RELEASE_ROADMAP_AUDIT_2026-12-07.md).

Earlier PR #72/#73 and older snapshots are retained below for historical traceability.
---

# Phase 4 — Data Portability, Cloud Sync & Advanced Workflows

**Status:** Active implementation roadmap; draft-only  
**Date:** 2026-12-08  
**Repository:** https://github.com/apex-global-labs/Ban-Indlandcalculator  
**Cost constraint:** Zero-cost baseline. No paid API, subscription, server, cloud provider, account service, billing, or new recurring cost without separate explicit approval.  
**Release constraint:** No merge or production deployment without explicit user approval.

## 1. Phase 4 master scope (authoritative)

Phase 4 is not limited to JSON backup/restore. It includes four workstreams:

### A. Safer Backup & Restore
- Preserve the existing JSON backup/restore path; do not recreate the existing basic backup engine.
- Client-side encrypted backup.
- Password and recovery-key UX, including recovery limitations.
- Import preview and preflight validation.
- Duplicate/conflict handling.
- Rollback-safe/atomic restore.
- Data lifecycle controls.
- Clear browser-profile/device-loss warnings and recovery guidance.

### B. Optional Cloud Sync & Multi-Device
- Optional account architecture.
- Multi-device synchronization.
- Conflict resolution.
- Encryption in transit and at rest.
- User-controlled export and deletion.
- Account security, abuse protection, retention and recovery policy.
- **Research and architecture only for now.** No implementation, provider, server, database, account, billing or paid service until a separate architecture, privacy, security, cost review and explicit approval.

### C. Advanced Survey & Collaboration
- Richer land-record organization and multiple plot management.
- Team/collaboration feasibility and permission model.
- Advanced partition history and provenance.
- Advanced report templates.
- Survey-oriented export research and metadata preservation.
- Keep local/file-based workflows as the zero-cost baseline.

### D. Existing 3D Feature Expansion
- Expand the existing 3D preview only.
- Improve interaction, dimensions/labels, partition visualization, mobile rendering, performance and accessibility.
- Reuse the current geometry/calculation engine; do not add a duplicate 3D engine or duplicate geometry registry.

## 2. Non-negotiable architecture and safety constraints

- Reuse the existing IndexedDB workspace, backup/restore path, polygon engine, GIS coordinate core, SVG Plot Designer and existing 3D implementation.
- No duplicate workspace, backup engine, calculation engine, GIS engine, 3D engine, or registry.
- No calculator formula, regional conversion factor, GIS projection, coordinate math or existing data-model change without a written migration plan and regression evidence.
- Browser-local and opt-in by default. No background uploads, tracking, telemetry or hidden cloud copy.
- Do not persist backup passwords or recovery keys in IndexedDB, localStorage, sessionStorage, URLs, logs or analytics.
- Encryption of an exported file does not encrypt the live IndexedDB workspace.
- Losing both the encrypted-backup password and recovery key means the backup cannot be recovered; no reset mechanism can recreate them.
- Cloud sync remains deferred and not approved for implementation.
- Do not imply legal title verification, cadastral certification, survey-grade precision or official boundary authority.
- All manual device tests and independent reviews must be labelled accurately as user-confirmed or independently evidenced. Never fabricate PASS evidence.
- Draft-only until all relevant gates pass. No merge or production deployment without explicit approval.

## 3. Existing capability and Phase 3 baseline

- The app already has a browser-local IndexedDB workspace (database name ban-ind-land-workspace, database version 3).
- Existing JSON backup schema v3 includes projects, history, favorites, landRecords and subdivisions; imports support schema v1–v3.
- CSV export and existing 3D preview already exist.
- Phase 3 added provider-free WGS84 validation/metric projection, GeoJSON Polygon/MultiPolygon import/export, explicit one-shot GPS and local SVG preview in PR #89. No paid map provider, external tile service or online basemap was added.
- GIS area is approximate and limited by the documented projection constraints; not survey-grade.
- Phase 3 user-confirmed manual test/review outcomes are not a substitute for independent evidence.

## 4. Delivery sequence and gates

### P4.0 — Master scope, existing-data audit and threat model
- Restore and maintain the full A–D scope above.
- Inventory IndexedDB stores, key paths, schema versions, record validators, migration behavior, backup/export/import handlers, destructive actions and current 3D interfaces.
- Threat-model malformed, oversized, truncated, duplicated, stale, tampered and hostile backup files.
- Document storage eviction, browser-profile loss, quota exhaustion, interrupted transactions, device loss, recovery and credential-loss scenarios.
- Define explicit acceptance criteria and release gates for each workstream.

**Status:** Scope and threat-model foundation documented in the roadmap and P4.2 design proposal. Continue updating the evidence ledger as implementation progresses.

### P4.1 — Atomic restore, preview and duplicate handling
- Preserve schema v1–v3 compatibility and existing record-count/file-size bounds.
- Validate and prepare all accepted records before writes.
- Preview accepted, skipped, invalid and duplicate records.
- Define duplicate behavior and map imported favorites to matching projects.
- Write all relevant stores in a single IndexedDB transaction; failed writes must roll back the whole import.
- Verify cancel/no-write, repeated import/idempotence, malformed records, rollback and existing-data preservation.

**Implementation:** Draft PR #91 — https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/91  
**Exact-head automated evidence:** Core Chromium/Firefox/WebKit + build PASS (run 48070057023); dependency audit PASS (48070057035); Lighthouse comparison PASS (48070057026). Exact head: 647f5506f82687de0c51dd47800acca7052abbf2.  
**Remaining:** Manual keyboard/screen-reader review, cross-profile/device transfer verification and independent privacy/security review. PR remains draft/unmerged.

### P4.2 — Encrypted backup and recovery UX
- Use browser Web Crypto only; no insecure fallback or new runtime dependency.
- Encrypt the backup payload with AES-256-GCM.
- Password wrapping uses bounded PBKDF2-HMAC-SHA-256 parameters; recovery key is independently generated and wrapped using HKDF-SHA-256.
- Strictly validate envelope version, algorithms, KDF parameters, sizes, salts, IVs and wrapped-key fields before expensive work.
- Generic unlock failures; reject wrong credentials, tampering, truncation, unsupported versions and oversized data before any IndexedDB write.
- Keep ordinary plaintext JSON export/import available for backward compatibility.
- Password and recovery key must never be persisted. Explain that loss of both credentials makes the encrypted file unrecoverable.
- Decrypt fully before passing data through P4.1 schema validation, duplicate preview and atomic restore.

**Design:** PR #92 — https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/92  
**Implementation:** Draft PR #94 — https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/94  
**Status:** Integrated first vertical slice in draft PR #94. Exact-head Core browser CI + build PASS on SHA `fd53f08009443c5c5d30599024954f1a49caad47` (run `48074685495`; Chromium, Firefox, WebKit). Exact-head Lighthouse and dependency-audit evidence are still pending. Native prompt/alert recovery-key UX remains provisional; independent cryptographic/security and accessibility reviews remain open.

### P4.3 — Data lifecycle and cross-device file transfer
- Add explicit user-controlled export, selective deletion, clear/reset and lifecycle controls with confirmation and consequences.
- Explain browser-profile loss, private browsing, storage eviction, device migration and the need to keep independent backups.
- Support portable file transfer between devices without accounts or server sync.
- Verify import on a separate browser profile/device; record whether the test is user-confirmed or independently observed.
- Preserve privacy: no background upload, remote copy or tracking.

**First implementation slice:** Draft PR #95 — https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/95. Its code is re-stacked on the latest P4.2 head in integrated Draft PR #96 — https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/96. 
- Manual file-based device transfer guidance in the Workspace.
- Accessible confirmation dialog requiring exact `DELETE` before clearing local user records.
- Single IndexedDB read-write transaction clears projects, history, favorites, land records and subdivisions; preserves settings and workspace-enabled preference.
- Cancel/no-write and retained-settings browser regression tests added.
- Hindi translations and responsive dialog styles included.
- No automatic sync, account, server or paid service.

**Exact-head automated verification:** PR #95 SHA `0a9ede50947e91c48dfd3563c533191cd5bf4c08` — Core Chromium/Firefox/WebKit + build PASS (run `48074662571`); dependency audit PASS (run `48074662786`); same-runner Lighthouse comparison PASS (run `48074662412`, three samples per profile and report validation). The PR branch contains the latest optional encrypted-export control guard. Its Git base is one commit behind PR #94's branch tip, so branch ancestry still needs reconciliation before treating the stacked PRs as one integrated candidate. Manual keyboard/screen-reader and cross-profile transfer checks remain open; do not mark P4.3 fully complete.
### P4.4 — Cloud sync architecture and feasibility (research only)
- Evaluate optional account architecture, multi-device sync, conflict resolution, encryption in transit/at rest, user-controlled export/deletion, retention, account recovery, security and abuse protection.
- Compare zero-cost sustainability and total cost/risk; do not assume free tiers are permanent or suitable.
- No provider selection, integration, server, database, account or billing implementation without a separate written proposal and explicit approval.
- If no safe, genuinely free and sustainable solution exists, document the limitation and leave cloud sync unimplemented.

**Feasibility report:** `docs/P4_4_CLOUD_SYNC_FEASIBILITY.md` documents manual encrypted-file transfer, peer-to-peer constraints, hosted-sync risks, encryption/conflict/deletion requirements and the decision to defer cloud implementation. No provider, account, server or billing has been enabled.

### P4.5 — Advanced survey and collaboration workflows
- Improve organization of multiple land records and plots.
- Extend partition history with provenance and reversible/inspectable steps where safe.
- Research collaboration roles, permissions, audit history and export formats.
- Add advanced report templates with method, coordinate reference, source, assumptions, accuracy/uncertainty and planning-only limitations.
- Survey-oriented exports must preserve coordinate reference and metadata; never label outputs as official survey evidence.
- Keep local/file-based collaboration as the default unless P4.4 receives separate approval.

**Implementation/audit:** Integrated code in Draft PR #96 — https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/96. `docs/P4_5_ADVANCED_SURVEY_AND_COLLABORATION.md` inventories the existing multi-record workspace, multi-stage subdivision history, JSON/CSV and HTML report features. The subdivision report now includes coordinate basis, method, provenance and uncertainty disclosures. Exact-head report-content tests are pending. Live multi-user collaboration remains out of scope without Cloud Sync approval.

### P4.6 — Existing 3D feature expansion
- Audit current 3D implementation before changing it.
- Improve user interaction, dimensions/labels, partition visualization, touch/mobile rendering, performance, keyboard support and screen-reader alternatives.
- Reuse existing geometry and calculation data.
- Add no second 3D renderer, duplicate geometry engine or duplicated registry.
- Ensure 3D output remains a visualization, not a survey-grade or legal boundary assertion.

**Implementation:** Draft PR #96 extends the existing `src/plot-3d.js` preview with keyboard rotation/zoom/depth controls, Home reset, visible X/Y coordinate-span labels, localized keyboard instructions and visible focus styling. Playwright coverage was added for keyboard interaction and dimensions. Exact-head cross-browser, mobile and Lighthouse QA is pending.

### P4.7 — Final security, privacy, data-loss and regression QA
- Threat-model review and independent cryptographic/security review.
- Privacy review, data lifecycle/deletion verification and user-controlled data policy.
- Wrong-password, recovery-key, tamper, truncation, oversized input, unsupported version and malformed-data tests.
- Inject transaction/write failures and prove all stores remain unchanged.
- Verify cross-browser, cross-profile/device file transfer and legacy schema compatibility.
- Keyboard, screen-reader, mobile and responsive checks.
- Core browser tests in Chromium, Firefox and WebKit; dependency audit; build; Lighthouse comparison.
- Confirm calculation, GIS, partition and 3D regression suites.
- Only report PASS with exact-head workflow evidence or explicitly labelled user-confirmed outcomes.

**Evidence ledger:** `docs/P4_7_FINAL_QA_EVIDENCE.md` records verified run IDs, exact commits, current pending gates and the honest completion rule. Integrated candidate PR #96 latest head `e588c403ede6437565fa5b167e83f27de0d8c3ec`: exact-head dependency audit PASS (run `48081466829`); Core browser matrix/build run `48081466815` and Lighthouse run `48081466847` are in progress.

## 5. Global acceptance criteria

1. Existing backup/restore and all v1/v2/v3 backups remain compatible.
2. Invalid, oversized, unsupported, tampered or truncated inputs are rejected before workspace mutation.
3. Failed/cancelled restores leave all existing stores unchanged.
4. Duplicate handling is predictable and repeated imports do not create duplicates.
5. Encrypted backups unlock with either valid password or recovery key; invalid credentials fail closed.
6. Credentials are never persisted or transmitted.
7. Cross-device file transfer is explicit and tested without app-initiated upload.
8. Cloud sync is not implemented without separate approval.
9. Advanced survey and 3D features reuse existing engines and preserve provenance/limitations.
10. Chromium, Firefox, WebKit, build, security, privacy, accessibility and Lighthouse gates pass on the exact release candidate.
11. No release, merge or deployment occurs without explicit user approval.

## 6. Explicit non-goals

- No paid services, paid APIs, subscriptions, recurring charges or billing.
- No cloud sync/account/server/database implementation under the current approval.
- No replacement of IndexedDB, existing backup/restore, polygon engine, GIS core or current 3D feature.
- No duplicate calculation/geometry/3D engine or registry.
- No legal ownership, cadastral or survey-grade claims.
- No merge or production deployment as part of this roadmap.

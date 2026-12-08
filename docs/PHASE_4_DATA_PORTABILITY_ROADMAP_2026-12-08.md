# Phase 4 — Data Portability, Backup Safety & Advanced Workflows

**Status:** Planning / audit-first draft  
**Date:** 2026-12-08  
**Repository:** https://github.com/apex-global-labs/Ban-Indlandcalculator  
**Constraint:** Zero-cost; browser-local by default; no paid services, subscriptions, API keys, or billing.

## 1. Entry gate and sequencing

Phase 4 follows Phase 3. Phase 3's exact-head Core CI and dependency audit have passed; its Lighthouse comparison and independent geospatial, privacy, security, and accessibility reviews remain open. The user has reported real-device tests as PASS. This document is planning only and does not waive Phase 3 production gates.

Phase 4 implementation must not change calculation formulas, regional conversion factors, GIS coordinate math, or the existing workspace data model without an explicit migration plan and regression evidence.

## 2. Existing capability audit (main branch)

The current application already has substantial data-portability functionality. Do not create a second workspace or backup engine.

- Existing workspace is browser-local and uses IndexedDB (database name ban-ind-land-workspace, database version 3).
- Existing JSON backup is schema version 3 and includes projects, history, favorites, landRecords, and subdivisions.
- Restore accepts schema versions 1, 2, and 3 for backward compatibility.
- Import currently has a 5 MiB file limit and record-count limits (projects 2,000; history 5,000; favorites 2,000; land records 2,000; subdivisions 500).
- CSV export already exists.
- Restore validates the top-level structure, remaps project IDs for favorites, and skips malformed optional land/subdivision records.
- Restore writes records incrementally to existing IndexedDB stores; it does not stage the entire import as one atomic transaction. A late failure can therefore leave a partially imported backup.
- The JSON backup is plain, readable JSON; it is not encrypted. Users are instructed to keep it somewhere safe.
- Workspace data is not cloud-synced. There is no account or server-side workspace in the current design.

Relevant existing source: src/workspace.js; existing regression suite: tests/workspace.test.js.

## 3. Phase 4 work packages

### P4.0 — Data contract and threat-model audit (first)
- Inventory every IndexedDB object store, key path, schema version, record validator, migration, import/export handler, and destructive action.
- Define a documented backup manifest: application identifier, schema version, export timestamp, included stores, record counts, and integrity metadata.
- Define supported import compatibility and explicit behavior for unknown future versions.
- Threat-model malicious, malformed, oversized, truncated, duplicated, and stale backup files.
- Establish recovery scenarios for quota exhaustion, interrupted writes, browser storage eviction, and partial device loss.
- No data-model changes until the audit is complete.

### P4.1 — Safer backup and restore
- Preserve existing v1–v3 imports; never silently break legacy backups.
- Add a preview before restore: file identity, version, timestamp, counts, and validation summary.
- Validate all records before writing any of them.
- Stage imports and commit atomically where supported; on failure, preserve the pre-import workspace unchanged.
- Make duplicate/conflict behavior explicit (merge, keep existing, replace selected records, or cancel); never silently overwrite.
- Provide clear success/failure reporting and a recoverable rollback path.
- Add encrypted export/import as an optional user-controlled mode using browser-native cryptography (AES-GCM with a password-derived key). Do not store the passphrase or encryption key. Plain JSON export remains available with a clear warning.
- Test wrong password, tampered ciphertext, truncated files, unsupported versions, malformed records, large files, interrupted restore, quota errors, and legacy compatibility.

### P4.2 — Portable multi-device workflow (zero-cost)
- Support moving a user-controlled backup file between devices without an account or server.
- Explain that encrypted backup files are portable but do not automatically synchronize.
- Test export on one browser/device and restore on another supported browser/device.
- Preserve privacy: no background upload, tracking, telemetry, or hidden cloud copy.

### P4.3 — Advanced local workflows
- Improve existing saved-project and subdivision workflows only where audit identifies a concrete gap.
- Consider a versioned project package that includes the geometry, coordinate reference metadata, source/method/accuracy disclosures, and related calculation records.
- Extend existing 3D preview only if it reuses the existing geometry and does not create a duplicate rendering or calculation engine.
- Any collaboration feature must remain file-based/local unless a separate server architecture and privacy/security approval is obtained.

### P4.4 — Optional cloud sync (deferred / not approved for implementation)
- Cloud sync is not part of the zero-cost implementation baseline.
- Do not add a cloud provider, authentication, database, server, paid tier, or external account integration under this phase without a separate architecture, privacy impact, security threat model, retention/deletion policy, cost review, and explicit approval.
- If no safe, genuinely free, sustainable provider exists, leave cloud sync out and document the limitation.

## 4. Acceptance gates

A work package is PASS only with evidence:

1. Legacy v1/v2/v3 backup import remains compatible.
2. Invalid, oversized, tampered, truncated, and unsupported files are rejected before any workspace mutation.
3. Failed imports leave the existing workspace unchanged.
4. Encrypted backup round-trip works; wrong passphrase and tampering fail safely.
5. Cross-browser/device file transfer is tested without network upload by the app.
6. Chromium, Firefox, and WebKit tests pass.
7. Keyboard and screen-reader behavior for preview/restore/password controls is reviewed.
8. Privacy and security review passes; data-loss and recovery scenarios are documented.
9. No calculator formula, GIS projection, or regional-unit behavior regresses.
10. Lighthouse and live-release checks pass on the exact candidate commit before any release.

Real-device outcomes must be recorded as user-reported or independently observed; never convert one into the other.

## 5. Explicit non-goals

- No paid services, paid APIs, subscriptions, or billing.
- No automatic cloud sync, accounts, background uploads, or server-side storage in this draft.
- No replacement of IndexedDB, existing workspace, existing CSV/JSON backup, or current 3D preview.
- No legal title verification, cadastral certification, or survey-grade claims.
- No merge or production deployment as part of this planning PR.

## 6. First implementation candidate

After P4.0 audit and Phase 3 release-gate review, the smallest high-value implementation is P4.1 restore safety: complete preflight validation, a human-readable import preview, and atomic/staged restore with no partial writes. Encryption follows only after its browser support, password UX, recovery limitations, and test matrix are documented.

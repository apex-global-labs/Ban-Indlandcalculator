# Phase 4.0 — Backup/Restore Safety Audit

Date: 2026-12-08
Repository baseline reviewed: `main` at `0af5aa5de64d4bcca13175fb536b7df6865bfd57`
Scope: existing local IndexedDB workspace and JSON backup flow. Audit only; no production data is read or changed.

## Existing contract

- IndexedDB database: `ban-ind-land-workspace`, database version 3.
- Object stores: `projects`, `history`, `favorites`, `settings`, `landRecords`, `subdivisions`.
- JSON export schema: version 3; includes `projects`, `history`, `favorites`, `landRecords`, `subdivisions`.
- Restore compatibility: schema versions 1, 2 and 3.
- Current input limit: 5 MiB.
- Current per-collection caps: projects 2,000; history 5,000; favorites 2,000; landRecords 2,000; subdivisions 500.
- CSV export is already available.
- Restore currently merges with existing data using `put`; it does not clear existing stores.
- Project IDs are regenerated and favorites are remapped to the new project IDs.
- Existing project/history records are normalized through `makeRecord`; malformed rows may be skipped. Malformed optional land/subdivision records are caught and skipped.

## Finding

**High priority: restore is not atomic.** The current implementation writes records incrementally through separate IndexedDB transactions. If a later write fails (quota, storage failure, browser interruption, transaction error), earlier writes may already be committed. The user can be left with a partially imported workspace. Also, silently skipping malformed rows can produce an incomplete restore without a clear preview of what will be imported.

## P4.1 implementation requirement

1. Read and parse the selected file, enforce the existing 5 MiB and collection-count limits.
2. Validate the entire payload and normalize every record in memory before opening a write transaction. Reject malformed required records; do not silently skip records.
3. Preserve schema v1–v3 compatibility. For v1/v2, treat absent later-version collections as empty.
4. Build the project ID remapping and favorites list before writing.
5. Open exactly one IndexedDB `readwrite` transaction spanning `projects`, `history`, `favorites`, `landRecords`, and `subdivisions`.
6. Queue all normalized `put` requests in that transaction. Any request/transaction error must abort the transaction; resolve success only on `tx.oncomplete`.
7. Keep merge semantics: existing records remain, imported records are added/replaced by generated IDs. Do not clear stores.
8. Refresh the UI only after transaction completion. On rejection/abort, report failure and leave all five stores unchanged.
9. Keep the file input reset in a `finally` path.

## Required automated tests

- Valid v1, v2 and v3 backup round-trips.
- Exact preservation of pre-existing data on successful merge.
- Invalid top-level shape, invalid required record, unsupported schema, oversized file and each collection cap rejected before mutation.
- Malformed land record or subdivision rejected before mutation (no silent partial import).
- Simulated request failure after earlier writes were queued: transaction aborts and a before/after snapshot of all five stores is identical.
- Favorites only reference the remapped imported projects; no orphan favorites.
- Chromium, Firefox and WebKit; existing calculation, GIS, PWA and privacy tests remain green.

## Deliberately deferred

- Password-encrypted backups: do not add until a documented threat model, password-based key derivation parameters, tamper/authentication behavior, recovery UX and cross-browser tests are reviewed.
- Cloud sync, account system, server storage, paid APIs and paid dependencies: out of scope under the zero-cost decision.
- No change to calculator formulas, GIS projection, coordinate data model or subdivision geometry.

## Status

- P4.0 audit: complete in this draft.
- P4.1 atomic restore: next implementation task; not yet implemented.
- No merge or production deployment.

# P4.3 — Data Lifecycle & Cross-device File Transfer

**Status:** Draft implementation slice; no merge or deployment  
**Date:** 2026-12-08  
**Cost model:** Browser-local and file-based. No account, server, cloud storage, analytics, or paid service.

## 1. Purpose

P4.3 makes local workspace data easier to understand, back up, transfer between devices, and deliberately clear. It must preserve the existing IndexedDB schema and backup formats rather than creating another storage system.

## 2. Existing data inventory

The existing database is `ban-ind-land-workspace`, version 3, with six stores:
- `projects`
- `history`
- `favorites`
- `settings`
- `landRecords`
- `subdivisions`

Existing user data exports include JSON backup and CSV. P4.2 adds encrypted JSON backup. Restore is delegated to P4.1's schema validation, duplicate preview and atomic transaction path.

## 3. Transfer model

- Data remains in the current browser profile. It is not automatically synchronized.
- To move devices, the user explicitly exports a JSON or encrypted backup, transfers that file using a method they choose, then imports it on the destination browser.
- No app-initiated upload, remote copy, account, background transfer, tracking or cloud provider is introduced.
- Encrypted backup credentials are not embedded in the exported file in plaintext and are never persisted by the app.
- The app must explain that browser profile loss, private browsing, storage eviction or device loss can make local records unavailable; users should keep an independent backup.
- Import remains preview-first and atomic through P4.1. The encrypted path must decrypt fully before validation or any workspace write.

## 4. Lifecycle control added in this slice

### Clear all local workspace records
- Explicit user action only.
- Accessible native `dialog` with labelled title, warning, typed confirmation phrase and Cancel action.
- Destructive confirmation remains disabled until the exact phrase `DELETE` is entered.
- Cancellation performs no write.
- One IndexedDB read-write transaction clears `projects`, `history`, `favorites`, `landRecords` and `subdivisions`.
- The `settings` store is deliberately preserved, including the workspace-enabled preference. This avoids confusing a data reset with disabling the feature.
- If a transaction fails, IndexedDB abort semantics prevent a partial clear.
- On success, dashboard and subdivision views refresh; no data is sent anywhere.
- A fallback for browsers without `showModal` requires both a warning confirmation and exact typed phrase.

## 5. Acceptance tests

- Dialog opens with an accessible title and warning.
- Confirm is disabled until exact uppercase `DELETE`; lowercase or partial text is rejected.
- Cancel leaves all five record stores and settings unchanged.
- Confirm clears all five user-data stores atomically and leaves the settings store/workspace-enabled flag intact.
- UI counts refresh to zero and no page error is emitted.
- Cross-device instructions explicitly say file transfer is manual and no automatic cloud sync exists.
- Hindi translation coverage remains complete.
- Existing JSON and encrypted backup exports/imports, schema v1–v3 compatibility, duplicate preview and atomic restore remain regression gates.
- Chromium, Firefox and WebKit browser regression; dependency audit; Lighthouse; manual keyboard/screen-reader review.

## 6. Explicit limitations

- No account or cloud sync.
- No automatic device discovery or background transfer.
- Clearing local records is irreversible unless the user has an independent backup.
- The control does not erase browser download files, exported backups, browser history, OS backups, or records stored in other profiles/devices.
- Clearing app records does not uninstall the application or clear its settings.
- The action is not a forensic secure erase guarantee; browser storage engines and operating systems may retain implementation-level remnants.

## 7. Release gate

This slice remains draft until exact-head CI passes across all three browsers, dependency audit and Lighthouse complete, and accessibility/security review is recorded. No merge or production deployment is authorized by this document.

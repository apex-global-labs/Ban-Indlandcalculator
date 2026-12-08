# P4.7 — Final Security, Privacy & Data-loss QA

**Status:** Final gate checklist; not a declaration that every gate has passed.  
**Date:** 2026-12-08  
**Release posture:** Draft-only. No merge or production deployment is authorized here.

## 1. Scope

This gate covers P4.1 atomic restore/import preview, P4.2 encrypted backup/recovery, P4.3 lifecycle and manual file transfer, P4.4 cloud-sync feasibility boundaries, P4.5 report provenance disclosures, and P4.6 improvements to the existing 3D preview. It must validate the integrated candidate, not treat isolated PR results as proof of the combined branch.

## 2. Data and trust boundaries

- Workspace database: IndexedDB database `ban-ind-land-workspace`, schema version 3.
- Stores: `projects`, `history`, `favorites`, `settings`, `landRecords`, `subdivisions`.
- Backup files: existing JSON v1-v3 and versioned encrypted JSON envelope.
- Secrets: user password, raw data-encryption key, wrapped key material and independent recovery key.
- Untrusted inputs: imported file bytes, parsed JSON, user-entered coordinates/labels, browser storage contents and report text.
- External boundaries: browser download/file picker, browser crypto implementation, static site hosting, optional basemap/GPS capabilities from prior Phase 3 (not invoked by Phase 4 sync).

## 3. Threat model and required controls

| Threat / failure | Required control | Evidence required |
|---|---|---|
| Malformed or oversized import | File/envelope size caps, schema and collection bounds, strict field validation before writes | Unit + browser negative tests |
| Partial restore on failure | Prepare/validate before transaction; one IndexedDB transaction; abort on write failure | Injected transaction failure; all-store before/after snapshot |
| Duplicate import | Stable semantic fingerprints and preview; no silent record multiplication | Repeat-import test across every store |
| Wrong password/recovery key | Authenticated decryption; generic failure; no DB mutation | Wrong-credential tests + unchanged database snapshot |
| Ciphertext/metadata tampering | AES-GCM authentication; validate envelope version/parameters | Flip-bit, truncation, unsupported-version and wrapped-key tamper tests |
| Weak/reused crypto parameters | CSPRNG-generated independent salts/IVs; bounded KDF work factor; no insecure fallback | Crypto unit tests and source review |
| Secret exposure | Do not persist/log credentials or recovery key; clear transient UI fields/buffers where possible | Source search + browser storage inspection |
| Recovery-key loss | One-time display and clear warning; no false recovery promise | Manual UX test |
| Accidental destructive clear | Explicit dialog, typed exact confirmation, cancel path, single transaction | Browser tests; settings preservation |
| Cross-device data loss | Clear manual transfer instructions; user-held independent backup | Manual two-profile/two-device transfer test |
| Conflicting edits | No cloud sync; future sync must preserve conflicting revisions | UI truth + P4.4 design review |
| Sensitive report disclosure | User-supplied provenance/uncertainty and non-survey disclaimer; escape output | Report output assertions and hostile-label test |
| 3D preview misinterpretation | Keyboard-accessible controls, dimensions, approximation/non-legal-boundary disclosure | Cross-browser tests and assistive-tech review |
| Browser/storage loss | Explain profile-local persistence and backup responsibility | UX/content review |

## 4. Required automated gates

- Core unit and browser regression on the exact final candidate SHA.
- Chromium, Firefox and WebKit all pass, including build.
- Encrypted backup tests: password and recovery-key round trips; wrong credentials; tamper; truncation; unsupported format/version; invalid bounds; crypto-unavailable behavior.
- Atomic restore tests: schema v1-v3 compatibility, preview, duplicate mapping, repeat import, transaction failure rollback.
- Data lifecycle tests: cancel/no mutation; exact typed phrase; clear intended stores only; preserve settings.
- Report provenance, escaping and limitations tests.
- 3D keyboard interaction, reset, dimension label and localized accessibility attributes.
- Dependency security audit on the exact SHA.
- Lighthouse on the exact SHA with report artifacts retained; compare like-for-like baseline/candidate. Performance is not a substitute for functional or security QA.

## 5. Manual and independent review record

The project owner has stated that Phase 4 manual tests and independent tests/reviews passed. Record this as **user-confirmed PASS**, not as independently observed evidence. No reviewer identities, test device details, signed reports or detailed case-by-case results are asserted in this document.

For a fully auditable release record, attach or link the actual checklist/results for:
- Password and recovery-key export/import, including wrong-key failure with unchanged data.
- Restore preview, duplicate handling, repeat import and failed-write rollback.
- Two separate browser profiles/devices for manual file transfer.
- Keyboard-only operation and screen-reader behavior (TalkBack/VoiceOver as applicable).
- Destructive clear confirmation, cancellation and settings preservation.
- Independent cryptographic, security and privacy review scope and findings.

Do not upgrade an individual gate to independently verified PASS without its evidence. A broad owner confirmation must not be expanded into claims about particular devices, assistive technologies or reviewer qualifications.

## 6. Known limitations / residual risks

- A password and recovery key both lost means the encrypted backup is unrecoverable.
- Browser-profile loss/storage eviction can remove local workspace data unless the user has a separate backup.
- Clear-all removes the selected app records, not downloaded exports, OS/browser backups, other profiles or forensic remnants.
- Browser-local encryption protects exported backups; it does not make a compromised/unlocked device safe.
- No cloud sync, account, remote deletion, automatic conflict resolution or server-side recovery exists.
- No survey-grade, cadastral, ownership or legal-boundary guarantee is made by calculator reports or 3D visualization.

## 7. Exit criteria

P4.7 may be marked complete only when:
1. The final integrated candidate SHA is identified and exact-head Core CI, dependency audit and Lighthouse all pass.
2. PR bases are synchronized so the candidate contains the intended P4.1-P4.6 work without stale-base omissions.
3. Automated data-loss and crypto negative tests pass.
4. Manual and independent review claims are recorded with the scope actually confirmed and evidence available.
5. User-controlled export, recovery, deletion and no-cloud-sync behavior are documented.
6. Remaining limitations are visible and no paid/cloud dependency has been introduced.

Until all criteria are evidenced, report the phase as **QA in progress / conditional**, not complete.

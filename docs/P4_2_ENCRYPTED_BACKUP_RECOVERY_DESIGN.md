# P4.2 — Client-side encrypted backup and recovery design

Status: design proposal only; implementation and release remain gated by P4.1 completion and explicit review.

## Goals

- Encrypt exported workspace data entirely in the browser before it is written to a file.
- Allow recovery with either the user's backup password or a separately generated recovery key.
- Preserve the existing plaintext JSON backup/import path for compatibility; never silently change its behavior.
- Make wrong credentials, damaged files, unsupported versions, and missing recovery material fail closed without changing IndexedDB.
- Add no server, account, analytics, telemetry, paid API, or new runtime dependency.

## Threat model

Protect backup contents if the exported file is copied, emailed, or stored in an untrusted location. Assume an attacker may read, copy, replace, truncate, or corrupt the file and may attempt offline password guessing.

Out of scope: a compromised browser/device while the workspace is unlocked; malicious browser extensions; keyloggers; a user sharing their password/recovery key; forensic recovery after both credentials are lost; protection of plaintext already stored in the local browser profile.

## Proposed cryptographic envelope (version 1)

Use browser Web Crypto only; require `crypto.subtle` and a cryptographically secure random source. No insecure fallback.

1. Serialize the existing versioned workspace backup as UTF-8 JSON.
2. Generate a random 256-bit data-encryption key (DEK).
3. Encrypt the JSON once using AES-256-GCM with a fresh random 96-bit IV and authenticated additional data containing the fixed format identifier and envelope version.
4. Generate a 128-bit random salt; derive a password wrapping key with PBKDF2-HMAC-SHA-256, 600,000 iterations, and AES-GCM-256 key length. Wrap the DEK with a fresh 96-bit IV.
5. Generate a separate random 256-bit recovery key. Derive a recovery wrapping key from that high-entropy key using HKDF-SHA-256 with a distinct context string; wrap the same DEK with another fresh 96-bit IV.
6. Store only the encrypted payload, salts, IVs, KDF parameters, wrapped DEK values, format/version identifiers, and non-sensitive metadata in the exported envelope. Never store the password or raw recovery key in the file.

The two wrapped DEK slots mean a user can unlock with either the password or the recovery key. Recovery key is displayed once at creation and must be saved separately by the user. The UI must clearly explain that losing both password and recovery key makes the encrypted backup unrecoverable. The app cannot reset either credential.

### Envelope validation

- Strictly validate format identifier, supported version, algorithm identifiers, KDF bounds, salt/IV/tag lengths, ciphertext size, and required fields before expensive derivation or decryption.
- Reject unknown versions/algorithms and unreasonable iteration values; never accept attacker-controlled unbounded KDF work.
- Authenticate the envelope metadata through AES-GCM additional data. Treat all unauthenticated metadata as untrusted.
- Enforce the existing backup size/record limits before parsing or import. Bound encrypted file size independently.
- Do not reveal whether the password or recovery key was nearly correct. A generic unlock failure is sufficient.
- Do not parse decrypted JSON into the workspace until authentication succeeds and the normal schema/preflight validation completes.

## UX requirements

- Separate actions: Export ordinary JSON; Export encrypted backup; Import backup.
- Encrypted export requires a password confirmation and offers a separately generated recovery key.
- Show recovery key once, provide copy/download actions only after an explicit user action, and require a confirmation step that the user saved it. Do not persist it in IndexedDB, localStorage, sessionStorage, URL, logs, or analytics.
- Import detects the encrypted envelope and offers password or recovery-key unlock. Plain JSON remains supported.
- Wrong credential, damaged file, unsupported version, cancelled preview, and quota/transaction failures must leave all existing stores unchanged.
- Explain that encryption protects the exported file, not the browser's live IndexedDB workspace.
- No automatic cloud upload or background sync.

## Test plan / acceptance gates

- Known-answer tests for PBKDF2/HKDF/AES-GCM wrappers where practical, plus round-trip encrypt/decrypt.
- Wrong password, wrong recovery key, corrupted ciphertext, modified metadata, truncated file, malformed envelope, unsupported version, oversized payload, and unavailable Web Crypto.
- Ensure random salt, IVs, DEK, and recovery key are fresh for each export.
- Verify plaintext export/import remains backward compatible with schema versions 1–3.
- Verify decrypted payload still passes existing strict preflight, duplicate detection, preview, and atomic restore.
- Inject write failure after successful decryption and prove all IndexedDB stores remain unchanged.
- Chromium, Firefox, WebKit browser tests; keyboard and screen-reader review of password/recovery UX.
- No claim of independent security certification based only on automated tests.

## Release guardrails

This document does not authorize implementation of cloud sync or any remote service. P4.2 implementation must remain a draft PR until cryptographic review, privacy review, cross-browser tests, and data-loss tests pass. No merge or production deployment without explicit user approval.

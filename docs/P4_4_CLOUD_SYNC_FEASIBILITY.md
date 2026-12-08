# P4.4 — Optional Cloud Sync & Multi-device Feasibility

**Status:** Research/architecture only. No provider or implementation approval.
**Date:** 2026-12-08
**Cost constraint:** Zero-cost; no server, account, database, paid API, billing, recurring service or cloud storage may be enabled without separate explicit approval.

## Decision summary

Keep browser-local IndexedDB plus explicit JSON/encrypted-file export/import as the supported multi-device path for this release. Do not implement automatic cloud sync in the current phase.

A dependable sync service requires durable storage, authenticated identity, key recovery, conflict/version management, abuse controls, monitoring, deletion guarantees and ongoing operations. A provider's temporary free tier is not a zero-cost sustainability guarantee. Client-only peer-to-peer transfer is not a reliable replacement: both devices must be available, connectivity/NAT traversal can fail, and a signalling/relay path may introduce a service dependency. Browser storage is not a durable cross-device account system.

## Architecture options reviewed

| Option | Benefits | Constraints / risks | Decision |
|---|---|---|---|
| Manual encrypted file transfer | No server/account; user controls destination; works offline after export | User must move files and manage password/recovery key; no automatic conflict resolution | **Keep as current supported path** |
| Browser-to-browser peer transfer | Potentially direct transfer without persistent storage | Both devices online; signalling/NAT traversal complexity; relay may cost money; interrupted transfer and identity verification risks | Research only; not a dependable baseline |
| Hosted sync backend | Automatic multi-device sync and central version history | Requires durable hosting/database, auth, monitoring, backup, deletion and breach response; free tier may expire or impose limits | **Not approved** |
| User-owned storage connector | User controls storage account | Provider-specific OAuth, token security, quotas, API changes and account permissions; still depends on external provider | Not in current zero-cost scope |

## Required security model before any future approval

1. End-to-end encryption should occur on the client before upload; the service must not receive plaintext workspace records or password/recovery material.
2. Use authenticated encryption with versioned envelopes and authenticated metadata. Define key rotation, recovery, device enrolment and lost-device revocation.
3. Treat account authentication and encryption keys as separate concerns. Account reset must not silently decrypt old backups.
4. Use immutable/versioned snapshots and explicit conflict previews. Never silently use last-write-wins for land records or partition history.
5. Define export, account deletion, retention, backup expiry, abuse prevention, rate limits, incident response and breach notification before launch.
6. Verify deletion from primary storage, replicas and backups with a documented retention window; do not promise immediate physical erasure where infrastructure cannot prove it.
7. Complete an independent threat model, privacy impact assessment, cryptographic review and cost review.

## Data and conflict contract

- Stable record IDs and schema versions are required across devices.
- Each change needs a revision identifier and parent/base revision; timestamps alone are insufficient for conflict resolution.
- A conflict must preserve both versions and ask the user to compare/resolve; never silently discard one.
- Geometry, coordinate reference, source, accuracy and method metadata must travel with the record.
- Import remains preview-first and atomic using the existing restore path.
- User must be able to export all data and request deletion without contacting support.

## Cost and approval gate

No suitable hosted option is approved under the present constraints. A free tier can change, be suspended, impose quotas or require billing details. Do not create an account, configure a provider, add SDKs, create server code, or enable billing.

A future implementation proposal must include a provider-independent architecture, recurring and worst-case costs, migration/exit plan, privacy and security review, abuse operations, and an explicit user approval. Until then, manual encrypted file transfer remains the supported multi-device workflow.

## Acceptance

- [x] Existing local-first and manual file-transfer path documented.
- [x] Hosted, peer-to-peer and user-owned-storage trade-offs documented.
- [x] Cloud implementation remains unapproved and disabled.
- [ ] Independent security/privacy review of a future concrete architecture (only if implementation is later proposed).

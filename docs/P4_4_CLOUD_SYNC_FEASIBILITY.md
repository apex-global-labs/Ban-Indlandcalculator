# P4.4 — Optional Cloud Sync & Multi-device Feasibility

**Status:** Research/architecture decision only; implementation is not approved.  
**Date:** 2026-12-08  
**Constraint:** Zero-cost operation; no paid provider, server, account, billing, or recurring infrastructure without separate explicit approval.

## 1. Current product truth

The workspace is browser-profile-local. Users can export JSON or encrypted JSON backups and transfer files themselves. GitHub Pages serves a static application; it is not a secure database or authenticated synchronization backend. No cloud sync or account should be implied in UI copy.

## 2. Options assessed

| Option | Practicality | Cost/operational issue | Decision |
|---|---|---|---|
| Continue encrypted file transfer | Works with static hosting and offline files; user controls destination | User performs transfer and conflict handling | **Keep as current supported path** |
| Browser-to-browser WebRTC | Can send data peer-to-peer in a live session | Signalling, NAT traversal, TURN relay, device availability, recovery and support complexity; relay may incur cost | Not a reliable general sync product |
| Self-hosted sync API + database | Can support accounts, device registry, versioning and conflict handling | Hosting, backups, monitoring, security maintenance, abuse protection and possible billing | Architecture only; not zero-cost-guaranteed |
| Third-party hosted sync/database | Fastest integration | Provider limits, data processing terms, account/billing, lock-in and potential paid usage | Not approved |
| GitHub repository/issues as user data storage | Not suitable | Public/private repository exposure, token security, API limits and unsuitable data model | Rejected |

A free tier is not equivalent to a guaranteed zero-cost service. Limits, policy changes, billing requirements and operational ownership must be considered.

## 3. If separately approved in the future

A future design must specify, before implementation:

- Explicit opt-in account creation and clear sign-out/device revocation.
- End-to-end encryption where the service cannot read land records; encryption in transit and at rest as additional layers, not substitutes.
- A client-held recovery mechanism with honest unrecoverability warnings.
- Per-record stable IDs, schema versions, revision metadata and deterministic conflict policy.
- Conflict preview and user choice; never silently overwrite a newer local record.
- Idempotent retry, offline queue limits, deletion propagation and account export/deletion.
- Rate limits, abuse controls, key rotation, backup/restore, incident response and retention policy.
- Data minimization, jurisdiction/vendor review, privacy notice and threat model.
- A tested migration path back to portable encrypted files and provider exit plan.
- Measured storage/egress/compute quotas and hard spend controls before any service is enabled.

## 4. Conflict-resolution policy proposal

Do not use last-write-wins for survey/land records. A candidate model is immutable revisions with parent revision IDs. If two devices edit the same record from the same parent, preserve both branches and show a field-level conflict preview. The user chooses the canonical result; the app records the chosen revision and retains an exportable conflict copy. Deletions should be tombstones with explicit restore controls, not silent disappearance.

## 5. Privacy and security boundaries

- No background location collection or automatic upload.
- No cloud sync until a distinct approval and review.
- Never upload plaintext workspace records or encryption keys.
- Do not place secrets in URLs, logs, analytics, or error reports.
- Account deletion must explain backup/retention windows and what cannot be erased from user-held exports.
- User must be able to export all records in a documented, non-proprietary format.

## 6. Decision

**P4.4 feasibility is documented; cloud sync is not implemented and is not authorized.** The current zero-cost supported workflow remains encrypted backup + user-managed file transfer. Revisit only after a separate product, privacy, security, cost and explicit implementation approval.

## 7. Acceptance gate for any future implementation

No implementation begins until the user separately approves a concrete provider/hosting model and budget (including a $0 hard cap if that is the requirement), data-flow diagram, threat model, privacy review, retention/deletion design, conflict semantics, recovery UX and exit plan.

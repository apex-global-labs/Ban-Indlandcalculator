# Future scope roadmap

Status: **Future scope 0/10 — not implemented / not credited.** This document records a gated roadmap, not delivered functionality.

## Phase F1 — safer data portability and resilience

- User-controlled encrypted backup/export design (client-side encryption key handling and recovery UX must be threat-modelled first).
- Workspace data lifecycle controls: explain local-only storage, browser-profile loss, shared-device risks and how to remove local data.
- Import preview, duplicate handling and rollback-safe restore; never silently overwrite local records.
- PWA update and offline acceptance on supported devices.

Exit gate: threat model, data-loss tests, cross-browser tests, accessible UX and documented recovery limitations.

## Phase F2 — optional mapping / GPS / GIS exploration

- First produce a requirements and accuracy study; no GPS/GIS feature is enabled by this roadmap.
- Distinguish user-entered coordinates, device location and surveyed cadastral geometry.
- Any location access must be initiated by the user, permission-gated, purpose-limited and processed locally by default.
- No background tracking, hidden location collection or automatic upload.
- A visual map must clearly state its coordinate reference system, accuracy limits, source and that it is not a legal boundary survey.

Exit gate: privacy impact assessment, security review, accessible non-map alternative, coordinate-system validation, explicit consent UX and independent domain review.

## Phase F3 — optional cloud sync / multi-device

- Not approved for implementation until a separate architecture and privacy decision.
- Require account security, encryption in transit and at rest, key management, deletion/export controls, conflict resolution, backup/restore and breach response.
- Do not claim end-to-end encryption unless the protocol and key lifecycle have been independently reviewed.
- Default remains browser-local; no user records are uploaded as part of this roadmap.

Exit gate: threat model, legal/privacy review, security assessment, abuse/rate-limit design, operational monitoring and user-facing data policy.

## Phase F4 — richer survey and collaboration workflows

- Research-only until source standards and professional requirements are established.
- Any survey-grade or legal-ownership claim requires validated survey methods and qualified professional/regulatory review.
- 3D/2D previews remain approximate visual aids and must never be presented as cadastral proof.

## Prioritization rule

Finish dashboard CRUD, language parity, regional-source validation, manual accessibility, security/legal review and PWA acceptance before activating Future scope. Do not add features that imply legal surveying, official title verification or background collection without independent approval.

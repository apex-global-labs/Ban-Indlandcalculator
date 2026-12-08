# P4.7 — Final Security, Privacy, Data-loss & Regression Evidence

**Status:** Evidence ledger in progress; release gate is not yet satisfied.
**Date:** 2026-12-08
**Candidate:** P4.2 + P4.3/P4.5/P4.6 integrated draft PR #96. No merge or deployment.

## Automated evidence already available

| Scope | Exact commit / run | Result | Limitation |
|---|---|---|---|
| P4.1 atomic restore | `647f5506f82687de0c51dd47800acca7052abbf2`; Core `48070057023`, audit `48070057035`, Lighthouse `48070057026` | PASS | Does not establish manual screen-reader/device behavior |
| P4.2 encrypted backup | `fd53f08009443c5c5d30599024954f1a49caad47`; Core `48074685495` | PASS | Exact-head Lighthouse and dependency audit not recorded on this isolated head |
| P4.3 lifecycle/transfer | `0a9ede50947e91c48dfd3563c533191cd5bf4c08`; Core `48074662571`, audit `48074662786`, Lighthouse `48074662412` | PASS | Branch ancestry was stale relative to latest P4.2 head; superseded by integrated PR #96 |
| Integrated candidate | PR #96 latest head `6224a6c5c052b1a5173f4e9fa9b465a0ff9ffa41`; audit run `48081272254` | Exact-head dependency audit PASS; Core CI run `48081271984` queued; Lighthouse run `48081271973` in progress | Core browser matrix/build and Lighthouse still required |

## Security controls present in source

- Browser-local IndexedDB workspace; no server-side account or upload path in the reviewed implementation.
- Existing JSON backup schema compatibility and bounded import sizes/collection counts.
- Import validation and duplicate preview before one IndexedDB read-write transaction.
- Restore transaction abort path tested with an injected write failure.
- Web Crypto-only AES-256-GCM payload encryption; password wrapping via PBKDF2-HMAC-SHA-256; independent recovery-key wrapping via HKDF-SHA-256.
- Fresh per-export IVs/salts/recovery keys tested; wrong credentials and tampering tested.
- Credentials are not persisted to browser storage or transmitted by the app.
- Explicit clear-data confirmation and one-transaction deletion; settings are intentionally preserved.
- Dependency audit workflow passed on P4.3 exact head.
- No paid services, cloud account, server, telemetry or automatic sync.

## Outstanding release gates — do not mark PASS without evidence

- [ ] Exact integrated PR #96 Chromium, Firefox and WebKit browser regression + build.
- [ ] Exact integrated PR #96 dependency audit.
- [ ] Exact integrated PR #96 same-runner Lighthouse comparison; inspect median report, not only workflow success.
- [ ] Review Lighthouse candidate for mobile layout/3D rendering regressions.
- [ ] Manual keyboard-only review of restore, delete-data, subdivision and 3D controls.
- [ ] Actual TalkBack and VoiceOver checks.
- [ ] Manual encrypted backup/password/recovery-key round trip and wrong-password/no-write test.
- [ ] Manual file transfer between separate browser profiles/devices.
- [ ] Manual delete/cancel/restore-after-backup verification.
- [ ] Independent cryptographic/security review of P4.2.
- [ ] Independent privacy review of local data, clear-data behavior and report disclosures.
- [ ] Confirm user-controlled data policy: export, backup, transfer, deletion, credential loss and storage eviction.
- [ ] Recheck Phase 3 GIS, polygon, partition, 3D and calculation regression suites on the integrated candidate.

## Honest completion rule

Automated CI PASS does not substitute for physical-device, assistive-technology or independent professional review. User-confirmed tests must be labelled as such. If a review cannot be completed within the zero-cost constraint, record it as pending/limitation rather than fabricating a PASS. Phase 4 must remain draft and unreleased until the applicable gates are satisfied and the user explicitly approves merge/deployment.

# Security and privacy evidence review — 2026-12-06

Status: **Repository-level review PARTIAL; independent security and legal review OPEN.** This is not a penetration test, legal opinion, privacy certification or guarantee that hosting-provider controls have been independently verified.

## Evidence confirmed at PR #61 candidate head

- `package-lock.json` is committed and CI uses reproducible `npm ci` installs.
- A dedicated dependency audit workflow exists. A fresh audit artifact for the exact release SHA remains a release check; older zero-vulnerability output is time-bound.
- `tests/privacy-boundary.test.js` checks selected public-runtime network, tracking, cookie and persistence boundaries.
- Workspace is browser-local IndexedDB and opt-in for project/history records.
- JSON restore is size-limited (5 MB), schema-versioned, record-count-limited and reconstructs imported records using known calculator IDs and bounded fields. Restore is additive, not transactional.
- CSV export quotes cells and neutralizes formula prefixes; standalone HTML report escapes user-controlled text.
- PWA cache is restricted to same-origin GET resources under the service-worker scope.
- Privacy disclosures cover GitHub Pages logging and Google Fonts in Bengali, English and Hindi.

## Security findings and follow-up

| ID | Area | Status | Required evidence |
|---|---|---|---|
| SEC-01 | Dependency audit | PARTIAL / recurring | Fresh workflow run and JSON artifact for release SHA |
| SEC-02 | Source privacy boundary | Automated regression present | Human review of new data flows and third-party requests |
| SEC-03 | GitHub Pages configuration | NOT INDEPENDENTLY VERIFIED | Repository/environment permissions and deployment workflow review |
| SEC-04 | Browser-local data | Automated tests present | Clear-data behavior and shared-device risk communication |
| SEC-05 | Import validation | PARTIAL | Fuzzing, malformed-file coverage and atomic restore decision |
| SEC-06 | Export safety | Regression present | Continue reviewing new sinks; CSV formula injection and HTML escaping tests |
| SEC-07 | Threat modelling / penetration test | OPEN | Independent qualified security assessment and remediation |
| SEC-08 | Privacy/legal review | OPEN | Qualified counsel review of applicable jurisdictions and disclosures |
| SEC-09 | Provider-side retention/logging | OUTSIDE REPOSITORY VISIBILITY | Current official provider documentation or written provider confirmation |

## Guardrails

1. Do not add cloud sync, accounts, analytics, geolocation or third-party data transmission without a separate privacy/security design and explicit opt-in.
2. Treat imported JSON and saved records as untrusted input; validate schema, sizes, numeric bounds and text before use.
3. Keep user-supplied text out of unsafe `innerHTML` sinks; use `textContent` or context-appropriate escaping.
4. Keep the service worker same-origin and GET-only; never cache user inputs or private workspace data.
5. Keep dependency versions locked; investigate audit findings rather than suppressing them.
6. Do not store personal identity, deed scans or exact parcel coordinates in public evidence artifacts.

## Decision

No external legal or independent security gate is marked PASS. The project may continue development, but production-readiness claims must preserve these limitations.

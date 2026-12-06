# Security and privacy evidence review — 2026-12-06

Status: **Repository-level review PARTIAL; independent security and legal review OPEN.** This is not a penetration test, legal opinion, privacy certification or guarantee that the hosting provider's internal controls have been independently verified.

## Evidence found in the repository

- package-lock.json is committed and CI uses reproducible npm ci installs.
- Dependency audit workflow has previously reported zero known vulnerabilities for the audited lockfile snapshot. This is time-bound; rerun on each release and after dependency changes.
- tests/privacy-boundary.test.js checks that public calculator runtime and service-worker code do not add network transmission, tracking, cookies or unexpected persistence APIs.
- Workspace storage is opt-in and browser-local using IndexedDB. Workspace tests cover backup/restore and local persistence.
- Privacy policy discloses GitHub Pages server logging and Google Fonts requests in Bengali and English.
- CSV export protects cells beginning with formula-trigger characters.
- Standalone HTML report escapes user-provided text before inserting it into generated markup.
- Regional and plot visualizations carry jurisdiction / approximation caveats.

## Review limitations and required external checks

| ID | Review | Current state | Required evidence |
|---|---|---|---|
| SEC-01 | Dependency audit | PARTIAL / recurring | Fresh npm audit or configured audit workflow artifact for release SHA |
| SEC-02 | Source-level privacy boundary | Automated regression present | Human review of all new data flows and third-party requests |
| SEC-03 | GitHub Pages configuration | NOT INDEPENDENTLY VERIFIED | Repository/environment configuration review, permissions and deployment workflow review |
| SEC-04 | Browser-local data | Automated tests present | Verify clear-data behaviour, backup handling and shared-device risk communication |
| SEC-05 | HTML/CSV output safety | Automated regression present | Review all future export sinks and imported data validation |
| SEC-06 | Threat modelling / penetration test | OPEN | Independent qualified security assessment and findings/remediation |
| SEC-07 | Privacy/legal review | OPEN | Qualified counsel review of applicable jurisdictions, hosting, retention, consent and disclosures |
| SEC-08 | Provider-side retention/logging | OUTSIDE REPOSITORY VISIBILITY | Current official provider documentation or written provider confirmation; do not infer internal retention settings |

## Security guardrails

1. Do not add cloud sync, accounts, analytics, geolocation or third-party data transmission without a separate privacy/security design and explicit opt-in.
2. Treat imported JSON and saved records as untrusted input. Validate schema, sizes, numeric bounds and text before use.
3. Keep user-supplied text out of innerHTML; use textContent or context-appropriate escaping.
4. Keep the service worker same-origin and GET-only; never cache user inputs or private workspace data.
5. Keep dependency versions locked; investigate audit findings rather than suppressing them.
6. Do not store personal identity, deed scans or exact parcel coordinates in public evidence artifacts.

## Decision

No external legal or independent security gate is marked PASS. The project may continue development, but production-readiness claims must preserve these limitations.

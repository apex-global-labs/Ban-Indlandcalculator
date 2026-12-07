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


## Follow-up implementation — PWA and import/export hardening

**Candidate branch:** `feat/pwa-update-lifecycle-security-audit`  
**Verification:** implementation and test changes are committed on a draft branch; exact-head CI and dependency audit evidence are still pending. This is not a release approval.

- Service-worker updates now remain in the waiting state until the user activates the localized Bengali/English/Hindi update control. The worker receives an explicit `SKIP_WAITING` message; the page reloads only after the user action and a controller change.
- The shell cache version is incremented to `ban-ind-land-shell-v3` so the installing worker populates an isolated cache; old caches are removed only after activation.
- Browser regression coverage exercises a second worker version, confirms no reload before approval, then checks activation, reload and offline shell behavior. Cross-browser execution remains pending.
- Workspace import now rejects booleans, arrays and empty values for numeric area/share fields rather than coercing them to numbers. Imported timestamps are bounded to the JavaScript Date range to avoid invalid dates reaching CSV/report exports.
- The dependency workflow now preserves the full npm audit JSON and summary artifact and fails the gate on audit errors or any known vulnerability. It is configured to run when the workflow file itself changes, so this PR should trigger a fresh audit when opened.
- Existing guards remain: 5 MB import limit, record-count limits, allowlisted calculator IDs, CSV formula-prefix neutralization, HTML escaping for report content, opt-in IndexedDB workspace, and same-origin GET-only service-worker caching.

### Pending evidence
1. Exact-head Core CI and PWA browser tests on the candidate branch.
2. Fresh `npm ci` + `npm audit` workflow result and retained artifact.
3. Review of actual artifact advisories and transitive dependency tree.
4. Full source/data-flow review and external provider/legal/security checks listed above.

Do not mark the dependency audit PASS until the workflow result and artifact are inspected. Do not mark independent security assessment or legal review complete.

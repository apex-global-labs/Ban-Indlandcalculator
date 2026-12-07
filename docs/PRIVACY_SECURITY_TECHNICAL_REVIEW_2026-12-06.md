# Privacy and Security Technical Review — 2026-12-06

**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Candidate branch:** `feat/pwa-update-lifecycle-security-audit`  
**Review type:** source-based technical review and automated regression design  
**Status:** PARTIAL / NOT VERIFIED. Candidate implementation and tests are committed, but exact-head CI and the fresh dependency audit have not yet passed. This is not a penetration test, provider audit, privacy certification, or legal opinion.

## 1. Current repository and dependency controls

- `package-lock.json` is committed and the project uses `npm ci` in CI.
- The direct development dependency is Playwright; the lockfile currently resolves Playwright and Playwright Core to version 1.65.2.
- `.github/workflows/dependency-security.yml` performs a clean lockfile install, retains the full `npm audit --json` output plus a summary artifact, and fails the workflow on audit errors or any reported vulnerability.
- The workflow runs on pull requests and main pushes that change package manifests/lockfiles or the workflow itself, and supports manual dispatch.
- A fresh audit for this candidate SHA is pending. Do not infer zero vulnerabilities from the lockfile or an earlier audit snapshot.

## 2. Data-flow findings

| Data/action | Current source behavior | Scope and limitation |
|---|---|---|
| Calculator inputs/results | Calculations run locally in browser modules | No app backend submission path was found in the reviewed source; this is not a provider-infrastructure claim |
| Workspace | User-enabled IndexedDB stores projects, history, favorites, settings and land records | Local to the browser profile; users should avoid shared devices and keep backups secure |
| Workspace initialization | Database open/read path can initialize the IndexedDB database before saving is enabled | No project/history record is written solely by checking the enabled setting |
| JSON restore | User-selected JSON only; 5 MB file limit, per-collection record limits, supported schema versions and allowlisted tool IDs | Numeric land fields now reject booleans, arrays and empty strings; imported timestamps are bounded to valid JavaScript Date range; browser regression is pending |
| CSV export | User-triggered local download; formula-prefix characters are prefixed to reduce spreadsheet formula injection | Continue testing new exported fields and spreadsheet import behavior |
| HTML report | User-provided text is escaped before insertion into standalone report markup | Regression coverage exists; future HTML sinks require the same contextual encoding |
| PWA cache | Same-origin GET requests under the worker scope; public shell assets only | No workspace database records or calculator form values are intentionally placed in Cache Storage |
| PWA update | New worker waits for explicit user activation; page reload is triggered after controller change only when the user requested update | Candidate browser regression is pending |
| Google Fonts | Public pages request Google Fonts CSS/font resources | Third-party request and provider handling are disclosed in privacy pages; requests necessarily expose network metadata to provider |
| Feedback | GitHub Issues is linked as the public feedback channel | Users are warned not to submit personal land records or sensitive information |

## 3. Security safeguards and regression coverage

- `tests/privacy-boundary.test.js` checks selected runtime modules for unexpected network, tracking, cookie, geolocation and persistent-storage APIs; checks public page script sources; and checks local Workspace and PWA boundaries.
- Workspace import validates schema versions, file size, record counts, supported calculator IDs, object shapes, and bounded text/input fields.
- Imported land-record area/share values now require numbers or non-empty numeric strings; boolean/array coercion is rejected.
- Imported project and history timestamps outside the JavaScript Date range are replaced with a safe current timestamp; a regression test covers the history-import path.
- CSV export neutralizes cells beginning with formula-trigger characters.
- Bengali, English and Hindi privacy pages explain that clearing this site's browser storage/site data removes local Workspace data; exact menu labels vary by browser.
- Standalone report output escapes user-controlled strings.
- Workspace browser tests cover local save/restore, CSV/JSON export, report generation, ownership validation and malformed imported land records.
- PWA tests cover precache/offline navigation, isolated cache versioning, waiting-worker notification, user-controlled activation and post-activation reload.

These are targeted source and browser regression checks, not a full static-analysis suite, fuzzing campaign, penetration test, or security certification. Exact-head CI for the candidate branch remains required.

## 4. Provider and privacy limitations

The public privacy pages disclose:
- GitHub Pages visitor IP logging as described in GitHub's public documentation.
- Google Fonts requests and links to Google's published Fonts FAQ.
- Browser-local IndexedDB Workspace storage and local JSON/CSV/report exports.
- The public nature of GitHub Issues feedback.

Provider statements do not let repository maintainers inspect actual provider infrastructure, site-specific logs, account settings, or retention configuration. No site-specific retention duration should be claimed without provider evidence.

## 5. Open reviews and release disposition

| ID | Review | State |
|---|---|---|
| SEC-01 | Fresh lockfile-backed npm audit for candidate/release SHA | PENDING |
| SEC-02 | Source-level privacy boundary | Automated guards present; manual review remains |
| SEC-03 | GitHub Pages configuration and deployment permissions | NOT INDEPENDENTLY VERIFIED |
| SEC-04 | Browser-local storage and shared-device risk | IndexedDB boundary and clear-data guidance documented in Bengali/English/Hindi; shared-device risk remains disclosed |
| SEC-05 | Import validation and HTML/CSV export safety | Numeric coercion and timestamp bounds hardened; CSV formula neutralization and report escaping covered; exact-head tests pending |
| SEC-06 | Threat modelling / independent penetration test | OPEN |
| SEC-07 | Qualified legal/privacy review for applicable jurisdictions | OPEN |
| SEC-08 | Provider-side logging/retention verification | OUTSIDE REPOSITORY VISIBILITY |

**Decision:** overall security/privacy gate remains PARTIAL / NOT VERIFIED. Do not claim zero vulnerabilities until the new audit workflow and artifact are inspected. Do not claim independent security assurance, provider-side verification, or legal compliance.

# Privacy and Security Technical Review — 2026-12-06

**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Current reviewed candidate:** PR #61 head `df5c40c1b68de312d440ce0567c071f5b9d0358f`  
**Review type:** source-based technical review and automated regression inventory  
**Status:** Repository-level review PARTIAL. This is not a penetration test, infrastructure audit, privacy certification, or legal opinion.

## 1. Current repository facts

- `package-lock.json` is committed and the project uses `npm ci` in its core CI.
- `.github/workflows/dependency-security.yml` exists. It runs a clean lockfile install and npm audit, retaining JSON evidence. A fresh successful audit artifact for the current release candidate must be checked before release; historical zero-vulnerability results are not a current guarantee.
- The reviewed calculator is a static browser application. No application API, account system, analytics SDK, or advertising tracker was identified in the reviewed runtime source. This is a scoped source observation, not a provider-side guarantee.
- Optional Workspace data is stored in browser IndexedDB. The user must enable the workspace before project/history records are persisted. Workspace module initialization may create the database/store shell while checking the enabled setting.
- The service worker caches public same-origin GET resources under its registration scope. It does not intentionally cache calculator inputs or IndexedDB records.
- Google Fonts is an explicit third-party font dependency. GitHub Pages hosting/logging and Google Fonts requests are disclosed in the Bengali, English and Hindi privacy pages.

## 2. Import validation and browser storage

The JSON restore flow:
- limits the selected file to 5 MB;
- accepts supported schema versions 1 and 2;
- requires the expected arrays and caps project/history/favorite/land-record counts;
- accepts only plain objects, known calculator IDs and plain input objects for project/history records;
- reconstructs records with generated local IDs and bounded text/input fields;
- validates land-record area and ownership fractions before writing;
- imports additively and does not clear existing records.

Limitations to preserve:
- Restore is not an atomic database transaction; an unexpected storage failure can leave a partially imported backup.
- Browser-local data can be lost when site data is cleared and may be accessible to other users of the same browser profile.
- A downloaded backup is user-controlled and may contain private land descriptions. Do not upload it to public issues or artifacts.

## 3. Export safety

- CSV cells are quoted and formula-triggering prefixes are neutralized, including formula markers preceded by whitespace.
- Standalone HTML report fields are escaped for HTML text/attribute contexts before insertion.
- JSON backup is serialized as JSON and downloaded locally.
- Continue to review every new export sink and imported field; escaping in one context does not make data safe in another.

## 4. Network and third-party data flows

The reviewed source contains no app backend submission of calculator inputs or workspace records. Google Fonts requests are third-party network requests and disclose request metadata to that provider. GitHub Pages may process visitor IP/request information according to GitHub's published documentation. The repository owner cannot inspect GitHub's internal hosting logs through source control.

## 5. Automated evidence and remaining gates

| Area | Current evidence | Status |
|---|---|---|
| Reproducible dependencies | committed lockfile, `npm ci`, dependency workflow | Implemented; fresh audit run required |
| Import validation | schema/size/count/tool/input checks and workspace tests | Partial; fuzzing and atomicity remain open |
| Browser storage | opt-in IndexedDB and browser regression | Partial; shared-profile risk remains |
| CSV/HTML export | formula-prefix neutralization and HTML escaping | Regression-tested; continue sink review |
| PWA cache | same-origin GET scope and offline tests | Source/test evidence; browser release gate required |
| Hosting configuration | repository source only | Not independently verified |
| Penetration test | none recorded | Open |
| Legal/privacy review | none recorded | Open |
| Provider-side retention | outside repository visibility | Not independently verified |

## 6. Guardrails

1. Do not add cloud sync, accounts, analytics, geolocation or third-party data transmission without a separate privacy/security design and explicit opt-in.
2. Treat imported JSON and saved records as untrusted input.
3. Keep user-controlled text out of unsafe DOM sinks; use `textContent` or context-appropriate escaping.
4. Keep service-worker interception same-origin, scoped and GET-only; do not cache workspace records.
5. Keep dependencies locked and investigate audit findings rather than suppressing them.
6. Do not store deed scans, identity numbers or exact parcel coordinates in public CI artifacts.

**Disposition:** Automated repository controls can be improved and verified in CI. Independent security assessment, hosting configuration review and qualified legal review remain OPEN; do not describe the project as certified or legally compliant.

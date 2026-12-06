# Privacy and Security Technical Review — 2026-12-06

**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Review base:** `main` at `6cca16510350db6a7e100989442943f0678f047d` (PR #42 merge)  
**Review type:** source-based technical review; not a penetration test, provider audit, or legal opinion  
**Status:** scoped source review completed; overall privacy/security/legal gate remains **NOT VERIFIED**

## 1. Executive result

The current application is a static GitHub Pages site. The reviewed application source has no application API, account system, analytics SDK, advertising tracker, or code path that sends calculator inputs or workspace records to an application backend. The optional workspace uses IndexedDB in the current browser profile. The service worker caches public same-origin GET resources for offline use.

There is one explicit third-party frontend dependency: Bengali font CSS/font files from Google Fonts. The website also links users to GitHub Issues for public feedback. GitHub Pages, GitHub Issues, Google Fonts and their infrastructure/provider-side logging and retention practices are outside this repository source review.

This report records what the source does and does not establish. It does not certify the website as secure, determine provider data retention, or establish legal compliance.

## 2. Source paths inspected

- `index.html`, `privacy.html`, `contact.html`, `about.html`, `disclaimer.html`
- `src/app.js`, `pages.js`
- `src/workspace.js`
- `src/pwa.js`, `service-worker.js`
- `tests/privacy-boundary.test.js`, relevant browser tests
- `package.json`

## 3. Data-flow findings

| Data/action | Observed behavior | Assessment |
|---|---|---|
| Calculator form inputs and results | Calculations run in the browser through the local calculation module; no application API submission was found in the reviewed runtime | Source-level PASS, limited to reviewed code |
| Clipboard | Result text is written only after the user activates the enabled copy action and Clipboard API availability is checked | User-initiated browser capability |
| Local Workspace | IndexedDB stores projects, history, favorites and a workspace-enabled setting; records are written only when the user enables the workspace or invokes workspace actions | Local browser storage; opt-in data feature |
| IndexedDB initialization | The workspace module opens the database at page startup to read the enabled setting; this may create an empty database/store shell before the user enables saving | Disclose accurately; no project/history record is written solely by this initialization |
| JSON restore | Reads only a user-selected JSON file; checks schema, file size (5 MB), record-count limits and allowed calculator IDs; reconstructs records using bounded text/input fields | Input validation exists; no independent fuzz/security test performed in this review |
| CSV/JSON export and Print/PDF | Generated in the browser after user activation; files are downloaded locally or passed to the browser print dialog | User-initiated export; user controls where downloaded files are kept |
| PWA cache | Service worker handles GET requests only, limits interception to same-origin URLs under its registration base path, and caches public pages/assets; no calculator form or IndexedDB workspace records are intentionally placed in Cache Storage | Source-level PASS for inspected service-worker scope |
| Google Fonts | Mobile stylesheet preload references `fonts.googleapis.com`; the no-JavaScript fallback also references Google Fonts; font files may load from `fonts.gstatic.com` | Third-party request disclosed in Privacy page; provider-side processing/logging not audited |
| Feedback | Contact page links to the repository's GitHub Issues page and warns that reports may be public | Users must not submit personal land records or sensitive details |
| Analytics, ads, cookies | No first-party analytics/ad SDK, account system or cookie tracking was found in the reviewed public-page/runtime source | Scoped source finding only; not a provider-side statement |

## 4. Existing safeguards and tests

- `tests/privacy-boundary.test.js` checks reviewed app/page runtime files for selected network, tracking, persistent-storage, cookie and device-location APIs.
- It checks public-page script sources remain first-party and the Google Fonts dependency remains explicit.
- It checks clipboard access is tied to the enabled copy action.
- It checks workspace IndexedDB use and the absence of selected network APIs in the workspace module.
- It checks service-worker same-origin/public-resource boundaries and selected persistence APIs.
- Existing browser regression exercises workspace save/restore/export and public trust-page content.
- Workspace rendering uses DOM `textContent` for user-controlled names/results rather than inserting those values as HTML.

These are targeted regression guards, not a complete static-analysis suite, dependency vulnerability audit, penetration test, or WCAG/security certification.

## 5. Findings and required follow-up

### F-01 — Third-party font request
**Status: Disclosed; provider review open.** Google Fonts is a real third-party request. Review the provider's current terms/privacy documentation and decide whether the typography benefit justifies the request or whether licensed font files should be self-hosted. Do not claim the provider receives no request metadata.

### F-02 — Hosting and provider logs
**Status: Not verified.** This source review cannot inspect GitHub Pages infrastructure logs, request metadata, retention periods, support access, or data-processing terms. Record the current provider documentation and any applicable account/organization settings before closing this item.

### F-03 — Public feedback channel
**Status: Disclosed.** GitHub Issues may be public. Keep the warning not to submit deed numbers, identity numbers, private addresses, or other sensitive land information. Review issue templates and repository visibility before inviting broader reports.

### F-04 — Legal/privacy adequacy
**Status: Not reviewed by qualified counsel.** The Privacy, Contact, About and Disclaimer pages describe current behavior and calculator limitations, but this repository review cannot determine jurisdiction-specific legal sufficiency, required disclosures, or enforceability. Obtain an appropriate legal review before treating this gate as complete.

### F-05 — Security assurance beyond source guards
**Status: Open.** No independent penetration test, dependency/SCA report, infrastructure configuration review, response-header assessment, or malicious-file fuzzing report was part of this task. Add these only with defined scope and evidence; do not infer a clean security certification from passing unit/browser tests.

## 6. Release-gate disposition

- **Completed in this task:** source-based data-flow review and documentation; cross-browser regression test repair for an asynchronous navigation assertion.
- **Still open:** Google Fonts provider assessment, GitHub Pages/provider logging and retention review, dependency/security assessment, and qualified legal/privacy review.
- **Overall Gate A:** **PARTIAL / NOT VERIFIED**. Do not mark the release privacy/security/legal gate PASS.

## 7. Browser regression incident — PR #42 post-merge CI

Post-merge workflow [47620360332](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47620360332) had Chromium and Firefox pass. WebKit failed one trust-page test because the test read the URL immediately after clicking a language toggle that performs a full-page navigation. The application navigation behavior itself was not shown to be defective; the assertion did not wait for navigation completion.

The test now waits for the expected Bengali URL and document language before asserting. The full Chromium/Firefox/WebKit matrix must pass on the PR head before merge.

## 8. Evidence limits

- This review is based on source inspection at the stated base SHA and the named test suite.
- No production network trace, provider console, hosting logs, data-retention statement, legal opinion, external vulnerability scan, or penetration test was available.
- A source scan cannot prove absence of behavior in third-party hosting infrastructure or future code.
- User-provided manual acceptance remains USER-REPORTED VERIFIED PASS as separately recorded; this review does not reclassify it.

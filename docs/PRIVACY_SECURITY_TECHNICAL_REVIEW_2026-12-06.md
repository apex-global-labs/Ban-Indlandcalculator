# Privacy and Security Technical Review — 2026-12-06

**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Review base:** application and provider documentation reviewed; PR #44 merged and deployed at main `dce87dce3f2815cdc08abfbf1c4295bb66e8b2ef`  
**Review type:** source-based technical review; not a penetration test, provider audit, or legal opinion  
**Status:** source review and public provider-documentation assessment completed; PR #44 bilingual privacy disclosures are deployed and automated assertions pass. Dependency reproducibility, external security assurance and qualified legal review remain open. Overall Gate A remains **PARTIAL / NOT VERIFIED** Overall Gate A remains **PARTIAL / NOT VERIFIED**

## 1. Executive result

The current application is a static GitHub Pages site. The reviewed application source has no application API, account system, analytics SDK, advertising tracker, or code path that sends calculator inputs or workspace records to an application backend. The optional workspace uses IndexedDB in the current browser profile. The service worker caches public same-origin GET resources for offline use.

There is one explicit third-party frontend dependency: Bengali font CSS/font files from Google Fonts. The website also links users to GitHub Issues for public feedback. Public provider documentation has now been reviewed: GitHub Pages states that visitor IP addresses are logged and stored for security; GitHub's general privacy statement describes additional service-usage and website-usage data and purpose-dependent retention. Google says its Fonts API does not use cookies or use API request data to create end-user profiles or advertising, while its servers necessarily receive the requests (including IP routing information). These are provider statements, not an inspection of provider infrastructure, site-specific logs, or a legal determination.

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
| Google Fonts | Mobile stylesheet preload references `fonts.googleapis.com`; the no-JavaScript fallback also references Google Fonts; font files may load from `fonts.gstatic.com` | Provider documentation reviewed; IP/request transmission disclosed; Google states no API cookies and no profile/ad use of API request data; not independently audited |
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

These are targeted regression guards, not a complete static-analysis suite, dependency vulnerability audit, penetration test, or WCAG/security certification. The PR #43 release workflow's `npm install --no-package-lock` output reported 0 vulnerabilities for its then-resolved three-package dependency tree; this is a point-in-time npm audit result, not a lockfile-backed reproducible SCA report. The repository has no committed `package-lock.json`, uses a semver range for Playwright, and the listed workflow directory has no dedicated Dependabot, CodeQL or SCA workflow. Dependency reproducibility and continuous alert coverage remain open.

## 5. Findings and required follow-up

### F-01 — Third-party font request
**Status: Provider documentation reviewed; request remains enabled and disclosed.** The site requests Bengali font CSS from `fonts.googleapis.com` on the mobile stylesheet path and has a Google Fonts no-JavaScript fallback; font files may be served from `fonts.gstatic.com`. Google's published FAQ says the API is unauthenticated and does not use cookies; Google's public statement says it does not use Google Fonts API data to create end-user profiles or for advertising. Google also acknowledges that its servers necessarily receive IP addresses to deliver font responses. The Privacy page now states this accurately in Bengali and English and links to the provider documentation. The project owner still needs to decide whether to retain this third-party dependency or self-host properly licensed font files; no runtime change was made.

### F-02 — Hosting and provider logs
**Status: Public provider documentation reviewed; site-specific logs and retention not independently verified.** GitHub's current GitHub Pages documentation explicitly says visitor IP addresses are logged and stored for security purposes, whether or not the visitor is signed in. GitHub's General Privacy Statement (effective 27 April 2026) describes processing IP addresses, device/session information, request dates/times, and website usage such as pages viewed and links clicked. Its retention section says retention depends on purpose and legal obligations; it does not give this project a fixed, site-specific log-retention duration. The Privacy page now discloses the Pages IP logging and links both provider documents. Repository owners cannot inspect GitHub's infrastructure logs through the public repository; do not imply otherwise.

### F-03 — Public feedback channel
**Status: Disclosed; operational exposure remains.** Contact page links to GitHub Issues, where reports may be public. The Privacy and Contact pages warn users not to include deed numbers, identity numbers, private addresses, or sensitive land information. This is a public user-content surface; maintain the warning and review repository visibility/issue templates before wider promotion.

### F-04 — Legal/privacy adequacy
**Status: Not reviewed by qualified counsel.** The Privacy, Contact, About and Disclaimer pages describe current behavior and calculator limitations, but this repository review cannot determine jurisdiction-specific legal sufficiency, required disclosures, or enforceability. Obtain an appropriate legal review before treating this gate as complete.

### F-05 — Security assurance beyond source guards
**Status: PARTIAL / OPEN.** The PR #43 Pages smoke job ran `npm install --no-package-lock` and npm reported 0 vulnerabilities for the then-resolved three-package dependency tree. However, there is no committed lockfile, so the dependency tree is not reproducibly pinned; Playwright uses a semver range. No dedicated Dependabot, CodeQL or SCA workflow appears in the repository's listed workflow set. No independent penetration test, infrastructure configuration review, response-header assessment, or malicious-file fuzzing report was part of this task. Next technical task: commit a verified npm lockfile, use `npm ci`, and add an appropriate dependency/security alert workflow only after testing it on a PR.

## 6. Release-gate disposition

- **Completed in this task:** source-based data-flow review; current public documentation review for GitHub Pages, GitHub Privacy Statement and Google Fonts; Bengali/English Privacy page disclosure update and regression assertion in PR #44; PR #43 cross-browser regression repair and 32-route production smoke.
- **Partially completed:** provider transparency assessment. Provider statements are documented, but provider infrastructure, actual site logs, site-specific retention and account-level settings cannot be independently inspected from repository access.
- **Still open:** reproducible dependency/SCA controls (lockfile + `npm ci` + alerting), independent security testing/infrastructure review, and qualified jurisdiction-aware legal/privacy review.
- **Overall Gate A:** **PARTIAL / NOT VERIFIED**. Do not mark the release privacy/security/legal gate PASS.

## 7. PR #43 release evidence

- PR #43 merged at `721b726bd544e45ce1c0dd3cd769c25f2144ece6`.
- Post-merge Core CI [47621129770](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621129770): Chromium, Firefox and WebKit tests/builds PASS.
- GitHub Pages deployment [47621129823](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621129823): all three browser gates PASS; deployment PASS.
- Live smoke job confirmed `Live Pages smoke PASS: 32 routes, 5 assets, 32 sitemap URLs.`
- The same smoke job's `npm install --no-package-lock` reported 0 vulnerabilities across the then-resolved three-package dependency tree; this is not a reproducible lockfile-backed dependency audit.
- PR #44 adds provider transparency disclosures and automated content assertions; it must pass the full browser matrix and deployment smoke before its own merge.

## 8. Browser regression incident — PR #42 post-merge CI

Post-merge workflow [47620360332](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47620360332) had Chromium and Firefox pass. WebKit failed one trust-page test because the test read the URL immediately after clicking a language toggle that performs a full-page navigation. The application navigation behavior itself was not shown to be defective; the assertion did not wait for navigation completion.

PR #43 changed the assertion to wait for the expected Bengali URL and document language before asserting. Exact-head PR CI [47620900935](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47620900935) and post-merge Core CI [47621129770](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621129770) both passed Chromium, Firefox and WebKit tests/builds; Pages deployment and 32-route live smoke passed in [47621129823](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621129823).

## 9. Evidence limits

- This review is based on source inspection at the stated base SHA and the named test suite.
- Provider public documentation was reviewed, but no production network trace, provider console, actual hosting logs, site-specific data-retention record, legal opinion, reproducible lockfile-backed SCA report, external vulnerability scan, or penetration test was available.
- A source scan cannot prove absence of behavior in third-party hosting infrastructure or future code.
- User-provided manual acceptance remains USER-REPORTED VERIFIED PASS as separately recorded; this review does not reclassify it.

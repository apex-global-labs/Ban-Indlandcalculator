# Phase 2 — Remaining Accessibility, Security and Privacy Review
**Review date:** 2026-12-08  
**Repository:** `apex-global-labs/Ban-Indlandcalculator`  
**Code reviewed:** current `main` source at the time of review; the Phase 2 audit PR remains documentation-only.  
**Purpose:** record the work that can be performed internally and distinguish it from external acceptance that cannot honestly be self-certified.

## Executive disposition

| Gate | Result | Evidence / limitation |
|---|---|---|
| Android + iPhone hands-on testing | USER-CONFIRMED PASS | User confirmed both device types were tested for calculator input, result, reset, navigation and mobile layout. Device/OS/browser versions were not recorded. |
| Accessibility source/semantic review | INTERNAL REVIEW PASS WITH FOLLOW-UP | Source includes skip link, landmark navigation, explicit form labels, validation focus/error association, live result/status regions, keyboard polygon editing and labelled 3D SVG. This is not a screen-reader session. |
| Actual screen-reader acceptance | PENDING | Requires a human to test the deployed build with supported assistive technology and record the exact device/OS/browser/screen reader combination. |
| Internal security-oriented source review | PRELIMINARY PASS; NOT A PEN TEST | Static architecture/source review only. No authenticated server or app API was identified in reviewed files; no runtime dependency is declared; browser storage is opt-in IndexedDB. |
| Dependency vulnerability scan | NOT RUN / NEEDS EVIDENCE | This review did not execute `npm audit` or retrieve Dependabot alerts. Do not infer a clean dependency state from the small package manifest. |
| Independent security assessment | PENDING | Must be performed by an independent qualified reviewer; this report is not an independent penetration test. |
| Privacy notice/source consistency review | INTERNAL REVIEW PASS WITH LIMITATIONS | Notice describes local calculator processing, opt-in IndexedDB, hosting logs, Google Fonts, offline cache, lack of first-party analytics and public GitHub issue reports. |
| Qualified legal/privacy review | PENDING | Jurisdiction-specific compliance and legal sufficiency require qualified review; no legal certification is claimed. |

## 1. Accessibility review

### Positive source evidence

- `index.html` provides a skip link to `#main-content`, a main landmark, labelled navigation, and a focusable main target.
- Calculator fields are created with explicit `label.htmlFor` / input IDs; the calculator form is labelled by the active tool heading.
- Validation sets `aria-invalid`, associates the error message using `aria-describedby`, and moves focus to the relevant invalid field.
- The result area and important status/error messages use live-region semantics (`role=status`, `aria-live`, or `role=alert`).
- Polygon Designer provides a keyboard hint; SVG vertices are focusable, labelled, and respond to arrow keys to adjust coordinates.
- The 3D preview uses a labelled SVG image and a polite status region; its controls are native labelled inputs/buttons.
- Existing automated browser tests include keyboard/mobile interaction assertions and the current main cross-browser suite passed 133/133 in Chromium, Firefox and WebKit (see the exact-head evidence in the main Phase 2 report).

### Remaining assistive-technology test

The source review cannot establish what NVDA, VoiceOver, TalkBack or another screen reader actually announces. A human test must record:
1. Android + TalkBack + Chrome: navigate landmarks/headings, change language, use at least two calculators, trigger invalid input, read result announcements, operate polygon keyboard controls, and inspect the 3D preview description.
2. iPhone + VoiceOver + Safari: repeat the same core flows, including rotor/heading navigation and form labels.
3. Desktop NVDA + Firefox or Chrome (recommended additional coverage): repeat form validation, live results, Workspace opt-in, and report/export controls.
4. Record exact device model, OS version, browser version, screen-reader version, routes tested, expected vs announced behavior, and any defects.

**Do not mark screen-reader acceptance PASS until at least one actual supported screen-reader/device session has been recorded.** The user-confirmed Android/iPhone checks above are general hands-on device tests, not evidence that TalkBack or VoiceOver was enabled.

## 2. Internal security-oriented source review

### Scope and observations

- `package.json` declares Playwright as a development dependency and no application runtime dependency. This is a manifest observation, not a dependency vulnerability scan.
- The reviewed app is static/client-side; the reviewed source does not expose an app backend, authentication endpoint, or application API.
- Calculator inputs are processed in the browser. Optional Workspace data is stored in IndexedDB only after explicit user activation; the privacy notice describes this distinction.
- Workspace backup import enforces a 5 MB file limit and parses JSON before validation. Existing tests cover legacy schema handling and malformed subdivision backup rejection.
- User-visible Workspace records are rendered using DOM text APIs; the generated HTML subdivision report applies HTML escaping to inserted labels/data.
- The reviewed app source uses `innerHTML = ""` to clear the dynamic calculator form, not to interpolate user-supplied text. No `eval()` or `new Function()` use was found in the reviewed application modules.
- The service worker handles only GET requests, limits handling to same-origin URLs under its registration scope, and caches the public app shell/assets. It does not intercept non-GET form submissions.
- The reviewed privacy notice discloses GitHub Pages hosting logs and the third-party Google Fonts request. Contact reports through GitHub Issues may be public and the contact/privacy pages warn users not to include sensitive land information.

### Security checks still required

- Run `npm ci` followed by `npm audit --omit=dev` and `npm audit` in a trusted CI environment; record the lockfile SHA, Node/npm versions, output and remediation decision. Review Dependabot alerts and GitHub secret-scanning/code-scanning settings in repository Security.
- Review GitHub Actions workflow permissions and third-party action pinning from the actual workflow files; those workflow files and repository security settings were not available in the source material inspected for this report.
- Perform an independent web security assessment (including malicious backup-file cases, XSS review of every export/render path, service-worker/cache behavior, and deployment configuration). A static internal source review is not a penetration test.
- GitHub Pages does not provide arbitrary per-response security-header configuration through ordinary static files. Review feasible hosting/security-header mitigations separately; do not add a speculative CSP meta tag without accounting for the existing Google Fonts, inline styles/JSON-LD and generated print report behavior.

**Internal review conclusion:** no obvious critical issue was established from the reviewed static source, but absence of an observed issue is not proof of security. The independent security gate remains PENDING.

## 3. Privacy and legal-content review

### Existing disclosures observed

- Calculator measurements are described as browser-processed and not sent to an application server.
- Optional Workspace storage is described as local IndexedDB on the current device, including the types of records stored and the backup/export behavior.
- The policy identifies GitHub Pages hosting logs and Google Fonts as third-party processing/requests.
- Offline cache behavior is distinguished from Workspace records.
- The policy states that the app does not add first-party analytics, advertising trackers, account system or cookie-based tracking in the current version.
- Users are warned not to enter deed numbers, national identity numbers, private addresses or other sensitive information, and that GitHub Issues can be public.
- About/disclaimer pages state the tool is independent, does not verify ownership or legal rights, and is not an official survey or legal opinion. They recommend licensed surveyor/land office/lawyer verification.

### Legal/privacy reviewer checklist

A qualified reviewer should confirm:
- Who is the legal operator/data controller and whether the current contact route is adequate for privacy requests.
- Applicable privacy obligations for visitors in Bangladesh, India and other target jurisdictions.
- Whether hosting-provider and font-provider disclosures, retention descriptions and any required notices/consent are sufficient.
- Whether local browser storage, backup downloads and public issue reporting are explained clearly enough for the intended audience.
- Whether the land-measurement, ownership-share and regional-unit disclaimers are appropriately worded and translated for each target jurisdiction.
- Whether the published policy needs a last-updated date, operator identity, privacy-request process or other legally required information.

This internal review is not legal advice and does not certify compliance. The qualified legal/privacy gate remains PENDING until a reviewer records their name/qualification, scope, date and written findings.

## Final status

- Android/iPhone general manual checks: USER-CONFIRMED PASS.
- Accessibility source review: INTERNAL PASS; actual screen-reader acceptance PENDING.
- Internal security-oriented source review: PRELIMINARY PASS; dependency scan and independent security assessment PENDING.
- Privacy notice/source consistency: INTERNAL PASS; qualified legal/privacy review PENDING.

No production source code was changed, no deployment was performed, and no external certification is claimed by this report.

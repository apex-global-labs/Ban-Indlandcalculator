# Phase B — PWA Physical-Device Acceptance (2026-12-07)

**Repository:** `apex-global-labs/Ban-Indlandcalculator`  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Application release under test:** `f00d2949fa21899bb9a1b375665e6b2353d0b043`  
**Service-worker shell cache:** `ban-ind-land-shell-v4`

## Phase A closure

The user independently tested the deployed production site and confirmed Bengali unit selection and a real conversion work correctly on 2026-12-07. Classification: **USER-REPORTED VERIFIED PASS**. The assistant did not independently witness the session and no device/OS/browser metadata was supplied.

## Existing automated evidence

- PR #73 exact-head Core CI [47786863023](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47786863023) and post-merge Core CI [47788567770](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47788567770) passed Chromium, Firefox and WebKit.
- PR #73 changed the service-worker shell cache from v3 to v4 to prevent stale shell assets and added cache-rollover regression coverage.
- `tests/pwa.test.js` checks the manifest scope/start URL/display/icons; service-worker shell installation; precached route and offline fallback; offline navigation; a waiting update; no automatic activation before user approval; explicit `SKIP_WAITING`; reload after approval; old cache cleanup; and localized update notice copy.
- These are automated browser/emulation results. They do not prove installation from Android/iOS browser UI or offline/update behavior on a physical phone. The currently deployed worker is already v4; a real-device update-notification/activation test requires a later production release with a newer worker version. Do not deploy a dummy version solely to force an update prompt on production.

## Physical-device acceptance matrix

All rows below remain **NOT RUN** until a real-device session is reported with device and browser details. PWA-07 through PWA-11 additionally require a subsequent production release to provide a genuine newer worker; the current v4 deployment cannot demonstrate an update prompt against itself.

| ID | Test | Android / Chrome | iPhone / Safari | Acceptance criteria |
|---|---|---|---|---|
| PWA-01 | Install prompt / browser install | NOT RUN | NOT RUN | Install through the supported browser UI; app icon/name and standalone launch are correct. |
| PWA-02 | First online launch | NOT RUN | NOT RUN | Launch the installed app online; wait for service-worker control and initial shell cache completion. |
| PWA-03 | Offline launch | NOT RUN | NOT RUN | Enable airplane mode; launch the installed app and open a calculator route already in the shell cache. |
| PWA-04 | Offline calculation | NOT RUN | NOT RUN | Complete a representative calculation offline and confirm the result is usable. |
| PWA-05 | Uncached navigation fallback | NOT RUN | NOT RUN | Navigate to a route/resource not cached; the offline fallback is clear and the app remains recoverable. |
| PWA-06 | Return online | NOT RUN | NOT RUN | Restore network; reload and verify normal navigation/calculation resumes. |
| PWA-07 | Update notification | NOT RUN | NOT RUN | With an older installed shell, make a newer release available; a localized update notice appears without forced reload. |
| PWA-08 | User-controlled activation | NOT RUN | NOT RUN | Page remains usable until the user taps Update; then the waiting worker activates and the page safely reloads once. |
| PWA-09 | Cache migration | NOT RUN | NOT RUN | New v4 shell becomes active and obsolete `ban-ind-land-shell-v*` caches are removed without breaking the current route. |
| PWA-10 | Workspace persistence | NOT RUN | NOT RUN | Save a local workspace record online, perform the update/relaunch, and confirm the record remains available. |
| PWA-11 | Recovery after interrupted update | NOT RUN | NOT RUN | Close/reopen during update or restore connectivity; the app recovers without a blank page or repeated reload loop. |

## Evidence required for each physical platform

Record date/time, tester, device model, OS version, browser/version, app installation method, deployed SHA, test IDs, actual observations and any screenshot/video references. A result is PASS only for a test actually performed on that physical device. Do not infer all rows passed from a single successful app launch.

## Current disposition

- Phase A live Bengali conversion: **USER-REPORTED VERIFIED PASS**.
- PWA implementation and automated lifecycle regression: **PASS for automated scope**.
- Phase B physical Android/iOS PWA acceptance: **NOT VERIFIED**.
- No application code change or deployment is included in this documentation record.
- Weighted product progress is unchanged; the existing PWA allocation remains partial until physical acceptance and the already-defined package criteria are satisfied.

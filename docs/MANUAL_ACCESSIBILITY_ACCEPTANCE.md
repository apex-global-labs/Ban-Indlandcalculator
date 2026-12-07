# Manual Accessibility & Real-Device Acceptance

**Purpose:** Record hands-on acceptance evidence that automated Playwright/browser emulation cannot provide. This document is an execution record, not a declaration of conformance.

**Current status (2026-12-06): USER-REPORTED VERIFIED PASS** for Android, iPhone, hardware keyboard, NVDA and VoiceOver, as recorded in docs/USER_REPORTED_MANUAL_ACCEPTANCE_2026-12-06.md. This supersedes the earlier blanket NOT VERIFIED status. Detailed checklist rows remain NOT RUN/NOT DOCUMENTED because no row-level outcomes or route coverage were supplied. Do not infer every checklist item passed or claim independent observation/full WCAG conformance.


**Latest production target (2026-12-06):** application implementation ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d (PR #35). The PR #39 deployment workflow later verified 32 routes on workflow head 02d6c4dcac2a91bc1956a89ab0ebc99162525016; three-sample Lighthouse [47616833161](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161) passed. PR #41 is documentation-only; PR #40 was closed as superseded without merging. User-reported manual acceptance is recorded separately with metadata limitations.


**Application under test:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

**Baseline implementation:** PR #28 merge commit `7ddde0f6106b27b1ab6d34392205b9506673f8e1`. Re-check the deployed commit before testing; do not assume the current site still serves this commit.

## Current deployed build status — 2026-12-07

- Current deployed main: `b0ee8f5d9b077e7457de0488b354d1149400351e` (PR #77).
- Automated browser, deployment and 50-route live smoke checks pass; see `docs/QA_TRACKER.md`.
- The previous Android/iPhone 17/hardware-keyboard/NVDA/VoiceOver report is user-reported against application SHA `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`. It does not independently establish acceptance of the PR #75–#77 partition, subdivision and report workflows.
- Current-main physical-device and assistive-technology checklist rows remain NOT RUN / NOT DOCUMENTED until a new dated test session is recorded. Automated Playwright and Lighthouse do not substitute for actual-device or screen-reader operation.
- PR #78 adds automated edit/update, report and backup tests; these still do not constitute physical-device acceptance.

## 1. Rules for valid evidence

For every test session record:
- Exact deployed Git commit (from the deployment workflow or release metadata).
- Test date/time and tester initials/role.
- Device make/model, physical OS version, browser and browser version.
- Viewport/CSS width, orientation, zoom or text-size setting.
- Language and theme.
- Test IDs executed, observed result, and a screenshot/video or written observation reference where appropriate.

Use only these result values:
- **PASS:** performed on the named physical device/AT and all stated criteria met.
- **FAIL:** performed and one or more criteria failed; include reproducible steps.
- **BLOCKED:** could not execute due to a specific blocker.
- **NOT RUN:** no valid execution evidence exists.

A screenshot alone is not proof of a screen-reader announcement or keyboard operation. Record what was actually heard/operated. Do not convert an automated emulation result into a physical-device PASS. Do not claim WCAG conformance from this targeted checklist.

## 2. Physical mobile device acceptance

Execute on at least:
- One real Android phone using current stable Chrome.
- One real iPhone using current stable Safari.
- If a device is unavailable, leave that platform BLOCKED/NOT RUN; do not substitute desktop emulation.

### Mobile checklist

| ID | Check | Acceptance criteria | Android | iPhone | Evidence / notes |
|---|---|---|---|---|---|
| MOB-01 | Real-device route loading | Homepage and all 26 calculator URLs load without broken layout or runtime errors | NOT RUN | NOT RUN | |
| MOB-02 | Portrait layout | At 320–390 CSS px where supported, no unintended horizontal page scrolling; labels and controls remain visible | NOT RUN | NOT RUN | |
| MOB-03 | Landscape layout | Rotate device; calculator controls/results remain reachable and do not overlap irrecoverably | NOT RUN | NOT RUN | |
| MOB-04 | Touch target | Calculate, Reset, Copy, language/theme, Polygon Designer, Workspace, Export and PWA controls are reliably tappable; adjacent actions are not accidentally activated | NOT RUN | NOT RUN | |
| MOB-05 | Touch operation | Complete a valid calculation and an invalid-input recovery using touch only | NOT RUN | NOT RUN | |
| MOB-06 | Error recovery | Invalid field is visually identifiable; correcting it clears obsolete error feedback; valid resubmission produces the new result | NOT RUN | NOT RUN | |
| MOB-07 | Result and Copy | Result is readable; Copy is available only after a valid result and copies the current result | NOT RUN | NOT RUN | |
| MOB-08 | Reset | Reset restores documented defaults and does not leave stale result/error state | NOT RUN | NOT RUN | |
| MOB-09 | Browser zoom/text scaling | Browser text enlargement / OS display scaling does not hide essential labels, errors, or actions | NOT RUN | NOT RUN | |
| MOB-10 | Pinch zoom | User can zoom in (no forced zoom lock); at enlarged zoom, content remains usable by scrolling | NOT RUN | NOT RUN | |
| MOB-11 | Focus/keyboard if available | External keyboard navigation reaches skip link, form fields, Calculate, Reset and Copy; focus remains visible | NOT RUN | NOT RUN | |
| MOB-12 | Locale switching | Bengali and English can be selected; current route/calculator remains usable and labels/errors are localized | NOT RUN | NOT RUN | |
| MOB-13 | Theme switching | Light/dark theme controls remain reachable and text/controls remain legible | NOT RUN | NOT RUN | |
| MOB-14 | Orientation and browser chrome | Address-bar collapse/expand and orientation changes do not permanently obscure content | NOT RUN | NOT RUN | |
| MOB-15 | 2D Plot Designer | On touch, drag a vertex, add/remove a vertex and verify the displayed coordinates and shape stay synchronized | NOT RUN | NOT RUN | |
| MOB-16 | Local Workspace | Enable Workspace, save a project, use History/Favorites, reopen a project and delete a saved record | NOT RUN | NOT RUN | |
| MOB-17 | Export and backup | Download CSV and JSON, restore a selected backup, and open Print / Save PDF without losing calculator access | NOT RUN | NOT RUN | |
| MOB-18 | PWA install/offline | Install from supported browser UI; after first online cache completes, open a precached calculator offline and return online | NOT RUN | NOT RUN | |

### Mobile route coverage

For each physical platform, record all thirteen calculator types in both languages. A route counts only when opened and exercised on the real device.

| Calculator | Bengali route | English route | Android evidence | iPhone evidence |
|---|---|---|---|---|
| Area Converter | `/Ban-Indlandcalculator/calculators/area-converter.html` | `/Ban-Indlandcalculator/en/calculators/area-converter.html` | NOT RUN | NOT RUN |
| Rectangle Area | `/Ban-Indlandcalculator/calculators/rectangle-area.html` | `/Ban-Indlandcalculator/en/calculators/rectangle-area.html` | NOT RUN | NOT RUN |
| Triangle Area | `/Ban-Indlandcalculator/calculators/triangle-area.html` | `/Ban-Indlandcalculator/en/calculators/triangle-area.html` | NOT RUN | NOT RUN |
| Quadrilateral Area | `/Ban-Indlandcalculator/calculators/quadrilateral-area.html` | `/Ban-Indlandcalculator/en/calculators/quadrilateral-area.html` | NOT RUN | NOT RUN |
| Ownership Share | `/Ban-Indlandcalculator/calculators/ownership-share.html` | `/Ban-Indlandcalculator/en/calculators/ownership-share.html` | NOT RUN | NOT RUN |
| Polygon Area | `/Ban-Indlandcalculator/calculators/polygon-area.html` | `/Ban-Indlandcalculator/en/calculators/polygon-area.html` | NOT RUN | NOT RUN |
| Plot Perimeter | `/Ban-Indlandcalculator/calculators/plot-perimeter.html` | `/Ban-Indlandcalculator/en/calculators/plot-perimeter.html` | NOT RUN | NOT RUN |
| Rectangle Perimeter | `/Ban-Indlandcalculator/calculators/rect-perimeter.html` | `/Ban-Indlandcalculator/en/calculators/rect-perimeter.html` | NOT RUN | NOT RUN |
| Plot Price Comparison | `/Ban-Indlandcalculator/calculators/plot-price-comparison.html` | `/Ban-Indlandcalculator/en/calculators/plot-price-comparison.html` | NOT RUN | NOT RUN |
| Map Scale | `/Ban-Indlandcalculator/calculators/map-scale.html` | `/Ban-Indlandcalculator/en/calculators/map-scale.html` | NOT RUN | NOT RUN |
| Circle Area | `/Ban-Indlandcalculator/calculators/circle-area.html` | `/Ban-Indlandcalculator/en/calculators/circle-area.html` | NOT RUN | NOT RUN |
| Trapezoid Area | `/Ban-Indlandcalculator/calculators/trapezoid-area.html` | `/Ban-Indlandcalculator/en/calculators/trapezoid-area.html` | NOT RUN | NOT RUN |
| Multiple Plot Area | `/Ban-Indlandcalculator/calculators/multi-plot-area.html` | `/Ban-Indlandcalculator/en/calculators/multi-plot-area.html` | NOT RUN | NOT RUN |

If deployed route slugs differ, use the actual links from the live homepage/sitemap and record the exact URL; do not silently mark an unvisited route as tested.

## 3. Desktop keyboard-only acceptance

Run at minimum on a physical Windows or macOS computer with a real keyboard. Do not use a mouse or touchpad during the keyboard-only portion.

| ID | Check | Acceptance criteria | Status | Evidence / notes |
|---|---|---|---|---|
| KEY-01 | Initial focus | First Tab reaches the localized Skip to main content link | NOT RUN | |
| KEY-02 | Skip link | Enter activates it and moves viewport/focus to the main content target | NOT RUN | |
| KEY-03 | Focus visibility | Every interactive control has a clearly visible focus indicator in both themes | NOT RUN | |
| KEY-04 | Logical order | Focus follows reading/form order; no unexpected traps or skipped controls | NOT RUN | |
| KEY-05 | Calculate | Keyboard can enter values and activate Calculate with Enter/Space as appropriate | NOT RUN | |
| KEY-06 | Invalid submission | Submit invalid form; first invalid field receives focus and error can be located/read | NOT RUN | |
| KEY-07 | Error recovery | Correct invalid input and submit again without pointer interaction | NOT RUN | |
| KEY-08 | Reset | Reset is keyboard-operable and returns fields/result to defaults | NOT RUN | |
| KEY-09 | Copy | Copy is keyboard-operable when a valid result exists; disabled/unavailable state is understandable otherwise | NOT RUN | |
| KEY-10 | Polygon editor | Add/remove vertex controls, coordinate fields, SVG vertex focus and Arrow/Shift+Arrow adjustment work in a predictable order | NOT RUN | |
| KEY-13 | Workspace | Enable, Save, Open, Favorite, Delete and History controls are keyboard reachable with visible focus | NOT RUN | |
| KEY-14 | Export/PWA | CSV, JSON backup/restore, Print / Save PDF and Install App controls are keyboard operable | NOT RUN | |
| KEY-11 | No keyboard trap | Tab and Shift+Tab can leave every widget/control region | NOT RUN | |
| KEY-12 | Zoom/reflow | At 200% and 400% browser zoom, core tasks remain possible without loss of content/functionality (allowing expected scrolling) | NOT RUN | |

## 3.1 Desktop typography and system-font fallback

The Draft performance patch uses the system font stack on JavaScript-enabled desktop viewports and reserves Hind Siliguri for mobile viewports. Verify Bengali glyph coverage and layout on real desktop operating systems.

| ID | Check | Acceptance criteria | Windows | macOS | Evidence / notes |
|---|---|---|---|---|---|
| DESK-01 | Bengali/English fallback typography | Homepage, all calculator headings, tool tabs, field labels, errors, results and footer render with complete Bengali/English glyphs; no tofu, clipping, overlap or unexpected wrapping at 100%, 200% and 400% zoom | NOT RUN | NOT RUN | |

## 4. Manual screen-reader acceptance

Automated ARIA assertions are not a substitute for this section. Test with the actual assistive technology and record the speech/output, not just the element's DOM attributes.

Minimum combinations:
- Windows + current stable Firefox or Chrome + NVDA.
- macOS + current stable Safari + VoiceOver.
- If a combination is unavailable, mark it BLOCKED/NOT RUN and state why.

| ID | Check | Acceptance criteria | NVDA | VoiceOver | Evidence / notes |
|---|---|---|---|---|---|
| SR-01 | Page identity | Page title and primary heading identify the calculator and language | NOT RUN | NOT RUN | |
| SR-02 | Landmarks | Main landmark and navigation/other landmarks are discoverable and sensibly named | NOT RUN | NOT RUN | |
| SR-03 | Skip link | Skip link is announced with a useful name and moves to main content | NOT RUN | NOT RUN | |
| SR-04 | Form labels | Every input/select is announced with its correct visible Bengali/English label | NOT RUN | NOT RUN | |
| SR-05 | Instructions | Units, expected input format and relevant hints are available when navigating fields | NOT RUN | NOT RUN | |
| SR-06 | Invalid field | Invalid submission announces useful error text and identifies the affected field | NOT RUN | NOT RUN | |
| SR-07 | Announcement duplication | Error is not repeatedly or excessively announced; no unrelated whole-form/panel announcement occurs | NOT RUN | NOT RUN | |
| SR-08 | Recovery | Editing a field clears obsolete error feedback in a way that is understandable without losing context | NOT RUN | NOT RUN | |
| SR-09 | Result update | Successful calculation announces the updated result once, with meaningful context | NOT RUN | NOT RUN | |
| SR-10 | Copy state | Copy control name and enabled/disabled state are understandable; activation feedback is not confused with the calculation result | NOT RUN | NOT RUN | |
| SR-11 | Reset | Reset action and resulting state change are understandable | NOT RUN | NOT RUN | |
| SR-12 | Dynamic Polygon | Added/removed coordinate fields and their labels are discoverable; focus does not disappear | NOT RUN | NOT RUN | |
| SR-13 | Language metadata | Bengali/English content is spoken with the appropriate pronunciation/language where supported | NOT RUN | NOT RUN | |
| SR-14 | Theme/control names | Language and theme controls have meaningful accessible names and states | NOT RUN | NOT RUN | |
| SR-15 | 2D Plot Designer | SVG vertex controls expose meaningful names/coordinates; keyboard adjustments and dynamic add/remove do not lose focus | NOT RUN | NOT RUN | |
| SR-16 | Workspace/Export | Workspace actions, project/history/favorite lists, file picker, export controls and status messages are understandable | NOT RUN | NOT RUN | |
| SR-17 | PWA | Install App control and offline/status messaging have meaningful names and announcements where supported | NOT RUN | NOT RUN | |
| SR-18 | Regional area profile | Profile selector announces its jurisdiction; changing profiles exposes only valid units and preserves keyboard focus; source link is understandable | NOT RUN | NOT RUN | |

## 5. Test session evidence record

Copy one block per physical device or assistive-technology combination. Attach evidence to the PR or repository issue; avoid recording personal information in screenshots.

### Session template

- Session ID:
- Tester:
- Date/time + timezone:
- Deployed URL:
- Deployed commit SHA:
- Device make/model:
- OS version:
- Browser + version:
- Assistive technology + version (if applicable):
- Display/viewport/orientation:
- Zoom/text scaling:
- Language/theme:
- Checklist IDs completed:
- Overall session result (PASS / FAIL / BLOCKED / NOT RUN):
- Failed/blocked IDs and exact reproduction steps:
- Evidence links or artifact names:
- Retest commit/date (if applicable):

### Defect record template

- Defect ID:
- Checklist ID:
- Environment and deployed commit:
- Exact route and language:
- Reproduction steps:
- Expected behavior:
- Actual behavior:
- Impact (blocker / major / moderate / minor):
- Evidence:
- Fix PR/commit:
- Retest result and evidence:

## 6. Release gate and current disposition

The user explicitly reported the following manual acceptance areas as verified on 2026-12-06. Classification is **USER-REPORTED VERIFIED PASS**, not independently observed:

| Gate | Current status | Evidence qualification |
|---|---|---|
| Real Android | USER-REPORTED VERIFIED PASS | Latest Chrome reported; model, Android version, exact Chrome version, routes and checklist IDs not supplied |
| Real iPhone | USER-REPORTED VERIFIED PASS | iPhone 17/latest Safari reported; iOS/Safari versions, routes and checklist IDs not supplied |
| Keyboard-only | USER-REPORTED VERIFIED PASS | Physical keyboard reported; host OS/browser and executed checklist IDs not supplied |
| NVDA | USER-REPORTED VERIFIED PASS | NVDA reported; version, Windows/browser versions and announcement log not supplied |
| VoiceOver | USER-REPORTED VERIFIED PASS | VoiceOver reported; host device/OS/browser versions and announcement log not supplied |
| Detailed checklist rows | NOT RUN / NOT DOCUMENTED | No row-by-row outcomes or route coverage supplied; preserve the detailed table values below |
| Defect retest | NOT VERIFIED | No defect-by-defect session record supplied |

The declaration supersedes the older blanket NOT VERIFIED summary, but does not convert every detailed checklist row into PASS. Do not claim a full WCAG audit. Screenshots are not mandatory; written session observations with versions, routes, checklist IDs and outcomes are sufficient.

## 7. Existing automated evidence (separate from this manual record)

- PR #28 exact-head Core CI: [Run #47511842957](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47511842957), Chromium/Firefox/WebKit tests and builds PASS.
- PR #28 post-merge Core CI: [Run #47511984142](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47511984142), all three browser jobs PASS.
- PR #28 Pages deploy and public smoke: [Run #47511984156](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47511984156), deploy and public route/assets/SEO smoke PASS.
- These records establish automated regression/deployment only. They do not change any NOT VERIFIED status in Sections 2–6.


## 8. Latest production manual acceptance checkpoint — 2026-12-06

- Current live target SHA: `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`.
- Required repeat sessions: physical Android/current stable Chrome; iPhone 17/current stable Safari; physical hardware keyboard; Windows + NVDA; macOS + VoiceOver.
- Current status for all five sessions: **NOT RUN / NOT VERIFIED** on this exact deployed SHA.
- A previous user-reported device/AT result on the earlier main build predates PR #32, PR #33 and PR #35; it is not evidence for the current release and must be repeated.
- Screenshots are optional. A written observation log with device/OS/browser/AT versions, test date, checklist IDs, exact result and any reproduction steps is sufficient. Classify as USER-REPORTED PASS unless independently witnessed.


## 9. Reconciliation note — 2026-12-06

Current manual acceptance classification is USER-REPORTED VERIFIED PASS for all five named sessions. The detailed checklist is intentionally retained without inferred row-level outcomes. Append any later metadata to docs/USER_REPORTED_MANUAL_ACCEPTANCE_2026-12-06.md; do not relabel the original declaration as independently witnessed.

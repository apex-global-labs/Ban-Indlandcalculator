# Phase C — Accessibility & Manual QA Audit (2026-12-07)

**Repository:** `apex-global-labs/Ban-Indlandcalculator`  
**Main base:** `eeb852dd5a50adc98768e1bf511b138de7c657bf` (PR #80 documentation-only merge)  
**Application under test:** `f00d2949fa21899bb9a1b375665e6b2353d0b043` (PR #73)  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

## Scope decision

No repository document or prior user instruction was found that defined a distinct “Phase C” label. To avoid inventing product features, Phase C is being carried out as the next already-documented workstream: **Accessibility & Manual QA**, using `docs/ACCESSIBILITY_MANUAL_ACCEPTANCE.md` and `docs/MANUAL_ACCESSIBILITY_ACCEPTANCE.md`.

This is a bounded quality workstream, not a new calculator or a change to regional conversion rules.

## Source audit findings

Existing automated coverage already includes:

- Keyboard operation and focus visibility for calculator navigation and representative calculator forms.
- Validation alerts, invalid-field focus, `aria-invalid` / `aria-describedby`, and recovery after correcting input.
- Reduced-motion preference behavior.
- Responsive layout checks from 320 px through desktop widths, including horizontal-overflow assertions.
- Polygon editor keyboard vertex controls, focus retention, dynamic add/remove, and touch hit-area checks.
- Selected WCAG AA contrast-token checks, semantic page metadata, localized language controls, and browser regression in Chromium, Firefox and WebKit.

The gaps are evidence gaps, not proof of failure:

- The prior Android, iPhone, keyboard, NVDA and VoiceOver declaration was user-reported against application SHA `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`; it does not establish row-by-row acceptance on the current application SHA.
- Phase B PWA-01–04 are separately recorded as user-reported PASS on 2026-12-07. That does not establish screen-reader, keyboard-only or full mobile accessibility acceptance.
- Physical-device behavior, actual NVDA/VoiceOver announcements, 200%/400% browser zoom, and route-by-route manual observations cannot be truthfully completed by browser emulation alone.

## Phase C automated changes

The Phase C branch adds regression assertions to `tests/browser.test.js`:

1. The skip link is the first keyboard stop, becomes visible on focus, and moves focus to the main landmark.
2. Keyboard traversal covers all 13 calculator tool tabs, not only the original five.
3. Each of the 13 calculator forms exposes visible associated labels for every non-hidden input/select and accessible names for its buttons.
4. The activated local Workspace exposes associated labels for its non-hidden inputs and accessible names for its actions.

These checks run through the existing Core CI browser matrix; no duplicate engine, registry, or accessibility runtime was added.

## Evidence and status

| Work item | Status | Evidence |
|---|---|---|
| Existing automated accessibility regression inventory | AUDITED | Existing `tests/browser.test.js`, `tests/release-accessibility.test.js`, `tests/plot-designer-interaction.test.js` |
| Phase C new browser assertions | PASS | Exact-head Core CI run [47845473957](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47845473957) completed successfully |
| Existing reduced-motion, validation and focus regression | PASS (automated suite) | Included in the exact-head Core CI browser matrix [47845473957](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47845473957) |
| Physical Android/iPhone checklist on current app SHA | NOT VERIFIED | Requires actual device sessions and recorded versions/routes |
| Hardware keyboard-only checklist on current app SHA | NOT VERIFIED | Requires physical keyboard session |
| NVDA + Windows/browser announcement checks on current app SHA | NOT VERIFIED | Requires actual NVDA session and announcement observations |
| VoiceOver + Safari announcement checks on current app SHA | NOT VERIFIED | Requires actual VoiceOver session and announcement observations |
| 200%/400% browser zoom on physical desktop | NOT VERIFIED | Requires real browser zoom, not CSS emulation |
| Full WCAG conformance | NOT CLAIMED | This targeted audit is not a certification |

## Manual acceptance required to close Phase C

Use the existing detailed checklist and record the exact deployed application SHA, date/time, device/OS/browser/AT versions, route, test IDs and observed result for each session:

- Android + current stable Chrome: mobile layout, touch, validation, calculator and Workspace flows.
- iPhone + current stable Safari: same representative mobile flows and PWA interaction.
- Physical keyboard: skip link, all calculator tabs/forms, validation recovery, Polygon Designer and Workspace.
- NVDA + Firefox/Chrome: page identity, landmarks, labels, validation errors, result announcements, language and Workspace.
- VoiceOver + Safari: equivalent real announcement and focus checks.
- Desktop browser zoom at 200% and 400%, both themes and Bengali/English.

Do not infer every checklist row passed from a general “all tests passed” statement. Keep any unperformed item NOT RUN/BLOCKED and do not claim full WCAG conformance.

## Release and progress policy

- No calculator formula, regional factor, production runtime or service-worker behavior is changed by this Phase C test/documentation batch.
- No deployment is required for this test/documentation-only work; the application release SHA remains PR #73.
- No weighted implementation points are awarded for audit documentation or test additions alone.
- **Automated Phase C scope: PASS. Overall manual accessibility acceptance: OPEN.** The physical-device, hardware-keyboard, NVDA/VoiceOver and 200%/400% zoom sessions remain the closure gate; they cannot be inferred from CI or emulation.

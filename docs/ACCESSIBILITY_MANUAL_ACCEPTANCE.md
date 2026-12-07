# Accessibility manual acceptance protocol

> **Phase C current-build checkpoint:** See [Phase C accessibility audit](PHASE_C_ACCESSIBILITY_AUDIT_2026-12-07.md) for the current application SHA, automated regression scope, and outstanding physical-device/assistive-technology evidence. Older user-reported results are not silently promoted to current-build PASS.

Status: **OPEN — evidence collection required**  
Automated checks and Lighthouse scores do not replace keyboard, screen-reader, touch and physical-device testing. Previously reported Android/iPhone/NVDA/VoiceOver PASS results are user-reported; exact device/OS/browser/AT versions and repeatable flow records are not present in the repository.

## Required test environment record

For every run, record:
- tester and test date;
- device model and OS version;
- browser name and exact version;
- assistive technology and exact version (or “not used”);
- viewport / zoom / text scaling;
- build commit SHA and production URL;
- route and test-case IDs;
- PASS / FAIL / BLOCKED, observed result, screenshot/video reference if available, and issue ID.

Do not mark a test PASS from a remembered or unversioned statement. Do not store personal information in evidence screenshots.

## Acceptance cases

| ID | Area | Procedure | Expected result |
|---|---|---|---|
| A11Y-01 | Keyboard entry | Reload homepage; use Tab / Shift+Tab only | Logical focus order; visible focus; skip link reaches main content |
| A11Y-02 | Calculator | Select each calculator, enter valid and invalid values, submit | Every control has an accessible name; errors are announced and associated with fields |
| A11Y-03 | Language | Switch Bengali/English while focused on page controls | Language control has a correct accessible name; document language updates; focus is not lost |
| A11Y-04 | Polygon editor | Keyboard-focus every vertex; use arrow keys and Shift+Arrow | Vertices are operable by keyboard; state changes and validation status are announced |
| A11Y-05 | 3D preview | Enable preview and navigate controls without a pointer | Controls are keyboard operable; approximate-preview limitation is conveyed |
| A11Y-06 | Local Workspace | Enable Workspace, create/edit/search/delete a land record | Labels, buttons, status updates and confirmation are accessible; no keyboard trap |
| A11Y-07 | Zoom/reflow | Test at 200% and 400% zoom on narrow viewport | No loss of content or two-dimensional scrolling for ordinary content (except genuinely spatial content) |
| A11Y-08 | Contrast | Inspect text, controls, focus indicators and error states in light/dark themes | WCAG 2.2 AA contrast targets are met; do not rely on colour alone |
| A11Y-09 | Screen reader | Repeat A11Y-01 to A11Y-06 with NVDA + Firefox/Chrome and VoiceOver + Safari | Names, roles, values, headings, errors and live status are announced coherently |
| A11Y-10 | Touch | Repeat core calculator and Workspace tasks on Android Chrome and iOS Safari | Touch targets are usable; no gesture-only operation; orientation/reflow is acceptable |

## Evidence ledger

| Test ID | Device / OS | Browser | Assistive technology | Commit SHA | Result | Evidence / issue |
|---|---|---|---|---|---|---|
| A11Y-01…10 | NOT RECORDED | NOT RECORDED | NOT RECORDED | NOT RECORDED | OPEN | Capture a separate row per case and environment |

## Automated evidence already present

- Browser regression jobs run on Chromium, Firefox and WebKit.
- Release accessibility tests check selected contrast tokens, focus styles, language-toggle accessible name and Pages asset paths.
- Lighthouse release artifacts report Accessibility 100 for the tested routes/viewports at the recorded release snapshot.

These checks are useful regression signals, not a complete WCAG conformance audit. A qualified accessibility review and the manual test ledger above remain open.

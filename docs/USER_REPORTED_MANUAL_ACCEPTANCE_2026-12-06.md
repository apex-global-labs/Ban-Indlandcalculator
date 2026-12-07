# User-Reported Manual Acceptance Addendum — 2026-12-06

**Repository:** `apex-global-labs/Ban-Indlandcalculator`  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Production application commit under test:** `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`  
**Report received:** 2026-12-06 06:01:56 UTC (user message timestamp)  
**Evidence classification:** USER-REPORTED VERIFIED PASS — not independently observed by the assistant.

## Reported outcomes

The user explicitly reported both physical-device acceptance and hardware-keyboard / assistive-technology acceptance as verified.

| Acceptance area | User-reported environment | Status | Evidence qualification |
|---|---|---|---|
| Android physical device | Android, latest Chrome | USER-REPORTED VERIFIED PASS | Device model, Android OS version, exact browser version, tested routes and feature checklist not supplied |
| iPhone physical device | iPhone 17, latest Safari | USER-REPORTED VERIFIED PASS | iOS version, exact Safari version, tested routes and feature checklist not supplied |
| Hardware keyboard | Hardware keyboard session | USER-REPORTED VERIFIED PASS | Host OS/browser versions and exact keyboard checklist/results not supplied |
| NVDA | NVDA screen-reader session | USER-REPORTED VERIFIED PASS | NVDA version, Windows version, browser version and actual announcement log not supplied |
| VoiceOver | VoiceOver screen-reader session | USER-REPORTED VERIFIED PASS | Host device/OS version, browser version and actual announcement log not supplied |

## Interpretation

- This records the user's explicit completion report; it does not claim the assistant independently witnessed the sessions.
- The reported results supersede the earlier blanket **NOT RUN / NOT VERIFIED** status for these five acceptance areas as a user-reported status.
- Do not infer that every route or every checklist item in `MANUAL_ACCESSIBILITY_ACCEPTANCE.md` was exercised: the message did not include route-level coverage, exact test IDs, observed outcomes or reproducible issue notes.
- The evidence is sufficient to record the user's acceptance declaration, but not to claim an independently audited WCAG conformance result.
- Keep automated CI/Lighthouse evidence separate from these manual reports.

## Remaining evidence gaps and next verification

1. Preserve this report as USER-REPORTED VERIFIED PASS.
2. If a more auditable test record is later supplied, append the exact test date/time, deployed SHA confirmation, device/OS/browser/AT versions, checklist IDs and observed outcomes.
3. Repeat the live Lighthouse measurement for the previously anomalous mobile Homepage TBT and Plot Perimeter LCP. The existing single-run results are not conclusive; no repeat run is claimed here.
4. Keep formal weighted progress unchanged until the existing package-level criteria are reconciled. QA acceptance alone does not automatically award implementation points.

## Formal progress snapshot (unchanged)

- Core Release Work: **24.5 / 60 = 40.83%**
- Full Product Vision: **24.5 / 100 = 24.5%**
- Verified release gate packages: **0 complete**

These percentages represent weighted implementation work, not the manual acceptance status or a release-readiness score.


## Applicability to the 2026-12-07 release

The reported PASS remains a user-reported record for application commit `ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d`. It does not automatically cover the later PR #75–#77 partition/subdivision/report features or the PR #78 boundary-edit workflow. Current-build physical-device and assistive-technology checks must be recorded as a separate session; no new session is claimed here.

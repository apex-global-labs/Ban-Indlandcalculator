# QA Tracker

**Status:** Baseline not established. No application QA is claimed PASS.

## Gate definitions
- **PASS:** test executed against a known commit/source version and evidence recorded.
- **BLOCKED:** a known dependency or defect prevents execution or release.
- **NOT VERIFIED:** evidence is absent, incomplete, or not reproducible.
- **IN PROGRESS:** work is actively underway.

## Test matrix
| QA ID | Test area | Acceptance criteria | Status |
|---|---|---|---|
| QA-001 | Source integrity | Archive and repository files inventoried; checksums/version notes recorded | NOT VERIFIED |
| QA-002 | Formula unit tests | Known-answer and boundary tests pass for every Core calculator | NOT VERIFIED |
| QA-003 | Invalid input handling | Invalid dimensions, impossible geometry, empty and malformed values handled safely | NOT VERIFIED |
| QA-004 | Regional conversion | Every supported factor has source, region, date, and test vectors | NOT VERIFIED |
| QA-005 | Regression | UI changes do not alter established calculation outputs | NOT VERIFIED |
| QA-006 | Mobile browser | Core flows usable at small-screen widths and touch input | NOT VERIFIED |
| QA-007 | Desktop browser | Core flows work at common desktop widths | NOT VERIFIED |
| QA-008 | Accessibility | Keyboard, focus, labels, contrast, and reduced-motion checks pass | NOT VERIFIED |
| QA-009 | Performance | Measured on a known build; major regressions resolved | NOT VERIFIED |
| QA-010 | Offline/PWA | Offline behavior and update lifecycle verified, if shipped | NOT VERIFIED |
| QA-011 | Privacy/security | Local data, import/export, and data handling reviewed | NOT VERIFIED |
| QA-012 | SEO | Live routes, canonical, sitemap, robots, metadata, and rendered content checked | NOT VERIFIED |
| QA-013 | Deployment | Exact Git commit and deployed URL match; smoke tests pass | NOT VERIFIED |

## Evidence record template
For each run record: date/time, branch, commit SHA, environment/device/browser, test command or steps, expected result, actual result, PASS/FAIL, and artifact/log link.

## Release blockers
- Source and exact application version not yet recovered and audited.
- Core calculator formulas and regional conversion factors not yet verified.
- No deployment smoke-test evidence.
- Privacy, disclaimer, and public contact details not yet finalized.

A visual preview or successful ZIP creation is not sufficient evidence for a QA PASS.

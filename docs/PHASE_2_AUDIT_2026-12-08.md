# Phase 2 — Core Product Completion, Accuracy & Trust Audit

**Audit date:** 2026-12-08  
**Repository:** `apex-global-labs/Ban-Indlandcalculator`  
**Audited main/deployed SHA:** `0af5aa5de64d4bcca13175fb536b7df6865bfd57`  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Scope:** 13 calculators, validation and numerical reliability, localized UX, Workspace, 2D/3D plotting, reports/exports, PWA and product trust.  
**Rule:** This report records code and automated evidence. It does not certify survey/legal correctness or replace hands-on device and independent reviews.

## Executive result

- **Calculation logic:** PASS — 13 calculator functions audited in `src/calculations.js`; 64 calculation tests and 9 independent invariant tests are present on the audited main SHA.
- **Cross-browser release regression:** PASS — 133/133 tests in each of Chromium, Firefox and WebKit; production build passed in all three jobs.
- **Calculator route coverage:** PASS — automated known-answer checks cover all 13 calculator experiences; bilingual input/result/reset/copy checks cover 26 Bengali/English calculator routes; Hindi SEO/formula/example/FAQ content is checked for all 13 tools.
- **Workspace, reports and exports:** PASS — current main includes root-plan create/edit checks, multi-stage subdivision, report SVG/print checks, Hindi report checks, backup/restore schema checks and malformed-data rejection.
- **2D/3D, PWA, privacy boundaries:** automated checks PASS in the current three-browser run.
- **Physical-device manual acceptance:** USER-CONFIRMED PASS — the user confirms Android and iPhone testing of calculator input, result, reset, navigation and mobile layout. Device models, OS versions and browser versions were not recorded in this conversation.
- **Accessibility source/semantic review:** INTERNAL REVIEW PASS; actual screen-reader acceptance remains pending.
- **Internal security-oriented source review:** PRELIMINARY PASS; dependency vulnerability scan and independent security assessment remain pending.
- **Privacy notice/source consistency review:** INTERNAL REVIEW PASS; qualified legal/privacy review remains pending.
- Detailed scope, evidence and remaining steps: [Phase 2 remaining gates review](./PHASE_2_REMAINING_GATES_2026-12-08.md).
- **Release disposition:** Automated Phase 2 gates PASS. The full human/external acceptance portion remains open; do not label the entire product professionally certified or fully release-accepted.

## 1. Calculator formula and assumption matrix

| # | Calculator | Implemented method | Important assumption / boundary |
|---|---|---|---|
| 1 | Area Unit Converter | Convert through square-metre factors | Positive finite input; only defined units; regional profiles are opt-in and jurisdiction-scoped |
| 2 | Rectangle Area | (A=l\times w) | Positive perpendicular length and width |
| 3 | Triangle Area | (A=\frac12 bh) | Height must be perpendicular to the selected base |
| 4 | Quadrilateral Area | Split along diagonal; Heron's formula for both triangles; sum | The diagonal must form two valid triangles inside the quadrilateral; four sides alone do not determine an arbitrary quadrilateral |
| 5 | Ownership Share | (A_{share}=A_{total}\times n/d) | Positive safe-integer fraction; mathematical share only, not title or inheritance determination |
| 6 | Polygon Area | Shoelace formula | Ordered finite vertices; invalid/self-intersecting boundaries rejected |
| 7 | Plot Perimeter | Sum boundary side lengths | Entered sides must follow the actual boundary order |
| 8 | Rectangle Perimeter | (P=2(l+w)) | Positive finite dimensions |
| 9 | Plot Price Comparison | Compare price per unit area | A mathematical comparison, not a professional valuation |
| 10 | Map Scale | Ground distance = map length × scale denominator | Measurement units and map scale must be supplied correctly; map projection/measurement error is external |
| 11 | Circle Area | (A=\pi r^2) | Positive finite radius |
| 12 | Trapezoid Area | (A=\frac12(a+b)h) | (a,b) are parallel sides; (h) is perpendicular height |
| 13 | Multiple Plot Area Aggregator | Sum entered plot areas | 2–5 positive finite entries; does not infer missing geometry |

### Numerical and input reliability

Verified in the current source/tests:
- Strict numeric input parsing; rejects booleans, arrays, objects and symbols as measurements.
- Rejects blank, zero, negative, non-finite and unsupported unit values where not valid.
- Safe-integer limits for ownership fractions.
- Overflow/underflow-aware unit conversion and geometry paths, with non-finite results rejected.
- Heron triangle inequality, skinny valid triangles and near-degenerate boundaries.
- Polygon orientation/reversal, translation/scaling invariance, concave fixtures, self-intersection and invalid boundary handling.
- Independent BigInt shoelace oracle and cross-calculator mathematical identities.
- Display formatting limits binary floating-point noise; display precision is not a claim of survey measurement accuracy.

### Regional unit safeguards

- Bangladesh and Assam are separate opt-in jurisdiction profiles.
- Bangladesh profile includes Decimal/Shotok, Katha, Chotak and Bigha factors. The 33 Decimal/Bigha relationship is approximate (33 × 435.6 = 14,374.8 sq ft, not 14,400).
- Assam profile is locality/jurisdiction-specific; it is not a generic India-wide factor.
- Kani, Gonda, Kora, Kranti, Til and unsupported locality/state variants remain disabled where the source chain is conflicting or insufficient.
- Deeds, local land records and qualified survey measurements take precedence. No calculator output is legal or survey certification.

## 2. Existing feature verification

| Feature | Current automated evidence | Status |
|---|---|---|
| 13 calculator experiences | Known-answer browser coverage | PASS |
| Bengali/English calculator pages | 26 routes: valid/invalid input, result, reset and copy state | PASS |
| Hindi calculator content | 13 tools' SEO, formula, example and FAQ content checks | PASS |
| Validation and math invariants | 64 calculation tests + 9 invariant tests | PASS |
| My Land Dashboard / Workspace | IndexedDB-local persistence, projects, history, favorites and land records | PASS |
| Backup / Restore | JSON export/import, legacy schemas, strict numeric types, bounded timestamps and malformed subdivision rejection | PASS |
| Reports / exports | HTML report, formula/method and limitations, subdivision SVG, CSV/JSON, browser Print/Save PDF | PASS |
| Subdivision workflow | Root plan creation/edit, staged split, geometry and area reconciliation checks | PASS |
| 2D Plot Designer | Partition and geometry regression checks | PASS |
| Interactive 3D preview | Existing dedicated automated test is included in the suite | PASS |
| PWA / offline | Same-origin shell assets, offline fallback and explicit update activation | PASS |
| Privacy boundary | Workspace data stays in browser-local IndexedDB; PWA does not persist calculator inputs; no tracking/network/persistent-storage APIs added by calculator/public-page runtime checks | PASS |
| Keyboard/mobile browser interaction | Automated focus, announcements and mobile interaction checks | PASS |

**Important report limitation:** the HTML report's “Print / Save PDF” uses the browser print dialog; it is not a server-generated PDF document.

## 3. Exact-head automated release evidence

Audited SHA: `0af5aa5de64d4bcca13175fb536b7df6865bfd57`

- Core CI: [47998492151](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47998492151)
  - Chromium: 133/133 PASS; build PASS
  - Firefox: 133/133 PASS; build PASS
  - WebKit: 133/133 PASS; build PASS
- GitHub Pages deployment and live smoke: [47998492228](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47998492228) — browser release checks, deployment, deployed routes/assets/SEO metadata and public smoke PASS.
- Lighthouse: [47999099091](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47999099091) — three-sample mobile/desktop report workflow completed successfully.

The live smoke confirms the deployed route and sitemap endpoint behavior. It does not prove Google has processed the sitemap or indexed any URL.

## 4. PR #78 disposition

PR #78 is not a safe candidate to merge as-is:
- The PR branch is 7 commits behind current main and diverged.
- Its earlier exact-head Core CI failed in the Workspace end-to-end test; the observed failure was a 30-second wait timeout at the legacy restore assertion. Firefox also logged a transient browser-download failure.
- Comparison of the PR branch against current main shows `src/calculations.js`, `src/workspace.js`, `src/app.js`, `src/hindi-content.js` and `service-worker.js` are byte-identical. The current main Workspace/PWA tests already contain the relevant root-plan edit, subdivision/report, Hindi report, malformed backup and service-worker cache assertions, with newer test isolation/flow.
- Therefore, do not merge the stale PR simply to obtain those code changes. Current main is the source of truth; retain PR #78 as stale until its owner decides to close it.

## 5. Remaining acceptance gates

These are not failures of the automated calculation suite, but they prevent an unconditional “fully accepted” claim:

1. **Screen reader:** TalkBack/Chrome on Android and VoiceOver/Safari on iPhone must be tested with exact device/software versions recorded. General Android/iPhone manual testing does not prove screen-reader acceptance.
2. **Dependency scan and workflow security:** npm audit/Dependabot and GitHub Actions permission/action-pinning review need execution/evidence.
3. **Independent security review:** an independent qualified reviewer must assess the deployed app; this internal source review is not a penetration test.
4. **Qualified legal/privacy review:** jurisdiction-specific privacy and land-unit disclaimers need a qualified reviewer.
5. **Google Search Console:** deliberately outside Phase 2. Sitemap processing is still pending; the homepage is now confirmed indexed, but do not infer that remaining URLs are indexed.

## Phase 2 disposition

**PHASE 2 INTERNAL AUDIT SCOPE: COMPLETE — WITH EXPLICIT LIMITATIONS.** The work that can be verified from repository source, automated CI evidence and the user's reported general-device checks has been recorded and classified below. The outstanding items are external/human acceptance follow-ups, not silently waived or represented as passed.

- **Automated product, calculation, functional and cross-browser gates: PASS.**
- **Android/iPhone general manual device checks: USER-CONFIRMED PASS.**
- **Accessibility source review and privacy notice/source consistency review: INTERNAL PASS WITH LIMITATIONS.**
- **Security-oriented source review: PRELIMINARY PASS ONLY; NOT A PENETRATION TEST.**
- **Actual TalkBack/VoiceOver screen-reader session, dependency vulnerability scan, GitHub Actions security configuration review, independent security assessment and qualified legal/privacy review: PENDING.**
- **Google Search Console sitemap processing: TRACKED SEPARATELY; NOT A PHASE 2 ACCEPTANCE GATE.**

This means the Phase 2 audit/reporting work is complete to the evidence available; it does **not** mean every external certification or assistive-technology gate has passed.

No production code change, merge or deployment was made as part of this audit. Any subsequent correction must be made on a branch, tested against the same exact head, and presented for approval before merge.

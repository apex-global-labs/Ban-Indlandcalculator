# PR #47 Post-Merge Release Evidence — 2026-12-06

## Change
PR #47 adds reproducible npm installs and dependency audit controls:
- Committed Node 24 / npm lockfileVersion 3 lockfile.
- `npm ci` in Core CI, GitHub Pages deployment/release smoke and Lighthouse candidate installation.
- Lockfile-backed `npm audit --json` workflow with retained JSON artifact.

No calculator formula, route, or runtime feature code was changed by PR #47.

## Exact-head evidence
| Gate | Run | Result |
|---|---:|---|
| Core browser regression | [47623357388](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47623357388) | Chromium, Firefox, WebKit PASS |
| Dependency audit | [47623357401](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47623357401) | PASS; 0 known vulnerabilities in retained audit JSON |
| Baseline/candidate Lighthouse | [47623357412](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47623357412) | PASS; 48 JSON + 48 HTML reports inspected |

## Merge and post-merge evidence
- PR #47: https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/47
- Merge commit: `ae6255b231b88e7a6bedb7b9c5c52418e37ebfd0`
- Main branch read-back matched the merge SHA.
- Post-merge Core CI [47624183559](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183559): Chromium, Firefox, WebKit PASS.
- Pages deployment/release verification [47624183565](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183565): deploy PASS; npm ci, build, three browser release-verification jobs and public deployed routes/assets/SEO smoke step PASS; job log confirms exactly 32 routes, 5 assets and 32 sitemap URLs.
- Post-merge dependency audit [47624183578](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47624183578): PASS.

## Lighthouse comparison notes
The same-runner three-sample baseline/candidate comparison completed and the artifact inventory contains 48 JSON and 48 HTML reports. Selected mobile medians:
- Homepage LCP: 2,105.1 ms baseline → 2,104.7 ms candidate.
- Plot Perimeter LCP: 1,952.7 ms baseline → 1,953.4 ms candidate.
- CLS remained 0. Small desktop LCP increases were observed; do not characterize this as a universal performance improvement. Retain the artifact as reproducibility/performance regression evidence.

## Gate A disposition
Repository-side reproducible installs and automated dependency audit are now implemented. The inspected audit result contains no known vulnerabilities. This does not establish that all dependencies are vulnerability-free in the future; rerun the audit continuously. It also does not close provider-side log/retention access, independent infrastructure/security review, penetration testing, or qualified legal/privacy review. Gate A remains PARTIAL / NOT VERIFIED.

## Tracker integrity
This PR is evidence/documentation work. It does not earn implementation points by itself. Keep formal progress at Core 24.5/60 (40.83%), Full Product Vision 24.5/100 (24.5%) and Verified Release Gate 0 complete packages until a separate criteria-based audit proves additional weighted work. In particular, reconcile the Advanced tracker rows with already merged PR #32/#33 shipped features before changing scores; do not award speculative points.

## Ordered next work
1. Audit Advanced tracker criteria against merged code/tests for extended calculators, Plot Designer, local Workspace, exports/print, PWA and expanded SEO.
2. Review the deployed Assam-only regional unit profile and exact official factor/test chain; keep conflicting Bangladesh/West Bengal/Kani definitions disabled.
3. Complete independent infrastructure/security and qualified privacy/legal review.
4. Verify Search Console ownership, sitemap submission and indexing with direct evidence.
5. Add detailed manual session metadata and checklist rows; retain user-reported qualification.

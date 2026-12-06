# PR #44 Final Release Evidence — 2026-12-06

**PR:** [#44 — disclose hosting and font provider privacy practices](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/44)  
**PR head:** `5c61640a777069bea3fa106fc21160e020e3d7b3`  
**Merge commit / deployed main SHA:** `dce87dce3f2815cdc08abfbf1c4295bb66e8b2ef`  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

## Exact-head CI before merge

- Workflow [47621915192](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621915192): Chromium, Firefox and WebKit browser regression jobs all PASS.
- All three jobs passed `npm test` and `npm run build`.
- PR mergeability was clean; squash merge used expected head SHA `5c61640a777069bea3fa106fc21160e020e3d7b3`.

## Post-merge Core CI

- Workflow [47622189520](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47622189520): Chromium, Firefox and WebKit jobs all PASS.
- Each browser job passed `npm test` and production build.

## GitHub Pages deployment and live verification

- Workflow [47622189642](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47622189642): all three browser release-verification jobs PASS; build and deploy PASS; live smoke PASS.
- Exact live smoke output: `Live Pages smoke PASS: 32 routes, 5 assets, 32 sitemap URLs.`
- Deployment and smoke ran against main SHA `dce87dce3f2815cdc08abfbf1c4295bb66e8b2ef`.
- The Bengali and English Privacy page disclosures were included in the Pages build and deployment.

## Scope

PR #44 adds disclosures for GitHub Pages visitor-IP logging and Google Fonts request handling, plus automated assertions for the bilingual disclosures and source links. It changes no calculator formulas, calculation runtime, route registry, regional conversion factors or PWA behavior.

## Gate A status after release

**PARTIAL / NOT VERIFIED — do not mark complete.**

Completed:
- Scoped source/data-flow review.
- Public provider-documentation assessment.
- Bengali and English Privacy page disclosure published.
- Automated privacy-boundary assertions pass.

Still open:
- Committed lockfile and reproducible `npm ci` installation.
- Lockfile-backed dependency/SCA audit and remediation of any findings.
- Independent infrastructure/security configuration review and security testing.
- Qualified legal/privacy review for relevant jurisdictions.
- Provider-side site-specific logs and retention are not accessible from this repository.

## Formal progress

Unchanged:
- Core Release Work: 24.5/60 = **40.83%**.
- Full Product Vision: 24.5/100 = **24.5%**.
- Verified Release Gate packages: **0 complete**.

Lighthouse data from PR #43 remains separately recorded in `PR43_LIVE_LIGHTHOUSE_2026-12-06.md`; PR #44 is documentation/privacy disclosure scope and does not require another Lighthouse comparison.

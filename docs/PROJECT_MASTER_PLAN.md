# Project Master Plan

**Project:** Ban-Ind Land Calculator Pro  
**Maintainer:** Mohsin Islam Tushar  
**Repository:** https://github.com/apex-global-labs/Ban-Indlandcalculator  
**Plan status:** Active implementation and release acceptance  
**Updated:** 2026-12-07

## Mission
Build a trustworthy, mobile-first land calculation product for Bangladesh and India. Accuracy, clarity, privacy, and usability take priority over feature count.

## Delivery principles
- The approved product scope is divided into Core, Advanced, and Future in [PRODUCT_SCOPE.md](PRODUCT_SCOPE.md).
- GitHub is the source of truth. Keep work traceable through branches, commits, tests, and evidence.
- Audit existing files and behavior before changing or replacing anything.
- No duplicate calculation engines, registries, or parallel implementations.
- Never invent regional conversion factors, legal rules, fees, business details, or user contact/address information.
- Planned, coded, tested, released, and deployed are different states.
- The user authorized the assistant to decide when merge, release, and deployment are appropriate. Proceed only after all release gates and evidence pass; do not seek redundant approval once ready.

## Work phases
1. **Repository audit and clean rebuild baseline:** inspect GitHub and establish a separate application branch. User chose a clean rebuild, so legacy ZIP recovery is not a prerequisite.
2. **Baseline inventory:** list the new source files, calculators, formulas, dependencies, current behavior, and known defects.
3. **Calculation correctness:** verify formulas, geometry constraints, precision, rounding, invalid input handling, and regional conversion sources.
4. **Core implementation:** build and refine only the agreed Core features.
5. **Core UX:** responsive layout, Bengali/English, accessible controls, clear results and explanations.
6. **Quality assurance:** automated tests, manual scenario matrix, mobile/desktop browser checks, accessibility, performance, and offline checks where applicable.
7. **Trust and launch readiness:** About, Contact, Privacy, Disclaimer, SEO landing pages, domain and sitemap checks.
8. **Release approval and deployment:** connect hosting to the verified GitHub source only after explicit approval.
9. **Advanced roadmap:** start only after Core stability is demonstrated.

## Progress measurement
Two separate percentages will be reported:
- **Core Release Completion:** weighted progress toward a stable first release.
- **Full Product Vision Completion:** weighted progress across Core, Advanced, and Future roadmap.

Each work package receives a weight before implementation. Completion credit is awarded only when its acceptance criteria and evidence pass. Planned work receives 0%; partial work receives proportional credit only when measurable acceptance criteria pass. Blocked and unverified work is not counted as complete. Weights may be adjusted only through a documented scope change, never to inflate progress.

Formula:
`Progress = (sum of weights for PASS work packages / sum of all in-scope work-package weights) × 100`

The dashboard must show numerator, denominator, PASS count, blocked count, and not-verified count alongside the percentage. Core completion and whole-vision completion must never be conflated.

## Change control
Any new feature, scope-tier change, formula change, or release target must be recorded with reason, impact, dependencies, and approval status before implementation.

## Current gate — 2026-12-07
PR #77 is merged and deployed on `main` at `b0ee8f5d9b077e7457de0488b354d1149400351e`. Its post-merge Core CI, GitHub Pages deployment, 50-route/6-asset/50-sitemap live smoke and post-deploy Lighthouse evidence are recorded in `docs/PROJECT_STATE.md`, `docs/QA_TRACKER.md` and `docs/RELEASE_ROADMAP_AUDIT_2026-12-07.md`. The production URL is `https://apex-global-labs.github.io/Ban-Indlandcalculator/`.

PR #78 (`feat/release-gates-data-integrity-audit`) is the active unmerged candidate. It strengthens subdivision geometry/tree/cut validation, standalone unsplit-plan editing, Bengali/English/Hindi report and backup regression coverage, and Service Worker cache migration v4→v5. Merge is blocked until exact-head Core CI, Lighthouse comparison and dependency audit all pass; then post-merge Core CI, Pages deployment/live smoke and post-deploy Lighthouse must pass. Do not describe PR #78 or cache v5 as deployed before those gates pass.

The seven-step acceptance roadmap is tracked in `docs/RELEASE_ROADMAP_AUDIT_2026-12-07.md`. Physical-device/current-build assistive-technology acceptance, independent security and qualified legal/privacy review, and Search Console property ownership/indexing remain external gates. Unsupported locality-dependent land-unit factors remain disabled. Implementation progress, release verification and external acceptance are reported separately.

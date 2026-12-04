# Project Master Plan

**Project:** Ban-Ind Land Calculator Pro  
**Maintainer:** Mohsin Islam Tushar  
**Repository:** https://github.com/apex-global-labs/Ban-Indlandcalculator  
**Plan status:** Draft  
**Updated:** 2026-12-04

## Mission
Build a trustworthy, mobile-first land calculation product for Bangladesh and India. Accuracy, clarity, privacy, and usability take priority over feature count.

## Delivery principles
- The approved product scope is divided into Core, Advanced, and Future in [PRODUCT_SCOPE.md](PRODUCT_SCOPE.md).
- GitHub is the source of truth. Keep work traceable through branches, commits, tests, and evidence.
- Audit existing files and behavior before changing or replacing anything.
- No duplicate calculation engines, registries, or parallel implementations.
- Never invent regional conversion factors, legal rules, fees, business details, or user contact/address information.
- Planned, coded, tested, released, and deployed are different states.
- No production deployment or merge without explicit user approval.

## Work phases
1. **Repository and source recovery:** inspect GitHub, recover available ZIP/source versions, identify provenance and gaps, preserve originals.
2. **Baseline inventory:** list all files, routes, calculators, formulas, dependencies, current behavior, and known defects.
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

## Current gate
Repository audit and documentation foundation are in progress. Source recovery and calculator verification are not yet complete. No live deployment is authorized.

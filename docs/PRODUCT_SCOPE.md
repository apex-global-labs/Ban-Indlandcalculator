# Ban-Ind Land Calculator Pro — Product Scope

**Document status:** Active scope baseline with implementation evidence  
**Scope model:** Core → Advanced → Future  
**Repository:** https://github.com/apex-global-labs/Ban-Indlandcalculator  
**Maintainer:** Mohsin Islam Tushar  
**Last updated:** 2026-12-07

## Current implementation snapshot — 2026-12-07

- 13 calculator experiences have Bengali, English and Hindi calculator routes.
- PR #75–#77 implement 2D plot partition, multi-stage subdivision/local IndexedDB Workspace, and Bengali/English/Hindi subdivision HTML reports with SVG and Print / Save PDF.
- My Land Dashboard, project/history/favorites, land records, CSV/JSON backup/restore, 3D preview and PWA shell/offline fallback are implemented.
- Generated sitemap and live smoke currently verify 50 indexable URLs.
- Bangladesh and Assam profiles are separate, opt-in conventions. No generic India-wide unit factor or unsupported local Kani/Gonda/Kora/Kranti/Til chain is enabled.
- PR #78 is an open follow-up for stronger subdivision geometry/data integrity and same-area boundary editing; it is not part of main until merged/deployed.
- Current-build physical/AT evidence, independent security/legal/privacy review and Search Console indexing remain external acceptance gates. Future scope remains research, not a release promise.

## 1. Product vision

Ban-Ind Land Calculator Pro aims to be a reliable, mobile-first land measurement and calculation platform for users in Bangladesh and India. It will help users calculate land area, convert regional units, understand ownership shares, compare plot values, and prepare clear calculation summaries.

The product is a calculation and planning aid. It is not a substitute for a licensed land survey, official land records, legal advice, or government measurement.

## 2. Scope policy

Every feature belongs to exactly one delivery tier:

- **Core:** Required for the first public release. A Core feature is not complete until its calculation rules, validation, interface, and tests pass.
- **Advanced:** Built only after the Core release is stable and its quality gates pass.
- **Future:** Research backlog. No implementation commitment or release date.

A feature may move between tiers only through a documented scope decision. Do not build duplicate engines, registries, or calculators when an existing component can be safely extended.

## 3. Core — First release

### 3.1 Essential calculators
1. Land unit converter — verified area-unit conversions for supported regions.
2. Rectangle / length × width area calculator.
3. Triangle area calculator.
4. Four-side plot calculator — only where the supplied measurements are mathematically sufficient; explain assumptions and reject invalid geometry.\n5. Four-vertex polygon area — ordered coordinates with Shoelace formula; reject blank coordinates and self-intersecting boundaries.\n6. Four-side plot perimeter — sum four measured side lengths.
5. Ownership-share calculator — basic fraction/percentage and area distribution.

The previously identified tools are an inventory to audit, not proof that every tool is currently implemented or correct.

### 3.2 Core product experience
- Bengali-first interface with English support.
- Responsive mobile, tablet, and desktop layouts.
- Clear input labels, units, validation, reset, and copy-result actions.
- Formula/assumption explanation and worked examples for each released calculator.
- Consistent light/dark themes and accessible keyboard/focus behavior.
- Basic calculator search or clearly organized tool categories.
- Clear disclaimer and privacy information.
- Reliable offline-safe behavior only for assets/calculations that have been tested.

### 3.3 Core regional accuracy
- Bangladesh and India as distinct regional contexts.
- Show the selected region and unit definitions clearly.
- Never assume that Katha, Bigha, or other regional units have a universal value.
- Every regional conversion factor must have a credible source, geographic scope, verification date, and test cases.
- Where a conversion factor is not verified, mark it unavailable rather than guessing.

### 3.4 Core quality gates
- Unit tests for formulas, boundaries, rounding, and invalid inputs.
- Regression tests proving UI changes do not alter calculation behavior.
- Mobile and desktop browser checks.
- Accessibility and performance checks.
- No calculator marked complete without recorded evidence.
- No public release until all Core release blockers are resolved.

## 4. Advanced — After Core stability

- Arbitrary-vertex polygon area calculator beyond the four-vertex Core version.
- Land partition and subdivision calculator.
- Additional perimeter workflows for rectangles and multi-sided plots.
- Plot price comparison and valuation summaries.
- Map-scale calculator.
- Local-only My Land Dashboard with records, ownership details, search, and totals.
- JSON backup/restore and CSV export.
- Printable calculation reports with inputs, formulas, assumptions, and disclaimers.
- 2D Plot Designer for drawing and dividing plot outlines.
- Interactive 3D plot preview with dimensions, area labels, rotation, zoom, and partition colors.
- Favorites, recent tools, and richer calculator search.
- Hindi localization after Bengali and English quality is established.
- PWA install experience, update messaging, and expanded offline support.
- Individual SEO landing pages with unique explanations, examples, FAQs, canonical URLs, and structured data.

3D and 2D drawings are visual aids only. They must never be presented as legal boundary verification or survey-grade measurements. 3D rendering must be lazy-loaded and have a low-resource mobile fallback.

## 5. Future — Research backlog

- Circular plot and trapezoid calculators.
- Multiple-plot aggregation and comparison.
- Advanced land sale and transaction-cost estimators.
- Registration-fee estimator, only when jurisdiction-specific official sources and update procedures are available.
- Advanced inheritance/share distribution workflows, subject to legal review and careful disclaimers.
- GPS distance and coordinate-based area tools.
- Advanced GIS/map integrations.
- Additional Indian state-specific unit profiles and other regional measurement systems.
- Urdu and other language support, including RTL where required.
- Optional encrypted cloud sync or user accounts, only after a privacy/security review.
- More advanced report templates and integrations.

Future items are ideas, not commitments. Legal, government-fee, GPS, and GIS features require separate feasibility, source, privacy, and accuracy reviews before being scheduled.

## 6. Design and brand direction

- Professional, calm Land-Tech visual identity.
- Deep navy / forest-green foundations with restrained gold accents; clean light theme.
- Bengali-friendly typography, consistent spacing, icons, and result cards.
- Homepage structure: navigation, clear hero and search, popular calculators, categories, regional unit guide, selected visualization preview, FAQ, and footer.
- Mobile-first navigation and touch-friendly controls.
- Motion should be subtle and must respect reduced-motion preferences.

## 7. Privacy, security, and user trust

- Keep personal land records on the device by default in the initial design.
- Explain what is stored locally and what is exported.
- Do not transmit private land or ownership information without explicit user consent.
- Validate imported files and handle malformed data safely.
- Do not claim official government affiliation, certification, or survey authority without documented authorization.
- Publish clear Privacy, About, Contact, and Disclaimer pages before a public launch.

## 8. SEO and discoverability

- Build indexable, useful pages for released calculators; do not rely on a single generic page for every tool.
- Unique titles, descriptions, canonical URLs, and helpful original content.
- Explain formulas, assumptions, limitations, and worked examples.
- Maintain sitemap and robots directives that match the actual deployed domain and live routes.
- Verify Search Console and indexing status with evidence.
- Prioritize usefulness and technical correctness over keyword stuffing or score chasing.

## 9. Technical principles

1. Audit the existing source before changing architecture.
2. Keep calculation logic separate from presentation.
3. Reuse existing code where appropriate; no duplicate engines or registries.
4. Preserve calculation behavior during design and performance work unless a formula correction is independently verified.
5. Version service-worker caches and test update behavior.
6. Lazy-load expensive visualization features.
7. Keep GitHub as the source of truth.
8. Keep deployment separate from documentation and development; no production deployment without explicit approval.

## 10. Release sequence

1. Repository and source audit; preserve all recoverable ZIP/source versions.
2. Document the current feature and code inventory.
3. Verify calculation formulas and regional conversion sources.
4. Establish the Core architecture and test baseline.
5. Complete Core UI and calculator QA.
6. Prepare release documentation, privacy/disclaimer pages, and SEO essentials.
7. Obtain explicit release approval and deploy through a GitHub-connected hosting workflow.
8. Start Advanced work only after Core release stability is demonstrated.

## 11. Status vocabulary

Use only these evidence-based statuses in project tracking:

- **PLANNED:** Accepted into a scope tier; not started.
- **IN PROGRESS:** Work has begun.
- **PASS:** Required implementation and QA evidence are available.
- **BLOCKED:** A dependency or unresolved issue prevents progress.
- **NOT VERIFIED:** Evidence is missing or insufficient.

A feature is not complete merely because a design, ZIP, or code draft exists.

## 12. Initial scope status — historical snapshot (2026-12-04)

| Area | Tier | Status |
|---|---|---|
| Product scope and tiering | Foundation | Draft documented on a working branch |
| Existing source/code inventory | Foundation | Not verified |
| Calculator formula audit | Core prerequisite | Not started |
| Regional conversion source register | Core prerequisite | Not started |
| Core calculator implementation | Core | Not verified |
| Professional responsive UI | Core | Not verified |
| 2D/3D visualization | Advanced | Planned |
| My Land Dashboard and reports | Advanced | Planned |
| GPS/GIS and legal/fee workflows | Future | Research backlog |
| Netlify production deployment | Release | Not authorized / not started |

---
This document defines the product direction. It does not claim that planned features already exist, pass QA, or are deployed.

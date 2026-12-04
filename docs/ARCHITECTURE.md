# Architecture — As-built Source Audit

**Audit date:** 2026-12-04  
**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Branch:** feat/core-calculator-rebuild  
**Audited head before documentation update:** f36aa70a8840f2914f9c0dc1ed0215815815162e  
**Status:** Initial source-tree, runtime-dependency, route and core-code inventory completed. Formula independence, privacy/security, performance and release audits remain open.

## Actual source structure

| Path | Role | Audit finding |
|---|---|---|
| `index.html` | Single-page document and semantic shell | One calculator page; no separate tool routes or page templates |
| `styles.css` | Responsive layout, theme and focus styles | CSS-only layout; light/dark theme; reduced-motion rule |
| `src/app.js` | UI, language strings, calculator metadata, DOM events | Five calculator definitions; Bengali/English toggle; dynamic form rendering |
| `src/calculations.js` | Pure calculation functions | Area conversion, rectangle, triangle, Heron/quadrilateral, ownership share and number formatting |
| `tests/calculations.test.js` | Calculation tests | Formula, invalid-input, conversion and geometry-boundary tests |
| `tests/browser.test.js` | Playwright browser regression | UI, forms, keyboard, validation, reduced motion and responsive viewport assertions |
| `package.json` | Project scripts and dependency manifest | No runtime dependencies; Playwright is a development dependency |
| `.github/workflows/core-tests.yml` | CI workflow | Chromium, Firefox and WebKit matrix on push to implementation branch and PRs targeting main |
| `README.md` | Developer setup and current product limitations | Node.js 20+, `npm test`, supported units and non-release status |
| `docs/*.md` | Scope, plan, state, inventory, architecture, QA, regional-source and progress records | Eight project-planning and evidence documents |

The recursive Git tree contained 19 entries at the audited head: 14 files and 5 directories; there are no application asset directories, route registry, framework configuration, service worker, sitemap, robots file, privacy/about/contact pages or server/API implementation.

## Actual architecture

1. **Presentation:** static HTML plus one ES module in `src/app.js`.
2. **Calculation:** pure functions in `src/calculations.js`; imported directly by the UI.
3. **Calculator metadata:** one in-file `tools` object in `src/app.js`; it defines five forms and their field metadata. No separate registry exists.
4. **Localization:** Bengali and English strings are held in the same app module. No external translation files or language routing.
5. **Styling:** one stylesheet with responsive breakpoints, light/dark CSS variables, visible focus styles and reduced-motion support.
6. **Testing:** Node's built-in test runner plus Playwright; CI runs the same `npm test` script in three browser engines.
7. **Persistence/network:** no application API, database, localStorage or fetch-based land-data transfer was found in the inspected application source. Google Fonts is loaded from fonts.googleapis.com / fonts.gstatic.com by the HTML document and therefore causes a third-party font request.
8. **Routing/SEO:** only the root document exists. No individual calculator URLs, canonical tag, sitemap, robots.txt or page-specific metadata were found.

## Current calculator set

- Area unit converter: m², ft², acre and hectare.
- Rectangle area: length × width.
- Triangle area: base × perpendicular height.
- Quadrilateral area: two Heron triangles split by the supplied diagonal; the intended interior-diagonal/vertex-order assumptions are documented in the UI.
- Ownership share: total area × numerator / denominator.

Regional Katha/Bigha/Decimal factors are intentionally not enabled. See `REGIONAL_UNIT_SOURCES.md`.

## Audit findings and limitations

- The calculator interface is a shared single-page application runtime, served through static bilingual homepage and calculator entry documents; it is now a small multi-page SEO site.
- Calculator form metadata and UI rendering are coupled in `src/app.js`; calculations remain separated in `src/calculations.js`.
- There is no runtime package dependency in `package.json`; Playwright is development-only.
- No local persistence or server transmission of land entries was found in the inspected app source. This is a source inspection finding, not a formal security certification.
- Google Fonts creates a third-party network request. Privacy information should disclose this or the font should later be self-hosted after a licensing/technical review.
- Standalone `about.html`, `contact.html`, `privacy.html` and `disclaimer.html` pages are implemented and linked from the site footer. The pages support Bengali and English content through the shared page-language script.
- Static calculator routes now exist for all five implemented tools in both Bengali (`calculators/*.html`) and English (`en/calculators/*.html`), for ten dedicated tool URLs. Each page has its own source-level title, meta description, formula/example/FAQ content and related-calculator links while reusing the shared `src/app.js` and calculation module.
- `robots.txt` permits crawler access. All 12 homepage/calculator entry pages include static `WebApplication` JSON-LD with language-specific metadata; all ten calculator routes also include visible responsive breadcrumb navigation. A sitemap, canonical URLs and hreflang alternates remain pending until the production hostname and final deployment paths are confirmed.
- Real-device testing, full WCAG/manual assistive-technology review, performance profiling, dependency/security review and complete release QA remain outstanding.

## Architecture decision

Keep the current zero-framework, static architecture for the Core release. Do not introduce a framework, router, database, regional-unit engine or duplicate calculator registry without an evidence-backed need and documented approval. Build trust/legal pages and technical SEO using the smallest maintainable static-page structure; keep all calculation formulas isolated and unchanged.

## Next audit sequence

1. Complete independent formula and geometry sufficiency review.
2. Complete privacy and third-party-request review; decide whether to self-host Google Fonts.
3. Review the ten bilingual calculator pages for formula/content accuracy, source-level metadata, internal links and static crawlability; visible breadcrumbs and WebApplication JSON-LD are implemented and automated tests pass.
4. Add correct canonical URLs, hreflang alternates and an absolute-URL sitemap only after the production hostname and final deployment paths are confirmed; `robots.txt` already permits crawling.
5. Add canonical/hreflang/sitemap only after hostname confirmation; continue performance, physical-device and manual accessibility checks.
6. No merge or production deployment without explicit user approval.

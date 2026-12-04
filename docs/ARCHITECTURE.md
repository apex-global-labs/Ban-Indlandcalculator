# Architecture Plan

**Status:** Proposed architecture; actual source architecture NOT VERIFIED.

## Target separation
1. **Presentation layer:** navigation, forms, results, responsive layout, themes, language selection.
2. **Calculation layer:** pure calculation functions with no DOM or presentation dependencies.
3. **Regional data layer:** sourced conversion factors and region profiles with source, scope, and verification date.
4. **Validation layer:** input parsing, range checks, geometry checks, and clear error results.
5. **Persistence layer:** local device storage for user-created records, with export/import validation.
6. **Visualization layer:** optional 2D/3D drawing that consumes validated calculation outputs but never becomes the authority for legal boundaries.
7. **SEO/content layer:** indexable calculator pages, explanations, examples, metadata, sitemap and structured data.
8. **Test layer:** unit, integration, browser, accessibility, performance, and offline/update tests.

## Constraints
- This is a target model, not a claim about current files.
- First inspect and map the existing source; adapt it rather than creating duplicate engines.
- Keep formulas independent from UI changes.
- Regional factors must be data-driven and sourced; no universal assumptions for Katha/Bigha.
- Keep personal land data local by default.
- Lazy-load 3D; provide a lightweight fallback.
- Service worker caching must support safe updates and avoid stale SEO/configuration responses.
- No framework or dependency is selected until the source audit demonstrates a need.

## Proposed repository structure
```
/
  index.html
  assets/
  css/
  js/
    core/
    calculators/
    regional/
    ui/
    storage/
    visualization/
  content/
  docs/
  tests/
  README.md
  robots.txt
  sitemap.xml
```

The final structure may differ if the recovered source already has a sound architecture. Any structural change requires an audit note and migration plan.

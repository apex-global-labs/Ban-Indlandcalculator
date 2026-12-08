# P4.6 — Existing 3D Feature Expansion

**Status:** First interaction/accessibility enhancement implemented in integrated Draft PR #96; exact-head regression is pending.
**Date:** 2026-12-08
**Reuse rule:** Extend `src/plot-3d.js` only. No new 3D dependency, renderer, geometry engine or registry.

## Existing 3D baseline

- Existing preview is lazy-loaded from the current polygon designer.
- It renders an SVG extrusion from the validated 2D polygon.
- Existing controls provide rotation, zoom, extrusion depth, partition-color toggle and reset.
- Partition colors are intentionally shown only for convex polygons.
- The visualization uses supplied X/Y coordinates and the calculator's displayed area; it is not a survey-grade 3D model.

## Implemented enhancement

- The preview stage is keyboard focusable and exposed as a labelled group.
- Arrow keys rotate and zoom; plus/minus changes extrusion depth; Home restores the default view.
- Keyboard changes update the same existing range controls, keeping mouse/touch and keyboard state synchronized.
- The SVG now displays the X/Y coordinate span in metres.
- A visible focus indicator was added for keyboard navigation.
- Keyboard instructions are localized for Bengali, English and Hindi.
- Playwright coverage asserts keyboard rotation, Home reset, accessible instructions and visible dimension annotation.

## Guardrails and remaining QA

- Geometry remains an illustrative extrusion of the existing 2D polygon; no new geometry calculations are introduced.
- Dimension labels report coordinate spans only, not boundary lengths, elevation, slope or survey measurements.
- Screen-reader users still need the 2D coordinate/area report as the primary data alternative.
- [ ] Exact-head Chromium, Firefox and WebKit tests pass.
- [ ] Mobile viewport and touch-control checks pass.
- [ ] Accessibility review verifies focus, labels and a usable non-3D alternative.
- [ ] Lighthouse/performance comparison shows no material regression.

# 2D Plot Designer — scoped implementation plan

**Status (2026-12-05):** MVP candidate implemented in open Draft PR #9; not merged or deployed. Exact-head automated CI passed all three browsers (Run #47495024271). Manual touch-device and NVDA/VoiceOver review remain release blockers.  
**Architecture constraint:** Extend the existing static app and reuse `src/calculations.js` `polygonArea()`; do not add a second geometry engine, framework, route registry, backend, or persistence layer.

## Product intent

Provide a simple 2D visual editor so a user can sketch a plot boundary, adjust its vertices, and inspect its approximate dimensions and area. It is a planning aid, not a cadastral survey, GPS measurement, legal boundary record, or proof of ownership.

## MVP scope

1. Open the designer from the existing Polygon Area tool; avoid a new standalone route until the shared-page UX is validated.
2. Draw an editable polygon with 3–12 ordered vertices in a responsive SVG drawing surface.
3. Add/remove vertices within the same 3 and 12 limits as the existing Polygon calculator.
4. Drag a vertex to adjust its position; provide keyboard-accessible numeric X/Y fields as the equivalent non-pointer interaction.
5. Keep SVG geometry and numeric coordinate inputs synchronized in both directions.
6. Reuse `polygonArea()` for area validation/calculation. Reject non-finite coordinates, duplicate consecutive vertices, zero-area shapes and self-intersections using the existing validation contract.
7. Show a clear scale/grid and coordinate axes; label coordinates in metres only when the user explicitly treats entered values as metres. The drawing surface is a coordinate plane, not a geographic map.
8. Provide Reset and a clear “approximate planning only” notice. No autosave or cloud transmission.

## Interaction and accessibility

- Pointer dragging must work with touch and mouse, with a sufficiently large hit target.
- Every vertex must remain editable without a pointer using labelled numeric controls.
- Provide visible focus, keyboard focus order, accessible names for vertex controls, and live status/error announcements.
- Do not rely on colour alone to distinguish vertices, edges, selected state or invalid geometry.
- Respect reduced-motion preferences; no required animation.
- At 320 CSS px and larger, avoid horizontal page overflow; drawing surface may scale within its container.

## Technical approach

- Reuse the current shared `src/app.js` tool renderer and existing polygon calculation module.
- Use inline SVG for the plot surface; keep rendering and pointer-to-coordinate conversion isolated in a small UI helper within the existing app source unless an independently reusable module is justified by tests.
- In the current PR #9 MVP, existing ordered X/Y form fields are the canonical editable values; the SVG vertex snapshot is derived for rendering. Every edit/drag writes back to the form fields before refresh. Avoid a second geometry/calculation engine.
- Convert pointer coordinates through the SVG viewBox transform, not raw screen pixels. Keep aspect ratio stable and document the displayed grid scale.
- Do not add localStorage, IndexedDB, APIs, geolocation, map tiles, or user account features in this MVP.
- Avoid mutating the shared calculation engine unless a demonstrated calculation defect requires it; the editor should adapt its input to the established `polygonArea()` API.

## Acceptance gates

- [ ] Draw a valid triangle, quadrilateral, concave polygon and 12-vertex polygon.
- [ ] Add/remove vertices at boundaries; preserve all remaining coordinate values and vertex order.
- [ ] Dragging a point updates numeric fields and area; editing numeric fields updates the SVG.
- [ ] Self-intersecting, duplicate-edge, zero-area and non-finite input is rejected with understandable feedback.
- [ ] Area matches independent known-answer fixtures and existing `polygonArea()` output.
- [ ] Pointer and keyboard-only workflows both pass.
- [ ] Responsive viewport tests pass at 320, 360, 390, 768 and 1440 CSS px.
- [ ] Chromium, Firefox and WebKit run `npm test` and `npm run build` successfully.
- [ ] Reduced-motion and focused accessibility assertions pass.
- [ ] No network requests, persistence, or formula-engine duplication are introduced.
- [ ] Documentation and weighted progress are updated only after implementation and gates pass.

## Explicitly out of scope

- GPS/GIS, satellite imagery, cadastral overlays, georeferencing or coordinate-system conversion.
- Legal boundary determination, survey certification, parcel ownership or land-record validation.
- 3D rendering, collaboration, cloud sync, export/reporting, undo/redo history and arbitrary vertex counts above 12.
- Automatic inference of real-world metres from screen dimensions.

## Delivery sequence

1. Implement canonical vertex state and SVG rendering with fixed known coordinate fixtures.
2. Add pointer drag and synchronized numeric editor.
3. Add validation and add/remove controls.
4. Add keyboard/touch/accessibility and responsive regression coverage.
5. Run exact-head cross-browser CI/build; review screenshots and edge cases.
6. Merge only after gates pass; then verify Pages deployment and live routes separately.


## PR #9 implementation and verification checkpoint — 2026-12-05

- Pull request: https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/9 (open, Draft; no production release).
- Latest recorded branch head: `729a22d9ec6982877ab913ee86b84222227cd711`; exact-head cross-browser CI Run [#47495024271](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47495024271) passed.
- Implemented candidate scope includes the responsive SVG grid and polygon preview, vertex labels, drag-to-edit with coordinates written back to existing form fields, keyboard editing, Bengali/English guidance, accessible vertex controls/status, add/remove/reset behavior and stale-result invalidation.
- Automated screenshot review covered 320, 360, 390, 768 and 1440 CSS-pixel viewports, plus concave and 12-vertex fixtures. These are browser screenshots, not physical-device or touch-hardware validation.
- Still blocked from merge: physical touch-device validation and manual screen-reader/assistive-technology review (NVDA or VoiceOver). Do not claim complete WCAG conformance from automated checks.
- The feature remains a candidate and earns no shipped Core Release credit until blockers pass, the PR is merged, and deployment/live smoke are independently verified.


## Current-main implementation and exact-head verification — 2026-12-05

- PR #20: https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/20 carries the candidate onto current main so the current Core CI workflow validates the complete implementation.
- Exact head: `ab49b226354750baa15b875e9c9190798169e41b`; [CI Run #47505045104](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47505045104) passed Chromium, Firefox and WebKit. Each ran 63/63 tests and `npm run build` successfully.
- The 320px touch-target regression required a 34-unit SVG hit radius to meet the 24 CSS-pixel target-size assertion. Keyboard focus restoration now explicitly targets the visible `.plot-vertex`, never the decorative hit target.
- Browser touch emulation verifies touch-typed pointer handling and coordinate updates. It is not physical-device testing. Manual NVDA/VoiceOver review and real touch-device testing remain mandatory before merge.
- No WCAG conformance or production release is claimed. Keep PR #20 Draft until manual gates are closed.

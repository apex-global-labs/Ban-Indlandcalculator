# 2D Plot Designer — scoped implementation plan

**Status:** Design/audit baseline only; no production UI or feature-completion credit yet.  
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
- Use one canonical in-memory ordered vertex array for editor state. Numeric inputs and SVG are views of that state; avoid independent divergent copies.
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

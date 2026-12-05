# 2D Plot Designer — scoped implementation plan

**Status:** MVP implementation candidate in PR #9 (open, Draft). Exact-head automated CI passes all three browsers; merge/release acceptance remains pending.  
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
- The existing ordered X/Y form fields are the canonical editable values in this MVP; `polygonEditorVertices` is a derived in-memory snapshot used to render the SVG. Every edit/drag writes back to the form fields before refreshing the snapshot. Avoid a second geometry/calculation engine.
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


## MVP implementation checkpoint — 2026-12-05

- PR #9: https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/9 (open, Draft; not merged or deployed).
- Branch head: `10b345c402ed33b2f5d0dcdada12961a3374fa88`.
- Implemented in the existing Polygon page: responsive SVG grid/polygon/vertex preview; Bengali/English instructions and planning-only disclaimer; pointer drag writes coordinates to existing X/Y fields; keyboard arrows move focused vertices (Shift + Arrow = 10 coordinate units); numeric edits redraw the SVG; invalid shapes receive explicit status/style; edits and drags invalidate stale results and Copy.
- Existing `polygonArea()` remains the sole geometry validation/calculation engine. No new route, framework, persistence, GIS or geometry engine.
- Automated acceptance evidence: [Run #573](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47481877839), exact head above; Chromium, Firefox and WebKit each passed `npm test` and `npm run build`. Coverage includes pointer drag, keyboard movement/focus, zero-area invalid-state recovery, stale-result invalidation and responsive widths 320/360/390/768/1440.
- Still open before merge/release: explicit visual-preview fixtures for concave/12-vertex shapes; touch-device/manual physical QA; focused screen-reader/reduced-motion review; visual screenshot review; confirm no unexpected network/persistence changes in final diff. Existing calculation tests for polygon edge cases do not replace these editor-specific checks.
- Do not mark the MVP complete or award weighted progress until the remaining acceptance items are resolved, PR is merged, post-merge CI and Pages deployment pass. Public HTTP smoke verification remains a separate release gate.


## Editor geometry fixtures and exact-head CI — 2026-12-05
- Added browser-level visual-editor fixtures for a valid concave five-vertex polygon and a valid 12-vertex polygon; tests assert vertex rendering, valid SVG shape state and the 12-vertex Add limit.
- Exact head: `7708e41c157070a06c95e41fc10fc79f5fbe6d24`.
- [Run #576](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47489270764) passed Chromium, Firefox and WebKit; each browser completed `npm test` and `npm run build`.
- Remaining before merge: manual physical touch-device QA, focused screen-reader/accessibility review, visual screenshot review and final diff review. Automated Pointer Events coverage is not a substitute for physical-device testing.
- PR #9 remains Draft, unmerged and undeployed; weighted progress remains unchanged until all acceptance/release gates are met.


## Accessible keyboard-label regression — 2026-12-05
- Added browser assertions that Arrow-key and Shift+Arrow vertex edits update the focused SVG handle's accessible name with its current X/Y coordinates, preserve focus, and retain a ready preview status.
- Exact head: `e581aec1850ce99f0ad482b33b1f6736d87207e8`.
- [Run #580](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47490046035): Chromium, Firefox and WebKit all passed `npm test` and `npm run build`.
- This is automated DOM/browser accessibility regression coverage only; it does not replace physical touch, screen-reader/manual assistive-technology, reduced-motion user review or visual screenshot QA. PR #9 remains Draft and unmerged.

## Vertex add/remove/reset preview regression — 2026-12-05
- Final source review found that adding/removing vertices restored prior coordinate values after a render but did not redraw the SVG from those restored values; Reset also left the previous polygon preview visible.
- Fixed both paths to rebuild the editor snapshot and redraw the preview after restoring/resetting inputs.
- Added browser assertions for add/remove preview refresh, valid remaining shape/status, and clearing the SVG vertex preview/status on Reset.
- Exact tested code head: `39681ee6e3c16a0494abb8dbfad084a3875db163`; [Run #583](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47490655040) passed Chromium, Firefox and WebKit `npm test` + `npm run build`.
- Manual physical touch, screen-reader/assistive-technology and visual screenshot review remain outstanding; automated tests do not replace these checks. PR #9 remains Draft/unmerged and is not deployed.


## Pointer-listener lifecycle and screenshot evidence — 2026-12-05
- Source review found that every Polygon tool render registered another document-level `pointerdown` handler, retaining closures over detached SVG nodes.
- Changed the handler to register once and resolve the active `#plot-canvas` at event time. Added an instrumented browser regression asserting exactly one document-level registration after repeated Polygon renders.
- Exact tested code head: `a207145f3c28c69238eb81ccaa18bc39f22dd876`; [Run #586](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47491510788) passed Chromium, Firefox and WebKit `npm test` + `npm run build`.
- Added Playwright screenshots for concave five-vertex and valid 12-vertex editor states, with CI artifact upload per browser. [Run #587](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47491578857), exact head `f86144c98813c0518943dfc061b305c3087fd5d7`, passed all three browser tests/builds and published three browser-specific screenshot artifacts.
- Screenshot artifacts enable review but do not mean the screenshots were manually approved. Physical touch-device and manual screen-reader/assistive-technology QA remain outstanding; PR #9 remains Draft/unmerged/undeployed.


## Dynamic vertex label localization and screenshot visual review — 2026-12-05
- Cross-browser screenshot inspection exposed that dynamically added vertices 5–12 displayed raw labels such as `x5`/`y5`, unlike the first four coordinate fields.
- Updated the shared Polygon form renderer to generate complete coordinate labels for every vertex, with Bengali numerals/text in Bengali and English labels in English.
- Added browser assertions for the fifth vertex's X/Y labels in both Bengali and English locales.
- Exact tested code head: `5f66a5fbc947af40a5021cf037ea95a8901b02fd`; [Run #589](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47491961362) passed Chromium, Firefox and WebKit tests/builds and uploaded screenshots for all three browsers.
- Reviewed the new 12-vertex Firefox screenshot: all coordinate labels now display fully and consistently. This visual review covers the captured desktop screenshot only; it is not physical touch or screen-reader QA. PR #9 remains Draft/unmerged/undeployed pending those manual gates.


## Responsive screenshot coverage — 2026-12-05
- Extended Playwright screenshot capture to the full agreed viewport matrix: 320, 360, 390, 768 and 1440 CSS px, in addition to concave and 12-vertex full-page screenshots.
- Screenshots are uploaded per Chromium, Firefox and WebKit run to support focused visual review. They are review evidence only, not physical-device or touch QA.
- Exact code head with this addition: `d95a07e67bd7609b0adf33a44dd8dce22807355e`; cross-browser validation is pending on this exact head.


## Responsive screenshot matrix CI and mobile visual review — 2026-12-05
- Exact PR validation [Run #592](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47492202002), event head `c07063c3ec2de83e83aa5b2b7add262750365f41` (includes screenshot test code head `d95a07e67bd7609b0adf33a44dd8dce22807355e`), passed Chromium, Firefox and WebKit `npm test`, `npm run build` and screenshot artifact upload.
- Each browser artifact includes full-page screenshots at 320, 360, 390, 768 and 1440 CSS px, plus concave and 12-vertex states.
- Reviewed the Firefox 320px screenshot: form controls stack vertically, plot preview remains visible, and no horizontal page overflow is apparent. Reviewed desktop 12-vertex screenshot; labels are complete and consistent.
- This is browser screenshot review, not physical-device/touch verification or manual screen-reader review. PR #9 remains Draft/unmerged/undeployed pending those manual gates.


## Responsive screenshot exact-head verification — 2026-12-05
- Documentation and screenshot matrix are reconciled on branch head `b3f1eb7acfdfc74700467de57522a336333dd06e`.
- [Run #593](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47492368773) completed successfully for Chromium, Firefox and WebKit. Every browser passed `npm test`, `npm run build` and screenshot artifact upload.
- Per-browser artifacts contain the 320/360/390/768/1440 CSS-pixel screenshots plus concave and 12-vertex states. The updated Firefox 320px capture was reviewed; no horizontal page overflow is visible, the form stacks vertically and the plot preview remains visible.
- Screenshot QA is not physical-device/touch or manual screen-reader QA. PR #9 remains Draft/unmerged/undeployed until those manual gates are resolved.


## Mobile touch-pointer regression expansion — 2026-12-05
- Added a transparent, non-focusable 28-unit SVG hit target behind each visible vertex handle. The pointer handler recognizes both the visible handle and expanded target; keyboard semantics remain on the visible handle only.
- Added `tests/plot-designer-touch-emulation.test.js` using a 320×844 mobile viewport, `isMobile`, `hasTouch`, a touch-typed PointerEvent sequence and a contact point outside the visible handle but inside the expanded hit target. It asserts canonical X/Y inputs update, stale Copy is disabled and the target meets the 24 CSS-pixel minimum at the narrowest supported viewport.
- This is browser touch emulation only. It does not replace physical-device testing, real OS gesture behavior, screen-reader review or manual accessibility acceptance. Exact-head CI is pending; PR #9 remains Draft until the separate manual gates are resolved.

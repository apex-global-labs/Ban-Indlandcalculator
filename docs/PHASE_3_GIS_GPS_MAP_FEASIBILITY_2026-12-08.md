# Phase 3 — Google Maps, GPS, GIS & Location-Based Land Tools
**Feasibility and implementation plan — 2026-12-08**

- Repository: `apex-global-labs/Ban-Indlandcalculator`
- Baseline: `main` at the Phase 3 planning branch creation (see Git history)
- Scope: restore the location/GIS future scope without enabling a paid map provider or collecting location data.
- Release rule: this document is a draft plan. No production code, map SDK, API key, billing account, GPS permission prompt, data upload, merge or deployment is authorized by this feasibility phase.

## Executive decision

**Phase 3 is not implemented or complete yet.** The safe, low-cost path is to separate geospatial calculations from map rendering and keep both optional.

1. Build a provider-neutral coordinate/GIS core first. It must work without a map, GPS permission, network access or an API key.
2. Reuse the existing polygon validation/partition engine only after converting geographic coordinates into a suitable local metric coordinate space. Do not feed latitude/longitude degrees directly into the existing planar metre-based polygon calculator.
3. Add optional, user-initiated device location as a one-shot capture. Do not use continuous/background tracking.
4. Select a map provider only after a separate cost, terms, privacy and operational review. Google Maps Platform is **not approved** by this document.
5. Keep the feature labelled as approximate planning/visualization, never as a cadastral boundary, ownership proof or survey-grade measurement.

## Existing architecture audit

The current app is a static, client-side site with no app backend/API in the reviewed source. It already has:
- `src/calculations.js`: numeric validation, polygon area/perimeter and polygon splitting routines; current polygon inputs are local planar X/Y measurements in metres.
- `src/app.js`: existing 2D SVG Plot Designer, keyboard vertex editing and partition UI.
- Existing Playwright/Node tests and a build pipeline; package dependencies are intentionally minimal (Playwright is a development dependency).
- Optional Local Workspace backed by browser IndexedDB; privacy text currently describes no location permission, GPS capture or map provider.

**Reuse rule:** no second polygon/partition engine and no parallel plot registry. Introduce a small coordinate adapter/service only if it can feed validated metric vertices into the existing geometry functions without changing their established contracts.

## A. Interactive map provider feasibility

### Google Maps Platform

Current official pricing is pay-as-you-go and SKU-based. The global pricing page currently lists Dynamic Maps with a 10,000 monthly free usage cap and then $7.00 per 1,000 events in the first paid tier; other SKUs (tiles, geocoding, places, etc.) have separate caps and prices. Maps JavaScript API requires billing to be enabled and an API key or OAuth token. Prices and free caps can change, and India-specific pricing may differ. Therefore a free cap is not a guarantee of zero cost.

The JavaScript API supports roadmap, satellite, hybrid and terrain map types. Satellite imagery is useful for visual context but is not proof of legal parcel boundaries, survey accuracy, date/currentness or ownership.

Terms are a material architecture constraint: Google Maps content must be displayed according to the applicable Google map/content rules; some coordinate caching exceptions are service-specific and time-limited. Do not assume map imagery, geocoding output or derived content can be freely stored, exported or combined with a non-Google basemap. Obtain a current terms review before implementation.

**Decision:** feasibility PASS; implementation decision HOLD. No Google API key, billing activation or SDK added.

### Lower-cost/provider-neutral alternative

MapLibre GL JS is an open-source, BSD-3-Clause licensed browser map renderer. It does not provide map data/tiles by itself: a separately licensed and reliable tile/style provider is still required. OpenStreetMap data is reusable under its attribution requirements, but the OpenStreetMap Foundation's public standard tile service is best-effort, capacity-limited and prohibits bulk prefetch/offline tile downloads. It must not be treated as a free unlimited production tile CDN.

**Recommended shortlist for a later provider decision:**
- MapLibre GL JS + a contracted/approved hosted vector-tile provider with published pricing, usage limits, attribution and privacy terms.
- Google Maps JavaScript API only if satellite/hybrid value justifies billing and the legal/terms review passes.
- A static/provider-neutral map-free coordinate workflow remains available as the baseline fallback.

Do not use OSM public raster tiles for offline map packs, bulk tile downloads, prefetching or an assumed high-volume commercial deployment.

## B. GPS capture and uncertainty

The browser Geolocation API is available only in secure contexts (HTTPS) and requires user permission. A location request must follow a clear user action and explain what is collected and why.

**Proposed v1 behavior:**
- One-shot `getCurrentPosition()` only after the user presses “Use my location”.
- No `watchPosition()`, background tracking, automatic startup request or repeated polling.
- Show latitude, longitude, capture timestamp and browser-reported horizontal accuracy (metres); show an explicit failure/permission-denied state.
- Let the user reject the fix, manually edit coordinates, or clear it.
- Keep raw location in page memory only by default; never upload it. Persist only after a separate explicit Save action in Local Workspace, with a clear delete/export path and updated privacy notice.
- Accuracy is uncertainty metadata, not a guarantee that the parcel corner is within that radius. Device location can be poor near buildings, trees, indoors or under weak satellite conditions.

The browser's reported accuracy is a 68% confidence radius according to the Geolocation Coordinates API specification. It must be displayed as device-reported accuracy, not converted into a legal tolerance or survey guarantee.

## C. Coordinate and GIS design

### Canonical coordinate contract

- Use GeoJSON RFC 7946 for initial interchange.
- GeoJSON positions are WGS 84 longitude, latitude in decimal degrees (longitude first); do not silently reverse axes.
- Validate finite numbers and ranges: longitude [-180, 180], latitude [-90, 90].
- Reject malformed, empty, duplicate-consecutive, too-short, self-intersecting or otherwise unsupported rings before calculation.
- Record source, coordinate order, CRS identifier, capture method, timestamp, accuracy metadata and whether coordinates were user-entered or device-captured.
- RFC 7946 GeoJSON does not support arbitrary CRS declarations in the legacy `crs` member. Non-WGS84 datasets must be explicitly identified outside the geometry and transformed with a vetted CRS library/data set; never guess a CRS from coordinate magnitudes.

### Area and perimeter calculations

The existing shoelace engine assumes planar metric X/Y coordinates. Geographic degrees are angular values and cannot be treated as metres.

For v1, accept only:
1. WGS84 GeoJSON coordinates transformed to a suitable local projected CRS selected/validated for the dataset's area of use; or
2. a separately validated ellipsoidal/geodesic polygon-area method.

Do not implement a simplistic fixed metres-per-degree conversion as the general solution. Do not silently choose UTM zone or datum transformation. If CRS is unknown, unsupported, outside the selected CRS area of use, or required transformation grids are unavailable, block area calculation and offer manual local-metre coordinate entry instead.

### Initial format scope

- Phase 3.1: GeoJSON Polygon/MultiPolygon import/export, bounded file size and vertex count, strict schema/range validation, safe text rendering, and malformed-file rejection.
- Later review: KML/GPX and other GIS formats only after licensing, parser security, CRS and test-fixture review.
- No shapefile support in first release: it is a multi-file format with projection sidecars and encoding concerns; scope separately.

### Multiple plot handling

Represent each plot as a separate Feature with a stable local ID and properties. Validate each feature independently; support a visible selected plot and optional overlays. Never merge parcel geometry or infer shared legal boundaries automatically. Preserve the source coordinates and metadata when exporting.

## D. Map-based Plot Designer UX

The map is an optional visual aid. Keep the existing SVG/manual designer available as a fully functional fallback.

Proposed interactions:
- Choose map view (road/satellite) only when a provider supports it and its licence permits.
- Add/edit/delete numbered vertices with mouse, touch and keyboard controls.
- Show a preview boundary and the calculated area/perimeter only when CRS and geometry validation pass.
- Offer a coordinate table for exact manual entry; map placement is approximate and must not overwrite precise manual values without confirmation.
- Provide undo/redo, clear-all confirmation, accessible non-map equivalent, and visible CRS/source/accuracy labels.
- For partitioning, reuse the existing polygon split function after coordinate transformation; validate that child polygons are valid and their areas reconcile with the parent within a documented numerical tolerance.

## Safety, privacy, accuracy and security gates

These are mandatory before any GPS/map feature can ship:

1. **Privacy impact assessment (PIA):** data inventory, purpose limitation, consent, data flow, storage/retention, deletion/export, third-party tile/API requests, hosting logs, international transfer and jurisdictional obligations (Bangladesh, India and other target users).
2. **Security review:** API key restrictions and quotas if applicable; no secrets in public client bundles; malicious GeoJSON/KML handling; file size/vertex limits; parser fuzzing; XSS-safe rendering; dependency audit; no arbitrary URL fetching from imported files; no background network uploads.
3. **Coordinate validation:** axis-order tests, CRS allowlist/area-of-use tests, known control points, transformation accuracy, invalid geometry, antimeridian and polar edge cases, numerical stability, and independent geospatial review.
4. **Consent UX:** explicit one-shot permission action; no request on page load; clear denial/revocation and manual fallback.
5. **Independent domain review:** qualified GIS/geodesy/survey reviewer signs off on CRS handling, measurement method, uncertainty labels and known-answer fixtures.
6. **Legal/terms review:** current map/tile provider terms, attribution, caching, export and privacy requirements reviewed before provider activation.
7. **Release QA:** desktop and real Android/iPhone touch testing; keyboard and screen-reader testing; offline behavior must not imply offline basemap availability; no location or map tile request until user action.

Every result must show:
- Calculation method and units.
- CRS/datum and coordinate order.
- Coordinate source (manual, imported or device location).
- Device-reported accuracy and capture time when GPS was used.
- Map/tile data provider and attribution when a basemap is shown.
- A prominent statement: “Approximate planning aid only. Not a cadastral boundary, ownership verification or survey-grade measurement. Confirm with official land records and a licensed surveyor.”

## Proposed phased delivery and acceptance

| Stage | Scope | Acceptance evidence | Status |
|---|---|---|---|
| 3.0 | Provider/GPS/GIS feasibility, architecture and safety requirements | This review and cited standards/pricing/terms | DOCUMENTED |
| 3.1 | Coordinate core + GeoJSON import/export without map or GPS | CRS/axis/range/geometry tests, known fixtures, malformed import tests | NOT STARTED |
| 3.2 | Optional one-shot GPS capture | Consent UX, permission-denied path, accuracy/timestamp display, no-network/no-persistence tests | NOT STARTED |
| 3.3 | Provider-neutral map adapter and map UX prototype | Provider chosen after cost/terms/PIA; attribution and budget/quota tests | BLOCKED ON PROVIDER DECISION |
| 3.4 | Map-based vertex editing and partition preview | Existing engine reuse, geometry reconciliation, accessibility and device QA | NOT STARTED |
| 3.5 | GIS export/overlays and independent review | PIA, security, CRS/geodesy sign-off and complete release evidence | NOT STARTED |

## Source register

1. Google Maps Platform global pricing list: https://developers.google.com/maps/billing-and-pricing/pricing
2. Maps JavaScript API usage and billing (billing account and key requirements): https://developers.google.com/maps/documentation/javascript/usage-and-billing
3. Maps JavaScript API map types (roadmap, satellite, hybrid, terrain): https://developers.google.com/maps/documentation/javascript/maptypes
4. Google Maps Platform service-specific terms (review current terms before using/caching/exporting content): https://cloud.google.com/archive/maps-platform/terms/maps-service-terms-20261015
5. Google Maps policies and attribution/caching guidance: https://developers.google.com/maps/documentation/mapmanagement/policies
6. MDN Geolocation API (HTTPS, permission and API behavior): https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API
7. MDN GeolocationCoordinates accuracy (68% confidence radius): https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates/accuracy
8. IETF RFC 7946 GeoJSON (WGS 84 longitude/latitude): https://www.rfc-editor.org/rfc/rfc7946
9. OpenStreetMap Foundation tile usage policy: https://operations.osmfoundation.org/policies/tiles/
10. MapLibre GL JS repository and BSD-3-Clause license: https://github.com/maplibre/maplibre-gl-js
11. PROJ FAQ (coordinate transformations and CRS support): https://proj.org/en/stable/faq.html

## Phase 3.0 disposition

**Feasibility/documentation stage: COMPLETE.**
**Phase 3 overall: NOT COMPLETE.** No GPS/GIS/map feature has been implemented or released. Google Maps is not approved. All later stages remain gated by their evidence, provider choice, PIA, security review and independent geospatial review.

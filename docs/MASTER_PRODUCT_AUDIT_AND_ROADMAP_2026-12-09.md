# Ban-Ind Land Calculator Pro — Consolidated Product Audit & Roadmap

**Updated:** 2026-12-09  
**Repository:** https://github.com/apex-global-labs/Ban-Indlandcalculator  
**Production:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**GIS release commit:** `80d2916bd9bc6c48ab08624c952ba5ab5aa17442` (PR #103 merged; post-merge release verification in progress)  
**Scope:** 13 calculators; Bengali, English and Hindi localized content; Bangladesh and Assam land-unit profiles.  
**Cost policy:** Zero-cost-first. No paid map provider, API, server, account service, cloud-sync provider, paid backlink or recurring service is approved by this document.

## 1. Executive status

This document consolidates the Phase 2 accuracy/trust audit, Phase 3 GIS/GPS feasibility and Phase 4 data-portability roadmap. It replaces those separate draft planning documents as the single working reference; it does not retroactively turn pending acceptance gates into completed work.

| Workstream | Current disposition | Evidence boundary |
|---|---|---|
| Phase 2 — calculator accuracy, trust and UX | Product implementation and current-main automated coverage are recorded as complete for the audited scope | Historical automated runs refer to their exact historical commit; do not treat them as tests of later commits. User-confirmed device checks remain labelled as such. |
| Phase 2 — accessibility/security/privacy acceptance | Partially complete; external acceptance gates remain explicit | Source review is not a screen-reader session or penetration test. Do not claim legal/privacy certification. |
| Phase 3 — GIS/GPS/GeoJSON | PR #103 merged to main; post-merge browser/release verification and GitHub Pages deployment are in progress | Exact-head PR checks passed: Chromium, Firefox, WebKit, dependency audit and Lighthouse comparison. Live release is not marked complete until post-merge checks and production smoke verification finish. |
| Phase 4 — portability and advanced local workflows | User-confirmed phase completion; implementation uses local-first workflows | User confirmation of manual/independent reviews is not an independently retrieved report. |
| Optional cloud sync | Not approved / not implemented | Requires a separate architecture, privacy, security, operating-cost and explicit approval decision. |

## 2. Phase 2 — accuracy, product trust and acceptance

### Audited product scope
- 13 land calculators with calculation, validation and localized user flows.
- Numerical safeguards and known-answer/invariant test coverage in the calculation layer.
- Bengali and English calculator routes, plus Hindi calculator content and localized SEO/formula/example/FAQ checks.
- Local Workspace, saved land records, subdivision, reports/exports, 2D/3D plot tools and PWA behavior.
- Browser-local storage is opt-in; the public calculator does not require an account or application server.

### Trust and accuracy guardrails
- Land-unit conventions are regional. Do not present one regional conversion chain as universal.
- Bangladesh and Assam profiles must remain clearly labelled. Assam local practice may vary; the app's supported convention is not a substitute for local land records.
- Distinguish mathematical precision from survey accuracy. Displayed decimal places do not prove measurement accuracy.
- User-entered coordinates, plot dimensions and ownership data are not independently verified.
- Outputs are planning aids, not deeds, title evidence, legal boundaries or survey certificates.

### Acceptance gates that must not be overstated
- Android/iPhone manual checks were user-confirmed; exact device/OS/browser combinations were not captured in the earlier audit.
- Actual TalkBack/VoiceOver or equivalent screen-reader acceptance requires a recorded hands-on session.
- Static source review is not a penetration test or independent security certification.
- Legal/privacy compliance review must be performed by a qualified reviewer; no legal certification is claimed.
- Dependency and GitHub Actions permission/action-pinning checks must be tied to the exact release commit.

## 3. Phase 3 — GIS, GeoJSON and one-shot GPS

### Provider-free implementation
PR #103 delivers:
- WGS84 longitude/latitude validation and a local azimuthal-equidistant approximation for small plots (20 km limit).
- GeoJSON Polygon/MultiPolygon import/export with strict rejection of unsupported CRS, polygon holes and 3D altitude coordinates.
- Manual coordinate entry, local SVG boundary preview and approximate area/perimeter output.
- Explicit-button, one-shot browser location capture; location is not continuously watched, uploaded or stored by the app.
- Bengali and Hindi privacy disclosures and PWA caching for GIS modules.

### Non-negotiable limitations
- No online basemap, Google Maps SDK, external tile service, API key, billing or paid provider is included.
- The local SVG is a plot-boundary preview, not a geographic map.
- The local projection is an approximation for small areas and is not geodesic cadastral measurement or survey-grade output.
- Browser location accuracy depends on the device and permission; it is not survey-grade.
- User must review coordinate order (longitude, latitude), CRS (WGS84 / EPSG:4326), polygon closure and boundary order.
- The merged release passed exact-head PR CI/security/browser/Lighthouse checks. Post-merge browser/release verification and live GitHub Pages smoke checks are separate release gates and must be recorded when completed.

## 4. Phase 4 — data portability and advanced workflows

### Supported local-first direction
- Keep browser-local IndexedDB as the default workspace.
- Use explicit JSON backup/restore, CSV export and encrypted backup/file transfer where supported.
- Validate imports before applying them; preserve compatibility and avoid partial or destructive restore behavior.
- Keep lifecycle and deletion actions explicit and user-controlled.
- Reuse the existing polygon/subdivision/report/3D components rather than introducing duplicate engines.
- Reports should disclose coordinate basis, method, data provenance and uncertainty; a report is not proof of a legal boundary.

### Cloud sync decision
Automatic cloud sync remains out of scope. A reliable service would require authenticated identity, durable storage, encryption/key recovery, conflict resolution, abuse controls, deletion guarantees, monitoring and ongoing operations. A temporary free tier is not a sustainable zero-cost guarantee. No server, account, cloud database or paid service may be introduced without a separate explicit approval.

### QA evidence wording
The user confirmed Phase 4 manual tests and independent reviews passed. Record that as **user-confirmed PASS** only. Do not invent reviewer names, device matrices, reports or test logs. Automated evidence must always name the exact commit and workflow run; historical PASS results do not transfer to a later commit.

## 5. Release and maintenance gates

Before any future production release:
1. Verify the candidate is based on the latest `main` and inspect the complete changed-file list.
2. Run the required Chromium, Firefox and WebKit regression/build checks on the exact candidate head.
3. Run dependency/security and Lighthouse workflows on that same head; record regressions honestly.
4. Review privacy boundaries, GPS permission behavior, file size limits, import validation and offline cache behavior.
5. Confirm all critical checks are green; do not merge a stale branch or rely on another commit's CI.
6. After merge, verify the deployment SHA and live routes/assets. A successful deployment does not prove Google indexing.
7. Keep Search Console sitemap fetch, URL indexing and organic performance as separately monitored states. Google controls final indexing and search-result presentation.

## 6. Current release references

- Current production baseline before the GIS candidate: `68a9fe2b09061fee527f74dd7e3ce9fe6f8d4f35`.
- GIS release PR: [#103](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/103) — merged by squash.
- Merge commit: `80d2916bd9bc6c48ab08624c952ba5ab5aa17442`.
- Exact-head PR checks: Chromium/Firefox/WebKit browser suite PASS; dependency security audit PASS; three-sample Lighthouse comparison PASS. Post-merge release checks and GitHub Pages deployment must be verified separately.
- Superseded GIS draft: PR #89; do not merge it.
- Phase 2, Phase 3 and Phase 4 draft documents are consolidated by this file; historical evidence remains historical and must not be silently re-labelled as current-head QA.

## 7. Explicit out-of-scope items

- Paid SEO, purchased backlinks, paid outreach, paid maps, API billing or recurring infrastructure.
- Guaranteed Google ranking, guaranteed AdSense approval or guaranteed search-result title/snippet.
- Automatic cloud sync or account-based storage.
- Legal title verification, cadastral boundary certification or survey-grade measurement.

# P4.5 — Advanced Survey & Collaboration Workflows

**Status:** Local-first advanced survey workflow audit and report enhancement in progress.
**Date:** 2026-12-08
**Architecture:** Reuse the existing IndexedDB workspace, polygon/GIS engine, subdivision tree and report generator. No new engine or registry.

## Existing capabilities verified in source

- Multiple land records with area, ownership fraction, location and notes.
- Search/edit/delete for saved land records.
- Multi-plot area aggregation (2–5 input areas); overlap is not automatically removed.
- Polygon designer with 3–12 vertices and keyboard editing.
- Multi-stage subdivision tree with parent/child plot IDs, cut history and area reconciliation.
- Complete HTML subdivision report with SVG boundary diagram, plot register, cut-line inputs, original vertices, final-plot sum and print/save-PDF support.
- JSON backup and CSV export; subdivision plans are included in JSON schema v3.
- Existing local-only workspace and manual encrypted-file transfer.

## P4.5 report improvement

The subdivision report now states:
- Coordinate basis: user-supplied local Cartesian X/Y metres; it does not assert a geodetic CRS.
- Method: shoelace polygon area and the existing polygon-split calculation.
- Provenance: coordinates and cut-line endpoints are user supplied and not independently verified.
- Uncertainty: displayed decimal places are calculation output, not evidence of measurement accuracy.
- Existing planning-only / not-a-survey / not-legal-boundary disclaimer remains.

These statements prevent the report from overstating survey accuracy or implying official status. They do not certify a cadastral survey.

## Collaboration boundary

No multi-user team workspace is implemented. True collaboration requires identity, permission enforcement, conflict handling, audit logs and secure shared storage; this is coupled to the unapproved Cloud Sync workstream. Under the current zero-cost approval, collaboration is limited to user-controlled export/import of files. Never describe file sharing as live collaboration.

## Remaining acceptance

- [x] Existing multiple land-record and subdivision workflow inventoried.
- [x] Report provenance, method, coordinate-basis and uncertainty disclosures added.
- [ ] Browser tests verify report content in Bangla, English and Hindi on the exact candidate.
- [ ] Manual review of report readability and export/import on separate browser profiles.
- [ ] Independent domain/privacy review of survey-oriented wording.
- [ ] No multi-user/cloud collaboration implementation without separate approval.

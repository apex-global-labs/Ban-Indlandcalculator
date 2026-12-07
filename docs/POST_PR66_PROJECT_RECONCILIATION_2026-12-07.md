# Post-PR66 project and evidence reconciliation — 2026-12-07

**Audit base / current main:** `fd754801661d95bcdf75bf0f034cf22e805e81a7`  
**PR #66:** https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/66  
**Production:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

## Release evidence

- PR #66 adds an opt-in Bangladesh Decimal/Shotok-only area profile. International units remain the default; Katha, Bigha, Kani, Gonda, Kora, Kranti and Til remain excluded from this Bangladesh profile.
- Exact-head Core CI [#47754051169](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47754051169): PASS on `9d885b078bb10ca072632afda4cab5f2b81b1d22`; Chromium, Firefox and WebKit all passed.
- Exact-head baseline/candidate Lighthouse [#47754051165](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47754051165): PASS on the same head.
- PR #66 squash-merged as `fd754801661d95bcdf75bf0f034cf22e805e81a7` at 2026-12-07T05:25:42Z.
- Post-merge Core CI [#47756207125](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47756207125): PASS. Chromium, Firefox and WebKit release regression each report 122 tests passed, zero failed/cancelled/skipped; production build generated 50 indexable routes.
- Pages deployment and release verification [#47756207084](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47756207084): PASS. Browser release matrix, Pages deployment and deployed-route/asset/SEO verification all succeeded.
- Live smoke output: `Live Pages smoke PASS: 50 routes, 6 assets, 50 sitemap URLs.`
- The deployed-route verifier checked the merged SHA `fd754801661d95bcdf75bf0f034cf22e805e81a7`; Pages deployment status reported success.

## Corrected My Land Dashboard evidence

The older PR #55 tracker statement that editing existing land records was unimplemented is stale. The current main source and browser regression already implement and verify it:

- `src/workspace.js`: each land record has an Edit action that pre-fills the record form. Saving in edit mode loads the existing record, rejects a deleted/missing target, preserves the stable record ID and original `createdAt`, and persists the revised record. Cancel resets the edit form. The delete action also clears the edit form if the edited record is deleted.
- `tests/workspace.test.js`: browser regression edits an existing record and verifies prefilled fields, stable ID, preserved creation timestamp, updated modification timestamp, changed name/area/ownership fraction, and cancel/reset behavior.
- The post-PR66 three-browser regression run above passed 122 tests in each browser, including the workspace regression.
- Dashboard package acceptance is therefore **5/5**, not 4.5/5. No new implementation was needed; the work here is correcting an outdated evidence ledger, not claiming a new feature.

## Reconciled weighted progress

| Scope | Earned | Weight | Result |
|---|---:|---:|---:|
| Core | 29.5 | 60 | 49.17% |
| Advanced | 26.5 | 30 | 88.33% |
| Future | 0 | 10 | 0% |
| **Full Product Vision** | **56.0** | **100** | **56.00%** |

Advanced package breakdown:
- Extended calculator suite: 6/6
- My Land Dashboard and local storage: **5/5**
- 2D Plot Designer: 3/4
- Interactive 3D preview: 4/4
- Reports and exports: 3/3
- PWA/offline: 1.5/2
- Additional languages: 0/2
- Expanded SEO: 4/4

There are now **four complete weighted packages**: Extended calculator suite, My Land Dashboard, Interactive 3D preview, and Reports & exports. Core and Future scores are unchanged; this reconciliation awards no credit for unverified work.

## Regional-unit disposition after PR #66

- Bangladesh profile: Decimal/Shotok only, opt-in, with a stated approximate factor of 435.6 sq ft (40.468564224 m²) and a deed/local-record verification caveat.
- Traditional Bangladesh Katha/Bigha/Kani/Gonda/Kora/Kranti/Til chains remain excluded from this profile; no nationwide factor is inferred.
- Assam remains a separate jurisdiction-specific profile with its own disclosed source conflict.
- International units remain the default. PR #66 does not establish legal/cadastral accuracy or authorize survey/title claims.

## Still open — explicitly not marked complete

- More regional unit profiles require jurisdiction-specific primary sources, corroboration and test vectors.
- Current-build physical-device and assistive-technology session records (device/OS/browser/AT versions, route-by-route results and retests) remain incomplete; automation is not a substitute.
- Independent infrastructure/security assessment and qualified privacy/legal review remain open.
- Search Console property ownership, sitemap submission, processing and indexing remain unverified.
- PWA physical install/offline acceptance, additional language work, remaining 2D partition workflow and Future roadmap remain open.
- Lighthouse values are lab measurements only; they do not establish field Core Web Vitals.

**Disposition:** PR #66 release is complete and live-verified. The dashboard edit package is source/test verified and fully credited. Overall product completion and legal/security/accessibility readiness are not 100% and are not represented as such.

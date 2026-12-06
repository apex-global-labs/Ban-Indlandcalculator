# Performance comparison evidence — 2026-12-05

## Scope and provenance

- Workflow: [Pull request Lighthouse comparison](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47534267729)
- Measured candidate commit: `428a18e620c6aafdd7e1130a3ee7605c4355ea51`
- Baseline: PR base commit `9e4c29f5198140a60583e8de4db3a2c5e9979ccb`
- Lighthouse: 12.8.2, same GitHub Actions runner and browser profile for baseline and candidate.
- Coverage: Homepage, Area Converter, Polygon Area, Plot Perimeter; Mobile and Desktop; baseline and candidate = 16 reports.
- Artifact: `lighthouse-pr-baseline-candidate` (16 HTML/JSON reports; GitHub artifact retention 14 days).
- The following commits after the measured candidate (`b92cdd9`, `a8d0a83`) change deployment path filters and add a workflow regression test only; they do not change application HTML, CSS, JavaScript or calculator behavior.

## Results

### Mobile

| Route | LCP baseline → candidate (ms) | CLS baseline → candidate | TBT baseline → candidate (ms) | Performance score baseline → candidate |
|---|---:|---:|---:|---:|
| Homepage | 2,898 → 1,808 | 0.0067 → 0.0469 | 0 → 0 | 90 → 98 |
| Area Converter | 2,883 → 1,657 | 0.0327 → 0.0443 | 0 → 0 | 90 → 99 |
| Polygon Area | 3,037 → 1,954 | 0.0069 → 0.0000 | 0 → 45 | 89 → 98 |
| Plot Perimeter | 2,889 → 1,804 | 0.0069 → 0.0437 | 0 → 0 | 90 → 98 |

### Desktop

| Route | LCP baseline → candidate (ms) | CLS baseline → candidate | TBT baseline → candidate (ms) | Performance score baseline → candidate |
|---|---:|---:|---:|---:|
| Homepage | 758 → 446 | 0.1368 → 0.1049 | 0 → 0 | 94 → 97 |
| Area Converter | 762 → 444 | 0.1030 → 0.0000 | 0 → 0 | 96 → 100 |
| Polygon Area | 759 → 485 | 0.2175 → 0.0286 | 0 → 0 | 88 → 100 |
| Plot Perimeter | 753 → 444 | 0.0287 → 0.0960 | 0 → 0 | 99 → 98 |

## Interpretation

- Candidate Mobile LCP improved on all four sampled routes by approximately 36–43%.
- Candidate Desktop LCP improved on all four sampled routes.
- Polygon Area Desktop CLS improved from 0.2175 to 0.0286 after pre-rendering the initial form in both language routes.
- Candidate Mobile CLS remains below 0.1 on all four sampled routes, but is higher than baseline on Homepage, Area Converter and Plot Perimeter.
- Candidate Desktop CLS is below 0.1 on Area Converter, Polygon Area and Plot Perimeter. Homepage is marginally above 0.1 at 0.1049.
- Polygon Area Mobile TBT is 45 ms; all other candidate TBT values are 0 ms.
- Scores and timings are laboratory measurements, not guarantees of real-user experience. A single same-runner comparison is directional evidence, not field data.

## Acceptance status

**Automated performance evidence: improved, with remaining CLS observations.** Do not label performance fully accepted yet.

Still required:
1. Re-run exact-head CI and Lighthouse after the deployment-trigger and workflow-test changes finish.
2. Review Bengali typography and layout on real Windows/macOS desktop environments.
3. Run the production live smoke only after an explicitly approved deployment; verify all 26 pages, five assets, sitemap, canonical and hreflang on the deployed site.
4. Complete physical Android/iPhone, keyboard-only desktop, NVDA and VoiceOver checks using the manual acceptance record. Browser emulation is not a substitute.

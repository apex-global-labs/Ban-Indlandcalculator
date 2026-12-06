# Lighthouse Baseline — 2026-12-05

**Audited commit:** `7ddde0f6106b27b1ab6d34392205b9506673f8e1` (PR #28 merge)  
**Workflow:** [Lighthouse run #47512142756](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47512142756)  
**Artifact:** `lighthouse-mobile-desktop-reports` (8 HTML + 8 JSON reports; artifact ID `15928728893`; retained until 2026-12-19)  
**Public site:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Lighthouse:** 12.8.2; mobile-default and desktop-preset  
**Evidence type:** lab snapshot on GitHub Actions runner, not CrUX/real-user field data.

## Baseline metrics

| Route | Mode | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS | FCP |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Homepage | Desktop | 99 | 96 | 96 | 100 | 0.8 s | 0 ms | 0.036 | 0.8 s |
| Homepage | Mobile | 88 | 96 | 96 | 100 | 3.1 s | 0 ms | 0.054 | 3.1 s |
| Area Converter | Desktop | 98 | 96 | 96 | 100 | 0.9 s | 0 ms | 0.015 | 0.9 s |
| Area Converter | Mobile | 88 | 96 | 96 | 100 | 3.1 s | 0 ms | 0.047 | 3.1 s |
| Polygon Area | Desktop | 98 | 96 | 96 | 100 | 0.9 s | 0 ms | 0.034 | 0.9 s |
| Polygon Area | Mobile | 84 | 96 | 96 | 100 | 3.1 s | 0 ms | 0.119 | 3.1 s |
| Plot Perimeter | Desktop | 89 | 96 | 96 | 100 | 0.8 s | 0 ms | 0.194 | 0.8 s |
| Plot Perimeter | Mobile | 87 | 96 | 96 | 100 | 2.4 s | 0 ms | 0.180 | 2.4 s |

Values are transcribed from the exact JSON reports. Rounding is to whole category points and three decimals for CLS. Lighthouse lab data can vary across runs; use repeated same-environment comparisons.

## Findings confirmed in raw reports

### 1. External font stylesheet blocks rendering and contributes to layout shift

- The Google Fonts CSS request for Hind Siliguri is flagged as render-blocking on every sampled route/mode.
- Estimated savings in the reports: approximately 2.03–2.14 seconds on mobile homepage/area/polygon, 1.40 seconds on mobile perimeter, and 0.54–0.57 seconds on desktop.
- LCP element on homepage, area converter and polygon is the hero `h1`; render delay accounts for approximately 75–81% of LCP in the sampled reports.
- The perimeter layout-shift audit explicitly attributes shifts to Hind Siliguri font files loading after initial layout. Its CLS was 0.194 desktop and 0.180 mobile.

### 2. Footer links fail text contrast

The sampled Lighthouse reports identify footer anchors rendered as browser-default blue `#0000ee` on dark footer `#102e23`, with a reported contrast ratio of 1.55:1 (below 4.5:1 for normal text).

### 3. Accessible names do not include visible labels

Lighthouse flags:
- The brand anchor because an overriding `aria-label` omits the visible brand text.
- The language toggle because its overriding `aria-label` says “Switch language” while its visible text is the destination language label.

The intended remediation is to let the visible text provide the accessible name.

### 4. Missing favicon request

Lighthouse console diagnostics report a 404 for `/favicon.ico`. A project SVG favicon is added and explicitly linked using paths relative to each built page.

## PR #30 remediation scope

- Load the optional Google Fonts stylesheet asynchronously rather than as a render-blocking stylesheet; preserve a no-JavaScript stylesheet fallback.
- Add a project favicon and ensure it is copied into the production build with correct relative paths.
- Remove redundant overriding accessible names from brand/language controls so their visible text is included.
- Set an explicit high-contrast footer link color in the calculator stylesheet.
- Add build-output assertions and browser text-contrast regression coverage.

## Re-measurement acceptance

After deployment, rerun the same Lighthouse workflow against the same four routes and both modes. Compare LCP, TBT, CLS, category scores, render-blocking savings and layout-shift attribution against this baseline. Do not claim an improvement until the new artifact is inspected.

Performance lab results do not establish field Core Web Vitals compliance. Manual real-device and assistive-technology checks remain separate gates.

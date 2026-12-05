# Ban-Ind Land Calculator Pro

A clean rebuild of the Ban-Ind Land Calculator Pro application. The project is Bengali-first, mobile-first and uses a zero-dependency calculation core.

## Current Core tools

1. Area unit converter: square metre, square foot, acre and hectare.
2. Rectangle area: length × width.
3. Triangle area: base × perpendicular height.
4. Quadrilateral area: four sides plus an interior diagonal, split into two Heron triangles. The diagonal must lie inside the measured quadrilateral.
5. Ownership share: total area × numerator / denominator.
6. Polygon area: 3–12 boundary-ordered X/Y coordinates using the Shoelace formula; self-intersections are rejected.
7. Plot perimeter: sum of four side lengths.

## Advanced draft work (not on `main`)

- CALC-011 Map Scale is implemented on open Draft PR #10 with Bengali/English pages and a shared navigation entry. Its exact-head Chromium, Firefox and WebKit tests/builds pass on the documented PR head, but it is not merged or deployed. It converts representative map distance to linear ground distance only; it does not calculate parcel area or verify legal boundaries.
- The 2D Plot Designer is separately tracked in open Draft PR #9 and remains subject to manual touch-device and assistive-technology review.

## Important regional-unit policy

Katha, Bigha, Decimal/Shotok and other regional units are intentionally not enabled yet. Their definitions vary by jurisdiction and need documented authoritative sources and test vectors before release. The converter currently exposes only the listed international units.

## Run locally

Requires Node.js 20+ for tests.

```sh
npm test
```

For the static web app, serve this directory with any local static HTTP server; ES modules should not be opened using a `file://` URL.

## Project status

The seven Core calculator tools are on the current GitHub Pages deployment with Bengali and English homepages and 14 dedicated bilingual calculator pages. Draft PR #10 would add CALC-011 Map Scale as an eighth tool and two more calculator routes; it is not yet merged or deployed. The production build generates canonical/hreflang metadata and a 20-URL sitemap. Deployment succeeded on 2026-12-04 (latest verified GitHub Actions Deploy Run #3: [47398466548](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47398466548)); exact-head Core CI Run #485 also passed all three browsers. Live HTTP checks of the public URL, all routes and sitemap, Search Console processing, physical-device QA, Lighthouse/performance measurements and manual assistive-technology review remain pending. Calculations are preliminary estimates, not legal surveys or title verification.

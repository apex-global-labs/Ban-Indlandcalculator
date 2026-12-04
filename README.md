# Ban-Ind Land Calculator Pro

A clean rebuild of the Ban-Ind Land Calculator Pro application. The project is Bengali-first, mobile-first and uses a zero-dependency calculation core.

## Current Core tools

1. Area unit converter: square metre, square foot, acre and hectare.
2. Rectangle area: length × width.
3. Triangle area: base × perpendicular height.
4. Quadrilateral area: four sides plus an interior diagonal, split into two Heron triangles. The diagonal must lie inside the measured quadrilateral.
5. Ownership share: total area × numerator / denominator.
6. Four-vertex polygon area: ordered X/Y coordinates using the Shoelace formula; self-intersections are rejected.
7. Plot perimeter: sum of four side lengths.

## Important regional-unit policy

Katha, Bigha, Decimal/Shotok and other regional units are intentionally not enabled yet. Their definitions vary by jurisdiction and need documented authoritative sources and test vectors before release. The converter currently exposes only the listed international units.

## Run locally

Requires Node.js 20+ for tests.

```sh
npm test
```

For the static web app, serve this directory with any local static HTTP server; ES modules should not be opened using a `file://` URL.

## Project status

The seven calculator tools are deployed to GitHub Pages with Bengali and English homepages and 14 dedicated bilingual calculator pages. The production build generates canonical/hreflang metadata and a 20-URL sitemap. Deployment succeeded on 2026-12-04 (latest verified GitHub Actions Deploy Run #3: [47398466548](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47398466548)); exact-head Core CI Run #485 also passed all three browsers. Live HTTP checks of the public URL, all routes and sitemap, Search Console processing, physical-device QA, Lighthouse/performance measurements and manual assistive-technology review remain pending. Calculations are preliminary estimates, not legal surveys or title verification.

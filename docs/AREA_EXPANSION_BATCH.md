# Area Expansion Batch — 2026-12-05

**Branch:** `feat/area-expansion-circular-trapezoid-aggregator`  
**Dependency:** PR #32 (`feat/full-implementation-batch-2026-12-05`)  
**Status:** Implementation committed; automated acceptance pending. This branch is stacked on PR #32 and is not released.

## CALC-014 — Circle Area

- Input: radius in metres, strictly positive and finite.
- Formula: (A=\pi r^2).
- Example: radius 7 m gives approximately 153.938040026 m².
- Assumption: the parcel is circular or intentionally approximated as a circle. This is not an accurate model for a non-circular boundary.
- Rejects blank, zero, negative, non-finite and unrepresentable results.

## CALC-015 — Trapezoid Area

- Inputs: two parallel side lengths and the perpendicular separation (height), all in metres.
- Formula: (A=\frac{(a+b)h}{2}).
- Example: parallel sides 10 m and 6 m, perpendicular height 4 m, area 32 m².
- Height is the perpendicular distance between the parallel sides, not a sloping side.
- Rejects blank, zero, negative, non-finite and unrepresentable results.

## CALC-016 — Multiple Plot Area Aggregator

- Inputs: 2–5 separate plot areas in m².
- Formula: (A_{total}=\sum_{i=1}^{n} A_i), where (2\le n\le5).
- Example: 100 + 250 + 50 = 400 m².
- Uses compensated summation to preserve small values alongside larger areas.
- Adds the values supplied by the user only. It does not detect or subtract overlaps, prove that plots are adjacent, convert mixed units, or verify surveyed/legal boundaries.

## Shared implementation and acceptance

- Uses the existing shared calculation module; no duplicate geometry engine or route registry.
- No regional Katha/Bigha/Decimal factors are introduced.
- Six Bengali/English dedicated routes are registered; sitemap target increases from 26 to 32.
- Required gates: calculation invariants, 13 calculator flows × 2 languages, unique SEO metadata, canonical/hreflang build, exact sitemap inventory, and Chromium/Firefox/WebKit browser regression.
- Manual device and assistive-technology acceptance remains a separate human evidence gate.

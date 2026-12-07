# Calculator Formula and Edge-Case Audit — 2026-12-07

**Audited application baseline:** `b0ee8f5d9b077e7457de0488b354d1149400351e` (PR #77 deployed)  
**Implementation source:** `src/calculations.js`  
**Calculation test suite:** `tests/calculations.test.js` — 64 test cases  
**Browser smoke:** `tests/browser.test.js` — all 13 calculator experiences, language/theme and mobile layout  
**Qualification:** source/test audit, not an independent professional survey, statutory or legal certification.

## The 13 calculator types

| # | Calculator | Function(s) | Formula / method | Assumption / input boundary |
|---|---|---|---|---|
| 1 | Area Unit Converter | `convertArea`, `createRegionalAreaUnitProfile`, `convertAreaWithProfile` | Convert through a square-metre base factor: (A_{to}=A_{from}\times f_{from}/f_{to}). | Positive finite area; source-defined units only; regional profile explicitly selected; unsupported units rejected. |
| 2 | Rectangle Area | `rectangleArea` | (A=l\times w). | Length and width are positive finite perpendicular dimensions. |
| 3 | Triangle Area | `triangleAreaFromBaseHeight` | (A=\frac12 bh). | Height is perpendicular to the stated base; positive dimensions. |
| 4 | Quadrilateral Area | `quadrilateralAreaFromDiagonal`, `heronArea` | Split along the supplied diagonal; calculate the two triangles with Heron's formula (A=\sqrt{s(s-a)(s-b)(s-c)}), then sum. | Four sides plus a diagonal that lies inside the quadrilateral and produces two valid non-degenerate triangles; no claim that four sides alone determine an arbitrary quadrilateral. |
| 5 | Ownership Fraction | `ownershipArea` | (A_{share}=A_{total}\times n/d). | Numerator and denominator are positive safe integers; no legal inheritance/title interpretation. |
| 6 | Polygon Area | `polygonArea` | Shoelace formula on ordered vertices: (A=\frac12\left|\sum_i x_i y_{i+1}-x_{i+1}y_i\right|). | At least three ordered vertices; finite coordinates; self-intersections, duplicate adjacent vertices and collinear backtracking rejected. |
| 7 | Plot Perimeter | `polygonPerimeter` | (P=\sum_i s_i). | At least three positive finite side lengths; lengths follow the actual boundary order. |
| 8 | Rectangle Perimeter | `rectangularPerimeter` | (P=2(l+w)). | Positive finite length and width. |
| 9 | Plot Price Comparison | `plotPriceComparison` | Compare unit price (p/A) (price per square metre), not total purchase price. | Both plot areas/prices must be positive and finite; result is a mathematical comparison, not a valuation. |
| 10 | Map Scale | `mapScaleGroundDistance` | For representative fraction 1:N, ground distance (m) = map length (cm) × N / 100. | Map length and scale denominator positive and finite; map measurement accuracy and map projection are external assumptions. |
| 11 | Circle Area | `circleArea` | (A=\pi r^2). | Positive finite radius. |
| 12 | Trapezoid Area | `trapezoidArea` | (A=\frac12(a+b)h). | (a,b) are parallel sides; (h) is perpendicular height, not a slanted side. |
| 13 | Multiple Plot Area Aggregator | `aggregatePlotAreas` | (A_{total}=\sum_i A_i), using compensated summation. | 2–5 positive finite area entries; adds user-entered values and does not infer missing plot geometry. |

## Additional geometry workflow: 2D Plot Partition

`splitPolygonByLine` intersects the entered infinite line with the polygon boundary, and accepts only cuts that create exactly two connected, positive-area pieces. It preserves the intersection points and returns both child polygon rings; each child area is calculated by the existing `polygonArea` function and checked against the original area.

It deliberately rejects a miss, tangency, vertex hit, boundary overlap, degenerate line, invalid/self-intersecting polygon and line crossings that would create more than two boundary intersections. This is not a general-purpose GIS/topology overlay engine, and is not survey-grade geometry.

## Edge-case coverage in the 64-case calculation suite

The current suite includes:
- Positive/negative/zero, blank, whitespace, non-finite, boolean, array, object, Symbol, numeric-string and unsafe-integer input validation.
- Round-trip conversion across all supported unit pairs; finite-result overflow/underflow handling.
- Heron triangle inequality, exact degeneracy, skinny valid triangles and large-magnitude scaling.
- Quadrilateral diagonal sufficiency, invalid diagonal triangle, exact boundaries and skinny valid triangles.
- Ownership denominator/numerator and safe-integer precision limits.
- Polygon rectangle/concave/reversed winding, translation/scaling invariance, duplicate closing point, self-intersection, collinear backtracking, adjacent continuing collinear points, extreme coordinate orientation and compensated/normalized shoelace arithmetic.
- Perimeter overflow and small terms after large terms.
- Price-per-area ranking, representative scale conversion, circle/trapezoid formula assumptions and multiple-plot aggregation constraints.
- Partition equal/unequal cuts, concave two-piece cuts, misses, vertex/edge contact, multiple crossings, malformed input and degenerate line.

## Regional profiles and evidence boundary

### Bangladesh — opt-in `bangladesh-decimal`
- Decimal / Shotok: 435.6 sq ft.
- Katha: 720 sq ft.
- Chotak / Chattak: 45 sq ft.
- Bigha: 14,400 sq ft; selected relation 20 Katha/Bigha and 16 Chotak/Katha.
- Ministry of Land and PWD documents publish the common factors; Bangladesh Bank's October 2026 appendix independently corroborates the common Decimal/Katha values.
- **Rounding warning:** 33 × 435.6 = 14,374.8 sq ft, not 14,400 sq ft. “33 Decimal per Bigha” is approximate, not exact.
- Kani, Gonda, Kora, Kranti and Til remain excluded because conflicting/locality-specific chains are not reduced to one national factor.

### Assam, India — opt-in `assam-india`
- Lessa: 144 sq ft; Katha: 2,880 sq ft; Bigha: 14,400 sq ft.
- 2022 Assam AIRBMP Resettlement Policy Framework and the 2025 Glossary of Revenue Terms for Assam corroborate this Assam-specific chain.
- No generic India-wide or West Bengal Katha/Bigha factor is enabled.

### Sources
- Bangladesh Ministry of Land: https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717
- Bangladesh PWD Schedule of Rates 2022: https://ss.pwd.gov.bd/document/sor/Subhead-21%20Miscellaneous%20Fan%2C%20IPS%2C%20Dehumidifier%2C%20Geyser%2C%20Energy%20Meter%2C%20UPS%20.pdf
- Bangladesh Bank Economic Trends, October 2026: https://www.bb.org.bd/pub/monthly/econtrds/etoct26.pdf#page=134
- Assam AIRBMP RPF 2022: https://igr.assam.gov.in/sites/default/files/swf_utility_folder/departments/asdma_revenue_uneecopscloud_com_oid_70/menu/document/airbmp_rpf_0.pdf
- Glossary of Revenue Terms for Assam (2025): https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf

## Release disposition

Automated calculation and browser evidence is PASS for the current PR #77 release. This means the implemented formulas and coded input boundaries passed the current test suite. It does **not** establish:
- survey-grade polygon partitioning or geodesic/GIS accuracy;
- legal title, inheritance, land-record, local deed or fee correctness;
- field measurement accuracy of the user's source map or dimensions;
- professional valuation or legal suitability of a result;
- all physical device/assistive-technology acceptance on the latest deployed build.

Those limitations must remain visible in the product and release documentation.

# Calculator Inventory

**Status:** Initial inventory; implementation and correctness NOT VERIFIED.  
**Source of initial names:** Previously inspected Gemini V2/V3 project archive notes.  
**Rule:** This list is not evidence that the tools currently exist in GitHub or pass tests.

| ID | Calculator / feature | Known from prior archive notes | Tier proposal | Current verification |
|---|---|---|---|---|
| CALC-001 | Land Unit Converter | V2 | Core | NOT VERIFIED |
| CALC-002 | Length × Width Area | V2 | Core | NOT VERIFIED |
| CALC-003 | Four Sides + Diagonal | V2 | Core, subject to geometry validation | NOT VERIFIED |
| CALC-004 | Triangle Area Calculator | V2 | Core | NOT VERIFIED |
| CALC-005 | Khatian Share (Ana-Gonda-Kora-Kranti) | V2 | Advanced pending regional/legal validation | NOT VERIFIED |
| CALC-006 | Irregular Polygon Area | V3 addition | Advanced | NOT VERIFIED |
| CALC-007 | Land Partition | V3 addition | Advanced | NOT VERIFIED |
| CALC-008 | Ownership Fraction | V3 addition | Core basic / Advanced extended | NOT VERIFIED |
| CALC-009 | Rectangular Perimeter | V3 addition | Advanced | NOT VERIFIED |
| CALC-010 | Plot Price Comparison | V3 addition | Advanced | NOT VERIFIED |
| CALC-011 | Map Scale Calculator | V3 addition | Advanced | NOT VERIFIED |

## Candidate backlog — not confirmed as implemented
- Circular plot area.
- Trapezoid area.
- Multiple-plot aggregation.
- Sale/valuation estimator.
- Registration-cost estimator.
- Advanced ownership/inheritance distribution.
- GPS and coordinate-based area.

## Required audit fields for every calculator
- Source file and route.
- Input labels and units.
- Formula and derivation.
- Geometric assumptions and sufficiency of measurements.
- Valid and invalid input boundaries.
- Precision and rounding rules.
- Regional applicability and source references.
- Expected test cases and observed results.
- Mobile and desktop usability.
- Status: PLANNED / IN PROGRESS / PASS / BLOCKED / NOT VERIFIED.

Do not mark a calculator PASS until the source implementation has been inspected and calculation tests have passed.

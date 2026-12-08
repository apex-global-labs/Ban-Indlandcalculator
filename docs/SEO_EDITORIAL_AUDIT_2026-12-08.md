# SEO Editorial and Source Accuracy Audit — 2026-12-08

**Project:** Ban-Ind Land Calculator Pro  
**Branch:** `feat/seo-landing-pages-phase-2`  
**Scope:** 13 calculators × Bengali, English and Hindi = 39 localized calculator landing pages.  
**Method:** Source-level editorial review of localized HTML/content records; formulas and examples cross-checked against the production calculation functions in `src/calculations.js`; Hindi output checked against `src/hindi-content.js` and `HINDI_UI`. The build/browser test suite provides the generated-HTML regression gate.

## Overall editorial result

- All 13 calculator intents, formulas, worked examples, FAQ answers and stated limitations were reviewed across the three language content sources.
- No calculator implementation or calculation formula was changed in this SEO content pass.
- Two material copy mismatches were found and corrected:
  1. Area Converter copy said regional units were not yet supported, although the current runtime has explicit opt-in Bangladesh and Assam profiles. Bengali, English and Hindi content now describe the supported profiles and their different factors.
  2. English Polygon Area copy described a four-vertex-only limit, although the UI and calculation support 3–12 boundary-ordered vertices. Formula and FAQ copy now state the actual 3–12 range and metre input requirement.
- Visible source links were added to the Area Converter pages for the Bangladesh and Assam regional profiles.
- This is an editorial/code/source audit, not a cadastral survey, legal opinion, district-specific deed interpretation or guarantee that a local land record uses the selected conventional factor.

## Calculator-by-calculator formula and example verification

| Tool | Implementation checked | Formula / example cross-check | Important assumptions or limits |
|---|---|---|---|
| Area converter | `convertAreaWithProfile`, `REGIONAL_AREA_UNIT_PROFILES` | Conversion uses source m² factor ÷ target m² factor. Bangladesh and Assam factors are separate, opt-in profiles. | International units remain the default; regional factors are jurisdiction-scoped; unsupported Kani/Gonda/Kora/Kranti/Til remain excluded. |
| Rectangle area | `rectangleArea` | 20 m × 30 m = 600 m². | Both dimensions must be positive and in the same linear unit; page specifies metres. |
| Triangle area | `triangleAreaFromBaseHeight` | ½ × 10 m × 8 m = 40 m². | Height must be perpendicular to the selected base. |
| Quadrilateral area | `quadrilateralAreaFromDiagonal`, `heronArea` | Four 5 m sides and an interior 6 m diagonal create two 5–5–6 triangles, each 12 m²; total 24 m². | The diagonal must be interior; both triangles must satisfy triangle inequalities; not a boundary survey. |
| Ownership share | `ownershipArea` | 1,000 m² × (1 ÷ 4) = 250 m² and 25%. | Numerator/denominator are whole numbers; numerator cannot exceed denominator; not proof of legal ownership. |
| Polygon area | `polygonArea` | Shoelace method; rectangle vertices (0,0), (4,0), (4,3), (0,3) yield 12 m². | 3–12 vertices, boundary order, metre coordinates, no self-intersection; projected/local planar coordinates required. |
| Plot perimeter | `polygonPerimeter` | 20 + 15 + 20 + 15 = 70 m. | Adds the entered side lengths; it does not establish parcel shape or legal boundary. |
| Rectangle perimeter | `rectangularPerimeter` | 2 × (20 + 10) = 60 m. | Length and width must use the same unit; page specifies metres. |
| Plot price comparison | `plotPriceComparison` | A: 500,000 ÷ 100 = 5,000 per m²; B: 800,000 ÷ 200 = 4,000 per m². | Same currency and m² inputs; unit-price comparison only, not market valuation. |
| Map scale | `mapScaleGroundDistance` | 2 cm × 50,000 ÷ 100 = 1,000 m. | Map input is centimetres and denominator a positive whole number; linear distance only, not area. |
| Circle area | `circleArea` | π × 7² ≈ 153.94 m². | Radius input; assumes a circular model, otherwise approximate. |
| Trapezoid area | `trapezoidArea` | ½ × (10 + 6) × 4 = 32 m². | Two parallel sides and perpendicular height; not a sloping side. |
| Multiple plot area | `aggregatePlotAreas` | 100 + 250 + 50 = 400 m². | Adds 2–5 separately entered m² areas; overlapping land is not automatically removed. |

## Regional-unit source audit

### Bangladesh profile

Runtime profile: `bangladesh-decimal`.

- 1 Decimal / Shotok = 435.6 sq ft.
- 1 Katha = 720 sq ft.
- 1 Chotak = 45 sq ft.
- 1 Bigha = 14,400 sq ft = 20 Katha.
- 1 Acre = 43,560 sq ft.

Sources:
- [Bangladesh Ministry of Land — Bangladesh land measurement units](https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717)
- [Bangladesh Bank — Economic Trends Appendix, Weights & Measures](https://www.bb.org.bd/pub/monthly/econtrds/etnov2024.pdf#page=135)

Caveat: The Ministry page contains inconsistent traditional-unit chains. The implementation deliberately uses the selected square-foot factors in the opt-in profile and excludes Kani, Gonda, Kora, Kranti and Til. The selected conventional factors are not a guarantee for every district, mouza, deed or settlement.

### Assam profile

Runtime profile: `assam-india`.

- 1 Lessa = 144 sq ft.
- 1 Katha = 2,880 sq ft = 20 Lessa.
- 1 Bigha = 14,400 sq ft = 5 Katha = 100 Lessa.

Sources:
- [Government of India / LBSNAA — Glossary of Revenue Terms, Assam, Area entry 10.2 (printed page 28)](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf#page=44) directly lists 14,400 sq ft/Bigha, 2,880 sq ft/Katha and 144 sq ft/Lessa.
- [Government of Assam — AIRBMP Resettlement Policy Framework (2022), section 7.2 (printed page 28)](https://igr.assam.gov.in/sites/default/files/swf_utility_folder/departments/asdma_revenue_uneecopscloud_com_oid_70/menu/document/airbmp_rpf_0.pdf) corroborates the Bigha and Katha square-foot values; it does not independently list the Lessa factor.

Caveat: Older government metadata reports a conflicting Assam Bigha factor. The runtime profile is explicitly labelled Assam-only and users are told to verify the Bigha-Katha-Lessa basis against their deed/Jamabandi/local record.

## Localized content and rendered-output checks

- Bengali source pages: 13/13 reviewed.
- English source pages: 13/13 reviewed.
- Hindi generated content definitions: 13/13 reviewed; the production build generates the Hindi static HTML from `HINDI_TOOL_CONTENT` and `HINDI_UI`.
- Titles and descriptions are checked for unique, non-empty values across all allowlisted pages by `tests/indexable-seo.test.js`.
- The 39 calculator pages are checked for correct language/tool mapping, one H1, visible formula/example/FAQ, canonical and four alternate links by `tests/seo-landing-content.test.js`.
- Additional semantic tests now check regional profile factors, the English polygon 3–12 limit, the four guide pages and guide navigation on every allowlisted route.
- Exact-head CI remains the final automated acceptance gate; the release workflow's live smoke job is the post-deployment HTTP 200/canonical/hreflang/sitemap gate.

## Public authority guides added

1. `guides/bangladesh-land-units.html` — sourced Bangladesh unit guide.
2. `guides/assam-land-units.html` — Assam-only Bigha-Katha-Lessa guide.
3. `guides/coordinate-polygon-measurement.html` — coordinate order, Shoelace formula and projection caveats.
4. `guides/land-measurement-checklist.html` — deed, unit, boundary and measurement checklist.

The four guides are copied into the public build, added to the existing `INDEXABLE_ROUTES` allowlist and sitemap, receive self-canonical URLs, and are linked from every indexable route's footer. The original sitemap allowlist was 50 URLs (3 homepages + 39 calculator pages + 8 policy/trust pages); with the four new guide routes, the release target is 54 URLs.

## Explicitly not claimed

- Google indexing or rankings.
- A guaranteed first-place ranking.
- Independent survey certification or legal accuracy for any parcel.
- External outreach, backlinks, partner approval or paid SEO services.
- Improved Lighthouse LCP: the previous comparison showed no meaningful LCP improvement and small mobile TBT increases; the current Lighthouse run is a regression gate, not a claim of performance uplift.

# Regional Land-Unit Source Register and Audit

**Status:** Research evidence collected; no new regional conversion factor approved for production.  
**Updated:** 2026-12-05  
**Scope:** Bangladesh and India; preliminary evidence register, not legal interpretation.

## Decision summary

- Keep the shipped converter restricted to square metres, square feet, acres and hectares.
- Do not enable one universal Katha, Bigha, Kani, Gonda, Biswa, Kanal, Marla or similar factor for either country.
- Treat Bangladesh Decimal/Shotok as a promising candidate for a later narrowly scoped Bangladesh profile, but do not activate it from this audit alone. A second authoritative, internally consistent source and a jurisdictional definition are still required.
- Treat Indian local units as state/district/revenue-settlement specific. The available Government of India standards and statistical manuals are useful inventories, but are not a current, complete legal conversion schedule for every state and district.
- No conversion values from this register are to be copied into runtime code until the approval checklist below is satisfied.

## Source register

### BD-01 — Bangladesh Ministry of Land

- **Publisher:** Government of Bangladesh, Ministry of Land.
- **Page:** [বাংলাদেশ ভূমি পরিমাপের আদর্শ এককসমূহ](https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717)
- **Page last updated:** 2025-05-01 (as displayed on the page; checked 2026-12-05).
- **Scope stated:** Land-area measurement in Bangladesh.
- **Useful statements:** 1 Decimal = 1 Shotangsho/Shotok = approximately 435.6 sq ft; 1 Katha approximately 720 sq ft; 20 Katha = 1 Bigha; 1 Bigha = 33 Decimal; 1 Acre = 100 Shotok.
- **Quality findings:** The same page contains material internal contradictions. It states 1 Acre = 43,560 sq ft in one section and 43,200 sq ft in another; it states 120 Decimal = 1 Kani in one place but later gives a 40-Decimal Kani basis; it also presents incompatible Kani/Gonda square-foot and square-metre figures. The page mixes several local measurement chains without consistently assigning a district or settlement scope.
- **Decision:** Useful official lead, but not sufficient by itself to approve Katha/Bigha/Kani/Gonda factors. The conflicting entries must not be silently normalized.

### BD-02 — Bangladesh Water Resources Ministry project reports

- **Publisher:** Government of Bangladesh, Ministry of Water Resources, project report knowledge base.
- **Examples:** [Final Report, Polder 39/2C](https://waterresources.mowr.gov.bd/knowledgebase/download/922/) and [Final Report, Polder 34/3](https://waterresources.mowr.gov.bd/knowledgebase/download/929/).
- **Publication context:** Search index describes these as recent project reports; the individual report metadata and project geography must be checked before using any figure.
- **Useful statements in the extracted conversion tables:** 1 Decimal = 435.60 sq ft and 40.47 m²; 1 Katha ≈ 1.653 Decimal; 1 Bigha = 33 Decimal; 1 Acre = 100 Decimal; 1 Acre = 3 Bigha; one report explicitly notes that Bigha area changes in some locations.
- **Quality findings:** These are project reports, not a single national legal conversion schedule. Their local project context matters. Some displayed ratios are rounded approximations, and the reports themselves flag Bigha variation.
- **Decision:** Corroborating evidence for candidate Decimal/Shotok arithmetic and for avoiding a universal Bigha. Not sufficient to enable a general-purpose regional profile.

### BD-03 — Banglapedia, Agrometrology

- **Publisher:** Banglapedia (Bangladesh national encyclopedia).
- **Page:** [Agrometrology](https://en.banglapedia.org/index.php/Agrometrology)
- **Use:** Secondary historical/geographical reference showing district-level variation in traditional measures.
- **Examples shown:** Katha/Bigha/Kani/Pakhi values vary across named areas including Netrokona, Mymensingh, Rajshahi, Tangail, Faridpur, Barisal, Dhaka, Kushtia, Bogra, Khulna, Comilla, Chittagong, Noakhali and Rangpur. The page also notes that different districts have substantially varying nomenclature and measurement systems.
- **Decision:** Strong reason to require district/settlement scope and local verification. Secondary reference only; do not use it as the sole authority for production factors.

### IN-01 — Government of India, MDDS Demographic v1.1

- **Publisher:** Government of India, Department of Information Technology, Ministry of Communications and Information Technology.
- **Document:** [MDDS Demographic v1.1 (November 2011), Annexure / land-record area units](https://www.egovstandards.gov.in/sites/default/files/2021-07/MDDS%20Demographic%20Ver%201.1.pdf)
- **Relevant location:** Document pages 139–140 (PDF page around 140; Table 1.2 and Table 1.3).
- **What it establishes:** The standard lists many units in land records, including hectares, ares, square metres, square feet, acres, cents, guntas, Bigha, Biswa, Biswansi, Kanal, Marla, Karam, Sarsaai, Kila, Assam Bigha, Assam Katha, Lessa and Shatak. It gives some state-specific examples rather than one national factor.
- **Examples:** Assam-specific Katha/Lessa/Bigha entries; Rajasthan Bigha values differ by named Jarib (Shahjahani vs Gantari); Haryana Bigha/Biswa/Karam definitions are separately labelled; Jharkhand has Dismil and Katha examples.
- **Quality findings:** This is a 2011 data/metadata standard, not proof that every listed factor is current or legally applicable to every district or settlement. The document explicitly distinguishes regional variants.
- **Decision:** Use as a taxonomy and discovery source, not as a current universal conversion table.

### IN-02 — Government of India, Ministry of Statistics and Programme Implementation, Agricultural Statistics Manual Part III (2011; foreword September 2013)

- **Publisher:** Government of India, Ministry of Statistics and Programme Implementation, National Sample Survey Office (Field Operations Division).
- **Document:** [Agricultural Statistics Manual Part III](https://mospi.gov.in/sites/default/files/publication_reports/Agriculture%20Statistics%20Manual%20no.%203.pdf)
- **Relevant location:** Appendix IV, printed pages 33–34, “Statewise information regarding conversion of local units into hectares (Sch. AS 1.0 & 1.1)”.
- **What it establishes:** Government statistical processing used state-wise conversion factors, with remarks indicating district-specific cases.
- **Examples:** Assam contains two Bigha/Katha/Chatak/Latcha sets with a note that the variants apply in two districts; Rajasthan and Uttar Pradesh list Bigha/Bishwa factors; Uttarakhand notes a Nali definition and a district-specific Bigha note.
- **Quality findings:** This is a 2011 manual and an agricultural-statistics workflow, not a current cadastral/legal conversion authority. It is incomplete for a present-day consumer calculator and includes historical/state-specific context.
- **Decision:** Strong evidence against a single India-wide Bigha/Katha factor. Not sufficient alone to activate local factors.

## Cross-source conclusions

1. **International units remain the safe baseline.** SI area units and internationally defined acre/square-foot relationships remain separate from locally variable land-record units.
2. **Bangladesh Katha/Bigha/Kani must not be assumed universal.** Even official and secondary sources show inconsistent or district-dependent values.
3. **India requires state and often district/revenue-settlement context.** National standards enumerate local unit names, while government statistical material provides state/district-specific examples.
4. **A displayed conversion must identify its jurisdiction and source.** A unit label alone is not enough.
5. **Approximate or rounded source values must be represented as such.** Do not mix rounded ratios with exact SI conversion factors or silently resolve source conflicts.

## Approval checklist before adding any regional unit

A factor can move from research to implementation only when all items are recorded:

- Exact unit name and aliases in the relevant language.
- Country, state/division, district, and where necessary tehsil/upazila, mouza, revenue settlement or named local measurement convention.
- Primary government/revenue/land-record source that explicitly defines the factor and geographic scope.
- Source publication/effective date and date checked.
- A second independent authoritative corroboration where the primary source is ambiguous, old, or internally inconsistent.
- Exact factor expressed in square metres, with derivation and precision documented.
- At least three known-answer test vectors, including inverse conversion and boundary/rounding cases.
- Explicit warning where local deed/record conventions may differ.
- Product/legal review of wording; never imply survey or title certification.
- A versioned data record with source URL, verification date and jurisdiction key.

## Implementation status

- No code or runtime factor was changed by this audit.
- The existing converter remains limited to m², ft², acre and hectare.
- Regional Katha/Bigha/Decimal/Kani and Indian state-specific units remain disabled pending the approval checklist.
- This research task does not earn calculator implementation progress; it is a source-audit prerequisite.

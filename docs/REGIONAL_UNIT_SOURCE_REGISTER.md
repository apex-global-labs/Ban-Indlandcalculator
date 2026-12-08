# Regional Land-Unit Source Register and Audit

**Status:** Opt-in Bangladesh conventional profile enables Decimal/Shotok, Katha, Chotak and Bigha using published square-foot factors; Assam-only profile remains separate. Kani/Gonda/Kora/Kranti/Til remain disabled pending locality-specific resolution.  
**Updated:** 2026-12-07  
**Scope:** Bangladesh and India; evidence register, not legal interpretation.

## Decision summary

- International units (m², ft², acre and hectare) remain the default and universal baseline.
- The explicitly opt-in **Bangladesh conventional** profile uses published factors for Decimal/Shotok (435.6 sq ft), Katha (720 sq ft), Chotak (45 sq ft) and Bigha (14,400 sq ft = 20 Katha).
- The other enabled regional profile is the explicitly opt-in **Assam, India** Bigha/Katha/Lessa profile. The 2022 Assam Government AIRBMP RPF records the Bigha and Katha square-foot values; the Government of India's 2025 Glossary of Revenue Terms for Assam directly records all three factors, including Lessa. Users must still match their own deed/Jamabandi convention.
- Bangladesh Decimal/Shotok, Katha, Chotak and Bigha are enabled only through the opt-in BD-04/BD-05 profile. Kani, Gonda, Kora, Kranti and Til remain **not enabled** because source chains conflict or depend on locality.
- Do not enable one universal Katha, Bigha, Kani, Gonda, Biswa, Kanal, Marla or similar factor for either country.
- Treat Indian local units as state/district/revenue-settlement specific. National metadata and statistical manuals are useful inventories, not current universal legal conversion schedules.
- No other conversion values from this register may be copied into runtime code until the approval checklist below is satisfied; BD-04 is the sole limited Bangladesh exception recorded above.

## Source register

### BD-04 — Bangladesh Decimal / Shotok source basis (original limited profile; expanded by BD-05)

- **Publisher:** Government of Bangladesh, Ministry of Land.
- **Primary source:** [বাংলাদেশ ভূমি পরিমাপের আদর্শ এককসমূহ](https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717)
- **Corroboration:** Bangladesh Public Works Department Schedule of Rates 2022 and Bangladesh Bank Economic Trends appendix, October 2026, both listed in the project evidence register.
- **Selected factor:** 1 Decimal / Shotok = 435.6 sq ft (approximately / published conventional value).
- **Arithmetic basis:** 435.6 sq ft × 0.09290304 m² per sq ft = 40.468564224 m².
- **Historical runtime scope:** The initial BD-04 release exposed only Decimal and Shotok. The current opt-in profile has since been expanded under BD-05 to include corroborated Katha, Chotak and Bigha factors. Kani, Gonda, Kora, Kranti and Til remain excluded.
- **Caveat:** The Ministry page contains conflicting traditional-unit chains and this profile is not a district-specific cadastral guarantee. Users must check the deed and local land record. Do not describe approximate/customary factors as legal certification.

### BD-05 — Bangladesh Katha / Chotak / Bigha conventional profile (runtime enabled)

- **Primary publisher:** Government of Bangladesh, Ministry of Land.
- **Primary source:** [বাংলাদেশ ভূমি পরিমাপের আদর্শ এককসমূহ](https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717)
- **Independent government corroboration:** [Bangladesh Bank, Economic Trends Appendix — Weights & Measures](https://www.bb.org.bd/pub/monthly/econtrds/etnov2024.pdf#page=135) and [Public Works Department Schedule of Rates 2022](https://ss.pwd.gov.bd/document/sor/Subhead-21%20Miscellaneous%20Fan%2C%20IPS%2C%20Dehumidifier%2C%20Geyser%2C%20Energy%20Meter%2C%20UPS%20.pdf#page=24).
- **Selected square-foot factors:** 1 Katha = 720 sq ft; 1 Chotak = 45 sq ft (16 Chotak = 1 Katha); 1 Bigha = 14,400 sq ft (20 Katha); 1 Decimal/Shotok = 435.6 sq ft; 1 Acre = 43,560 sq ft.
- **Arithmetic policy:** Square-foot factors are the canonical basis for this profile; all cross-unit values are derived from those factors and the exact international square-foot-to-square-metre factor. Therefore 1 Bigha is approximately 33.05785 Decimal (often rounded in references to 33 Decimal), and 1 Katha is approximately 1.65289 Decimal (often rounded to 1.65). The calculator does not force these rounded ratios to be exact.
- **Runtime scope:** The profile exposes Decimal, Shotok, Katha, Chotak and Bigha plus international area units. It is opt-in and never changes the International or Assam profiles.
- **Exclusions:** Kani, Gonda, Kora, Kranti and Til are not enabled. Ministry references contain incompatible Kani/Gonda chains (including 120 Decimal versus 40 Decimal Kani conventions and inconsistent square-foot/square-metre values); these cannot responsibly be collapsed into a universal factor.
- **Caveat:** These are published conventional measurement factors, not a guarantee that every deed, Mouza, settlement or district uses the same local convention. Check the deed, Khatian and local land records before relying on a result for a transaction or legal boundary.

### BD-01 — Bangladesh Ministry of Land

- **Publisher:** Government of Bangladesh, Ministry of Land.
- **Page:** [বাংলাদেশ ভূমি পরিমাপের আদর্শ এককসমূহ](https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717)
- **Page last updated:** 2025-05-01 (as displayed on the page; checked 2026-12-05).
- **Scope stated:** Land-area measurement in Bangladesh.
- **Useful statements:** 1 Decimal = 1 Shotangsho/Shotok = approximately 435.6 sq ft; 1 Katha approximately 720 sq ft; 20 Katha = 1 Bigha; 1 Bigha = 33 Decimal; 1 Acre = 100 Shotok.
- **Quality findings:** The same page contains material internal contradictions. It states 1 Acre = 43,560 sq ft in one section and 43,200 sq ft in another; it states 120 Decimal = 1 Kani in one place but later gives a 40-Decimal Kani basis; it also presents incompatible Kani/Gonda square-foot and square-metre figures. The page mixes several local measurement chains without consistently assigning a district or settlement scope.
- **Decision:** The broad Bangladesh traditional-unit profile remains disabled. BD-04 enables only Decimal/Shotok and does not adopt any Katha, Bigha or Kani chain from this internally inconsistent page.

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

### AS-01 — Assam Government AIRBMP Resettlement Policy Framework (November 2022)

- **Publisher:** Government of Assam, Assam Integrated River Basin Management Program.
- **Document:** [AIRBMP Resettlement Policy Framework (November 2022)](https://igr.assam.gov.in/sites/default/files/swf_utility_folder/departments/asdma_revenue_uneecopscloud_com_oid_70/menu/document/airbmp_rpf_0.pdf), printed page 28, section 7.2 Terms.
- **RPF evidence:** Section 7.2 Terms (printed page 28) records 1 Bigha = 14,400 sq ft and 1 Katha = 2,880 sq ft; it does not independently state the Lessa factor.
- **Independent corroboration:** [Glossary of Revenue Terms — Assam](https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf), Assam area entry 10.2 (printed page 28), directly gives 14,400 sq ft/Bigha, 2,880 sq ft/Katha and 144 sq ft/Lessa. The selected 5 Katha = 1 Bigha and 20 Lessa = 1 Katha relationships follow arithmetically from these documented factors.
- **Conflict disclosure:** The 2009 Assam MDDS metadata source below reports a materially different 2,880 sq ft Assam Bigha and 720 sq ft Katha while retaining 144 sq ft Lessa. Do not assume every Assam land record follows the selected AIRBMP/Glossary convention.
- **Decision:** Runtime enables this convention only as an explicit “Assam, India (Assam only)” profile and displays a warning to verify the land record. It is not an Assam-wide legal guarantee.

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

### BD-06 — Historical land-record share units and conflicting area chains

- **Primary government reference:** [Ministry of Land — Record of Rights / Khatiyan](https://minland.gov.bd/pages/static-pages/694032dc35ce18e1c056393d). The page identifies the Mouza and survey-specific Khatian as the relevant land-record context, but its “important assessments” also gives a separate set of figures (including Katha = 715 sq ft and Decimal = 432 sq ft) that conflicts with the Ministry's published conventional conversion page (Katha ≈ 720 sq ft; Decimal = 435.6 sq ft).
- **Historical survey reference:** [The Bengal Survey and Settlement Manual (1935), section 324](https://allowb.org/assets/pdfs/survey/The-Bengal-Survey-And-Settlement-Manual-1935.pdf#page=93) records a share-accounting chain: 1 anna = 20 gandas, 1 ganda = 4 karas, 1 kara = 3 krantis, and 1 kranti = 20 tilas. It describes notation of shares in records of rights, not a standalone modern square-foot conversion table.
- **Government local-administration reference:** [Amdia Union land information](https://amdiaup.narsingdi.gov.bd/pages/static-pages/6995de7f35ce18e1c07ae7a2) explicitly says local area-measurement systems vary by region and that official land measurement uses Acre/Shotok. Its displayed Kani/Gonda chain itself contains conflicting figures in different sections.
- **Finding:** These sources corroborate the historical presence of Ganda/Gonda, Kara/Kora, Kranti and Til in land records, but do not establish one current nationwide area factor for each unit. The Ministry's 8-Hat-Nol chain gives Kani 17,280 sq ft, Gonda 864 sq ft, Kora 216 sq ft, Kranti 72 sq ft and Til 3.6 sq ft; a different chain on the same page gives Kani 17,424 sq ft (40 Decimal), Gonda 871.2 sq ft, Kora 217.8 sq ft, Kranti 72.6 sq ft and Til 3.63 sq ft. Another Ministry page uses still different values. Without an explicit current district/Mouza scope, the calculator must not select one chain.
- **Decision:** Keep Kani, Gonda, Ganda, Kora, Kara, Kranti and Til out of the general Bangladesh runtime profile. A future local profile needs a current district/Mouza-specific primary land-record or settlement source and a corroborating official source. Historical share ratios must not be misrepresented as physical area ratios.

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

- Runtime includes an opt-in Assam-only Bigha/Katha/Lessa profile using the 2022 AIRBMP convention, corroborated by the 2025 Glossary of Revenue Terms. The older 2009 MDDS conflict is disclosed in the UI and must be checked against each land record.
- International units remain available independently of the Assam profile.
- Bangladesh Decimal/Shotok, Katha, Chotak and Bigha are enabled only through the opt-in BD-04/BD-05 profile using published square-foot factors. Kani, Gonda, Kora, Kranti and Til remain disabled because the available traditional-unit source chains are internally inconsistent or locality-dependent.
- No other regional factor is approved by this register. New local units require the full approval checklist and separate regression evidence.

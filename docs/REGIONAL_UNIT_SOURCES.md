# Regional Unit Sources Register

**Current implementation status (2026-12-07):** Bangladesh and Assam profiles are opt-in and implemented; international units remain the default. Older “no factors approved” entries below are historical research snapshots and must not override the current profile overlay.
**Purpose:** Prevent inaccurate or over-generalized regional land-unit conversions.

## Current profile decision

| Jurisdiction | Unit | Current selected factor | Evidence/status |
|---|---|---:|---|
| Bangladesh | Decimal / Shotok | 435.6 sq ft | Ministry of Land and Bangladesh Bank; conventional value, locality deed takes precedence |
| Bangladesh | Katha | 720 sq ft | Ministry of Land and PWD SoR 2022 |
| Bangladesh | Chotak / Chattak | 45 sq ft | PWD SoR 2022: 16 Chattak = 1 Katha |
| Bangladesh | Bigha | 14,400 sq ft | Ministry/PWD: 20 Katha; 33 Decimal is only an approximation |
| Assam, India | Lessa | 144 sq ft | AIRBMP RPF 2022 and Glossary of Revenue Terms for Assam (2025) |
| Assam, India | Katha | 2,880 sq ft | Assam-specific 20 Lessa convention |
| Assam, India | Bigha | 14,400 sq ft | Assam-specific 5 Katha / 100 Lessa convention |

Bangladesh profile ID is `bangladesh-decimal`; Assam profile ID is `assam-india`. They are user-selected, opt-in profiles. Do not imply that these ratios are legal cadastral standards or valid for every district/Mouza. The selected Bangladesh factors imply 1 Bigha=20 Katha=14,400 sq ft; 33 × 435.6=14,374.8 sq ft, so 33 Decimal/Bigha is approximate only. Ministry source itself contains conflicting Acre/Shotok and Kani/Gonda chains.

Assam's 2022 AIRBMP Resettlement Policy Framework and 2025 Glossary of Revenue Terms for Assam corroborate 14,400 sq ft/Bigha, 2,880 sq ft/Katha and 144 sq ft/Lessa. Keep this profile Assam-only; no generic India or West Bengal chain is approved.

Unsupported: Kani, Gonda, Kora, Kranti, Til, West Bengal Katha/Bigha and additional Indian state profiles remain disabled until current state/revenue/survey sources and district applicability are cross-checked.

Primary sources:
- Bangladesh Ministry of Land: https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717
- Bangladesh PWD SoR 2022: https://ss.pwd.gov.bd/document/sor/Subhead-21%20Miscellaneous%20Fan%2C%20IPS%2C%20Dehumidifier%2C%20Geyser%2C%20Energy%20Meter%2C%20UPS%20.pdf
- Bangladesh Bank October 2026 appendix: https://www.bb.org.bd/pub/monthly/econtrds/etoct26.pdf#page=134
- Assam AIRBMP RPF 2022: https://igr.assam.gov.in/sites/default/files/swf_utility_folder/departments/asdma_revenue_uneecopscloud_com_oid_70/menu/document/airbmp_rpf_0.pdf
- Glossary of Revenue Terms for Assam (2025): https://www.lbsnaa.gov.in/pdfs/1770357039_Glossary%20of%20Revenue%20Terms.pdf

---
## Rules
- Bangladesh and India must be treated as separate jurisdiction contexts.
- Katha, Bigha, and similar traditional units can vary by region and historical convention.
- Never silently apply one region's factor to another.
- Store each factor with a clear geographic scope, source title, issuing authority, source URL, access/verification date, and notes.
- Prefer official government, land/revenue, survey, or standards sources. Secondary sources may help discovery but cannot alone establish a high-confidence legal or official factor.
- If evidence is insufficient or conflicting, mark the conversion NOT VERIFIED and do not present it as authoritative.
- Users must be able to see which regional profile is selected.

## Evidence register
| Record ID | Region | Unit / conversion | Source / authority | URL | Verified date | Status |
|---|---|---|---|---|---|---|
| UNIT-001 | Bangladesh | 1 Decimal / Shotok = 435.6 sq ft (published value) | Ministry of Land, Bangladesh; corroborated by PWD SoR 2022 and Bangladesh Bank appendix | https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717 ; https://ss.pwd.gov.bd/document/sor/Subhead-21%20Miscellaneous%20Fan%2C%20IPS%2C%20Dehumidifier%2C%20Geyser%2C%20Energy%20Meter%2C%20UPS%20.pdf ; https://www.bb.org.bd/pub/monthly/econtrds/etoct26.pdf#page=134 | 2026-12-04 | REVIEW REQUIRED — published value corroborated; jurisdictional/rounding context still required |
| UNIT-002 | Bangladesh | 1 Katha = 720 sq ft (published value) | Ministry of Land, Bangladesh; PWD SoR 2022; Bangladesh Bank appendix | https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717 ; https://ss.pwd.gov.bd/document/sor/Subhead-21%20Miscellaneous%20Fan%2C%20IPS%2C%20Dehumidifier%2C%20Geyser%2C%20Energy%20Meter%2C%20UPS%20.pdf ; https://www.bb.org.bd/pub/monthly/econtrds/etoct26.pdf#page=134 | 2026-12-04 | REVIEW REQUIRED — published value corroborated; locality/official definition still required |
| UNIT-003 | Bangladesh | 1 Bigha = 20 Katha; also published as about 33 Decimal | Ministry of Land, Bangladesh; PWD SoR 2022; Bangladesh Bank appendix; BWDB/MoWR publications | https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717 ; https://ss.pwd.gov.bd/document/sor/Subhead-21%20Miscellaneous%20Fan%2C%20IPS%2C%20Dehumidifier%2C%20Geyser%2C%20Energy%20Meter%2C%20UPS%20.pdf ; https://www.bb.org.bd/pub/monthly/econtrds/etoct26.pdf#page=134 ; https://www.bwdb.gov.bd/archive/pdf/8618.pdf#page=22 | 2026-12-04 | REVIEW REQUIRED — sources publish rounded or conflicting relationships; no exact profile approved |
| UNIT-004 | India | State-specific Katha/Bigha/Lessa profiles; no nationwide factor | Government of India eGov Standards, MDDS Demographic v1.1, Table 1.2–1.3 | https://www.egovstandards.gov.in/sites/default/files/2021-07/MDDS%20Demographic%20Ver%201.1.pdf | 2026-12-04 | NOT VERIFIED — source lists distinct Assam units and regional variants; no general factor approved |
| UNIT-005 | India | Bigha | Government of India eGov Standards, MDDS Demographic v1.1, Table 1.2–1.3 (discovery only) | https://www.egovstandards.gov.in/sites/default/files/2021-07/MDDS%20Demographic%20Ver%201.1.pdf | 2026-12-04 | NOT VERIFIED — state-specific definitions required; document contains suspect values needing independent validation |
| UNIT-006 | Bangladesh and India | Acre / hectare / square metre / square foot | Bangladesh Ministry of Land and PWD SoR 2022; SI definitions to verify | https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717 ; https://ss.pwd.gov.bd/document/sor/Subhead-21%20Miscellaneous%20Fan%2C%20IPS%2C%20Dehumidifier%2C%20Geyser%2C%20Energy%20Meter%2C%20UPS%20.pdf | 2026-12-04 | REVIEW REQUIRED — internationally standardized units, but Bangladesh source's linked local equivalences need reconciliation |
| UNIT-007 | Bangladesh | Katha = 1.65 Decimal = 720 sq ft; Decimal = 435.6 sq ft; Acre = 100 Decimal; Bigha = 0.3306 Acre / 1600 sq yd | Bangladesh Bank, Economic Trends appendix, October 2026 | https://www.bb.org.bd/pub/monthly/econtrds/etoct26.pdf#page=134 | 2026-12-04 | REVIEW REQUIRED — strong independent official corroboration for common Katha/Decimal values; Bigha-to-Acre value is rounded and still needs convention-specific interpretation |
| UNIT-008 | Bangladesh | Bigha = 33 Decimal and 20 Katha; Acre = 3 Bigha / 60 Katha in cited table | Bangladesh Water Development Board, official report appendix | https://www.bwdb.gov.bd/archive/pdf/8618.pdf#page=22 | 2026-12-04 | REVIEW REQUIRED — document explicitly says Bigha area varies by location; its rounded 3-Bigha/Acre relation conflicts with exact Acre and Katha relationships |

## Approval requirements
A factor can move to PASS only after the source is reviewed, the geographic scope is explicit, independent calculation examples are checked, and automated tests are added.

## Initial official-source review — 2026-12-04

### Bangladesh
The Ministry of Land page and PWD Schedule of Rates 2022 publish these common relationships:
- 1 Katha = 720 sq ft.
- 1 Bigha = 20 Katha.
- 1 Decimal/Shotok = 435.6 sq ft.
- 1 Acre = 100 Decimal and 60.50 Katha.
- 1 Bigha is commonly stated as 33 Decimal.

Additional official cross-checks now recorded:
- Bangladesh Bank's October 2026 Economic Trends appendix independently lists 1 Katha = 1.65 Decimal = 720 sq ft; 1 Decimal = 435.6 sq ft; 1 Acre = 100 Decimal; and 1 Bigha = 0.3306 Acre / 1600 square yards.
- Bangladesh Water Development Board's published conversion appendix lists 1 Bigha = 33 Decimal = 20 Katha and 1 Acre = 3 Bigha = 60 Katha, while explicitly warning that Bigha area changes in some locations.
- A Ministry of Water Resources project report likewise notes that Bigha varies by location and publishes 33 Decimal / 20 Katha / 3 Bigha per Acre. This is corroboration of the existence of a commonly used convention, not proof that it is exact or universal.

**Important arithmetic reconciliation:**
- 20 × 720 = 14,400 sq ft per Bigha.
- 33 × 435.6 = 14,374.8 sq ft. Therefore 33 Decimal is an approximation if 20 Katha and 720 sq ft per Katha are treated as exact.
- 3 × 14,400 = 43,200 sq ft, not the exact 43,560 sq ft in an Acre.
- 60.5 × 720 = 43,560 sq ft, so 60.5 Katha per Acre is consistent with the exact Acre and 720 sq ft Katha convention.
- 0.3306 Acre × 43,560 = 14,396.936 sq ft (approximately), close to but not exactly 14,400 sq ft; the published 0.3306 is rounded.
- 1.65 × 435.6 = 718.74 sq ft, not exactly 720 sq ft; 1.65 is also a rounded relationship.

The Ministry of Land page contains other internally conflicting or apparently mistyped lines. The official publications corroborate several commonly used rounded values, but they do not establish one universally exact Bangladesh-wide Katha/Bigha profile.

**Implementation decision:** no Bangladesh Katha/Bigha/Decimal profile is approved yet. A future profile must choose and disclose a consistent base convention, mark approximate relationships explicitly, and be reviewed against the intended jurisdiction and use case. Never display rounded 33 Decimal, 1.65 Decimal per Katha, or 0.3306 Acre per Bigha as exact mathematical identities.

### India
The Government of India eGov Standards demographic document lists land-record area units including Bigha, Biswa, Biswansi, Kanal, Marla, Gunta, and explicitly separate Bigha (Assam), Katha (Assam), and Lessa entries. This supports the requirement for state-specific profiles; it does not establish a universal India-wide Bigha or Katha factor. The document also contains entries that appear inconsistent and require independent verification before use.

**Implementation decision:** do not enable a generic “India Katha” or “India Bigha” conversion. Research and validate one state/revenue convention at a time, starting with official state land/revenue sources.

### Evidence interpretation
- Bangladesh Ministry of Land, PWD, Bangladesh Bank, BWDB, and Ministry of Water Resources materials are official sources. Several independently corroborate the common 720 sq ft Katha and 435.6 sq ft Decimal figures, but rounded Bigha/Acre relationships and regional variation remain unresolved.
- The Government of India standards document is an official unit taxonomy/discovery source, not sufficient by itself to approve each state's local factor.
- These entries are research candidates, not approved calculator factors. Existing SI/international units remain the only supported area-conversion set until the evidence gate passes.

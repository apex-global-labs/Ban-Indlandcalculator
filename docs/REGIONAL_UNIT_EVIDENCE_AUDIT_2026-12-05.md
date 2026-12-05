# Regional Land-Unit Evidence Audit — 2026-12-05

**Purpose:** Establish which Bangladesh/India regional land-area conversion factors are sufficiently supported to implement, which are approximate, and which must remain disabled. This is a source audit, not legal advice or a certification of cadastral records.

## Executive disposition

- **Do not enable one universal Katha/Bigha/Kani profile across Bangladesh and India.** Official sources distinguish regional systems and some official pages contain internally inconsistent figures.
- **Decimal / Shotok:** Bangladesh's Ministry of Land identifies Decimal and Shotangsho/Shotok and gives 435.6 sq ft as the approximate conventional value. The acre relationship (100 decimals per acre) provides a coherent conventional basis when the international acre is used (43,560 sq ft). Keep the UI wording explicit that this is a conventional area conversion, not a verification of a deed or survey.
- **Katha / Bigha:** Bangladesh's Ministry page gives 720 sq ft per Katha, 20 Katha per Bigha, and approximately 33 Decimal per Bigha. These rounded relationships do not reconcile exactly: 20 × 720 = 14,400 sq ft, while 33 × 435.6 = 14,374.8 sq ft. Do not silently combine them as exact constants. A profile may expose the official approximate relationships only after product approval and with visible approximation language; it must not label all derived values exact.
- **West Bengal:** The Directorate of Registration and Stamp Revenue FAQ gives a separate set of common relationships, including 720 sq ft per Katha, 14,400 sq ft per Bigha, 20 Katha per Bigha, and an approximate 33 Decimal per Bigha. It also lists 436.3 sq ft per Decimal, which does not agree with 43,560 sq ft per Acre divided by 100. Preserve this as a source discrepancy; do not mix it with Bangladesh values.
- **Kani / Gonda and other local chains:** The Bangladesh Ministry page itself lists differing Kani definitions (including 40-Decimal and 120-Decimal relationships in different sections). Keep Kani, Gonda, Kora, Kranti and Til disabled until a named locality/profile and internally consistent authoritative factor chain are confirmed.
- **India outside West Bengal:** Government of India's API Setu land-record data standards explicitly enumerate separate Assam Katha, Assam Bigha and Lessa codes. This confirms that a generic India-wide Katha/Bigha conversion would be unsafe. No India-wide regional profile should be created.

## Evidence matrix

| Jurisdiction / unit | Official source statement | Evidence quality | Product disposition |
|---|---|---|---|
| Bangladesh — Decimal / Shotok | Ministry of Land: 1 Decimal = 1 Shotangsho/Shotok; approx. 435.6 sq ft; 100 Shotok = 1 Acre appears in the same page | Government primary source; page contains other contradictory figures, so retain the conventional/approximate qualifier | Candidate for a named Bangladesh profile after exact factor convention and rounding are approved |
| Bangladesh — Katha | Ministry of Land: approx. 720 sq ft; approx. 1.65 Decimal | Government primary source; approximate and rounded | Do not treat as exact; candidate approximate display only |
| Bangladesh — Bigha | Ministry of Land: 20 Katha; approx. 33 Decimal; also 14,400 sq ft | Government primary source; values do not reconcile exactly with Decimal basis | Keep disabled as an exact conversion; resolve profile semantics first |
| Bangladesh — Kani / Gonda | Ministry page presents both 40 Decimal per Kani in one section and 120 Decimal per Kani in another, alongside different square-foot chains | Government primary source with material internal conflict | Disabled pending locality-specific evidence |
| West Bengal — Katha / Bigha / Chhatak | Registration Directorate FAQ: 1 Katha = 720 sq ft; 1 Bigha = 20 Katha = 14,400 sq ft; 1 Katha = 16 Chhatak; 1 Chhatak = 45 sq ft | Government primary source; Decimal figures elsewhere in the same table conflict | Candidate West Bengal profile only for the internally coherent square-foot chain; Decimal cross-conversion remains unresolved |
| Assam — Katha / Bigha / Lessa | Government of India API Setu land-record data standards list Assam-specific unit codes and factors: 1 Lessa = 144 sq ft; 1 Katha = 5 Lessa = 720 sq ft; 1 Assam Bigha = 4 Katha = 2,880 sq ft | Government data-standard source; state-specific labels are explicit | Candidate Assam profile; independently verify source applicability and factor chain before release |
| India — generic Katha / Bigha | No single national factor established by the reviewed government sources | Not supported | Do not implement a generic India profile |

## Source register

1. Bangladesh Ministry of Land, “বাংলাদেশ ভূমি পরিমাপের আদর্শ এককসমূহ” (last updated 2025-05-01): https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717
2. Directorate of Registration and Stamp Revenue, Government of West Bengal, FAQ PDF, question 17: https://wbregistration.gov.in/Help/FAQs.pdf
3. Government of India, API Setu, Annexure — Metadata and Data Standards documentation, Table 1.2 and Table 1.3: https://docs.apisetu.gov.in/document-central/mdds/Annexure.html
4. Bangladesh Ministry of Water Resources, project report unit-conversion appendix (corroborative government source; explicitly notes Bigha may change by location): https://waterresources.mowr.gov.bd/knowledgebase/download/919/

## Calculation consistency checks

These checks are arithmetic comparisons of the cited relationships, not independent legal definitions:

- Conventional international acre: 43,560 sq ft.
- 100 Decimal per Acre implies 1 Decimal = 435.6 sq ft.
- 20 Katha × 720 sq ft = 14,400 sq ft.
- 33 Decimal × 435.6 sq ft = 14,374.8 sq ft.
- Difference between the two cited Bigha paths = 25.2 sq ft (about 0.175% of 14,400 sq ft).
- West Bengal FAQ's 436.3 sq ft per Decimal × 100 = 43,630 sq ft, 70 sq ft above 43,560 sq ft per Acre.

The product must not silently normalize these differences or choose a preferred figure without a documented policy decision.

## Implementation guardrails

1. Store each regional unit profile with a jurisdiction and, where needed, locality identifier; never infer it solely from the user's language or browser locale.
2. Keep SI/international units as the neutral base. Regional conversions must be profile-driven and must not alter the underlying geometric calculation.
3. Separate exact factors from approximate/traditional factors in metadata and UI. Do not display an approximate factor with an “exact” label.
4. Preserve full precision internally; round only for display. Add round-trip and cross-factor invariant tests for every approved profile.
5. Show the selected jurisdiction/profile beside every regional-unit result and provide a clear profile switch.
6. Never overwrite a user's manually selected unit/profile or calculator inputs when changing locale. Any automatic profile suggestion must be explicit and user-controlled.
7. Do not describe calculated area as a legal survey, deed verification, title check or boundary certification.
8. Do not add Kani/Gonda chains until the locality-specific source conflict is resolved and independently reviewed.

## Next evidence needed before regional-unit implementation

- Written scope decision naming the first supported jurisdictions (recommended initial candidates: Bangladesh Decimal/Shotok; West Bengal Katha/Bigha/Chhatak; Assam Katha/Bigha/Lessa).
- For each profile, one authoritative primary source that defines all factors in the chosen chain and states geographic applicability.
- A recorded decision for conflicting/approximate values, including the displayed wording and rounding policy.
- Independent arithmetic fixtures for every conversion direction and round trip.
- A clear fallback to SI/international units when no verified profile applies.

**Status:** Research findings recorded; no regional factors have been enabled or changed in application code.

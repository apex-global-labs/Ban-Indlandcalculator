# Current regional profile and source audit — 2026-12-07 (supersedes PR #66 overlay)

The runtime now ships two separately labelled, opt-in profiles; International units remain the default.

### Bangladesh `bangladesh-decimal`
- Decimal/Shotok = 435.6 sq ft.
- Katha = 720 sq ft; Chotak = 45 sq ft; Bigha = 14,400 sq ft.
- Selected exact chain: 1 Katha = 16 Chotak; 1 Bigha = 20 Katha. 33 Decimal per Bigha is approximate: 33 × 435.6 = 14,374.8 sq ft, not 14,400 sq ft.
- Ministry of Land publishes the units but also has contradictory Acre/Shotok and Kani/Gonda chains. PWD SoR 2022 corroborates 1 Chattak=45 sq ft, 16 Chattak=720 sq ft Katha, and 20 Katha=1 Bigha; Bangladesh Bank appendix corroborates common Decimal/Katha values. Do not imply the rounded ratios are exact.
- Kani, Gonda, Kora, Kranti and Til remain disabled.

### Assam `assam-india`
- Lessa=144 sq ft; Katha=2,880 sq ft; Bigha=14,400 sq ft (5 Katha, 100 Lessa).
- Government of Assam AIRBMP Resettlement Policy Framework (2022) and the 2025 Glossary of Revenue Terms for Assam corroborate the 14,400/2,880/144 sq ft convention. A historical 2009 metadata value differs; this profile is Assam-only and local Jamabandi/Patta records take precedence.
- No generic India-wide or West Bengal profile is enabled.

Primary references are listed below. Conversion factors are customary calculation aids, not survey/legal certification.

---
# Bangladesh regional profile update — 2026-12-07 (PR #66)

PR #66 supersedes the earlier implementation-decision wording below for the current Bangladesh runtime profile:

- Enabled only in an explicit opt-in **Bangladesh Decimal/Shotok** profile.
- 1 Decimal / Shotok = 435.6 sq ft (approximately) = 40.468564224 m² using the existing exact sq-ft-to-m² conversion constant.
- International units remain the default.
- Bangladesh Katha, Bigha, Kani, Gonda, Kora, Kranti and Til remain disabled/not included in this profile. No nationwide traditional-unit chain is inferred.
- Assam remains a separate jurisdiction-specific profile; its source conflict and deed/local-record caveat remain.
- PR #66 source, arithmetic and browser tests plus post-merge live release evidence are recorded in [POST_PR66_PROJECT_RECONCILIATION_2026-12-07.md](POST_PR66_PROJECT_RECONCILIATION_2026-12-07.md) and [PR #66](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/66).

This overlay controls current implementation status; the older source research and its limitations remain relevant.

---

# Regional land-unit source audit — 2026-12-06

## Scope and decision

Regional factors must remain opt-in, jurisdiction-labelled, source-linked, tested and excluded from the international unit list. No district-specific or family/deed-specific convention is inferred from a national or neighbouring-region table.

### Bangladesh — historical pre-PR #66 research proposal (superseded; not runtime scope)

Primary source: Bangladesh Ministry of Land, “বাংলাদেশ ভূমি পরিমাপের আদর্শ এককসমূহ”  
https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717

The Ministry page lists:
- 1 Decimal / Shotok = 435.6 ft² (approximately)
- 1 Katha = 720 ft² (approximately)
- 20 Katha = 1 Bigha
- 1 Bigha = 14,400 ft² in its Bigha/Kattah section

The Public Works Department Schedule of Rates appendix independently lists 1 Katha = 16 Chattak = 720 ft², 1 Bigha = 20 Katha = 33 Decimal, and 1 Acre = 43,560 ft² / 100 Decimal:
https://ss.pwd.gov.bd/document/sor/Subhead-21%20Miscellaneous%20Fan%2C%20IPS%2C%20Dehumidifier%2C%20Geyser%2C%20Energy%20Meter%2C%20UPS%20.pdf

Historical proposal recorded on 2026-12-06 (superseded by the PR #66 implementation decision at the top of this document):
- The earlier audit proposed adding Decimal, Katha and Bigha to an opt-in “Bangladesh standard” profile.
- That proposal was narrowed before runtime release: PR #66 enables only Decimal/Shotok; Katha and Bigha remain excluded.
- The historical source analysis below remains useful evidence, but must not be interpreted as the current runtime unit inventory.
- Do not add Kani, Gonda, Kora, Kranti or district variants. The Ministry page itself contains multiple Kani/Gonda conversion chains (including 40-Decimal and other square-foot/square-metre figures) and inconsistent secondary arithmetic elsewhere on the page. Those cannot safely be collapsed into one nationwide factor.
- The values are conversion conventions, not proof of ownership, survey boundary or legal area.

Automated evidence:
- exact Ministry URL and jurisdiction assertion;
- 1 Decimal = 435.6 ft²;
- 1 Katha = 720 ft²;
- 1 Bigha = 14,400 ft²;
- 20 Katha = 1 Bigha;
- Kani/Gonda are absent;
- browser test verifies opt-in selector, source link, output and no leakage into International profile.

### Assam, India

Existing profile remains scoped to Assam only and references the Government of India MDDS annex:
https://docs.apisetu.gov.in/document-central/mdds/Annexure.html

It includes the documented Lessa/Katha/Bigha chain and is not generalized to Bangladesh, West Bengal or other Indian states.

### West Bengal and other local conventions

No new West Bengal profile is approved in this change. Before adding one, require a current primary state-government / survey / settlement source that clearly identifies the jurisdiction, unit spelling, exact factor and whether the factor is statutory, survey-specific or customary. Cross-check with a second authoritative source and a district-level applicability note. Until then, keep such units disabled.

## Release rule

A regional profile is not “verified” merely because its arithmetic tests pass. The source, jurisdiction, unit definitions, applicability caveats, UI label, route language and tests must all agree. Never silently override a user's manually entered area or an existing record.

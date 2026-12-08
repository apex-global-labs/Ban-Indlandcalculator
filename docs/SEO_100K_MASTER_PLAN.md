# Ban-Ind Land Calculator Pro — ৳100,000 SEO Master Plan

**Project:** Ban-Ind Land Calculator Pro  
**Repository:** https://github.com/apex-global-labs/Ban-Indlandcalculator  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Plan date:** 2026-12-08  
**Budget ceiling:** ৳100,000 (planning allocation only; no spending is authorized)

## Scope of truth

The repository contains 13 calculator tools with Bengali, English and Hindi landing pages: 39 calculator routes in total. The pre-guide sitemap allowlist contains 50 indexable routes (3 homepages + 39 calculator pages + 8 policy/trust routes). Four new public authority guides expand the approved release allowlist to 54 URLs; the guide additions are counted separately from the original 50. Do not use the unrelated FinPulse Hub count of 220.

The project already has a static-site build that generates canonical URLs, reciprocal bn/en/hi hreflang links, x-default links and the sitemap from the existing route registry. Reuse this system; do not add duplicate route registries or calculation engines.

## Budget allocation

| Step | Work package | Planning allocation |
|---|---|---:|
| 1 | SEO Foundation & Research | ৳20,000 |
| 2 | Landing Pages & Content Authority | ৳45,000 |
| 3 | Authority Building & Growth | ৳35,000 |
| **Total** | | **৳100,000** |

These figures are a proposed allocation, not purchases, invoices or permission to spend. Execution must remain zero-cost unless the project owner separately approves a specific expense.

## Step 1 — SEO Foundation & Research (৳20,000)

### Scope
- Audit all 13 calculators and their 39 localized landing pages.
- Research Bangladesh, India and global search intent.
- Map one primary intent and supporting terms to each calculator.
- Review competitors and overlapping content.
- Audit technical SEO, sitemap, canonical/hreflang, crawlability and indexation signals.

### Recorded findings
- A crawler fetched 50 pages (the configured crawl limit); 7 discovered URLs remained beyond that limit.
- The crawl reported 19 short meta descriptions, 6 titles over 60 characters, 8 multiple-H1 warnings on trust/policy pages, 5 canonicalized duplicate URL warnings and a crawl-limit warning.
- The crawl marked the 50 fetched pages HTTP 200 and indexable. This is crawler evidence, not proof of Google indexing.
- The crawler did not associate sampled pages with a sitemap. The repository build source currently has a 50-URL allowlist before the four authority-guide additions; live Google processing remains unverified.
- The connected Search Console query for 2026-09-05 through 2026-12-05 returned zero page and query rows. This does not prove deindexing.
- Qualitative competitor review covered Bangladesh, India and global results. Search volumes, keyword difficulty and exact organic positions were not established.
- A 13-calculator intent map was drafted. No paid keyword research or backlink service was purchased.
- The project owner asked to stop using OpenSEO. Do not use OpenSEO or spend its remaining credits.

### Acceptance criteria
- One documented route/tool inventory and no duplicate routes.
- One primary intent mapped to each calculator in each relevant market.
- Technical issues distinguished from Google indexing outcomes.
- Search volume/ranking claims are only made when measured from a reliable source.

## Step 2 — Landing Pages & Content Authority (৳45,000)

### Scope
- Keep one dedicated landing page for every calculator in Bengali, English and Hindi.
- Give each page a unique, localized title and meta description.
- Explain the actual formula and input requirements, provide a worked example, FAQ, assumptions and limitations.
- Improve visible page headings, internal links and related-calculator discovery.
- Preserve existing calculator formulas, behavior and regional-unit constraints.
- Validate localized structured data, canonical/hreflang and the sitemap using the existing build pipeline.

### Current implementation record
- Work is isolated on feat/seo-landing-pages-phase-2 and tracked by draft PR #98.
- All 39 calculator pages have localized meta descriptions updated on the branch (the first 10 pages were updated in the initial commits; the remaining 29 were updated in a single tree commit).
- A regression test was added to check all 39 localized calculator pages for language/tool mapping, one H1, title/description presence and visible formula, worked-example and FAQ sections.
- The full 39-page editorial review is recorded in [SEO_EDITORIAL_AUDIT_2026-12-08.md](SEO_EDITORIAL_AUDIT_2026-12-08.md). It cross-checks formulas/examples against the existing calculation functions and checks Bengali, English and generated Hindi content.
- Corrected material copy mismatches: regional Area Converter profile claims and the English Polygon Area 3–12 vertex range. Visible Ministry of Land, Bangladesh Bank and Assam glossary source links are included on the converter pages.
- Four public Bengali authority guides are created: Bangladesh units, Assam units, coordinate/polygon measurement and land measurement checklist. The build copies them, links them from all allowlisted page footers, and includes them in the existing sitemap allowlist.
- The original 50-route allowlist is now 54 (50 existing routes + 4 guide routes). The branch is not merged and has not been deployed.
- Exact-head Core CI, browser regression, Lighthouse and post-deployment 54-route live smoke checks are required before release completion.

### Remaining acceptance criteria
- Confirm the unique title/description and content-integrity tests pass across the 54-route allowlist.
- Confirm the semantic editorial checks and guide navigation/source tests pass on the exact final head.
- Check internal links and related-tool links across all 39 calculator routes and the four public authority guides.
- Verify rendered metadata, structured data, canonical/hreflang and sitemap in the built output.
- Pass exact-head CI, browser regression and Lighthouse; then merge and verify the resulting production deployment and live routes.
- Check Google Search Console separately when its property/data is available; do not equate Lighthouse or HTTP 200 with indexing.

## Step 3 — Authority Building & Growth (৳35,000)

### Zero-cost-first execution
- Prepare a relevant outreach list for land measurement, surveying, GIS, property education and regional land-information publishers.
- Create genuinely useful, link-worthy assets such as a land-unit explainer with clearly sourced jurisdiction-specific factors, measurement checklists and worked examples.
- Draft individualized editorial pitches and partner/resource-page requests.
- Distribute useful content through relevant communities without spam, fake profiles or repetitive link drops.
- Monitor referral visits, referring domains, organic clicks and query/page trends in available analytics/Search Console.

### Prohibited shortcuts
- No paid links, link farms, private blog networks, automated mass outreach, fake reviews or guaranteed-ranking services.
- Do not publish unsupported conversion factors or imply that a calculator is a legal survey or title verification.
- Do not contact third parties, publish guest posts or commit the project to any partnership without explicit approval of the exact external communication or commitment.

### Acceptance criteria
- Every earned link is relevant, editorially legitimate and independently verifiable.
- Outreach messages and placements are tracked; no placement is reported as earned until it is live and checked.
- Growth is evaluated over time; no Google #1 position or fixed ranking date is guaranteed.

## Release and reporting rules

- Draft, merged, deployed and indexed are separate states.
- Keep all work on a feature branch until exact-head tests pass.
- The project owner has authorized proceeding through routine audit, merge and deployment gates without repeatedly requesting approval; this does not authorize spending or unsupported external commitments.
- Record exact commit SHAs, workflow runs, test outcomes and live verification before marking a step complete.
- Never claim that manual device tests, Google indexing, backlinks or partner outreach passed unless direct evidence exists.

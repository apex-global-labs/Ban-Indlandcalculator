# GitHub Pages + Sitemap Reliability Plan

**Updated:** 2026-12-04  
**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Current branch:** main (PR #1 merged)  
**Hosting decision:** GitHub Pages (user-confirmed)  
**Release status:** PR #1 merged after exact-head three-browser CI passed. Pages deployment is still pending; the workflow is manual-only and live URL/sitemap are not yet verified.

## 1. Hosting model and expected URL

This repository is a GitHub Pages **project site**, not an account-level `<owner>.github.io` site. The expected default public base URL is:

`https://apex-global-labs.github.io/Ban-Indlandcalculator/`

This is a planned URL derived from the owner and repository name. It is **not yet verified as a live Pages deployment**. Before using it in canonical tags or a sitemap, verify the Pages URL in repository Settings → Pages and confirm the site responds over HTTPS.

The repository path is part of every page URL. Treat the base path `/Ban-Indlandcalculator/` as mandatory. Never generate root-host URLs such as `https://apex-global-labs.github.io/calculators/...` for this project site.

## 2. Why a GitHub Pages sitemap can fail

- A project site is published below `/<repository-name>/`, not at the hostname root.
- Sitemap `<loc>` entries must be complete absolute URLs and must match the actual public site origin and project path.
- A file in the repository named `robots.txt` is published at `/Ban-Indlandcalculator/robots.txt`. It is **not** the hostname-root robots file at `https://apex-global-labs.github.io/robots.txt`. The root robots file controls the host, potentially including other Pages projects.
- The current workflow `.github/workflows/core-tests.yml` runs browser tests only; it does not deploy GitHub Pages.
- The Pages deployment status and published URL have not yet been verified.

Therefore, a `Sitemap:` line in this project's subdirectory `robots.txt` must not be treated as the sitemap-discovery mechanism. We will submit the sitemap directly in Google Search Console using the exact URL-prefix property for this project site.

## 3. Implementation plan

### Phase A — verify hosting configuration (before sitemap URL is finalized)

1. Inspect repository Settings → Pages and record the configured publishing source, deployment status, and exact public URL.
2. Confirm whether the source is deployed from a branch or a GitHub Actions workflow.
3. Prefer a controlled GitHub Actions Pages deployment after release approval; the existing CI test workflow must remain separate from deployment.
4. Keep implementation work on the feature branch. The user has granted conditional merge/release/deployment authority; use it only after the documented technical gates pass. Do not deploy merely because the workflow exists.

### Phase B — make the site project-path safe

1. Keep internal links and assets relative to their document location, as the current home and calculator pages already do.
2. Add a route/base-path regression check to ensure generated URLs always include `/Ban-Indlandcalculator/` and no accidental hostname-root paths are emitted.
3. Confirm every HTML, CSS, JavaScript, and policy-page link resolves under the project path on the deployed site.
4. Keep the exact path casing consistent with the repository name.

### Phase C — generate a correct sitemap

1. Add a deterministic sitemap generator with one explicit allowlist of indexable static routes.
2. Generate `sitemap.xml` at the published project root, so its expected URL is `https://apex-global-labs.github.io/Ban-Indlandcalculator/sitemap.xml` after Pages is verified.
3. Use absolute HTTPS URLs. Never use relative `<loc>` values.
4. Include only canonical, indexable, public pages that return HTTP 200. Exclude query-string language variants, fragments, preview URLs, redirects, and duplicate routes.
5. Include Bengali and English homepage and calculator routes. Include public policy pages only once until dedicated indexable English policy routes exist.
6. Add `lastmod` only when a meaningful page-content change is recorded; do not stamp every build time as a fake content update.
7. Validate XML syntax, UTF-8 encoding, uniqueness, URL origin/path, and the 50 MB / 50,000 URL limits.

### Phase D — canonical and bilingual URL consistency

1. Add a self-referencing canonical URL to each indexable page using the verified Pages base URL.
2. Add reciprocal `hreflang="bn"` and `hreflang="en"` alternate links for each Bengali/English homepage and calculator pair, including reciprocal references and an appropriate `x-default` only where justified.
3. Ensure each sitemap URL matches that page's canonical URL exactly.
4. Do not publish canonical or hreflang URLs while the actual Pages URL remains unverified.

### Phase E — automated live sitemap health gate

After a deployment is explicitly approved, run checks against the **live** host:

- Homepage and all sitemap URLs return HTTP 200 over HTTPS.
- `/Ban-Indlandcalculator/sitemap.xml` returns HTTP 200 and valid XML.
- Every `<loc>` uses the exact verified host and project base path.
- Every listed URL returns HTTP 200 and is not redirected to another host/path.
- Every listed page has one matching canonical URL.
- No duplicate, query-string, fragment, preview, or non-indexable URL appears.
- All same-origin page links and static assets work below the project path.
- `robots.txt` behavior is checked at the actual host root, not mistaken for the project subdirectory file.
- Store the URL, timestamp, commit SHA, HTTP result, parsed URL count, and test report as release evidence.

A passing local XML test is not the same as a successful live fetch. A passing live HTTP test is not the same as Google accepting or processing the sitemap.

### Phase F — Google Search Console

1. Verify the URL-prefix property for the exact project path, expected to be `https://apex-global-labs.github.io/Ban-Indlandcalculator/`, after confirming it is live.
2. Submit the full sitemap URL: `https://apex-global-labs.github.io/Ban-Indlandcalculator/sitemap.xml`.
3. Check the Sitemaps report for fetch and processing status, then inspect representative Bengali and English URLs.
4. Treat "Success" as Google successfully processing the sitemap, not a guarantee that every page is indexed.

## 4. Important GitHub Pages robots.txt limitation

A project site shares the `github.io` host with other repositories. Standard robots.txt is fetched from the hostname root. This repository can publish a subdirectory file, but it cannot independently control the shared hostname's root robots policy.

For this reason:
- Do not assume `/Ban-Indlandcalculator/robots.txt` is the host's authoritative robots file.
- Do not overwrite or create a shared `https://apex-global-labs.github.io/robots.txt` without checking ownership and the effect on other Pages sites.
- Submit the sitemap directly in Search Console.
- If independent site-root robots control becomes necessary, evaluate a verified custom domain on GitHub Pages. This is optional and does not change the user's current GitHub Pages hosting choice.

## 5. Current audit snapshot

- `index.html` and `en/index.html` exist.
- Five Bengali and five English static calculator pages exist.
- Internal page links inspected so far are relative; no leading-slash root asset links were found in the sampled home and calculator routes.
- `robots.txt` currently contains only `User-agent: *` and `Allow: /`; it does not declare a sitemap.
- `core-tests.yml` runs Chromium, Firefox, and WebKit tests and does not deploy.
- No `sitemap.xml`, canonical URL, or verified Pages production URL is currently established on this branch.

## 6. Release gates

| Gate | Acceptance condition | Status |
|---|---|---|
| Hosting decision | GitHub Pages selected | CONFIRMED |
| Pages URL | Exact URL verified in Pages settings and live HTTPS | NOT VERIFIED |
| Base-path safety | All routes/assets work under repository path | PARTIAL — all 16 allowlisted routes and local CSS/JS assets pass simulated project-path browser regression; live Pages test pending |
| Sitemap generator | Deterministic allowlisted sitemap committed and tested | PASS — generated by production build and covered by CI; live fetch held until Pages URL verification |
| Canonical + hreflang | Exact, reciprocal, live-host URLs | BUILD IMPLEMENTED + CI PASS — production artifact generation held until Pages URL verification |
| Live sitemap fetch | HTTP 200 + valid XML + all entries HTTP 200 | BLOCKED — not deployed |
| Search Console | URL-prefix property verified; sitemap status Success | NOT STARTED |
| Production deployment | User has granted conditional merge/release/deployment authority; all technical release gates must pass | AUTHORIZED IN PRINCIPLE — BLOCKED by unverified Pages configuration and live URL |

## 7. Official references

- GitHub Pages site types and default project-site URL: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- GitHub Pages publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Google sitemap requirements and submission: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google robots.txt scope: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec

## 8. Generator implementation added — draft

- Added `scripts/generate-sitemap.js` with a deterministic allowlist of 16 public static routes: Bengali/English homepages, ten calculator pages, and four public policy pages.
- Added `npm run sitemap:generate`; it requires `SITEMAP_BASE_URL` and refuses non-HTTPS URLs, the wrong host, a missing project path, credentials, query strings or fragments.
- Added `tests/sitemap.test.js` for exact project-base validation, URL uniqueness, approved route coverage, and basic XML structure.
- The normal `npm test` command discovers this new Node test file automatically.
- The generator deliberately does not commit or generate a production `sitemap.xml` now. The exact Pages URL is not verified, and canonical/hreflang are not yet established. A local generated XML is not evidence of a successful live fetch.
- Current expected validation command after URL verification: `SITEMAP_BASE_URL="https://apex-global-labs.github.io/Ban-Indlandcalculator/" npm run sitemap:generate`.
- CI evidence for the generator is pending; do not mark the generator gate PASS until all three browser-matrix workflow jobs pass on the latest code head.

- Extended `tests/browser.test.js` with a simulated `/Ban-Indlandcalculator/` project-site mount. It checks Bengali homepage, nested Bengali calculator, nested English calculator, and stylesheet loading while preserving relative paths. This is a local path-compatibility regression, not a live deployment test.
- Generator/package changes passed all three browser-matrix jobs in workflow run [47373059928](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47373059928). Subsequent sitemap unit tests, allowlist file-existence checks, and project-subpath browser regression are still awaiting final CI results on the latest head.

- First full project-subpath browser run `47373307516` exposed a test-selector issue: the smoke test selected the first stylesheet, which was the external Google Fonts stylesheet rather than the local `styles.css`. The app route itself loaded; the assertion was checking the wrong link.
- Corrected the regression selector to target `link[rel="stylesheet"][href*="styles.css"]`. Re-run CI on the corrected head is pending. Do not mark project-subpath regression PASS until Chromium, Firefox and WebKit all pass.

- The first corrected-selector rerun `47373887812` then exposed an overly broad calculator identity assertion: `[data-tool="converter"]` and `[data-tool="ownership"]` each match both the page's body identifier and its tab button. The browser test now scopes these checks to `body[data-tool="..."]`, so it verifies the page identity rather than counting UI tabs. The subsequent CI run is pending.


- Corrected project-subpath regression is now PASS across Chromium, Firefox and WebKit. Workflow [47374275279](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47374275279) completed successfully on the corrected application test head; follow-up workflow [47374296691](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47374296691) also passed all three browser jobs. This confirms simulated project-path routing and local stylesheet resolution; it does not prove a live Pages deployment.
- The sitemap generator and its URL mapping remain draft-only. The exact GitHub Pages URL is still not verified from repository Pages settings, so canonical/hreflang production URLs and sitemap.xml publication remain blocked. Do not infer live deployment from the successful local browser tests.


## 9. Bilingual alternate URL mapping — audited draft

The current static bilingual page pairs are:

| Content | Bengali route | English route |
|---|---|---|
| Homepage | `/Ban-Indlandcalculator/` | `/Ban-Indlandcalculator/en/` |
| Area converter | `/Ban-Indlandcalculator/calculators/area-converter.html` | `/Ban-Indlandcalculator/en/calculators/area-converter.html` |
| Rectangle area | `/Ban-Indlandcalculator/calculators/rectangle-area.html` | `/Ban-Indlandcalculator/en/calculators/rectangle-area.html` |
| Triangle area | `/Ban-Indlandcalculator/calculators/triangle-area.html` | `/Ban-Indlandcalculator/en/calculators/triangle-area.html` |
| Quadrilateral area | `/Ban-Indlandcalculator/calculators/quadrilateral-area.html` | `/Ban-Indlandcalculator/en/calculators/quadrilateral-area.html` |
| Ownership share | `/Ban-Indlandcalculator/calculators/ownership-share.html` | `/Ban-Indlandcalculator/en/calculators/ownership-share.html` |

Rules for the eventual page-head implementation:
- Each pair must emit reciprocal `hreflang="bn"` and `hreflang="en"` links, with the same two absolute URLs on both pages.
- Each page must have a self-referencing canonical matching its own sitemap `<loc>`.
- Do not add alternates to policy pages yet: English policy display currently uses query-string language selection rather than dedicated static English URLs.
- Do not add `x-default` until the intended language-neutral fallback behavior is explicitly defined; the Bengali homepage is currently the default entry route, not a neutral language selector.
- The route mapping above is path-level only. Convert to absolute URLs only after the exact Pages base URL is confirmed in repository Settings → Pages and a live HTTPS response is verified.
- Add automated assertions that every pair points to an existing file, both pages contain identical reciprocal alternate sets, and each canonical matches its own URL. Run the checks across Chromium, Firefox and WebKit where browser behavior is involved.


## 10. Expanded indexable SEO metadata audit — latest verified result

- Added `tests/indexable-seo.test.js`, driven by the same `INDEXABLE_ROUTES` allowlist used by the sitemap generator. This avoids maintaining a second route registry.
- For every one of the 16 indexable routes, the test requires exactly one non-empty HTML title and exactly one non-empty meta description, checks minimum useful length, and rejects duplicate titles or descriptions across the indexable set.
- The test handles both calculator-page metadata (`id="meta-description"`) and policy-page metadata (`name="description"`) without relying on fragile capture-group assumptions.
- Latest commit: `ef0787aecb6a2bc25ea9c69e36100965fe77f0ec`.
- Full browser-matrix CI workflow [47376408007](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47376408007) completed **SUCCESS** on that exact commit. Chromium, Firefox and WebKit jobs all passed, including the complete `npm test` suite.
- The prior intermediate commit `9a5af850452c3b0cb48cebc1ffdc721dd8309a6a` was superseded by the fixed test commit above; use the latter as the current evidence.
- This is a source-level metadata quality gate, not a live search-indexing result. Canonical/hreflang and the published sitemap remain blocked until the actual Pages URL and deployment are verified.


## 11. Structured data + complete project-path regression — 2026-12-04

- Added `tests/structured-data.test.js` for the 12 homepage/calculator routes. It parses the single JSON-LD block and verifies Schema.org context, WebApplication type, UtilitiesApplication category, free-access declaration, operating-system value, localized language match, and useful name/description fields.
- [Run #47376658211](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47376658211): **PASS** in Chromium, Firefox and WebKit, including the full `npm test` suite.
- Expanded `tests/browser.test.js` to open all 16 allowlisted indexable routes under the simulated `/Ban-Indlandcalculator/` project prefix, check HTTP 200, Bengali/English document language, useful title, and local CSS/JS assets staying under the project prefix.
- First expanded run [#47376704441](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47376704441) found a test-harness defect: directory route `/en/` was not mapped to `en/index.html`. The app route was not changed. Updated the local test server's path resolver to map trailing-slash directory routes to `index.html`.
- Corrected test-harness commit: `06299ea1d280740b933b7bef68338708a7232733`.
- [Run #47376949494](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47376949494): **PASS** on that exact commit; Chromium, Firefox and WebKit all completed successfully, including `npm test`.
- This verifies local simulated project-subpath compatibility only. Live GitHub Pages URL/configuration, live HTTP checks, canonical/hreflang and sitemap publication remain unverified and are still release blockers.


## 12. Production artifact build and SEO URL injection — 2026-12-04

- Added `scripts/build-site.js` and `npm run build`. The build copies only public website files into `dist/`; repository docs, tests and development files are excluded.
- Build requires `SITEMAP_BASE_URL` and reuses the sitemap generator's strict HTTPS host/project-path validation. It refuses missing or invalid base URLs before producing output.
- The build injects one self-referencing canonical on each of the 16 allowlisted routes. It injects reciprocal Bengali/English alternate links on the six pairs from the shared `scripts/bilingual-routes.js` registry. Policy pages receive canonical only; no unsupported language alternates or `x-default` are added.
- The same build writes the matching 16-URL `sitemap.xml` into `dist/`. The source HTML remains free of unverified production absolute URLs; all production URLs are added only to the generated artifact.
- Added isolated-output tests for canonical uniqueness and correctness, reciprocal hreflang equality, sitemap route count, required assets/pages, exclusion of docs/tests, and invalid-base rejection.
- Added `npm run build` to all three browser-matrix CI jobs after `npm test`, using the expected Pages URL only as a non-published CI fixture. This does not verify Pages settings or deploy the artifact.
- [Run #47378156399](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47378156399), exact commit `6e6a141f37f7156a6556dc811f23809aa872f05d`: **PASS** — Chromium, Firefox and WebKit all passed `npm test` and `npm run build`.
- Live Pages URL/settings, live canonical response, live sitemap HTTP 200, and Search Console fetch/processing remain NOT VERIFIED. The expected URL remains a fixture until confirmed in repository Settings → Pages and over live HTTPS.


## 13. Controlled deployment workflow prepared — 2026-12-04

- Added `.github/workflows/deploy-pages.yml` as a **manual-only** GitHub Actions workflow. It does not deploy on push or pull request.
- It accepts the verified Pages project URL as a required dispatch input, then runs the full Chromium/Firefox/WebKit `npm test` and production build matrix before the deploy job can start.
- The deploy job runs only when the dispatch ref is `main`, depends on all three quality jobs, rebuilds the site with the supplied URL, uploads only `dist/`, and deploys using the official GitHub Pages artifact/deploy actions.
- This workflow is preparation, not deployment. It has not been dispatched. Pages source/settings and the actual public URL still need verification. A dispatch from the feature branch cannot deploy because the deploy job is explicitly restricted to `main`.
- The user’s standing conditional authorization applies only after the release gates are satisfied; it does not justify skipping live URL verification, Search Console readiness checks, or failing CI.


## 14. User-confirmed Pages source and draft PR — 2026-12-04

- The user supplied a screenshot of Repository Settings → Pages showing **Source: GitHub Actions** and **Enforce HTTPS** enabled. This confirms the source setting, not a successful deployment or public URL.
- Draft [PR #1](https://github.com/apex-global-labs/Ban-Indlandcalculator/pull/1) was opened from `feat/core-calculator-rebuild` to `main`; it remains unmerged and is not a deployment.
- PR head `1d4c9ef083af117d96b9369bdf3f31e26edbd684` passed [Run #47379958085](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47379958085) in Chromium, Firefox and WebKit, including `npm test` and `npm run build`.
- The expected public URL and live sitemap response remain NOT VERIFIED. An external page-open attempt did not provide an inspectable response; this must not be interpreted as either a live HTTP failure or a successful site.
- Next release gates: complete code/content/privacy/accessibility/performance review; merge only after checks and review pass; deploy from `main`; then verify every allowlisted route, assets, canonical/hreflang and sitemap over live HTTPS.


## 15. Post-merge release checkpoint — 2026-12-04

- PR #1 was squash-merged to `main` as `c33ed62add624a7860aec581ba1d412058a61d64` after the final branch history was normalized.
- Final PR head `4734edd1bb8c2f5586a4a089dbb9d8f7839f3d5e` passed both push Run #476 (`47393340668`) and pull-request Run #477 (`47393350449`). Chromium, Firefox and WebKit all passed `npm test` and `npm run build` in both runs.
- The production build now contains 20 allowlisted URLs: Bengali/English homepages, fourteen calculator pages, and four policy pages. The route registry has eight language pairs; the sitemap contains the same 20 routes.
- GitHub Pages source and HTTPS settings were previously confirmed by the user's screenshot. This does not establish that the site has been deployed.
- `.github/workflows/deploy-pages.yml` is intentionally manual-only (`workflow_dispatch`) and deploys only from `main` after its own three-browser quality/build matrix. The current GitHub connector exposes read/rerun workflow actions but no workflow-dispatch action, so I cannot start that manual run from this session.
- Expected input when dispatching from the repository Actions UI: `https://apex-global-labs.github.io/Ban-Indlandcalculator/` (must match the confirmed Pages project URL). After dispatch, verify deployment URL, all 20 routes/assets, canonical/hreflang and `/Ban-Indlandcalculator/sitemap.xml` over HTTPS.
- Live site and sitemap remain NOT VERIFIED; the external page-open attempt was not inspectable and must not be described as a 404 or success.

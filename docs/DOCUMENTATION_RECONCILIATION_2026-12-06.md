# Documentation reconciliation audit and remaining gate plan — 2026-12-06

**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Current main:** `721b726bd544e45ce1c0dd3cd769c25f2144ece6` (PR #43 merged)  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/

## Current release overlay — PR #43

- Post-merge Core CI [47621129770](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621129770): Chromium, Firefox and WebKit tests/builds PASS.
- Pages deployment [47621129823](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621129823): deploy PASS; live smoke PASS for 32 routes, 5 assets and 32 sitemap URLs.
- Three-sample live Lighthouse [47621369968](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47621369968): PASS; artifact 15975703041, 24 JSON + 24 HTML, SHA-256 2a246ab89b136292d7910281a22c6e39bf948ce4ff8e4646d4e93a161f004343. All 8 route/viewport medians P100/A100/BP100/SEO100, TBT0, CLS0. See [PR43 Lighthouse report](PR43_LIVE_LIGHTHOUSE_2026-12-06.md).
- PR #44 updates Privacy page in Bengali and English with GitHub Pages visitor-IP logging and Google Fonts request disclosures; automated content assertions added.
- Public provider documentation review: GitHub Pages confirms visitor IP logging/storage for security; GitHub's general privacy statement describes broader service/website usage data and purpose-dependent retention. Google Fonts states no API cookies and no profile/ad use of API request data, while requests still reach Google's servers and require IP routing. See [Privacy/Security Technical Review](PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md).
- Gate A remains PARTIAL / NOT VERIFIED: no access to actual provider infrastructure logs or site-specific retention; no committed npm lockfile or reproducible SCA; no independent security testing/infrastructure assessment; no qualified legal opinion.
- Formal progress unchanged: Core 40.83%; Full Product Vision 24.5%; verified release packages 0.

The prior PR #42 reconciliation details below remain as historical evidence and should not override this current overlay.

# Documentation reconciliation audit and remaining gate plan — 2026-12-06

**Repository:** apex-global-labs/Ban-Indlandcalculator  
**Historical audit base:** main at 6cca16510350db6a7e100989442943f0678f047d (PR #42)  
**Production URL:** https://apex-global-labs.github.io/Ban-Indlandcalculator/  
**Application implementation SHA:** ab29ecf9d5c1b06b89d17b12ffe446d672a33d8d (PR #35)  
**Latest deployment workflow head:** 02d6c4dcac2a91bc1956a89ab0ebc99162525016 (PR #39 automation)

## 1. Executive result

At this earlier checkpoint, the application was deployed and the current QA evidence was substantially stronger than older document summaries. PR #43's newer release and provider assessment is recorded in the current overlay above.

This reconciliation preserves historical run records, establishes a current status overlay and distinguishes automated PASS, user-reported manual PASS, unverified external dependencies and intentionally disabled jurisdiction-dependent features. No calculator source, formula, route registry, regional conversion factor or runtime behavior is changed by this documentation batch.

## 2. Verified release facts

| Item | Result | Evidence / scope |
|---|---|---|
| Current main at audit start | 6cca16510350db6a7e100989442943f0678f047d | PR #42 merged; docs commit |
| Core CI on PR #41 | PASS | [47618722814](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47618722814), Chromium/Firefox/WebKit |
| Pages deployment + live smoke | PASS | [47616585362](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616585362), 32/32 routes and required assets |
| Three-sample Lighthouse | PASS | [47616833161](https://github.com/apex-global-labs/Ban-Indlandcalculator/actions/runs/47616833161), exact deployed workflow head |
| Lighthouse artifact | Verified | ID 15973688631, 24 JSON + 24 HTML; SHA-256 5e67359269828d305fd363264149448abcca99ae7bc5b03076df3a4cfbe9fc61 |
| Lighthouse sampled quality | PASS | All 24 reports A100/BP100/SEO100; contrast and console audits PASS; TBT/CLS medians 0 |
| Mobile comparison | No regression in measured targets | Homepage TBT median 0 ms; Plot Perimeter LCP 1,532.3 ms vs baseline 1,654.0 ms (−121.7 ms) |
| Manual acceptance | USER-REPORTED VERIFIED PASS | Android/latest Chrome, iPhone 17/latest Safari, hardware keyboard, NVDA, VoiceOver; versions/checklist notes absent |

Lighthouse scope is four representative routes × two viewports × three samples. It is not a 32-route Lighthouse audit, CrUX/field Core Web Vitals report, Google ranking result or Search Console indexing confirmation.

## 3. Cross-document drift found and corrected

| Document | Drift found | Reconciliation |
|---|---|---|
| README.md | Pointed to PR #35 single-run audit as current; said manual acceptance remained NOT VERIFIED; older release checkpoint | Replaced with current main/app/deployment SHAs, PR #41 CI, PR #39 live smoke, three-sample Lighthouse, user-reported manual acceptance and remaining gates |
| docs/QA_TRACKER.md | Header and matrix described PR #28/#32 draft, pending Lighthouse and NOT RUN manual checks | Added authoritative current overlay and QA-001…QA-016 status table; retained old run ledger as history |
| docs/PROJECT_STATE.md | Header/next sequence and later sections identified older deployed main and work already completed | Updated current header and inserted a single authoritative state block; older chronology marked historical |
| docs/RELEASE_ACCEPTANCE_2026-12-06.md | Latest checkpoint stopped at PR #36/#35 and listed manual acceptance/reconciliation as future work | Added superseding PR #39 three-sample and PR #41 main checkpoint |
| docs/MANUAL_ACCESSIBILITY_ACCEPTANCE.md | Blanket NOT VERIFIED summary conflicted with explicit 2026-12-06 user report | Added user-reported status overlay; left row-level checklist values unfilled because detailed outcomes were not supplied |
| docs/PROGRESS_TRACKER.md | No latest manual/Lighthouse/deployment reconciliation pointer | Added evidence pointer; weighted values deliberately unchanged |

## 4. Current QA disposition

- **PASS:** cross-browser CI, GitHub Pages deployment, 32-route live smoke, sampled three-run Lighthouse quality/performance checks and targeted accessibility automation.
- **USER-REPORTED VERIFIED PASS:** physical Android, iPhone 17, hardware keyboard, NVDA and VoiceOver.
- **PARTIAL / NOT VERIFIED:** source-based privacy/security review is now documented in [PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md](PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md); provider logs, Google Fonts assessment, dependency/security assessment and qualified legal review remain open.
- **OPEN / NOT VERIFIED:** Google Search Console property/submission/processing/indexing; jurisdiction-specific regional-unit source approvals and test vectors; detailed manual session metadata and route/checklist traceability.
- **Not claimed:** full WCAG conformance, field Core Web Vitals, search ranking/indexing, complete 32-route Lighthouse coverage or regional-unit correctness.

The manual acceptance note is accepted as a user declaration. It omits OS/browser/AT versions, test IDs, exact routes and observed announcement notes, so it is not independently reproducible. This is an evidence-quality gap, not a reason to erase the reported PASS.

## 5. Remaining gates — ordered plan

### Gate A — Privacy, security, provider and legal review
**Priority: High | Status: PARTIAL / NOT VERIFIED**

1. Completed scoped source review of IndexedDB workspace, JSON import/restore, CSV export, Clipboard use, service-worker cache boundaries, public feedback and runtime network APIs. See [PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md](PRIVACY_SECURITY_TECHNICAL_REVIEW_2026-12-06.md).
2. Remaining: review the third-party Google Fonts request and hosting/provider data-handling/logging scope using current provider documentation.
3. Remaining: dependency/SCA, infrastructure/headers and broader security testing with defined scope.
4. Remaining: qualified legal/privacy review of Privacy, Contact, About and Disclaimer wording. Source guards and this technical review do not establish legal adequacy or a completed security certification.

### Gate B — Google Search Console and organic indexing
**Priority: High | Status: NOT VERIFIED**

1. Verify the URL-prefix property for the production GitHub Pages URL.
2. Submit the live sitemap.xml through Search Console.
3. Inspect representative Bengali and English URLs; record fetch/indexing/canonical status and exclusions.
4. Monitor indexed pages and search performance. Lighthouse SEO 100 and HTTP smoke do not prove indexing or ranking.

### Gate C — Regional-unit source approval
**Priority: High before enabling regional units | Status: BLOCKED BY EVIDENCE**

1. Build a jurisdiction-specific matrix for Bangladesh and India states/regions where definitions differ.
2. For every factor, record authoritative source, exact definition, geographic scope, effective date and provenance.
3. Add independent known-answer vectors and boundary tests.
4. Keep Katha, Bigha, Decimal/Shotok and other ambiguous units disabled until the matrix and vectors pass review.

### Gate D — Manual acceptance evidence enrichment
**Priority: Medium | Status: USER-REPORTED PASS; METADATA INCOMPLETE**

1. Preserve the reported Android, iPhone 17, hardware keyboard, NVDA and VoiceOver PASS.
2. If a formal audit trail is required, add device/OS/browser/AT versions, test date, checklist IDs, routes and short written observations.
3. Screenshots are not required; written records are acceptable.
4. Do not claim independent observation or full WCAG conformance from the user report alone.

### Gate E — Product roadmap and implementation packages
**Priority: After release gates are reconciled | Status: PLANNING**

1. Re-read docs/PROJECT_MASTER_PLAN.md, docs/CALCULATOR_INVENTORY.md and docs/PROGRESS_TRACKER.md.
2. Select the next feature package from the approved roadmap; define formula/source assumptions, routes, bilingual content, automated acceptance and release evidence before implementation.
3. Preserve the no-duplicate-engine/registry architecture and do not add unapproved regional factors.
4. Award weighted progress only when existing package-level subcriteria are met.

## 6. Formal progress — unchanged

- Core Release Work: **24.5 / 60 = 40.83%**
- Full Product Vision: **24.5 / 100 = 24.5%**
- Verified Release Gate: **0 complete packages**

These are weighted implementation-work measures, not a release-readiness score. Documentation, QA, CI and deployment evidence do not independently earn product implementation points.

## 7. Audit limitations

- This audit reconciles repository documents and GitHub Actions evidence available at the stated main SHA; the later privacy/security review is a separate source inspection. It does not replace a provider or legal audit.
- Manual sessions were not independently witnessed.
- Search Console account data, provider/legal records and regional-unit authoritative approvals were not available in this audit.

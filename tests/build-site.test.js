import test from "node:test";
import assert from "node:assert/strict";
import { access, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { buildSite } from "../scripts/build-site.js";
import { BILINGUAL_PAIRS, POLICY_PAGE_PAIRS } from "../scripts/bilingual-routes.js";
import { INDEXABLE_ROUTES } from "../scripts/generate-sitemap.js";
import { HINDI_UI, HINDI_TOOL_CONTENT } from "../src/hindi-content.js";

const baseUrl = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";

test("production build emits canonical, reciprocal hreflang and sitemap in isolated output", async () => {
  const tempRoot = await mkdtemp(join(tmpdir(), "ban-ind-pages-build-"));
  const outputDir = resolve(tempRoot, "dist");
  try {
    const result = await buildSite({ baseUrl, outputDir });
    assert.equal(result.routeCount, 50);
    assert.equal(result.baseUrl, baseUrl);

    for (const route of INDEXABLE_ROUTES) {
      const file = route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
      const html = await readFile(join(outputDir, file), "utf8");
      const canonical = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)">/g)];
      assert.equal(canonical.length, 1, file + " must have exactly one canonical");
      assert.equal(canonical[0][1], new URL(route, baseUrl).href, file + " canonical must be self-referencing");
      const isCalculatorRoute = route === "" || route === "en/" || route === "hi/" || route.startsWith("calculators/") || route.startsWith("en/calculators/") || route.startsWith("hi/calculators/");
      if (isCalculatorRoute) {
        assert.equal((html.match(/data-critical-css/g) || []).length, 0, file + " must not inline the experimental critical CSS while layout stability is restored");
        const expectedStylesheetHref = route.startsWith("en/calculators/") || route.startsWith("hi/calculators/") ? "../../styles.css" : route.startsWith("calculators/") ? "../styles.css" : route === "en/" || route === "hi/" ? "../styles.css" : "styles.css";
        assert.ok(html.includes(`href="${expectedStylesheetHref}"`) || html.includes(`href="./${expectedStylesheetHref}"`), file + " must load the stable full stylesheet in normal document flow");
      } else {
        assert.equal((html.match(/data-critical-css/g) || []).length, 0, file + " content pages must not receive calculator critical CSS");
        assert.ok(html.includes("pages.css"), file + " must retain its content stylesheet");
      }
      assert.equal((html.match(/hreflang=/g) || []).length, (BILINGUAL_PAIRS.some(pair => pair.bn === route || pair.en === route || pair.hi === route) || POLICY_PAGE_PAIRS.some(pair => pair.bn === route || pair.hi === route)) ? 3 : 0);
    }

    for (const pair of [...BILINGUAL_PAIRS, ...POLICY_PAGE_PAIRS]) {
      const bnFile = pair.bn === "" ? "index.html" : pair.bn.endsWith("/") ? pair.bn + "index.html" : pair.bn;
      const enFile = pair.en.endsWith("/") ? pair.en + "index.html" : pair.en.split("?")[0];
      const hiFile = pair.hi.endsWith("/") ? pair.hi + "index.html" : pair.hi;
      const [bnHtml, enHtml, hiHtml] = await Promise.all([
        readFile(join(outputDir, bnFile), "utf8"),
        readFile(join(outputDir, enFile), "utf8"),
        readFile(join(outputDir, hiFile), "utf8")
      ]);
      const expected = [
        new URL(pair.bn, baseUrl).href,
        new URL(pair.en, baseUrl).href,
        new URL(pair.hi, baseUrl).href
      ];
      for (const html of [bnHtml, enHtml, hiHtml]) {
        const alternates = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="(?:bn|en|hi)"\s+href="([^"]+)">/g)].map(match => match[1]);
        assert.deepEqual(alternates, expected);
      }
    }

    const sitemap = await readFile(join(outputDir, "sitemap.xml"), "utf8");
    assert.equal((sitemap.match(/<loc>/g) || []).length, 50);
    for (const route of ["hi/about.html", "hi/contact.html", "hi/privacy.html", "hi/disclaimer.html"]) await access(join(outputDir, route));
    await access(join(outputDir, "src/app.js"));
    await access(join(outputDir, "src/workspace.js"));
    await access(join(outputDir, "src/hindi-content.js"));
    await access(join(outputDir, "src/pwa.js"));
    await access(join(outputDir, "manifest.webmanifest"));
    await access(join(outputDir, "service-worker.js"));
    await access(join(outputDir, "offline.html"));
    await access(join(outputDir, "icons/icon.svg"));
    await access(join(outputDir, "calculators/area-converter.html"));
    await access(join(outputDir, "en/calculators/ownership-share.html"));
    await access(join(outputDir, "hi/index.html"));
    await access(join(outputDir, "hi/calculators/ownership-share.html"));
    await access(join(outputDir, "calculators/polygon-area.html"));
    await access(join(outputDir, "calculators/plot-perimeter.html"));
    await access(join(outputDir, "en/calculators/polygon-area.html"));
    await access(join(outputDir, "en/calculators/plot-perimeter.html"));
    await access(join(outputDir, "calculators/rect-perimeter.html"));
    await access(join(outputDir, "en/calculators/rect-perimeter.html"));
    await access(join(outputDir, "calculators/plot-price-comparison.html"));
    await access(join(outputDir, "en/calculators/plot-price-comparison.html"));
    await access(join(outputDir, "calculators/map-scale.html"));
    await access(join(outputDir, "en/calculators/map-scale.html"));
    await access(join(outputDir, "calculators/circle-area.html"));
    await access(join(outputDir, "en/calculators/circle-area.html"));
    await access(join(outputDir, "calculators/trapezoid-area.html"));
    await access(join(outputDir, "en/calculators/trapezoid-area.html"));
    await access(join(outputDir, "calculators/multi-plot-area.html"));
    await access(join(outputDir, "en/calculators/multi-plot-area.html"));
    await access(join(outputDir, "privacy.html"));
    await assert.rejects(access(join(outputDir, "docs")), /ENOENT/);
    await assert.rejects(access(join(outputDir, "tests")), /ENOENT/);
  } finally {
    await rm(tempRoot, { recursive: true, force: true });
  }
});

test("production build refuses unverified or invalid Pages base URLs", async () => {
  const tempRoot = await mkdtemp(join(tmpdir(), "ban-ind-pages-invalid-"));
  try {
    await assert.rejects(buildSite({ baseUrl: "https://example.com/" }), /host must be/);
    await assert.rejects(buildSite({ baseUrl: "" }), /required/);
  } finally {
    await rm(tempRoot, { recursive: true, force: true });
  }
});


test("production build emits complete Hindi calculator content in raw HTML and metadata", async () => {
  const tempRoot = await mkdtemp(join(tmpdir(), "ban-ind-hindi-static-"));
  const outputDir = resolve(tempRoot, "dist");
  try {
    await buildSite({ baseUrl, outputDir });
    for (const pair of BILINGUAL_PAIRS.filter(item => item.tool)) {
      const file = pair.hi;
      const html = await readFile(join(outputDir, file), "utf8");
      const content = HINDI_TOOL_CONTENT[pair.tool];
      const suffix = pair.tool[0].toUpperCase() + pair.tool.slice(1);
      const expected = [
        content.title,
        content.seoTitle,
        content.seoDescription,
        HINDI_UI["desc" + suffix],
        HINDI_UI["formula" + suffix],
        content.example,
        content.faq[0],
        content.faq[1]
      ];
      for (const value of expected) assert.ok(html.includes(value), file + " must contain raw Hindi text: " + value);
      assert.ok(html.includes('lang="hi"'), file + " must declare Hindi");
      assert.ok(!html.includes("Compare two land offers using price per square metre."), file + " must not ship the generic English fallback");
    }
    const quadrilateral = await readFile(join(outputDir, "hi/calculators/quadrilateral-area.html"), "utf8");
    assert.ok(quadrilateral.includes("किसी भी दो भुजाओं का योग तीसरी भुजा से बड़ा होना चाहिए"), "Hindi quadrilateral formula must disclose triangle inequalities");
  } finally {
    await rm(tempRoot, { recursive: true, force: true });
  }
});

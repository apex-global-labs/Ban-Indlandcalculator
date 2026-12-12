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
    assert.equal(result.routeCount, 54);
    assert.equal(result.baseUrl, baseUrl);

    for (const route of INDEXABLE_ROUTES) {
      const file = route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
      const html = await readFile(join(outputDir, file), "utf8");
      const canonical = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)">/g)];
      assert.equal(canonical.length, 1, file + " must have exactly one canonical");
      assert.equal(canonical[0][1], new URL(route, baseUrl).href, file + " canonical must be self-referencing");
      assert.match(html, /data-authority-guides/, file + " must link to the four public authority guides");
      const localAnchors = [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)].map(match => match[1]);
      for (const href of localAnchors) {
        const target = new URL(href, new URL(route, baseUrl));
        if (target.origin === new URL(baseUrl).origin) assert.doesNotMatch(target.pathname, /\.html$/i, file + " must not expose internal .html links: " + href);
      }
      const footerGuidePosition = html.indexOf("data-authority-guides");
      const footerMetaPosition = html.indexOf('class="footer-meta"');
      assert.ok(footerMetaPosition > footerGuidePosition, file + " copyright/maintainer line must be the final footer row");
      assert.ok(html.includes('© <span id="year">2026</span> <span>Ban-Ind Land Calculator Pro</span>'), file + " must show the brand, not the raw maintainer translation key");
      if (/^(?:en\/|hi\/)?calculators\//.test(route)) {
        assert.ok(route.endsWith("/"), file + " calculator routes must be clean trailing-slash URLs");
        assert.doesNotMatch(html, /href="[^"]*calculators\/[a-z0-9-]+\.html"/i, file + " must not link to .html calculator URLs");
      }
      const isCalculatorRoute = route === "" || route === "en/" || route === "hi/" || route.startsWith("calculators/") || route.startsWith("en/calculators/") || route.startsWith("hi/calculators/");
      if (isCalculatorRoute) {
        assert.doesNotMatch(html, /<a class="brand"[^>]*(?:aria-label|data-i18n-aria-label)=/i, file + " brand accessible name must come from visible text without a conflicting aria-label");
        assert.equal((html.match(/data-critical-css/g) || []).length, 0, file + " must not inline the experimental critical CSS while layout stability is restored");
        const stylesheetHrefs = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/gi)].map(match => match[1]);
        assert.ok(stylesheetHrefs.some(href => new URL(href, new URL(route, baseUrl)).pathname.endsWith("/styles.css")), file + " must load the stable full stylesheet in normal document flow");
      } else {
        assert.equal((html.match(/data-critical-css/g) || []).length, 0, file + " content pages must not receive calculator critical CSS");
        assert.ok(html.includes("pages.css"), file + " must retain its content stylesheet");
      }
      assert.equal((html.match(/hreflang=/g) || []).length, (BILINGUAL_PAIRS.some(pair => pair.bn === route || pair.en === route || pair.hi === route) || POLICY_PAGE_PAIRS.some(pair => pair.bn === route || pair.hi === route)) ? 4 : 0);
    }

    for (const pair of [...BILINGUAL_PAIRS, ...POLICY_PAGE_PAIRS]) {
      const bnFile = pair.bn === "" ? "index.html" : pair.bn.endsWith("/") ? pair.bn + "index.html" : pair.bn;
      const enPath = pair.en.split("?")[0];
      const enFile = enPath.endsWith("/") ? enPath + "index.html" : enPath;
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
    assert.equal((sitemap.match(/<loc>/g) || []).length, 54);
    for (const route of ["hi/about.html", "hi/contact.html", "hi/privacy.html", "hi/disclaimer.html"]) await access(join(outputDir, route));
    await access(join(outputDir, "src/app.js"));
    await access(join(outputDir, "src/workspace.js"));
    await access(join(outputDir, "src/workspace-loader.js"));
    await access(join(outputDir, "src/hindi-content.js"));
    for (const route of ["", "en/", "hi/"]) {
      const routeFile = route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
      const html = await readFile(join(outputDir, routeFile), "utf8");
      assert.match(html, /src="[^"]*workspace-loader\.js"/, `lazy workspace loader must be present in ${routeFile}`);
      assert.doesNotMatch(html, /src="[^"]*workspace\.js"/, `workspace module must not be eagerly loaded in ${routeFile}`);
    }
    await access(join(outputDir, "src/pwa.js"));
    await access(join(outputDir, "manifest.webmanifest"));
    await access(join(outputDir, "service-worker.js"));
    const offlineHtml = await readFile(join(outputDir, "offline.html"), "utf8");
    assert.doesNotMatch(offlineHtml, /href=["'][^"']*\\.html(?:[?#"'])/i, "offline page must not link to .html routes");
    const builtManifest = JSON.parse(await readFile(join(outputDir, "manifest.webmanifest"), "utf8"));
    assert.equal(builtManifest.start_url, "./", "PWA must start at the clean homepage URL");
    await access(join(outputDir, "offline.html"));
    await access(join(outputDir, "icons/icon.svg"));
    await access(join(outputDir, "calculators/area-converter.html"));
    await access(join(outputDir, "calculators/area-converter/index.html"));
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
    for (const guide of ["bangladesh-land-units.html", "assam-land-units.html", "coordinate-polygon-measurement.html", "land-measurement-checklist.html"]) {
      const slug = guide.replace(/\.html$/i, "");
      const legacyRedirect = join(outputDir, "guides", guide);
      const guidePath = join(outputDir, "guides", slug, "index.html");
      await access(legacyRedirect);
      const redirectHtml = await readFile(legacyRedirect, "utf8");
      assert.match(redirectHtml, /name="robots" content="noindex"/);
      assert.match(redirectHtml, /<meta http-equiv="refresh"/);
      const guideHtml = await readFile(guidePath, "utf8");
      assert.match(guideHtml, /data-authority-guides/);
      assert.match(guideHtml, /<link rel="canonical"/);
    }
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
      const file = pair.hi.endsWith("/") ? pair.hi + "index.html" : pair.hi;
      const html = await readFile(join(outputDir, file), "utf8");
      const content = HINDI_TOOL_CONTENT[pair.tool];
      const suffix = pair.tool === "quadrilateral" ? "Quad" : pair.tool[0].toUpperCase() + pair.tool.slice(1);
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
    const homepage = await readFile(join(outputDir, "hi/index.html"), "utf8");
    assert.ok(homepage.includes('<html lang="hi">'), "Hindi homepage must declare Hindi");
    assert.ok(homepage.includes("<title>Ban-Ind Land Calculator Pro | भूमि क्षेत्रफल कैलकुलेटर</title>"), "Hindi homepage must contain its localized title");
    assert.ok(homepage.includes('name="description" content="भूमि का क्षेत्रफल निकालें'), "Hindi homepage must contain its localized meta description");
    for (const value of [
      "भूमि की माप और गणना आसानी से करें",
      "बांग्लादेश और भारत • भूमि उपकरण",
      "परिणाम प्रारंभिक अनुमान के लिए हैं",
      "मेरी भूमि गणना Workspace",
      "हल किया हुआ उदाहरण",
      "अक्सर पूछे जाने वाले प्रश्न"
    ]) assert.ok(homepage.includes(value), "Hindi homepage must contain raw Hindi content: " + value);

    const policyExpectations = [
      { file: "hi/about/index.html", title: "हमारे बारे में | Ban-Ind Land Calculator Pro", description: "Ban-Ind Land Calculator Pro का उद्देश्य, सुविधाएँ और सीमाएँ जानें।", h1: "हमारे बारे में", body: "बांग्लादेश और भारत के लोगों के लिए बनाया गया एक स्वतंत्र भूमि मापन और गणना सहायक" },
      { file: "hi/contact/index.html", title: "संपर्क | Ban-Ind Land Calculator Pro", description: "Ban-Ind Land Calculator Pro में समस्या रिपोर्ट करने या सुधार का सुझाव देने के तरीके।", h1: "संपर्क करें", body: "वर्तमान में सत्यापित सार्वजनिक संपर्क माध्यम GitHub Issues है।" },
      { file: "hi/privacy/index.html", title: "गोपनीयता नीति | Ban-Ind Land Calculator Pro", description: "Ban-Ind Land Calculator Pro कैलकुलेटर इनपुट, स्थानीय Workspace और तृतीय-पक्ष सेवाओं को कैसे संभालता है।", h1: "गोपनीयता नीति", body: "इसी उपकरण के इसी ब्राउज़र की IndexedDB में सहेजे जाते हैं।" },
      { file: "hi/disclaimer/index.html", title: "उपयोग की शर्तें और अस्वीकरण | Ban-Ind Land Calculator Pro", description: "भूमि गणना के परिणामों की सीमाएँ, सटीकता और कानूनी सावधानियाँ।", h1: "उपयोग की शर्तें और अस्वीकरण", body: "दोनों त्रिभुज वैध होने चाहिए और विकर्ण आकृति के अंदर होना चाहिए।" }
    ];
    for (const page of policyExpectations) {
      const html = await readFile(join(outputDir, page.file), "utf8");
      assert.ok(html.includes('<html lang="hi">'), page.file + " must declare Hindi");
      assert.ok(html.includes("<title>" + page.title + "</title>"), page.file + " must contain its localized title");
      assert.ok(html.includes('name="description" content="' + page.description + '"'), page.file + " must contain its localized meta description");
      assert.ok(html.includes("<h1>" + page.h1 + "</h1>"), page.file + " must contain its localized main heading");
      assert.ok(html.includes(page.body), page.file + " must contain meaningful Hindi body content");
    }
    const quadrilateral = await readFile(join(outputDir, "hi/calculators/quadrilateral-area/index.html"), "utf8");
    assert.ok(quadrilateral.includes("किसी भी दो भुजाओं का योग तीसरी भुजा से बड़ा होना चाहिए"), "Hindi quadrilateral formula must disclose triangle inequalities");
  } finally {
    await rm(tempRoot, { recursive: true, force: true });
  }
});

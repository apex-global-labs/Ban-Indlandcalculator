import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative as relativePath, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";
import { INDEXABLE_ROUTES } from "../scripts/generate-sitemap.js";
import { HINDI_TOOL_CONTENT } from "../src/hindi-content.js";

async function pressEnterForCalculatorNavigation(page) {
  const navigation = page.waitForNavigation({ waitUntil: "domcontentloaded" });
  await page.keyboard.press("Enter");
  await navigation;
}

async function clickCalculatorLink(page, selector) {
  const navigation = page.waitForNavigation({ waitUntil: "domcontentloaded" });
  await page.locator(selector).click();
  await navigation;
}

async function clickLanguageAndWait(page) {
  const current = await page.locator("html").getAttribute("lang");
  const expected = ({ bn: "en", en: "hi", hi: "bn" })[current];
  await page.locator("#language-toggle").click();
  await page.waitForFunction(lang => document.documentElement.lang === lang, expected);
}

const root = process.cwd();
let server;
let browser;
let baseUrl;

test("browser smoke: all thirteen calculators, language, theme and mobile layout", async (t) => {
  server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const projectPrefix = "/Ban-Indlandcalculator";
      const sitePath = pathname === projectPrefix ? "/" : pathname.startsWith(projectPrefix + "/") ? pathname.slice(projectPrefix.length) : pathname;
      const relative = sitePath === "/" ? "index.html" : sitePath === "/en/" ? "en/index.html" : sitePath === "/hi/" ? "hi/index.html" : sitePath.endsWith("/") ? sitePath.replace(/^\/+/, "").slice(0, -1) + ".html" : sitePath.replace(/^\/+/, "");
      const filePath = normalize(join(root, relative));
      const pathFromRoot = relativePath(root, filePath);
      if (pathFromRoot.startsWith("..") || isAbsolute(pathFromRoot)) throw new Error("Invalid path");
      let body = await readFile(filePath);
      if (extname(filePath) === ".html") {
        const localBase = pathname === projectPrefix || pathname.startsWith(projectPrefix + "/") ? baseUrl + projectPrefix + "/" : baseUrl + "/";
        const sourceUrl = new URL(relative, localBase);
        body = Buffer.from(body.toString("utf8").replace(/\b(href|src)=(['"])(.*?)\2/gi, (match, attribute, quote, value) => {
          if (!value || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value)) return match;
          let target;
          try { target = new URL(value, sourceUrl); } catch { return match; }
          if (target.origin !== sourceUrl.origin) return match;
          if (/\/index\.html$/i.test(target.pathname)) target.pathname = target.pathname.replace(/index\.html$/i, "");
          else if (/\.html$/i.test(target.pathname)) target.pathname = target.pathname.replace(/\.html$/i, "") + "/";
          return attribute + "=" + quote + target.href + quote;
        }), "utf8");
      }
      const mime = extname(filePath) === ".html" ? "text/html" :
        extname(filePath) === ".css" ? "text/css" :
        extname(filePath) === ".js" ? "text/javascript" : "application/octet-stream";
      res.writeHead(200, { "content-type": mime }); res.end(body);
    } catch {
      res.writeHead(404); res.end("Not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browserType = ({ chromium, firefox, webkit })[process.env.PLAYWRIGHT_BROWSER || "chromium"];
  if (!browserType) throw new Error(`Unsupported PLAYWRIGHT_BROWSER: ${process.env.PLAYWRIGHT_BROWSER}`);
  browser = await browserType.launch({ headless: true });
  t.after(async () => {
    await browser?.close();
    if (server?.listening) {
      const closed = new Promise((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve());
      });
      server.closeAllConnections?.();
      await closed;
    }
  });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async text => { window.__copiedText = text; } }
    });
  });
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.goto(baseUrl);
  await page.locator("#tool-title").waitFor();
  assert.equal(await page.locator('.tool-tab[data-tool="rectangle"]').evaluate(node => node.tagName), "A",
    "calculator tabs must be real navigation links, not in-place buttons");
  assert.equal(await page.locator('.tool-tab[data-tool="rectangle"]').getAttribute("href"),
    "/calculators/rectangle-area/",
    "Bengali homepage tab must point to its dedicated calculator URL");
  await clickCalculatorLink(page, '.tool-tab[data-tool="rectangle"]');
  await page.waitForURL(/\/calculators\/rectangle-area\/$/);
  assert.equal(await page.locator("body").getAttribute("data-tool"), "rectangle",
    "selecting a calculator tab must navigate to the matching dedicated page");
  assert.equal(await page.locator('.tool-tab[data-tool="triangle"]').getAttribute("href"),
    "/calculators/triangle-area/",
    "related calculator navigation must stay on the Bengali route family");
  await page.goto(baseUrl);
  await page.locator("#tool-title").waitFor();
  assert.equal(await page.locator("a.brand").getAttribute("aria-label"), null,
    "brand accessible name must be provided by its visible text");
  await clickLanguageAndWait(page);
  assert.equal(await page.locator('.tool-tab[data-tool="rectangle"]').getAttribute("href"),
    "/en/calculators/rectangle-area/",
    "switching language must update calculator navigation to the selected language");
  assert.equal(await page.locator("a.brand").getAttribute("aria-label"), null,
    "changing language must not restore an overriding brand aria-label");
  // The English landing page is a separate crawlable URL with English source metadata and content.
  await page.goto(new URL("en/", baseUrl).toString());
  await page.locator("#tool-title").waitFor();
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.ok((await page.title()).includes("Land Area Calculators"));
  assert.match(await page.locator('meta[name="description"]').getAttribute("content"), /Calculate land area/);
  assert.ok((await page.locator("#worked-example").innerText()).startsWith("Example:"));
  assert.match(await page.locator("#faq-question").innerText(), /Katha, Chotak and Bigha/);
  assert.match(await page.locator("#formula-explanation").innerText(), /m²/);
  const englishHomeSchema = JSON.parse(await page.locator('script[type="application/ld+json"]').nth(0).textContent());
  assert.equal(englishHomeSchema["@type"], "WebApplication");
  assert.equal(englishHomeSchema.inLanguage, "en");
  assert.ok(englishHomeSchema.name && englishHomeSchema.description);
  assert.equal(await page.locator("a[href]").evaluateAll(anchors => anchors.filter(anchor => new URL(anchor.href).pathname === "/").length), 1);
  await page.goto(baseUrl);
  await page.locator("#tool-title").waitFor();
  assert.equal(await page.locator(".footer-links a[href]").evaluateAll(anchors => anchors.filter(anchor => new URL(anchor.href).pathname.includes("/calculators/") && new URL(anchor.href).pathname.endsWith("/")).length), 13);
  await page.goto(new URL("en/", baseUrl).toString());
  assert.equal(await page.locator(".footer-links a[href]").evaluateAll(anchors => anchors.filter(anchor => new URL(anchor.href).pathname.includes("/calculators/") && new URL(anchor.href).pathname.endsWith("/")).length), 13);
  // Every calculator has a dedicated Bengali and English URL with unique metadata,
  // correct active tool, worked example, FAQ and related-tool navigation.
  const staticSeoTitles = new Set();
  const staticSeoDescriptions = new Set();
  const routes = [
    ["area-converter","converter","Area unit converter","জমির একক রূপান্তর"],
    ["rectangle-area","rectangle","Rectangle land area","আয়তাকার জমির ক্ষেত্রফল"],
    ["triangle-area","triangle","Triangle Land Area","ত্রিভুজের ক্ষেত্রফল"],
    ["quadrilateral-area","quadrilateral","Quadrilateral Land Area","চার বাহু ও কর্ণ দিয়ে ক্ষেত্রফল"],
    ["ownership-share","ownership","Ownership share calculator","মালিকানার অংশের হিসাব"],
    ["polygon-area","polygon","Polygon Area Calculator","বহুভুজের ক্ষেত্রফল ক্যালকুলেটর"],
    ["plot-perimeter","perimeter","Land Plot Perimeter","জমির পরিসীমা"],
    ["rect-perimeter","rectPerimeter","Rectangle Perimeter Calculator","আয়তাকার জমির পরিসীমা"],
    ["plot-price-comparison","plotPrice","Plot Price per Square Metre Comparison","জমির প্রতি বর্গমিটার দাম তুলনা"],
    ["map-scale","mapScale","Map Scale Calculator","মানচিত্রের স্কেল ক্যালকুলেটর"],
    ["circle-area","circleArea","Circle Area Calculator","বৃত্তাকার জমির ক্ষেত্রফল ক্যালকুলেটর"],
    ["trapezoid-area","trapezoidArea","Trapezoid Area Calculator","ট্রাপিজিয়ামের ক্ষেত্রফল ক্যালকুলেটর"],
    ["multi-plot-area","multiPlotArea","Multiple Plot Area Aggregator","একাধিক প্লটের মোট ক্ষেত্রফল ক্যালকুলেটর"]
  ];
  for (const [slug,tool,enTitle,bnTitle] of routes) {
    for (const [lang,pathPrefix,expectedTitle] of [["bn","calculators/",bnTitle],["en","en/calculators/",enTitle],["hi","hi/calculators/",HINDI_TOOL_CONTENT[tool].seoTitle]]) {
      const sourceHtml = await readFile(join(root, pathPrefix + slug + ".html"), "utf8");
      assert.ok(sourceHtml.toLowerCase().includes(expectedTitle.toLowerCase()), lang + " " + slug + " static title should contain " + expectedTitle);
      assert.ok(sourceHtml.includes('property="og:type" content="website"'), lang + " " + slug + " should declare Open Graph website type");
      assert.ok(sourceHtml.includes('property="og:site_name" content="Ban-Ind Land Calculator Pro"'));
      const pageTitle = sourceHtml.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
      assert.ok(pageTitle && sourceHtml.includes('property="og:title" content="' + pageTitle + '"'), lang + " " + slug + " Open Graph title should match page title");
      assert.ok(sourceHtml.includes('property="og:description" content="'), lang + " " + slug + " should have an Open Graph description");
      assert.ok(sourceHtml.includes('property="og:locale" content="' + (lang === "en" ? "en_US" : lang === "hi" ? "hi_IN" : "bn_BD") + '"'));
      assert.ok(sourceHtml.includes('name="twitter:card" content="summary"'), lang + " " + slug + " should declare a social card type");
      assert.ok(sourceHtml.includes('name="twitter:title" content="' + pageTitle + '"'), lang + " " + slug + " social title should match page title");
      assert.ok(sourceHtml.includes('name="twitter:description" content="'), lang + " " + slug + " should have a social description");
      assert.ok(sourceHtml.includes('data-tool="' + tool + '"'));
      assert.ok(sourceHtml.includes('id="worked-example">'));
      assert.ok(sourceHtml.includes('id="faq-question">'));
      assert.ok(sourceHtml.includes('id="faq-answer">'));
      const exampleChecks = {
        "area-converter": lang === "en" ? "1 acre = 43,560 square feet" : "১ একর = ৪৩,৫৬০ বর্গফুট",
        "rectangle-area": lang === "en" ? "20 × 30 = 600 m²" : "২০ × ৩০ = ৬০০ বর্গমিটার",
        "triangle-area": lang === "en" ? "½ × 10 × 8 = 40 m²" : "½ × ১০ × ৮ = ৪০ বর্গমিটার",
        "quadrilateral-area": lang === "en" ? "total area is 24 m²" : "মোট ২৪ বর্গমিটার",
        "ownership-share": lang === "en" ? "250 m² (25%)" : "২৫০ বর্গমিটার (২৫%)",
        "polygon-area": lang === "en" ? "produce an area of 12 m²" : "ক্ষেত্রফল ১২ বর্গমিটার",
        "plot-perimeter": lang === "en" ? "total perimeter of 70 metres" : "মোট পরিসীমা ৭০ মিটার",
        "rect-perimeter": lang === "en" ? "60 m" : "৬০ মিটার",
        "plot-price-comparison": lang === "en" ? "5,000 per m²" : "৫,০০০ টাকা/m²",
        "map-scale": lang === "en" ? "1,000 metres or 1 kilometre" : "১,০০০ মিটার বা ১ কিলোমিটার",
        "circle-area": lang === "en" ? "153.94 m²" : "১৫৩.৯৪ বর্গমিটার",
        "trapezoid-area": lang === "en" ? "32 m²" : "৩২ বর্গমিটার",
        "multi-plot-area": lang === "en" ? "combined area of 400 m²" : "মোট ক্ষেত্রফল = ৪০০ বর্গমিটার"
      };
      assert.ok(sourceHtml.includes(lang === "hi" ? HINDI_TOOL_CONTENT[tool].example : exampleChecks[slug]), lang + " " + slug + " worked example must contain the checked result");
      if (slug === "rectangle-area" && lang !== "hi") {
        assert.ok(sourceHtml.includes(lang === "en" ? "Convert each length measurement to metres" : "দৈর্ঘ্যের একককে মিটারে রূপান্তর করুন"));
        assert.ok(!sourceHtml.includes(lang === "en" ? "area or length units" : "ক্ষেত্রফল একক রূপান্তর টুল"));
      }
      const schemaStartTag = '<script type="application/ld+json">';
      const schemaStart = sourceHtml.indexOf(schemaStartTag);
      const schemaEnd = sourceHtml.indexOf("</script>", schemaStart);
      assert.ok(schemaStart >= 0 && schemaEnd > schemaStart, lang + " " + slug + " must include static JSON-LD");
      const schema = JSON.parse(sourceHtml.slice(schemaStart + schemaStartTag.length, schemaEnd));
      assert.equal(schema["@type"], "WebApplication");
      assert.equal(schema.inLanguage, lang);
      assert.ok(schema.name && schema.description && schema.applicationCategory);
      const titleStart = sourceHtml.indexOf("<title>") + 7;
      const titleEnd = sourceHtml.indexOf("</title>", titleStart);
      const staticTitle = titleStart >= 7 && titleEnd > titleStart ? sourceHtml.slice(titleStart, titleEnd) : "";
      const staticDescription = (sourceHtml.match(/<meta id="meta-description" name="description" content="([^"]*)"/i) || [])[1] || "";
      assert.ok(staticTitle.length >= 20, lang + " " + slug + " must have a source-level title");
      assert.ok(staticDescription.length >= 50, lang + " " + slug + " must have a useful source-level meta description");
      staticSeoTitles.add(staticTitle);
      staticSeoDescriptions.add(staticDescription);
      await page.goto(new URL(pathPrefix + slug + "/", baseUrl).toString(), { waitUntil: "domcontentloaded" });
      await page.locator("#tool-title").waitFor();
      await page.locator(".tool-tab[data-tool=\"" + tool + "\"][aria-current=\"page\"]").waitFor({ state: "attached" });
      assert.equal(await page.locator("html").getAttribute("lang"), lang);
      assert.equal(await page.locator("body").getAttribute("data-tool"), tool);
      const breadcrumb = page.locator('nav.breadcrumbs[aria-label]');
      assert.equal(await breadcrumb.count(), 1, lang + " " + slug + " should expose one breadcrumb navigation");
      assert.equal(await breadcrumb.locator("ol > li").count(), 2);
      assert.ok((await breadcrumb.locator('li[aria-current="page"]').innerText()).length >= 5);
      const renderedSchema = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());
      assert.equal(renderedSchema["@type"], "WebApplication");
      assert.equal(renderedSchema.inLanguage, lang);
      assert.ok((await page.title()).toLowerCase().includes(expectedTitle.toLowerCase()), lang + " " + slug + " title should contain " + expectedTitle + "; got " + await page.title());
      assert.ok((await page.locator('meta[name="description"]').getAttribute("content")).length >= 35);
      assert.equal(await page.locator(".tool-tab[data-tool=\"" + tool + "\"]").getAttribute("aria-current"), "page");
      assert.ok((await page.locator("#worked-example").innerText()).length >= 40);
      assert.ok((await page.locator("#faq-question").innerText()).length >= 12);
      assert.ok((await page.locator("#faq-answer").innerText()).length >= 10, lang + " " + slug + " FAQ answer should contain a meaningful localized response");
      const relatedCount = await page.locator('.footer-links[aria-label="Related calculators"] a').count() + await page.locator('.footer-links[aria-label="সম্পর্কিত ক্যালকুলেটর"] a').count() + await page.locator('.footer-links[aria-label="कैलकुलेटर"] a').count();
      assert.equal(relatedCount, 4);
    }
  }
  assert.equal(staticSeoTitles.size, 39, "all thirty-nine localized calculator routes must have unique static titles");
  assert.equal(staticSeoDescriptions.size, 39, "all thirty-nine localized calculator routes must have unique static meta descriptions");
  await page.goto(baseUrl);
  await page.locator("#tool-title").waitFor();
  const homeSchema = JSON.parse(await page.locator('script[type="application/ld+json"]').nth(1).textContent());
  assert.equal(homeSchema["@type"], "WebApplication");
  assert.equal(homeSchema.inLanguage, "bn");
  assert.ok(homeSchema.name && homeSchema.description);
  const homeSource = await readFile(join(root, "index.html"), "utf8");
  const englishHomeSource = await readFile(join(root, "en/index.html"), "utf8");
  for (const [html, locale] of [[homeSource, "bn_BD"], [englishHomeSource, "en_US"]]) {
    assert.ok(html.includes('property="og:locale" content="' + locale + '"'));
    assert.ok(html.includes('name="twitter:card" content="summary"'));
    assert.ok(html.includes('name="twitter:title" content="'));
    assert.ok(html.includes('name="twitter:description" content="'));
  }
  // Screen-reader semantics: tool controls expose names and selected state;
  // result and validation messages use appropriate live announcement roles.
  const tabSemantics = await page.locator(".tool-tab").evaluateAll(tabs => tabs.map(tab => ({
    name: tab.innerText.trim(), current: tab.getAttribute("aria-current"), href: tab.getAttribute("href")
  })));
  assert.ok(tabSemantics.every(tab => tab.name.length > 0 && tab.href));
  assert.equal(tabSemantics.filter(tab => tab.current === "page").length, 0, "homepage tabs are calculator links, not a dedicated calculator page");

  // Bilingual calculator search: localized labels, live filtering, no-results and reset.
  const searchInput = page.locator("#tool-search");
  assert.equal(await searchInput.getAttribute("type"), "search");
  assert.equal(await searchInput.evaluate(input => input.closest("#tool-tabs") !== null), true,
    "Search control should mount inside the calculator tab grid");
  const searchLayout = await page.evaluate(() => ({
    navMarginTop: getComputedStyle(document.querySelector("#tool-tabs")).marginTop,
    searchPosition: getComputedStyle(document.querySelector(".tool-search")).position,
    searchTop: document.querySelector(".tool-search").getBoundingClientRect().top,
    navTop: document.querySelector("#tool-tabs").getBoundingClientRect().top
  }));
  assert.equal(searchLayout.navMarginTop, "96px", "Calculator navigation should reserve search-control space");
  assert.equal(searchLayout.searchPosition, "absolute", "Search should occupy the reserved area without shifting navigation");
  assert.ok(searchLayout.searchTop < searchLayout.navTop, "Search should appear in the reserved area above calculator tabs");
  assert.ok(await page.locator('label[for="tool-search"]').innerText());
  await searchInput.fill("ত্রিভুজ");
  assert.equal(await page.locator('.tool-tab:not([hidden])').count(), 1);
  assert.equal(await page.locator('.tool-tab:not([hidden])').getAttribute("data-tool"), "triangle");
  assert.equal(await page.locator("#tool-title").innerText(), "ত্রিভুজের ক্ষেত্রফল");
  await searchInput.press("Escape");
  assert.equal(await searchInput.inputValue(), "");
  assert.equal(await page.locator(".tool-tab:not([hidden])").count(), 13,
    "Escape should clear the query and restore every calculator");
  await searchInput.fill("এমন কিছু নেই");
  assert.equal(await page.locator('.tool-tab:not([hidden])').count(), 0);
  assert.match(await page.locator("#tool-search-status").innerText(), /কোনো ক্যালকুলেটর পাওয়া যায়নি/);
  await searchInput.fill("");
  assert.equal(await page.locator(".tool-tab:not([hidden])").count(), 13);
  assert.equal(await page.locator("#tool-search-status").innerText(), "");

  await page.goto(new URL("en/", baseUrl).toString());
  await page.locator("#tool-title").waitFor();
  const englishSearch = page.locator("#tool-search");
  assert.equal(await page.locator('label[for="tool-search"]').innerText(), "Find a calculator");
  await englishSearch.fill("polygon");
  assert.equal(await page.locator('.tool-tab:not([hidden])').count(), 1);
  assert.equal(await page.locator('.tool-tab:not([hidden])').getAttribute("data-tool"), "polygon");
  assert.equal(await page.locator("#tool-title").innerText(), "Polygon area");
  await englishSearch.fill("no matching tool");
  assert.equal(await page.locator('.tool-tab:not([hidden])').count(), 0);
  assert.equal(await page.locator("#tool-search-status").innerText(), "No calculators found.");
  await englishSearch.fill("");
  assert.equal(await page.locator(".tool-tab:not([hidden])").count(), 13);

  // Restore Bengali locale before the existing Bengali-number and calculator checks.
  await page.goto(baseUrl);
  await page.locator("#tool-title").waitFor();

  assert.equal(await page.locator("#result").getAttribute("role"), "status");
  assert.equal(await page.locator("#form-error").getAttribute("role"), "alert");

  // Reset clears inputs and stale results; copy is enabled only for a current result.
  await clickCalculatorLink(page, '.tool-tab[data-tool="rectangle"]');
  const copyButton = page.locator('#calculator-form [data-action="copy"]');
  const resetButton = page.locator('#calculator-form [data-action="reset"]');
  assert.equal(await copyButton.isDisabled(), true);
  await page.locator("#field-length").fill("12");
  await page.locator("#field-width").fill("5");
  await page.locator('#calculator-form button[type="submit"]').click();
  assert.equal(await page.locator("#result-value").innerText(), new Intl.NumberFormat("bn-BD", { maximumFractionDigits: 12 }).format(60) + " m²");
  assert.equal(await copyButton.isDisabled(), false);
  await copyButton.click();
  const firstCopiedResult = await page.evaluate(() => window.__copiedText);
  assert.match(firstCopiedResult, /m²/);
  assert.match(await page.locator("#result-detail").innerText(), /copied|কপি হয়েছে/i);
  await copyButton.click();
  assert.equal(await page.evaluate(() => window.__copiedText), firstCopiedResult,
    "Repeated copies must preserve the original calculation detail, not the success message");
  await page.locator("#field-length").fill("13");
  assert.equal(await copyButton.isDisabled(), true, "Editing an input must invalidate the old copyable result");
  assert.equal(await page.locator("#result-value").innerText(), "—");
  await resetButton.click();
  assert.equal(await page.locator("#field-length").inputValue(), "");
  assert.equal(await page.locator("#field-width").inputValue(), "");
  assert.equal(await copyButton.isDisabled(), true);
  assert.equal(await page.locator("#result-value").innerText(), "—");
  assert.equal(await page.locator("#field-length").evaluate(el => el === document.activeElement), true,
    "Reset should return focus to the first calculator field");

  // Hero eyebrow text must meet WCAG AA contrast against both gradient endpoints.
  const heroEyebrowContrast = await page.locator(".hero .eyebrow").evaluate(el => {
    const rgb = value => value.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => {
      v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    const luminance = value => { const [r,g,b] = rgb(value); return 0.2126*r + 0.7152*g + 0.0722*b; };
    const text = getComputedStyle(el).color;
    return ["rgb(16, 61, 44)", "rgb(23, 100, 67)"].map(bg => {
      const values = [luminance(text), luminance(bg)].sort((a,b) => b-a);
      return (values[0] + 0.05) / (values[1] + 0.05);
    });
  });
  assert.ok(heroEyebrowContrast.every(ratio => ratio >= 4.5), "Hero eyebrow contrast below WCAG AA: " + heroEyebrowContrast);

  // WCAG 1.4.11 targeted non-text contrast for visible component boundaries.
  const checkNonTextContrast = async () => page.evaluate(() => {
    const luminance = value => {
      const rgb = value.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => {
        v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126*rgb[0] + 0.7152*rgb[1] + 0.0722*rgb[2];
    };
    const ratio = (a,b) => {
      const values = [luminance(a),luminance(b)].sort((x,y) => y-x);
      return (values[0]+0.05)/(values[1]+0.05);
    };
    const selectors = [".quiet-button", ".icon-button", ".tool-tab", ".calculator-panel", ".field input", ".field select"];
    return selectors.flatMap(selector => [...document.querySelectorAll(selector)].map(el => {
      const style = getComputedStyle(el);
      let parent = el.parentElement, outer = "rgb(255, 255, 255)";
      while (parent) {
        const candidate = getComputedStyle(parent).backgroundColor;
        if (candidate && candidate !== "rgba(0, 0, 0, 0)" && candidate !== "transparent") { outer = candidate; break; }
        parent = parent.parentElement;
      }
      const own = style.backgroundColor === "rgba(0, 0, 0, 0)" || style.backgroundColor === "transparent" ? outer : style.backgroundColor;
      const border = style.borderTopColor;
      const matchingRules = [...document.styleSheets].flatMap(sheet => { try { return [...sheet.cssRules].filter(rule => rule.selectorText && rule.selectorText.includes(".tool-tab") && (rule.selectorText.includes(".dark") || rule.selectorText.includes("body.dark"))).map(rule => ({selector:rule.selectorText, borderColor:rule.style.borderColor, background:rule.style.background})); } catch { return []; } }); return {selector, bodyClass:document.body.className, elementClass:el.className, darkSelectorMatches:el.matches("body.dark .tool-tab.active"), matchingRules, computedBorder:style.borderColor, computedBackground:style.backgroundColor, border, own, outer, ownRatio:ratio(border,own), outerRatio:ratio(border,outer)};
    }));
  });
  const lightNonTextContrast = await checkNonTextContrast();
  assert.ok(lightNonTextContrast.every(item => item.ownRatio >= 3 && item.outerRatio >= 3),
    "Light theme component boundary contrast below 3:1: " + JSON.stringify(lightNonTextContrast.filter(item => item.ownRatio < 3 || item.outerRatio < 3)));

  // Check key static text against its nearest solid background in both themes.
  const checkTextContrast = async () => page.evaluate(() => {
    const luminance = value => {
      const rgb = value.match(/[\d.]+/g).slice(0, 3).map(Number).map(v => {
        v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126*rgb[0] + 0.7152*rgb[1] + 0.0722*rgb[2];
    };
    const selectors = [".brand small", ".notice p", ".section-heading .eyebrow", ".tool-count", ".panel-intro .eyebrow", ".result-label", ".result-detail", ".how-section p", ".site-footer p"];
    return selectors.flatMap(selector => [...document.querySelectorAll(selector)].map(el => {
      let node = el, background = "rgb(255, 255, 255)";
      while (node) {
        const candidate = getComputedStyle(node).backgroundColor;
        if (candidate && candidate !== "rgba(0, 0, 0, 0)" && candidate !== "transparent") { background = candidate; break; }
        node = node.parentElement;
      }
      const foreground = getComputedStyle(el).color;
      const values = [luminance(foreground), luminance(background)].sort((a,b) => b-a);
      return {selector, ratio:(values[0]+0.05)/(values[1]+0.05)};
    }));
  });
  const lightTextContrast = await checkTextContrast();
  assert.ok(lightTextContrast.every(item => item.ratio >= 4.5), "Light theme text contrast below WCAG AA: " + JSON.stringify(lightTextContrast.filter(item => item.ratio < 4.5)));

  // Bangladesh-friendly converter is the default and uses familiar labels.
  await clickCalculatorLink(page, '.tool-tab[data-tool="converter"]');
  assert.equal(await page.locator("#field-profile").inputValue(), "bangladesh-decimal");
  assert.equal(await page.locator("#field-from").inputValue(), "shotok");
  assert.equal(await page.locator("#field-to").inputValue(), "sqft");
  assert.match(await page.locator("#field-profile option:checked").innerText(), /বাংলাদেশ/);
  assert.match(await page.locator("#field-from option:checked").innerText(), /শতাংশ|শতক/);
  assert.match(await page.locator("#unit-converter-help").innerText(), /যে একক থেকে মাপটি আছে/);
  await page.locator("#field-profile").selectOption("international");

  // Converter: 1 acre -> 4046.8564 m².
  await clickCalculatorLink(page, '.tool-tab[data-tool="converter"]');
  await page.locator("#field-amount").fill("1");
  await page.locator("#field-from").selectOption("acre");
  await page.locator("#field-to").selectOption("sqm");
  await page.locator("#calculator-form button[type=submit]").click();
  await page.locator("#result-value").waitFor();
  assert.match(await page.locator("#result-value").innerText(), /৪,০৪৬\.৮৫৬৪/);

  // Bangladesh profile exposes only government-corroborated conventional units; uncertain chains remain excluded.
  await page.locator("#field-profile").selectOption("bangladesh-decimal");
  assert.match(await page.locator("#unit-profile-note").innerText(), /১ কাঠা = ৭২০/);
  assert.equal(await page.locator("#unit-profile-note a").getAttribute("href"), "https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717");
  for (const [from, to, expected] of [
    ["decimal", "sqft", /৪৩৫\.৬/],
    ["shotok", "sqft", /৪৩৫\.৬/],
    ["katha", "sqft", /৭২০/],
    ["bigha", "sqft", /১৪,৪০০/],
    ["chotak", "sqft", /৪৫/],
    ["bigha", "katha", /২০/],
    ["katha", "chotak", /১৬/],
    ["acre", "shotok", /১০০/]
  ]) {
    await page.locator("#field-amount").fill("1");
    await page.locator("#field-from").selectOption(from);
    await page.locator("#field-to").selectOption(to);
    await page.locator("#calculator-form button[type=submit]").click();
    assert.match(await page.locator("#result-value").innerText(), expected, from + " to " + to);
  }
  for (const unit of ["kani", "gonda", "kora", "kranti", "til"]) {
    assert.equal(await page.locator("#field-from option[value=" + unit + "]").count(), 0,
      unit + " must remain excluded because authoritative sources conflict or vary by locality");
  }

  // International remains isolated from all regional aliases.
  await page.locator("#field-profile").selectOption("international");
  for (const unit of ["decimal", "shotok", "katha", "bigha", "lessa"]) {
    assert.equal(await page.locator("#field-from option[value=" + unit + "]").count(), 0, unit + " must not leak into international units");
  }

  // Assam profile is opt-in, jurisdiction-labelled, and never leaks into the international list.
  await page.locator("#field-profile").selectOption("assam-india");
  assert.equal(await page.locator("#unit-profile-note").innerText().then(text => text.includes("আসাম")), true);
  assert.equal(await page.locator("#unit-profile-note a").getAttribute("href"), "https://igr.assam.gov.in/sites/default/files/swf_utility_folder/departments/asdma_revenue_uneecopscloud_com_oid_70/menu/document/airbmp_rpf_0.pdf");
  await page.locator("#field-amount").fill("1");
  await page.locator("#field-from").selectOption("bigha");
  await page.locator("#field-to").selectOption("sqft");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /১৪,৪০০/); // 1 Assam Bigha = 14,400 sq ft.
  assert.match(await page.locator("#result-detail").innerText(), /Assam, India only/);
  // Saved workspace restoration must apply the jurisdiction profile before unit values.
  await page.evaluate(() => window.dispatchEvent(new CustomEvent("landcalc:restore", { detail: {
    tool: "converter", inputs: { profile: "assam-india", amount: "2", from: "katha", to: "lessa" }
  }})));
  assert.equal(await page.locator("#field-profile").inputValue(), "assam-india");
  assert.equal(await page.locator("#field-from").inputValue(), "katha");
  assert.equal(await page.locator("#field-to").inputValue(), "lessa");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /৪০/); // 2 Katha = 40 Lessa.
  await page.locator("#field-profile").selectOption("international");
  assert.equal(await page.locator("#field-from option[value=bigha]").count(), 0);
  assert.equal(await page.locator("#field-to option[value=katha]").count(), 0);

  // Rectangle: 20m x 10m = 200m².
  await clickCalculatorLink(page, '[data-tool="rectangle"]');
  await page.locator("#field-length").fill("20");
  await page.locator("#field-width").fill("10");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /২০০ m²/);

  // Triangle: 10m x 6m / 2 = 30m².
  await clickCalculatorLink(page, '[data-tool="triangle"]');
  await page.locator("#field-base").fill("10");
  await page.locator("#field-height").fill("6");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /৩০ m²/);

  // Rectangle expressed as two 3-4-5 triangles = 12m².
  await clickCalculatorLink(page, '[data-tool="quadrilateral"]');
  for (const [name, value] of Object.entries({a:"4",b:"3",c:"4",d:"3",diagonal:"5"})) {
    await page.locator(`#field-${name}`).fill(value);
  }
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /১২ m²/);

  // Ownership: 1/4 of 120m² = 30m² and 25%.
  await clickCalculatorLink(page, '[data-tool="ownership"]');
  for (const [name, value] of Object.entries({totalArea:"120",numerator:"1",denominator:"4"})) {
    await page.locator(`#field-${name}`).fill(value);
  }
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /৩০ m²/);
  assert.match(await page.locator("#result-detail").innerText(), /২৫%/);

  // Invalid input must be announced through the visible alert region.
  await page.locator("#field-numerator").fill("5");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.equal(await page.locator("#form-error").getAttribute("role"), "alert");
  assert.equal(await page.locator("#form-error").isVisible(), true);
  assert.notEqual((await page.locator("#form-error").innerText()).trim(), "");

  // Language toggle updates document language and calculator labels.
  await clickLanguageAndWait(page);
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.locator("#tool-title").innerText(), "Ownership share calculator");
  assert.equal(await page.title(), "Land Ownership Share Calculator | Ban-Ind Land Calculator");
  const englishHomeDescription = await page.locator("#meta-description").getAttribute("content");
  assert.ok(englishHomeDescription.length >= 30 && !/[\u0980-\u09FF]/.test(englishHomeDescription),
    "The active English calculator route should expose localized English SEO metadata");
  await clickLanguageAndWait(page);
  assert.equal(await page.locator("html").getAttribute("lang"), "hi");
  assert.equal(await page.locator("#tool-title").innerText(), "भूमि स्वामित्व हिस्से की गणना");
  assert.match(await page.locator("#meta-description").getAttribute("content"), /भूमि क्षेत्रफल|हिस्से/);
  assert.equal(await page.locator("#workspace-title").count(), 0,
    "dedicated calculator pages stay focused; the full workspace remains on the homepage");
  const hindiCalculatorSchema = JSON.parse(await page.locator('script[type="application/ld+json"]').nth(0).textContent());
  assert.equal(hindiCalculatorSchema.inLanguage, "hi");
  await clickLanguageAndWait(page);
  assert.equal(await page.locator("html").getAttribute("lang"), "bn");
  await clickLanguageAndWait(page);
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.doesNotMatch(await page.locator("footer").innerText(), /Mohsin|Tushar|মোহসিন|তুষার/i,
    "Homepage footer must not publish unapproved personal identity details");

  // Theme toggle works.
  await page.locator("#theme-toggle").click();
  assert.equal(await page.locator("body").evaluate(el => el.classList.contains("dark")), true);
  // Let the declared 150ms CSS transitions finish before measuring final colors.
  await page.waitForTimeout(200);
  const darkNonTextContrast = await checkNonTextContrast();
  assert.ok(darkNonTextContrast.every(item => item.ownRatio >= 3 && item.outerRatio >= 3),
    "Dark theme component boundary contrast below 3:1: " + JSON.stringify(darkNonTextContrast.filter(item => item.ownRatio < 3 || item.outerRatio < 3)));
  const darkTextContrast = await checkTextContrast();
  assert.ok(darkTextContrast.every(item => item.ratio >= 4.5), "Dark theme text contrast below WCAG AA: " + JSON.stringify(darkTextContrast.filter(item => item.ratio < 4.5)));

  // Mobile viewport has no horizontal overflow.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  assert.equal(overflow, false);
  // Desktop layout should also remain within the viewport.
  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  assert.equal(desktopOverflow, false);

  // Desktop calculator interaction and label-to-input focus.
  await clickCalculatorLink(page, '[data-tool="rectangle"]');
  await page.locator('label[for="field-length"]').click();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-length");
  await page.locator("#field-length").fill("12");
  await page.locator("#field-width").fill("8");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /96 m²/);

  // Desktop regression: exercise each calculator at the desktop viewport too.
  await clickCalculatorLink(page, '[data-tool="converter"]');
  await page.locator("#field-amount").fill("2");
  await page.locator("#field-from").selectOption("acre");
  await page.locator("#field-to").selectOption("sqm");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /8,093\.7128/);

  await clickCalculatorLink(page, '[data-tool="triangle"]');
  await page.locator("#field-base").fill("14");
  await page.locator("#field-height").fill("5");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /35 m²/);

  await clickCalculatorLink(page, '[data-tool="quadrilateral"]');
  for (const [name, value] of Object.entries({a:"4",b:"3",c:"4",d:"3",diagonal:"5"})) {
    await page.locator(`#field-${name}`).fill(value);
  }
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /12 m²/);

  await clickCalculatorLink(page, '[data-tool="ownership"]');
  for (const [name, value] of Object.entries({totalArea:"250",numerator:"3",denominator:"10"})) {
    await page.locator(`#field-${name}`).fill(value);
  }
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /75 m²/);
  assert.match(await page.locator("#result-detail").innerText(), /30%/);

  // Flexible polygon form: default four points, add up to twelve, and remove down to three.
  await clickCalculatorLink(page, '[data-tool="polygon"]');
  assert.equal(await page.locator('#calculator-form input[name^="x"]').count(),4);
  // Existing coordinate values must survive adding and removing vertices.
  await page.locator('#field-x1').fill("1");
  await page.locator('#field-y1').fill("2");
  await page.locator('#field-x2').fill("5");
  await page.locator('#field-y2').fill("2");
  await page.locator('[data-action="add-vertex"]').click();
  assert.equal(await page.locator('#calculator-form input[name^="x"]').count(),5);
  assert.equal(await page.locator('#field-x1').inputValue(),"1");
  assert.equal(await page.locator('#field-y1').inputValue(),"2");
  assert.equal(await page.locator('#field-x2').inputValue(),"5");
  assert.equal(await page.locator('#field-y2').inputValue(),"2");
  await page.locator('#field-x5').fill("0");
  await page.locator('#field-y5').fill("0");
  for(let i=0;i<7;i++) await page.locator('[data-action="add-vertex"]').click();
  assert.equal(await page.locator('#calculator-form input[name^="x"]').count(),12);
  assert.equal(await page.locator('[data-action="add-vertex"]').isDisabled(),true);
  for(let i=0;i<9;i++) await page.locator('[data-action="remove-vertex"]').click();
  assert.equal(await page.locator('#calculator-form input[name^="x"]').count(),3);
  assert.equal(await page.locator('[data-action="remove-vertex"]').isDisabled(),true);
  await page.locator('#field-x1').fill("0"); await page.locator('#field-y1').fill("0");
  await page.locator('#field-x2').fill("4"); await page.locator('#field-y2').fill("0");
  await page.locator('#field-x3').fill("0"); await page.locator('#field-y3').fill("3");
  await page.locator('#calculator-form button[type="submit"]').click();
  assert.match(await page.locator('#result-value').innerText(),/6/);

  // Polygon area and perimeter are exercised on Bengali and English homepages.
  await page.goto(baseUrl);
  await page.locator("#tool-title").waitFor();
  assert.equal(await page.locator(".tool-tab").count(), 13);
  assert.match(await page.locator("#tool-count").innerText(), /১৩/);
  await clickCalculatorLink(page, '[data-tool="polygon"]');
  for (const [name,value] of Object.entries({x1:"0",y1:"0",x2:"4",y2:"0",x3:"4",y3:"3",x4:"0",y4:"3"})) await page.locator(`#field-${name}`).fill(value);
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /১২ m²/);
  await page.locator("#field-x2").fill("");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#form-error").innerText(), /স্থানাঙ্ক/);
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-x2");
  assert.equal(await page.locator("#field-x2").getAttribute("aria-invalid"), "true");
  await page.locator("#field-x2").fill("4");
  await page.locator("#field-y2").fill("");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-y2");
  assert.equal(await page.locator("#field-y2").getAttribute("aria-invalid"), "true");

  // A self-crossing polygon receives a specific Bengali explanation.
  for (const [name,value] of Object.entries({x1:"0",y1:"0",x2:"4",y2:"3",x3:"0",y3:"3",x4:"4",y4:"0"})) await page.locator(`#field-${name}`).fill(value);
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#form-error").innerText(), /বহুভুজের সীমানা/);
  await page.goto(new URL("en/", baseUrl).toString());
  await page.locator("#tool-title").waitFor();
  await clickCalculatorLink(page, '[data-tool="polygon"]');
  for (const [name,value] of Object.entries({x1:"0",y1:"0",x2:"4",y2:"0",x3:"4",y3:"3",x4:"0",y4:"3"})) await page.locator(`#field-${name}`).fill(value);
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /12 m²/);
  for (const [name,value] of Object.entries({x1:"0",y1:"0",x2:"4",y2:"3",x3:"0",y3:"3",x4:"4",y4:"0"})) await page.locator(`#field-${name}`).fill(value);
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#form-error").innerText(), /must not cross itself/);
  for (const [name,value] of Object.entries({x1:"0",y1:"0",x2:"4",y2:"0",x3:"4",y3:"0",x4:"0",y4:"3"})) await page.locator(`#field-${name}`).fill(value);
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#form-error").innerText(), /consecutive vertices must be distinct/);
  await clickCalculatorLink(page, '[data-tool="perimeter"]');
  for (const [name,value] of Object.entries({side1:"20",side2:"15",side3:"20",side4:"15"})) await page.locator(`#field-${name}`).fill(value);
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#result-value").innerText(), /70 m/);
  await page.locator("#field-side3").fill("0");
  await page.locator("#calculator-form button[type=submit]").click();
  assert.match(await page.locator("#form-error").innerText(), /greater than zero/);
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-side3");
  assert.equal(await page.locator("#field-side3").getAttribute("aria-invalid"), "true");

  // Every generated calculator input must have an associated visible label.
  const labelsValid = await page.locator("#calculator-form input, #calculator-form select").evaluateAll(controls => controls.every(control => {
    const label = document.querySelector(`label[for="${control.id}"]`);
    return Boolean(label && label.textContent.trim());
  }));
  assert.equal(labelsValid, true);

  // Keyboard-only navigation exposes a visible focus indicator.
  await page.locator(".brand").focus();
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "language-toggle");
  const focusOutline = await page.locator("#language-toggle").evaluate(el => getComputedStyle(el).outlineStyle);
  assert.notEqual(focusOutline, "none");
  assert.equal(await page.locator("#language-toggle").evaluate(el => parseFloat(getComputedStyle(el).outlineWidth) >= 3), true);
  const expectedFocusColor = async () => page.locator("#language-toggle").evaluate(el => {
    const style = getComputedStyle(el);
    const probe = document.createElement("span");
    probe.style.color = getComputedStyle(document.body).getPropertyValue("--focus").trim();
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  assert.equal(await page.locator("#language-toggle").evaluate(el => getComputedStyle(el).outlineColor), await expectedFocusColor());

  // Focus indicator follows the active theme token after toggling.
  await page.locator("#theme-toggle").click();
  await page.locator(".brand").focus();
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "language-toggle");
  assert.equal(await page.locator("#language-toggle").evaluate(el => getComputedStyle(el).outlineColor), await expectedFocusColor());

  // Keyboard activates a calculator tab and submits a complete calculation.
  await page.locator('[data-tool="rectangle"]').focus();
  await pressEnterForCalculatorNavigation(page);
  assert.equal(await page.locator("#tool-title").innerText(), "Rectangle land area");
  await page.locator("#field-length").focus();
  await page.keyboard.type("12");
  await page.keyboard.press("Tab");
  await page.keyboard.type("8");
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.type), "submit");
  await page.keyboard.press("Enter");
  assert.match(await page.locator("#result-value").innerText(), /96 m²/);

  // Keyboard-only traversal and activation for every calculator tab.
  // Start after the header controls and use Tab/Space only (no pointer activation).
  await page.locator("#tool-search").focus();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "tool-search",
    "Calculator search should be keyboard focusable before calculator links");
  await page.keyboard.press("Tab");
  const keyboardToolOrder = ["converter", "rectangle", "triangle", "quadrilateral", "ownership", "polygon", "perimeter", "rectPerimeter", "plotPrice", "mapScale", "circleArea", "trapezoidArea", "multiPlotArea"];
  assert.deepEqual(await page.locator(".tool-tab").evaluateAll(nodes => nodes.map(node => node.dataset.tool)), keyboardToolOrder,
    "Calculator links must follow a predictable keyboard and document order");
  for (const tool of keyboardToolOrder) {
    const focusedLink = page.locator(`.tool-tab[data-tool="${tool}"]`);
    await focusedLink.focus();
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.tool || ""), tool,
      `Keyboard focus should reach ${tool} before activation`);
    await pressEnterForCalculatorNavigation(page);
    await page.waitForFunction(tool => document.body.dataset.tool === tool, tool);
    assert.equal(await page.locator(`.tool-tab[data-tool="${tool}"]`).getAttribute("aria-current"), "page");
    assert.equal(await page.locator('.tool-tab[aria-current="page"]').count(), 1,
      "Exactly one calculator link should identify the current page");
  }

  // Keyboard traversal reaches every generated field in DOM order and submits via Enter.
  const keyboardForms = [
    { tool: "converter", values: { amount: "1", from: "acre", to: "sqm" }, expected: /4,046[.]8564/ },
    { tool: "rectangle", values: { length: "9", width: "7" }, expected: /63 m²/ },
    { tool: "triangle", values: { base: "8", height: "5" }, expected: /20 m²/ },
    { tool: "quadrilateral", values: { a: "4", b: "3", c: "4", d: "3", diagonal: "5" }, expected: /12 m²/ },
    { tool: "ownership", values: { totalArea: "80", numerator: "1", denominator: "4" }, expected: /20 m²/ }
  ];
  for (const scenario of keyboardForms) {
    const tab = page.locator(`.tool-tab[data-tool="${scenario.tool}"]`);
    await tab.focus();
    await pressEnterForCalculatorNavigation(page);
    const controls = page.locator("#calculator-form input, #calculator-form select");
    const count = await controls.count();
    assert.ok(count > 0, `${scenario.tool} should render form controls`);
    for (const [name, value] of Object.entries(scenario.values)) {
      const field = page.locator(`#field-${name}`);
      if (await field.evaluate(el => el.tagName === "SELECT")) await field.selectOption(value);
      else await field.fill(value);
    }
    await controls.first().focus();
    for (let index = 0; index < count; index++) {
      if (index > 0) await page.keyboard.press("Tab");
      const focusedId = await page.evaluate(() => document.activeElement?.id || "");
      assert.equal(focusedId, await controls.nth(index).getAttribute("id"),
        `${scenario.tool}: Tab should focus field ${index + 1} in DOM order`);
    }
    await page.keyboard.press("Tab");
    if (scenario.tool === "polygon") {
      for (let vertex = 0; vertex < 4; vertex++) {
        const focusedVertex = await page.evaluate(() => document.activeElement?.getAttribute("data-vertex-index"));
        assert.equal(focusedVertex, String(vertex), "Polygon keyboard order should expose each SVG vertex control");
        if (vertex < 3) await page.keyboard.press("Tab");
      }
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(() => document.activeElement?.dataset.action), "add-vertex");
      await page.keyboard.press("Tab");
      assert.equal(await page.evaluate(() => document.activeElement?.dataset.action), "remove-vertex");
      await page.keyboard.press("Tab");
    }
    assert.equal(await page.evaluate(() => document.activeElement?.type), "submit",
      `${scenario.tool}: Tab should move from final interactive control to submit button`);
    await page.keyboard.press("Enter");
    assert.match(await page.locator("#result-value").innerText(), scenario.expected,
      `${scenario.tool}: Enter should submit and update the calculation result`);
    assert.equal((await page.locator("#result-detail").innerText()).trim().length > 0, true);
  }

  // Keyboard validation recovery: announce the error, return to the invalid field,
  // correct it, and submit successfully without using the pointer.
  await page.locator('.tool-tab[data-tool="ownership"]').focus();
  await page.keyboard.press("Space");
  await page.locator("#field-totalArea").fill("80");
  await page.locator("#field-numerator").fill("5");
  await page.locator("#field-denominator").fill("4");
  await page.locator("#field-totalArea").focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.type), "submit");
  await page.keyboard.press("Enter");
  const keyboardError = page.locator("#form-error");
  assert.equal(await keyboardError.getAttribute("role"), "alert");
  assert.equal(await keyboardError.isVisible(), true);
  assert.ok((await keyboardError.innerText()).trim().length > 0,
    "Invalid ownership share should announce a non-empty error");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-numerator",
    "Failed validation should move keyboard focus directly to the invalid numerator");
  assert.equal(await page.locator("#field-numerator").getAttribute("aria-invalid"), "true");
  assert.equal(await page.locator("#field-numerator").getAttribute("aria-describedby"), "form-error");
  await page.keyboard.press("Control+A");
  await page.keyboard.type("2");
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-denominator");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  assert.match(await page.locator("#result-value").innerText(), /40 m²/,
    "Corrected ownership input should calculate successfully");
  assert.equal((await keyboardError.innerText()).trim(), "",
    "Successful resubmission should clear the validation alert");

  // Invalid-field focus mapping for every numeric field in all five calculators.
  const invalidFieldCases = [
    { tool: "converter", valid: { amount: "1", from: "acre", to: "sqm" }, invalid: "amount" },
    { tool: "rectangle", valid: { length: "9", width: "7" }, invalid: "length" },
    { tool: "rectangle", valid: { length: "9", width: "7" }, invalid: "width" },
    { tool: "triangle", valid: { base: "8", height: "5" }, invalid: "base" },
    { tool: "triangle", valid: { base: "8", height: "5" }, invalid: "height" },
    { tool: "quadrilateral", valid: { a: "4", b: "3", c: "4", d: "3", diagonal: "5" }, invalid: "a" },
    { tool: "quadrilateral", valid: { a: "4", b: "3", c: "4", d: "3", diagonal: "5" }, invalid: "b" },
    { tool: "quadrilateral", valid: { a: "4", b: "3", c: "4", d: "3", diagonal: "5" }, invalid: "c" },
    { tool: "quadrilateral", valid: { a: "4", b: "3", c: "4", d: "3", diagonal: "5" }, invalid: "d" },
    { tool: "quadrilateral", valid: { a: "4", b: "3", c: "4", d: "3", diagonal: "5" }, invalid: "diagonal" },
    { tool: "ownership", valid: { totalArea: "80", numerator: "1", denominator: "4" }, invalid: "totalArea" },
    { tool: "ownership", valid: { totalArea: "80", numerator: "1", denominator: "4" }, invalid: "numerator" },
    { tool: "ownership", valid: { totalArea: "80", numerator: "1", denominator: "4" }, invalid: "denominator" }
  ];
  for (const scenario of invalidFieldCases) {
    await clickCalculatorLink(page, '.tool-tab[data-tool="' + scenario.tool + '"]');
    for (const [name, value] of Object.entries(scenario.valid)) {
      const field = page.locator("#field-" + name);
      if (await field.evaluate(el => el.tagName === "SELECT")) await field.selectOption(value);
      else await field.fill(value);
    }
    await page.locator("#field-" + scenario.invalid).fill("0");
    await page.locator("#calculator-form").evaluate(form => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
    assert.equal(await page.evaluate(() => document.activeElement?.id), "field-" + scenario.invalid,
      scenario.tool + ": invalid " + scenario.invalid + " should receive focus");
    assert.equal(await page.locator("#field-" + scenario.invalid).getAttribute("aria-invalid"), "true",
      scenario.tool + ": invalid " + scenario.invalid + " should be marked aria-invalid");
    assert.equal(await page.locator("#field-" + scenario.invalid).getAttribute("aria-describedby"), "form-error",
      scenario.tool + ": invalid " + scenario.invalid + " should reference the error message");
  }
  // Geometry failures should focus the exact quadrilateral measurement that breaks triangle inequality.
  const impossibleQuadrilateralCases = [
    { values: { a: "10", b: "2", c: "4", d: "3", diagonal: "3" }, invalid: "a" },
    { values: { a: "2", b: "10", c: "4", d: "3", diagonal: "3" }, invalid: "b" },
    { values: { a: "4", b: "3", c: "10", d: "2", diagonal: "3" }, invalid: "c" },
    { values: { a: "4", b: "3", c: "2", d: "10", diagonal: "3" }, invalid: "d" },
    { values: { a: "2", b: "3", c: "4", d: "3", diagonal: "6" }, invalid: "diagonal" }
  ];
  for (const scenario of impossibleQuadrilateralCases) {
    await clickCalculatorLink(page, '.tool-tab[data-tool="quadrilateral"]');
    for (const [name, value] of Object.entries(scenario.values)) {
      await page.locator("#field-" + name).fill(value);
    }
    await page.locator("#calculator-form").evaluate(form =>
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }))
    );
    assert.equal(await page.evaluate(() => document.activeElement?.id), "field-" + scenario.invalid,
      "Impossible quadrilateral geometry should focus invalid measurement " + scenario.invalid);
    assert.equal(await page.locator("#field-" + scenario.invalid).getAttribute("aria-invalid"), "true");
    assert.ok((await page.locator("#form-error").innerText()).trim().length > 0);
  }

  // Verify invalid-state recovery and replacement errors across successive submissions.
  await clickCalculatorLink(page, '.tool-tab[data-tool="rectangle"]');
  await page.locator("#field-length").fill("0");
  await page.locator("#field-width").fill("7");
  const dispatchCalculatorSubmit = () => page.locator("#calculator-form").evaluate(form =>
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }))
  );
  await dispatchCalculatorSubmit();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-length");
  assert.equal(await page.locator("#field-length").getAttribute("aria-invalid"), "true");
  assert.ok((await page.locator("#form-error").innerText()).trim().length > 0);

  await page.locator("#field-length").fill("9");
  assert.equal(await page.locator("#field-length").getAttribute("aria-invalid"), null,
    "Editing a field should immediately clear its invalid marker");
  assert.equal(await page.locator("#field-length").getAttribute("aria-describedby"), null,
    "Editing a field should remove its stale error description");

  await page.locator("#field-width").fill("0");
  await dispatchCalculatorSubmit();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-width",
    "A later validation error should focus the newly invalid field");
  assert.equal(await page.locator("#field-length").getAttribute("aria-invalid"), null,
    "A later submission should not retain the previous field's invalid marker");
  assert.equal(await page.locator("#field-width").getAttribute("aria-invalid"), "true");
  assert.ok((await page.locator("#form-error").innerText()).trim().length > 0,
    "The new validation error should be announced");

  await page.locator("#field-width").fill("7");
  await dispatchCalculatorSubmit();
  assert.equal((await page.locator("#form-error").innerText()).trim(), "",
    "A successful submission should clear the validation alert");
  assert.equal(await page.locator("#field-width").getAttribute("aria-invalid"), null);
  assert.equal(await page.locator("#field-length").getAttribute("aria-invalid"), null);
  assert.match(await page.locator("#result-value").innerText(), /63 m²/,
    "Corrected rectangle values should calculate successfully");

  await page.locator("#field-width").fill("0");
  await dispatchCalculatorSubmit();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-width");
  assert.ok((await page.locator("#form-error").innerText()).trim().length > 0,
    "A fresh invalid submission after success should announce a new error");

  // Respect the operating system's reduced-motion preference.
  await page.emulateMedia({ reducedMotion: "reduce" });
  const reducedMotionStyles = await page.evaluate(() => ({
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    tabTransitionDuration: getComputedStyle(document.querySelector(".tool-tab")).transitionDuration
  }));
  assert.equal(reducedMotionStyles.scrollBehavior, "auto");
  assert.ok(reducedMotionStyles.tabTransitionDuration.split(",").every(value => parseFloat(value) === 0),
    "Transitions should be disabled when reduced motion is requested: " + reducedMotionStyles.tabTransitionDuration);

  // Responsive layout matrix: common narrow phones, phones, tablet and desktop widths.
  for (const width of [320, 360, 375, 390, 414, 430, 600, 700, 768, 820, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.evaluate(() => {
      const bounds = selector => {
        const rect = document.querySelector(selector).getBoundingClientRect();
        return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
      };
      return {
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        header: bounds(".site-header"),
        brand: bounds(".brand"),
        actions: bounds(".header-actions"),
        tabs: bounds(".tool-tabs"),
        panel: bounds(".calculator-panel")
      };
    });
    assert.equal(layout.documentWidth <= layout.viewportWidth, true,
      `Horizontal overflow at ${width}px: ${JSON.stringify(layout)}`);
    assert.equal(layout.brand.right <= layout.actions.left || layout.brand.bottom <= layout.actions.top,
      true, `Header controls overlap at ${width}px: ${JSON.stringify(layout)}`);
    for (const selector of ["tabs", "panel"]) {
      assert.equal(layout[selector].left >= 0 && layout[selector].right <= width, true,
        `${selector} escapes viewport at ${width}px: ${JSON.stringify(layout[selector])}`);
    }
  }

  // Earlier smoke checks leave the page in English; cycle through Hindi back to Bengali for this assertion.
  await clickLanguageAndWait(page);
  await clickLanguageAndWait(page);
  assert.equal(await page.locator("html").getAttribute("lang"), "bn");

  // Unsafe share integers must focus the exact field that needs correction.
  await clickCalculatorLink(page, '.tool-tab[data-tool="ownership"]');
  await page.locator("#field-totalArea").fill("100");
  await page.locator("#field-numerator").fill("1");
  await page.locator("#field-denominator").fill("9007199254740992");
  await dispatchCalculatorSubmit();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-denominator",
    "An unsafe denominator must focus the denominator, not the numerator");
  assert.match(await page.locator("#form-error").innerText(), /মোট অংশের হর/,
    "Bengali denominator validation should name the denominator field");

  await clickLanguageAndWait(page);
  // Changing language rerenders the form, so restore valid values before testing the English error.
  await page.locator("#field-totalArea").fill("100");
  await page.locator("#field-numerator").fill("1");
  await page.locator("#field-denominator").fill("9007199254740992");
  await dispatchCalculatorSubmit();
  assert.match(await page.locator("#form-error").innerText(), /Share denominator must be a safe whole number/,
    "English denominator validation should name the denominator field");

  await page.locator("#field-numerator").fill("9007199254740992");
  await page.locator("#field-denominator").fill("9007199254740992");
  await dispatchCalculatorSubmit();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-numerator",
    "An unsafe numerator must focus the numerator");
  assert.match(await page.locator("#form-error").innerText(), /Share numerator must be a safe whole number/,
    "English numerator validation should name the numerator field");

  // Browser-level numeric validation: empty, negative and fractional ownership values.
  await clickCalculatorLink(page, '.tool-tab[data-tool="rectangle"]');
  await page.locator("#field-length").fill("");
  await page.locator("#field-width").fill("5");
  await dispatchCalculatorSubmit();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-length",
    "An empty numeric field should receive focus");
  assert.match(await page.locator("#form-error").innerText(), /greater than zero/);

  await page.locator("#field-length").fill("-2");
  await dispatchCalculatorSubmit();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-length",
    "A negative dimension should receive focus");
  assert.match(await page.locator("#form-error").innerText(), /greater than zero/);

  await clickCalculatorLink(page, '.tool-tab[data-tool="ownership"]');
  await page.locator("#field-totalArea").fill("100");
  await page.locator("#field-numerator").fill("1.5");
  await page.locator("#field-denominator").fill("4");
  await dispatchCalculatorSubmit();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-numerator",
    "A fractional ownership numerator should receive focus");
  assert.match(await page.locator("#form-error").innerText(), /safe whole number/);

  await page.locator("#field-numerator").fill("1");
  await page.locator("#field-denominator").fill("4.5");
  await dispatchCalculatorSubmit();
  assert.equal(await page.evaluate(() => document.activeElement?.id), "field-denominator",
    "A fractional ownership denominator should receive focus");
  assert.match(await page.locator("#form-error").innerText(), /safe whole number/);

  // Minimum permitted dimensions produce a tiny but non-zero area; the UI
  // must not round that valid result down to a misleading zero.
  await clickCalculatorLink(page, '.tool-tab[data-tool="rectangle"]');
  await page.locator("#field-length").fill("0.000001");
  await page.locator("#field-width").fill("0.000001");
  await dispatchCalculatorSubmit();
  assert.equal(await page.locator("#result-value").innerText(), "0.000000000001 m²",
    "A small positive rectangle area should remain visible instead of rounding to zero");

  // Bengali language must use Bengali numerals; cycle from English through Hindi to Bengali.
  await clickLanguageAndWait(page);
  await clickLanguageAndWait(page);
  await page.locator("#field-length").fill("1234");
  await page.locator("#field-width").fill("1000");
  await dispatchCalculatorSubmit();
  const bengaliExpected = new Intl.NumberFormat("bn-BD", { maximumFractionDigits: 12 }).format(1234000) + " m²";
  assert.equal(await page.locator("#result-value").innerText(), bengaliExpected,
    "Bengali UI should render Bengali digits and Bengali grouping");

  await clickLanguageAndWait(page);
  await page.locator("#field-length").fill("1234");
  await page.locator("#field-width").fill("1000");
  await dispatchCalculatorSubmit();
  assert.equal(await page.locator("#result-value").innerText(), "12,34,000 m²",
    "English UI should render en-IN digits and grouping");
  await clickLanguageAndWait(page);
  await page.locator("#field-length").fill("1234");
  await page.locator("#field-width").fill("1000");
  await dispatchCalculatorSubmit();
  const hindiExpected = new Intl.NumberFormat("hi-IN-u-nu-deva", { maximumFractionDigits: 12 }).format(1234000) + " m²";
  assert.equal(await page.locator("#result-value").innerText(), hindiExpected,
    "Hindi UI should render Hindi digits and Indian grouping");
  await clickLanguageAndWait(page);
  await clickLanguageAndWait(page);

  // Ownership percentage must use the selected locale and the UI's two-decimal precision.
  await clickCalculatorLink(page, '.tool-tab[data-tool="ownership"]');
  await page.locator("#field-totalArea").fill("3");
  await page.locator("#field-numerator").fill("1");
  await page.locator("#field-denominator").fill("3");
  await dispatchCalculatorSubmit();
  assert.equal(await page.locator("#result-value").innerText(), "1 m²");
  assert.match(await page.locator("#result-detail").innerText(), /33\.33%$/,
    "English ownership percentage should round to two decimal places");

  await clickLanguageAndWait(page);
  await clickLanguageAndWait(page);
  await page.locator("#field-totalArea").fill("3");
  await page.locator("#field-numerator").fill("1");
  await page.locator("#field-denominator").fill("3");
  await dispatchCalculatorSubmit();
  const bengaliPercent = new Intl.NumberFormat("bn-BD", { maximumFractionDigits: 2 }).format(100 / 3) + "%";
  assert.ok((await page.locator("#result-detail").innerText()).endsWith(bengaliPercent),
    "Bengali ownership percentage should use Bengali numerals and two decimal places");

  // Each calculator must expose a relevant worked example and FAQ in both languages.
  for (const tool of ["converter","rectangle","triangle","quadrilateral","ownership","circleArea","trapezoidArea","multiPlotArea"]) {
    await clickCalculatorLink(page, `.tool-tab[data-tool="${tool}"]`);
    const bnExample = await page.locator("#worked-example").innerText();
    const bnQuestion = await page.locator("#faq-question").innerText();
    const bnAnswer = await page.locator("#faq-answer").innerText();
    assert.ok(bnExample.length >= 40 && /[\u0980-\u09FF]/.test(bnExample), `${tool} should have a Bengali worked example`);
    assert.ok(bnQuestion.length >= 12 && bnAnswer.length >= 25, `${tool} should have a useful Bengali FAQ`);
    await clickLanguageAndWait(page);
    const enExample = await page.locator("#worked-example").innerText();
    const enQuestion = await page.locator("#faq-question").innerText();
    const enAnswer = await page.locator("#faq-answer").innerText();
    assert.ok(enExample.length >= 40 && !/[\u0980-\u09FF]/.test(enExample), `${tool} should have an English worked example`);
    assert.ok(enQuestion.length >= 12 && enAnswer.length >= 25 && !/[\u0980-\u09FF]/.test(enQuestion+enAnswer), `${tool} should have a useful English FAQ`);
    await clickLanguageAndWait(page);
    await clickLanguageAndWait(page);
  }

  // Public trust pages must accurately describe the current tools and browser-only copy behavior.
  const aboutSource = await readFile(join(root, "about.html"), "utf8");
  assert.ok(aboutSource.includes("চারটি ক্রমানুসারী বিন্দু দিয়ে বহুভুজের ক্ষেত্রফল"));
  assert.ok(aboutSource.includes("Four-vertex polygon area from ordered coordinates"));
  assert.ok(aboutSource.includes("Reset calculator inputs and copy calculated results"));
  const privacySource = await readFile(join(root, "privacy.html"), "utf8");
  assert.ok(privacySource.includes("Clipboard API"));
  assert.ok(privacySource.includes("does not send the result to an application server"));

  // Public trust pages must load, expose a clear heading and link back to the calculator.
  for (const [path, heading] of [
    ["about.html", "আমাদের সম্পর্কে"],
    ["contact.html", "যোগাযোগ ও মতামত"],
    ["privacy.html", "গোপনীয়তা নীতি"],
    ["disclaimer.html", "ব্যবহারের শর্ত ও দায়মুক্তি"]
  ]) {
    await page.goto(`${baseUrl}/${path}`, { waitUntil: "domcontentloaded" });
    await page.locator('main [data-language-content="bn"] h1').waitFor();
    assert.equal(await page.locator('main [data-language-content="bn"] h1').innerText(), heading, `${path} should expose its Bengali page heading`);
    assert.equal(await page.locator("a[href]").evaluateAll(anchors => anchors.some(anchor => new URL(anchor.href).pathname === "/")), true, `${path} should link back home`);
    assert.equal(await page.locator("html").getAttribute("lang"), "bn", `${path} should declare Bengali document language`);
    assert.ok((await page.title()).trim().length >= 15, `${path} should have a descriptive title`);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    assert.ok(description && description.trim().length >= 50, `${path} should have a useful meta description`);

    await page.goto(`${baseUrl}/${path}?lang=en`);
    assert.equal(await page.locator("html").getAttribute("lang"), "en", `${path} should declare English when selected`);
    const englishHeading = await page.locator('main [data-language-content="en"] h1').innerText();
    assert.ok(englishHeading.length >= 8, `${path} should provide a meaningful English heading`);
    const englishTitle = await page.title();
    assert.ok(englishTitle.startsWith(["About","Contact","Privacy","Terms"][["about.html","contact.html","privacy.html","disclaimer.html"].indexOf(path)]), `${path} should expose an English title`);
    const englishDescription = await page.locator('meta[name="description"]').getAttribute("content");
    assert.ok(englishDescription && englishDescription.length >= 50 && !/[\u0980-\u09FF]/.test(englishDescription), `${path} should expose an English meta description`);
    const switchedBackToBengali = page.waitForURL(url =>
      url.pathname.endsWith(`/${path}`) && url.searchParams.get("lang") === "bn"
    );
    await Promise.all([
      switchedBackToBengali,
      page.locator("[data-language-toggle]").click()
    ]);
    await page.locator('html[lang="bn"]').waitFor();
    assert.equal(new URL(page.url()).searchParams.get("lang"), "bn", `${path} language control should switch back to Bengali`);
    assert.equal(await page.locator("html").getAttribute("lang"), "bn");
  }
  await page.goto(baseUrl);
  const publicFooterText = await page.locator("footer").innerText();
  assert.doesNotMatch(publicFooterText, /Mohsin|Tushar|মোহসিন|তুষার/i,
    "The public footer must not expose personal identity details without explicit approval");
  for (const path of ["about/", "contact/", "privacy/", "disclaimer/"]) {
    assert.equal(await page.locator("footer a[href]").evaluateAll((anchors, expected) => anchors.filter(anchor => new URL(anchor.href).pathname === "/" + expected).length, path), 1, "Homepage footer should link to " + path);
  }

  // Search crawlers may access public pages; sitemap is intentionally omitted
  // until the canonical production hostname is confirmed.
  const robotsResponse = await page.request.get(`${baseUrl}/robots.txt`);
  assert.equal(robotsResponse.status(), 200);
  const robotsText = await robotsResponse.text();
  const robotsLines = robotsText.split(/\r?\n/);
  assert.ok(robotsLines.includes("User-agent: *"));
  assert.ok(robotsLines.includes("Allow: /"));
  assert.ok(!robotsLines.some(line => line.startsWith("Disallow:")));

  // Every same-origin link on the eighteen dedicated calculator routes must resolve.
  // Ignore query/hash when checking the backing static file, but preserve the
  // original URL when requesting it so language query parameters are exercised.
  for (const route of [
    "calculators/area-converter/",
    "calculators/rectangle-area/",
    "calculators/triangle-area/",
    "calculators/quadrilateral-area/",
    "calculators/ownership-share/",
    "en/calculators/area-converter/",
    "en/calculators/rectangle-area/",
    "en/calculators/triangle-area/",
    "en/calculators/quadrilateral-area/",
    "en/calculators/ownership-share/",
    "hi/calculators/area-converter/",
    "hi/calculators/rectangle-area/",
    "hi/calculators/triangle-area/",
    "hi/calculators/quadrilateral-area/",
    "hi/calculators/ownership-share/"
  ]) {
    await page.goto(`${baseUrl}/${route}`, { waitUntil: "domcontentloaded" });
    const hrefs = await page.locator("a[href]").evaluateAll(anchors =>
      anchors.map(anchor => anchor.getAttribute("href")).filter(Boolean));
    for (const href of hrefs) {
      const target = new URL(href, page.url());
      if (target.origin !== new URL(baseUrl).origin) continue;
      const response = await page.request.get(target.href);
      assert.ok(response.status() < 400,
        `${route} contains a broken same-origin link: ${href} returned ${response.status()}`);
    }
  }

  // Simulate the real GitHub Pages project-site subdirectory. Relative
  // scripts, styles and calculator navigation must continue to resolve.
  const projectSite = `${baseUrl}/Ban-Indlandcalculator/`;
  await page.goto(projectSite);
  await page.locator("#tool-title").waitFor();
  assert.equal(await page.locator("html").getAttribute("lang"), "bn");
  const projectStylesheet = await page.locator('link[rel="stylesheet"][href*="styles.css"]').getAttribute("href");
  assert.ok(projectStylesheet && new URL(projectStylesheet, page.url()).pathname.startsWith("/Ban-Indlandcalculator/"));
  await page.goto(`${projectSite}calculators/area-converter/`);
  await page.locator("#tool-title").waitFor();
  assert.equal(await page.locator('body[data-tool="converter"]').count(), 1);
  await page.goto(`${projectSite}en/calculators/ownership-share/`);
  await page.locator("#tool-title").waitFor();
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.equal(await page.locator('body[data-tool="ownership"]').count(), 1);
  await page.goto(`${projectSite}hi/calculators/ownership-share/`);
  await page.locator("#tool-title").waitFor();
  assert.equal(await page.locator("html").getAttribute("lang"), "hi");
  assert.equal(await page.locator('body[data-tool="ownership"]').count(), 1);

  // Exercise every allowlisted indexable page under the GitHub Pages project path.
  // The sitemap allowlist is the single source of truth for route coverage.
  for (const route of INDEXABLE_ROUTES) {
    const target = projectSite + route;
    const response = await page.goto(target, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, `Project-site route should return HTTP 200: ${route || "(homepage)"}`);
    const language = await page.locator("html").getAttribute("lang");
    assert.ok(language === "bn" || language === "en" || language === "hi", `Route should declare a supported language: ${route}`);
    assert.ok((await page.title()).trim().length >= 12, `Route should have a useful title: ${route}`);

    const localAssets = await page.locator('link[rel="stylesheet"][href], script[src]').evaluateAll(nodes =>
      nodes.map(node => node.getAttribute("href") || node.getAttribute("src")).filter(Boolean));
    for (const asset of localAssets) {
      const assetUrl = new URL(asset, page.url());
      if (assetUrl.origin !== new URL(projectSite).origin) continue;
      assert.ok(assetUrl.pathname.startsWith("/Ban-Indlandcalculator/"),
        `Local asset escaped the project base path on ${route}: ${asset}`);
      const assetResponse = await page.request.get(assetUrl.href);
      assert.ok(assetResponse.status() < 400,
        `Project-site asset failed on ${route}: ${asset} returned ${assetResponse.status()}`);
    }
  }

  // Phase C: browser-automated accessibility regression on the complete calculator set.
  // This supplements, but does not replace, physical keyboard and screen-reader sessions.
  await page.goto(projectSite);
  await page.locator("#tool-title").waitFor();

  const skipLink = page.locator(".skip-link");
  assert.equal(await skipLink.count(), 1, "Each landing page must expose one skip link");
  assert.equal(await skipLink.getAttribute("href"), "#main-content");
  await page.keyboard.press("Tab");
  assert.equal(await skipLink.evaluate(el => el === document.activeElement),
    true, "The first keyboard stop must be the skip link");
  const skipBounds = await skipLink.boundingBox();
  assert.ok(skipBounds && skipBounds.y >= 0 && skipBounds.y < 80,
    "The focused skip link must become visible within the viewport");
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement?.id), "main-content",
    "Activating the skip link must move focus to main content");

  await page.goto(projectSite);
  await page.locator("#tool-title").waitFor();
  const allToolIds = ["converter", "rectangle", "triangle", "quadrilateral", "ownership", "polygon",
    "perimeter", "rectPerimeter", "plotPrice", "mapScale", "circleArea", "trapezoidArea", "multiPlotArea"];
  for (const tool of allToolIds) {
    const tab = page.locator(`.tool-tab[data-tool="${tool}"]`);
    assert.ok((await tab.innerText()).trim().length > 0, `${tool} tab must have a visible accessible name`);
    await clickCalculatorLink(page, `.tool-tab[data-tool="${tool}"]`);
    await page.waitForFunction(expectedTool => document.body.dataset.tool === expectedTool, tool);
    const inputControls = page.locator("#calculator-form input:not([type=hidden]), #calculator-form select");
    await inputControls.first().waitFor({ state: "visible" });
    const fields = await inputControls.evaluateAll(controls =>
      controls.map(control => ({
        id: control.id,
        label: Array.from(control.labels || []).map(label => label.textContent.trim()).join(" ").trim()
      }))
    );
    assert.ok(fields.length > 0, `${tool} must expose calculator inputs`);
    for (const field of fields) {
      assert.ok(field.id && field.label.length > 0,
        `${tool} field ${field.id || "(missing id)"} must have a visible associated label`);
    }
    const unnamedButtons = await page.locator("#calculator-form button").evaluateAll(buttons =>
      buttons.filter(button => !(
        (button.getAttribute("aria-label") || button.getAttribute("title") || button.innerText || "").trim()
      )).map(button => button.outerHTML)
    );
    assert.deepEqual(unnamedButtons, [], `${tool} must not contain unnamed calculator buttons`);
  }

  // The opt-in local workspace must expose labels and names after activation.
  await page.goto(baseUrl);
  await page.locator("#workspace-enable").waitFor();
  await page.locator("#workspace-enable").click();
  await page.locator("#workspace-panel:not([hidden])").waitFor();
  const workspaceFields = await page.locator("#workspace-panel input:not([type=hidden])").evaluateAll(inputs =>
    inputs.map(input => ({
      id: input.id,
      label: Array.from(input.labels || []).map(label => label.textContent.trim()).join(" ").trim()
    }))
  );
  for (const field of workspaceFields) {
    assert.ok(field.id && field.label.length > 0,
      `Workspace field ${field.id || "(missing id)"} must have a visible associated label`);
  }
  const unnamedWorkspaceButtons = await page.locator("#workspace-panel button").evaluateAll(buttons =>
    buttons.filter(button => !(
      (button.getAttribute("aria-label") || button.getAttribute("title") || button.innerText || "").trim()
    )).map(button => button.outerHTML)
  );
  assert.deepEqual(unnamedWorkspaceButtons, [], "Workspace actions must have accessible names");

  assert.deepEqual(pageErrors, []);
});

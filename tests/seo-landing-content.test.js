import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { BILINGUAL_PAIRS } from "../scripts/bilingual-routes.js";
import { buildSite } from "../scripts/build-site.js";
import { INDEXABLE_ROUTES } from "../scripts/generate-sitemap.js";

const calculatorPairs = BILINGUAL_PAIRS.filter(pair => pair.tool);
function routeFile(route) { return route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route; }
function textForId(html, id) {
  const match = html.match(new RegExp('<([a-z][a-z0-9]*)\\b[^>]*\\bid="' + id + '"[^>]*>([\\s\\S]*?)</\\1>', "i"));
  return match?.[2]?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() ?? "";
}
test("built output for all 39 calculator pages has localized content and complete SEO head links", async () => {
  const outputDir = await mkdtemp(join(tmpdir(), "banind-seo-build-"));
  const baseUrl = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";
  let checked = 0;
  try {
    await buildSite({ baseUrl, outputDir });
    for (const pair of calculatorPairs) {
      for (const [language, route] of [["bn", pair.bn], ["en", pair.en], ["hi", pair.hi]]) {
        const file = routeFile(route);
        const html = await readFile(resolve(outputDir, file), "utf8");
        assert.match(html, new RegExp('<html\\s+lang="' + language + '"'), file + " must declare its page language");
        assert.match(html, new RegExp('data-tool="' + pair.tool + '"'), file + " must map to the correct calculator");
        const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "";
        const description = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1]?.trim() ?? "";
        assert.ok(title.length >= 20 && title.length <= 70, file + " title must be useful and concise");
        assert.ok(description.length >= 100 && description.length <= 170, file + " meta description must be substantive and snippet-sized");
        for (const id of ["tool-title", "tool-description", "formula-explanation", "worked-example", "faq-question", "faq-answer"]) {
          assert.ok(textForId(html, id).length >= 12, file + " must contain meaningful visible content in #" + id);
        }
        assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, file + " must contain exactly one primary heading");
        const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]+)">/g)];
        assert.equal(canonical.length, 1, file + " must have exactly one canonical URL");
        assert.equal(canonical[0][1], new URL(route, baseUrl).href, file + " canonical must match its own route");
        const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)];
        assert.equal(alternates.length, 4, file + " must have bn, en, hi and x-default alternates");
        const alternateMap = Object.fromEntries(alternates.map(match => [match[1], match[2]]));
        assert.deepEqual(Object.keys(alternateMap).sort(), ["bn", "en", "hi", "x-default"]);
        assert.equal(alternateMap.bn, new URL(pair.bn, baseUrl).href);
        assert.equal(alternateMap.en, new URL(pair.en, baseUrl).href);
        assert.equal(alternateMap.hi, new URL(pair.hi, baseUrl).href);
        assert.equal(alternateMap["x-default"], new URL(pair.en, baseUrl).href);
        checked++;
      }
    }
    assert.equal(checked, 39);
  } finally { await rm(outputDir, { recursive: true, force: true }); }
});


test("regional converter copy matches enabled jurisdiction profiles and sourced factors", async () => {
  const outputDir = await mkdtemp(join(tmpdir(), "banind-regional-seo-"));
  const baseUrl = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";
  try {
    await buildSite({ baseUrl, outputDir });
    const bn = await readFile(resolve(outputDir, "calculators/area-converter/index.html"), "utf8");
    const en = await readFile(resolve(outputDir, "en/calculators/area-converter/index.html"), "utf8");
    const hi = await readFile(resolve(outputDir, "hi/calculators/area-converter/index.html"), "utf8");
    for (const [html, language] of [[bn, "bn"], [en, "en"], [hi, "hi"]]) {
      const formula = textForId(html, "formula-explanation");
      const answer = textForId(html, "faq-answer");
      if (language === "bn") {
        assert.match(formula, /৭২০/);
        assert.match(formula, /১৪,৪০০/);
        assert.match(answer, /২,৮৮০/);
        assert.match(answer, /১৪৪/);
      } else {
        assert.match(formula, /720/);
        assert.match(formula, /14,400/);
        assert.match(answer, /2,880/);
        assert.match(answer, /144/);
      }
    }
    assert.match(bn, /minland\.gov\.bd/);
    assert.match(bn, /lbsnaa\.gov\.in/);
    assert.match(en, /minland\.gov\.bd/);
    assert.match(en, /lbsnaa\.gov\.in/);
    assert.match(hi, /minland\.gov\.bd/);
    assert.match(hi, /lbsnaa\.gov\.in/);
  } finally { await rm(outputDir, { recursive: true, force: true }); }
});

test("English polygon SEO copy reflects the supported 3-to-12 vertex range", async () => {
  const outputDir = await mkdtemp(join(tmpdir(), "banind-polygon-seo-"));
  try {
    await buildSite({ baseUrl: "https://apex-global-labs.github.io/Ban-Indlandcalculator/", outputDir });
    const html = await readFile(resolve(outputDir, "en/calculators/polygon-area/index.html"), "utf8");
    assert.match(textForId(html, "formula-explanation"), /3 to 12/);
    assert.match(textForId(html, "faq-answer"), /3 and 12/);
    assert.match(textForId(html, "faq-answer"), /metres/);
  } finally { await rm(outputDir, { recursive: true, force: true }); }
});

test("four authority guides are built, indexed and linked from every allowlisted route", async () => {
  const outputDir = await mkdtemp(join(tmpdir(), "banind-authority-guides-"));
  const baseUrl = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";
  const guides = [
    ["guides/bangladesh-land-units/", "minland.gov.bd"],
    ["guides/assam-land-units/", "lbsnaa.gov.in"],
    ["guides/coordinate-polygon-measurement/", "Shoelace"],
    ["guides/land-measurement-checklist/", "survey"]
  ];
  try {
    await buildSite({ baseUrl, outputDir });
    assert.equal(INDEXABLE_ROUTES.length, 54);
    const assam = await readFile(resolve(outputDir, "guides/assam-land-units/index.html"), "utf8");
    assert.match(assam, /lbsnaa\.gov\.in/);
    assert.match(assam, /igr\.assam\.gov\.in/);
    assert.match(assam, /Lessa-র ১৪৪ ft² মানটি Glossary-তেই সরাসরি পাওয়া যায়/);
    for (const [route, evidence] of guides) {
      assert.ok(INDEXABLE_ROUTES.includes(route), route + " must be in the sitemap allowlist");
      const html = await readFile(resolve(outputDir, route.endsWith("/") ? route + "index.html" : route), "utf8");
      assert.match(html, new RegExp(evidence, "i"), route + " must contain its authority content");
      assert.match(html, /<link rel="canonical"/);
      assert.match(html, /data-authority-guides/);
    }
    for (const route of INDEXABLE_ROUTES) {
      const html = await readFile(resolve(outputDir, route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route), "utf8");
      assert.match(html, /data-authority-guides/, route + " must expose authority guide navigation");
    }
  } finally { await rm(outputDir, { recursive: true, force: true }); }
});


test("homepage exposes the preferred Google site name and consistent brand metadata", async () => {
  const outputDir = await mkdtemp(join(tmpdir(), "banind-site-name-"));
  const baseUrl = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";
  try {
    await buildSite({ baseUrl, outputDir });
    const html = await readFile(resolve(outputDir, "index.html"), "utf8");
    assert.match(html, /<title>Ban-Ind Land Calculator Pro – জমির হিসাব সহজে<[/]title>/);
    assert.match(html, /<meta id="meta-description" name="description" content="বাংলাদেশ ও ভারতের জমির পরিমাপ, একক রূপান্তর এবং হিসাবের সহায়ক টুল।">/);
    assert.match(html, /<meta property="og:site_name" content="Ban-Ind Land Calculator Pro">/);
    assert.match(html, /<strong>Ban-Ind Land Calculator Pro<[/]strong>/);
    const blocks = [...html.matchAll(/<script[^>]*type="application[/]ld[+]json"[^>]*>([\s\S]*?)<[/]script>/g)];
    const website = blocks.map(match => JSON.parse(match[1])).find(value => value["@type"] === "WebSite");
    assert.ok(website, "homepage must expose WebSite structured data");
    assert.equal(website.name, "Ban-Ind Land Calculator Pro");
    assert.equal(website.alternateName, "Ban-Ind Land Calculator");
    assert.equal(website.url, baseUrl);
    assert.equal(website.description, "বাংলাদেশ ও ভারতের জমির পরিমাপ, একক রূপান্তর এবং হিসাবের সহায়ক টুল।");
  } finally { await rm(outputDir, { recursive: true, force: true }); }
});

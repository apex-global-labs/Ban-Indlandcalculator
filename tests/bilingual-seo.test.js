import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { INDEXABLE_ROUTES } from "../scripts/generate-sitemap.js";
import { BILINGUAL_PAIRS } from "../scripts/bilingual-routes.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");


function routeFile(route) {
  return route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
}

function extractTitle(html) {
  const start = html.indexOf("<title>");
  const end = html.indexOf("</title>", start + 7);
  return start >= 0 && end > start ? html.slice(start + 7, end).trim() : "";
}

test("all bilingual SEO mapping pairs resolve to existing pages with correct language", async () => {
  const allTitles = new Set();

  for (const pair of BILINGUAL_PAIRS) {
    const [bnHtml, enHtml] = await Promise.all([
      readFile(resolve(root, routeFile(pair.bn)), "utf8"),
      readFile(resolve(root, routeFile(pair.en)), "utf8")
    ]);

    assert.ok(bnHtml.includes('<html lang="bn">'), pair.name + " Bengali page must declare lang=bn");
    assert.ok(enHtml.includes('<html lang="en">'), pair.name + " English page must declare lang=en");

    const bnTitle = extractTitle(bnHtml);
    const enTitle = extractTitle(enHtml);
    assert.ok(bnTitle.length >= 12, pair.name + " Bengali title must be present");
    assert.ok(enTitle.length >= 12, pair.name + " English title must be present");
    assert.notEqual(bnTitle, enTitle, pair.name + " language titles must be distinct");
    assert.ok(!allTitles.has(bnTitle), "Duplicate Bengali title: " + bnTitle);
    assert.ok(!allTitles.has(enTitle), "Duplicate English title: " + enTitle);
    allTitles.add(bnTitle);
    allTitles.add(enTitle);

    if (pair.tool) {
      assert.match(bnHtml, new RegExp('data-tool="' + pair.tool + '"'), pair.name + " Bengali page must identify the expected calculator");
      assert.match(enHtml, new RegExp('data-tool="' + pair.tool + '"'), pair.name + " English page must identify the expected calculator");
    }
  }

  assert.equal(BILINGUAL_PAIRS.length, 10);
  assert.equal(allTitles.size, 22);

  // Sitemap allowlist is the canonical indexable-route inventory: every bilingual page pair must be included exactly once.
  for (const pair of BILINGUAL_PAIRS) {
    const bnRoute = pair.bn === "index.html" ? "" : pair.bn;
    const enRoute = pair.en === "en/index.html" ? "en/" : pair.en;
    assert.equal(INDEXABLE_ROUTES.filter(route => route === bnRoute).length, 1, pair.name + " Bengali route must appear exactly once in sitemap allowlist");
    assert.equal(INDEXABLE_ROUTES.filter(route => route === enRoute).length, 1, pair.name + " English route must appear exactly once in sitemap allowlist");
  }
});

test("bilingual route mapping excludes query-string language variants", () => {
  for (const pair of BILINGUAL_PAIRS) {
    assert.ok(!pair.bn.includes("?") && !pair.en.includes("?"), pair.name + " mapping must use dedicated static routes");
    assert.ok(!pair.bn.includes("#") && !pair.en.includes("#"), pair.name + " mapping must not contain fragments");
  }
});

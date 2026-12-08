import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { BILINGUAL_PAIRS } from "../scripts/bilingual-routes.js";
import { buildSite } from "../scripts/build-site.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const calculatorPairs = BILINGUAL_PAIRS.filter(pair => pair.tool);

function routeFile(route) {
  return route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
}

function textForId(html, id) {
  const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(new RegExp('<([a-z][a-z0-9]*)\\b[^>]*\\bid="' + escaped + '"[^>]*>([\\s\\S]*?)</\\1>', "i"));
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

        const title = html.match(/<title>([\\s\\S]*?)<\\/title>/i)?.[1]?.trim() ?? "";
        const description = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)?.[1]?.trim() ?? "";
        assert.ok(title.length >= 20 && title.length <= 70, file + " title must be useful and concise");
        assert.ok(description.length >= 100 && description.length <= 170, file + " meta description must be substantive and snippet-sized");

        for (const id of ["tool-title", "tool-description", "formula-explanation", "worked-example", "faq-question", "faq-answer"]) {
          assert.ok(textForId(html, id).length >= 12, file + " must contain meaningful visible content in #" + id);
        }

        assert.equal((html.match(/<h1\\b/gi) ?? []).length, 1, file + " must contain exactly one primary heading");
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
  } finally {
    await rm(outputDir, { recursive: true, force: true });
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { BILINGUAL_PAIRS } from "../scripts/bilingual-routes.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const calculatorPairs = BILINGUAL_PAIRS.filter(pair => pair.tool);

function routeFile(route) {
  return route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
}

function textForId(html, id) {
  const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(new RegExp('<([a-z][a-z0-9]*)\\b[^>]*\\bid="' + escaped + '"[^>]*>([\\s\\S]*?)</\\1>', "i"));
  return match?.[2]?.replace(/<[^>]+>/g, " ").replace(/\\s+/g, " ").trim() ?? "";
}

test("all 39 localized calculator landing pages have complete, substantive on-page SEO sections", async () => {
  let checked = 0;

  for (const pair of calculatorPairs) {
    for (const [language, route] of [["bn", pair.bn], ["en", pair.en], ["hi", pair.hi]]) {
      const file = routeFile(route);
      const html = await readFile(resolve(root, file), "utf8");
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
      checked++;
    }
  }

  assert.equal(checked, 39);
});

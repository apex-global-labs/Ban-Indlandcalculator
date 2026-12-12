import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { INDEXABLE_ROUTES } from "../scripts/generate-sitemap.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function extractSingle(html, expression, label, route) {
  const matches = [...html.matchAll(expression)];
  assert.equal(matches.length, 1, route + " must contain exactly one " + label);
  return (matches[0][1] ?? matches[0][2]).trim();
}

test("every indexable route has a unique non-empty title and meta description", async () => {
  const titles = new Map();
  const descriptions = new Map();

  for (const route of INDEXABLE_ROUTES) {
    const file = route === "" ? "index.html" : route === "en/" ? "en/index.html" : route === "hi/" ? "hi/index.html" : route.endsWith("/") ? route.slice(0, -1) + ".html" : route;
    const html = await readFile(resolve(root, file), "utf8");
    const title = extractSingle(html, /<title>([^<]*)<\/title>/gi, "title", file);
    const description = extractSingle(
      html,
      /<meta\s+id="meta-description"\s+name="description"\s+content="([^"]*)"\s*\/?\s*>|<meta\s+name="description"\s+content="([^"]*)"\s*\/?\s*>/gi,
      "meta description",
      file
    );
    const normalizedDescription = description.replace(/^$/, "");
    assert.ok(title.length >= 12, file + " title is too short or empty");
    assert.ok(normalizedDescription.length >= 40, file + " meta description is too short or empty");

    assert.ok(!titles.has(title), "Duplicate title on " + file + " (also " + titles.get(title) + ")");
    assert.ok(!descriptions.has(normalizedDescription), "Duplicate meta description on " + file + " (also " + descriptions.get(normalizedDescription) + ")");
    titles.set(title, file);
    descriptions.set(normalizedDescription, file);
  }

  assert.equal(titles.size, INDEXABLE_ROUTES.length);
  assert.equal(descriptions.size, INDEXABLE_ROUTES.length);
});

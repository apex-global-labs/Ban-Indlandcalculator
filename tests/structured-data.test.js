import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { INDEXABLE_ROUTES } from "../scripts/generate-sitemap.js";
import { BILINGUAL_PAIRS } from "../scripts/bilingual-routes.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const appRoutes = INDEXABLE_ROUTES.filter(route =>
  route === "" || route === "en/" || route === "hi/" || route.includes("/calculators/") || route.startsWith("calculators/")
);

test("all homepage and calculator routes expose valid localized WebApplication JSON-LD", async () => {
  assert.equal(appRoutes.length, BILINGUAL_PAIRS.length * 3,
    "Every localized homepage and calculator route must be represented exactly once");

  for (const route of appRoutes) {
    const file = route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
    const html = await readFile(resolve(root, file), "utf8");
    const lang = html.match(/<html\s+lang="([^"]+)"/i)?.[1];
    assert.ok(lang === "bn" || lang === "en" || lang === "hi", file + " must declare a supported document language");

    const blocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    const expectedBlocks = route === "" ? 2 : 1;
    assert.equal(blocks.length, expectedBlocks, file + " must contain its expected JSON-LD blocks");

    let schema;
    try {
      const appBlock = blocks.find(block => JSON.parse(block[1])["@type"] === "WebApplication");
      assert.ok(appBlock, file + " must include WebApplication JSON-LD");
      schema = JSON.parse(appBlock[1]);
    } catch (error) {
      assert.fail(file + " has invalid JSON-LD: " + error.message);
    }

    assert.equal(schema["@context"], "https://schema.org", file + " must use Schema.org context");
    assert.equal(schema["@type"], "WebApplication", file + " must describe the calculator as a WebApplication");
    assert.equal(schema.applicationCategory, "UtilitiesApplication", file + " must declare the utilities category");
    assert.equal(schema.operatingSystem, "Any", file + " must declare supported operating system");
    assert.equal(schema.isAccessibleForFree, true, file + " must declare free access accurately");
    assert.equal(schema.inLanguage, lang, file + " JSON-LD language must match the HTML language");
    assert.ok(typeof schema.name === "string" && schema.name.trim().length >= 8, file + " must have a useful schema name");
    assert.ok(typeof schema.description === "string" && schema.description.trim().length >= 30, file + " must have a useful schema description");
  }
});

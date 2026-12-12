import test from "node:test";
import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import { resolve, join } from "node:path";
import { tmpdir } from "node:os";
import { buildSite } from "../scripts/build-site.js";
import { INDEXABLE_ROUTES } from "../scripts/generate-sitemap.js";
import { BILINGUAL_PAIRS } from "../scripts/bilingual-routes.js";

const appRoutes = INDEXABLE_ROUTES.filter(route =>
  route === "" || route === "en/" || route === "hi/" || route.includes("/calculators/") || route.startsWith("calculators/")
);
const routeFile = route => route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;

test("all homepage and calculator routes expose valid localized WebApplication JSON-LD", async () => {
  assert.equal(appRoutes.length, BILINGUAL_PAIRS.length * 3);
  const outputDir = await mkdtemp(join(tmpdir(), "banind-structured-data-"));
  try {
    await buildSite({ baseUrl: "https://apex-global-labs.github.io/Ban-Indlandcalculator/", outputDir });
    for (const route of appRoutes) {
      const file = routeFile(route);
      const html = await readFile(resolve(outputDir, file), "utf8");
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
      } catch (error) { assert.fail(file + " has invalid JSON-LD: " + error.message); }
      assert.equal(schema["@context"], "https://schema.org");
      assert.equal(schema["@type"], "WebApplication");
      assert.equal(schema.applicationCategory, "UtilitiesApplication");
      assert.equal(schema.operatingSystem, "Any");
      assert.equal(schema.isAccessibleForFree, true);
      assert.equal(schema.inLanguage, lang);
      assert.ok(typeof schema.name === "string" && schema.name.trim().length >= 8);
      assert.ok(typeof schema.description === "string" && schema.description.trim().length >= 30);
    }
  } finally { await rm(outputDir, { recursive: true, force: true }); }
});

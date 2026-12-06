import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { HINDI_UI, HINDI_TOOL_CONTENT, HINDI_WORKSPACE } from "../src/hindi-content.js";

const hindiScript = /[\u0900-\u097F]/;

test("Hindi UI dictionary covers every existing English UI key", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");
  const start = app.indexOf("  en: {");
  const end = app.indexOf("\n  }\n};", start);
  assert.ok(start >= 0 && end > start, "English UI dictionary must be locatable");
  const englishBlock = app.slice(start + 7, end);
  const englishKeys = [...new Set([...englishBlock.matchAll(/(?:^|,)\s*([A-Za-z][A-Za-z0-9]*)\s*:/g)].map(match => match[1]))];
  assert.ok(englishKeys.length >= 180, "English UI key extraction must not silently return an empty or partial list");
  const missing = englishKeys.filter(key => !Object.hasOwn(HINDI_UI, key));
  assert.deepEqual(missing, [], "Hindi must not silently fall back to English UI labels");
  for (const key of englishKeys) {
    assert.ok(typeof HINDI_UI[key] === "string" && HINDI_UI[key].trim().length > 0, "Missing Hindi text for " + key);
  }
});

test("all thirteen calculator SEO, formula, example and FAQ fields have Hindi content", () => {
  const expectedTools = ["converter","rectangle","triangle","quadrilateral","ownership","polygon","perimeter","rectPerimeter","plotPrice","mapScale","circleArea","trapezoidArea","multiPlotArea"];
  assert.deepEqual(Object.keys(HINDI_TOOL_CONTENT).sort(), expectedTools.sort());
  for (const [tool, content] of Object.entries(HINDI_TOOL_CONTENT)) {
    for (const field of ["title","seoTitle","seoDescription","example"]) {
      assert.ok(hindiScript.test(content[field]), tool + " " + field + " should contain Hindi");
    }
    assert.equal(content.faq.length, 2, tool + " should provide a question and answer");
    assert.ok(hindiScript.test(content.faq[0]) && hindiScript.test(content.faq[1]), tool + " FAQ should be translated");
  }
  for (const key of ["formulaConverter","formulaRectangle","formulaTriangle","formulaQuad","formulaOwnership","formulaPolygon","formulaPerimeter","formulaRectPerimeter","formulaPlotPrice","formulaMapScale","formulaCircleArea","formulaTrapezoidArea","formulaMultiPlotArea"]) {
    assert.ok(hindiScript.test(HINDI_UI[key]), key + " should contain a Hindi formula explanation");
  }
});

test("every Workspace message pair has a Hindi translation", async () => {
  const workspace = await readFile(new URL("../src/workspace.js", import.meta.url), "utf8");
  const englishMessages = [...new Set([...workspace.matchAll(/tr\("([^"]*)","([^"]*)"\)/g)].map(match => match[2]))];
  assert.ok(englishMessages.length >= 40, "Workspace message extraction must not silently return an empty or partial list");
  const missing = englishMessages.filter(message => !Object.hasOwn(HINDI_WORKSPACE, message));
  assert.deepEqual(missing, [], "Workspace messages must not silently fall back to English");
  for (const message of englishMessages) assert.ok(hindiScript.test(HINDI_WORKSPACE[message]), "Hindi translation missing for: " + message);
});

test("Bengali and English initial loads defer the Hindi content module until Hindi is selected", async () => {
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");
  assert.doesNotMatch(app, /^import\s+.*hindi-content\.js/m, "Hindi content must not be a static initial-load dependency");
  assert.match(app, /import\(["']\.\/hindi-content\.js["']\)/, "Hindi content should load on demand");
  assert.match(app, /if \(language === "hi"\) await ensureHindiContent\(\)/, "Hindi content should load before Hindi rendering");
});

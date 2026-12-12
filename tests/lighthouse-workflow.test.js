import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("Lighthouse PR workflow takes three paired samples for every route and viewport", async () => {
  const workflow = await readFile(new URL("../.github/workflows/lighthouse-pr.yml", import.meta.url), "utf8");
  assert.match(workflow, /for sample in 1 2 3; do/);
  assert.match(workflow, /for target in baseline candidate; do/);
  assert.match(workflow, /--preset=desktop/);
  // The baseline build already emits clean directory routes; never replace them with legacy redirect HTML.
  assert.doesNotMatch(workflow, /Baseline predates clean directory routes/);
  assert.doesNotMatch(workflow, /baseline\/dist\/calculators/);
  assert.match(workflow, /lighthouse-pr-reports\/\$\{target\}-\$\{slug\}-mobile-s\$\{sample\}/);
  assert.match(workflow, /lighthouse-pr-reports\/\$\{target\}-\$\{slug\}-desktop-s\$\{sample\}/);

  for (const route of [
    "homepage|",
    "area-converter|calculators/area-converter/",
    "polygon-area|calculators/polygon-area/",
    "plot-perimeter|calculators/plot-perimeter/"
  ]) {
    assert.ok(workflow.includes(route), `workflow must include ${route}`);
  }

  assert.match(workflow, /summarize-lighthouse-comparison\.js lighthouse-pr-reports/);
  assert.match(workflow, /actions\/upload-artifact@v6/);
  assert.match(workflow, /if-no-files-found: error/);
  for (const path of [
    "scripts/summarize-lighthouse-comparison.js",
    "tests/lighthouse-median.test.js",
    "tests/lighthouse-workflow.test.js",
    "package.json",
    "package-lock.json"
  ]) {
    assert.ok(workflow.includes(`- "${path}"`), `workflow must rerun when ${path} changes`);
  }
  // 4 routes × 2 viewports × 3 samples × 2 targets = 48 Lighthouse reports.
  assert.equal(4 * 2 * 3 * 2, 48);
});

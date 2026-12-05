import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("Lighthouse PR workflow takes three paired samples for every route and viewport", async () => {
  const workflow = await readFile(new URL("../.github/workflows/lighthouse-pr.yml", import.meta.url), "utf8");
  assert.match(workflow, /for sample in 1 2 3; do/);
  assert.match(workflow, /for target in baseline candidate; do/);
  assert.match(workflow, /--preset=desktop/);
  assert.match(workflow, /--output-path=.*-mobile-s\$\{sample\}/);
  assert.match(workflow, /--output-path=.*-desktop-s\$\{sample\}/);

  const routeBlock = workflow.split("<<'ROUTES'")[1]?.split("\nROUTES")[0] ?? "";
  const routes = routeBlock.trim().split("\n").filter(Boolean);
  assert.deepEqual(routes, [
    "homepage|",
    "area-converter|calculators/area-converter.html",
    "polygon-area|calculators/polygon-area.html",
    "plot-perimeter|calculators/plot-perimeter.html"
  ]);

  assert.match(workflow, /actions\/upload-artifact@v6/);
  assert.match(workflow, /if-no-files-found: error/);
  // 4 routes × 2 viewports × 3 samples × 2 targets = 48 Lighthouse reports.
  assert.equal(routes.length * 2 * 3 * 2, 48);
});

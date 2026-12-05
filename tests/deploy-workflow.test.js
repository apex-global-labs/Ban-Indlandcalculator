import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("GitHub Pages deployment watches static UI and PWA asset changes", async () => {
  const workflow = await readFile(new URL("../.github/workflows/deploy-pages.yml", import.meta.url), "utf8");
  const pushBlock = workflow.split("  workflow_dispatch:")[0];
  for (const pattern of [
    '"**/*.css"',
    '"**/*.js"',
    '"**/*.webmanifest"',
    '"**/*.json"',
    '"**/*.txt"',
    '"**/*.svg"',
    '"*.html"',
    '"scripts/**"',
    '"public/**"'
  ]) {
    assert.ok(pushBlock.includes(pattern), `deployment path filters must include ${pattern}`);
  }
});

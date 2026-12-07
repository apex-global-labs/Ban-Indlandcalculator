import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildSite } from "../scripts/build-site.js";
import { INDEXABLE_ROUTES } from "../scripts/generate-sitemap.js";

function luminance(hex) {
  const rgb = hex.match(/[0-9a-f]{2}/gi).map(value => parseInt(value, 16) / 255);
  const linear = rgb.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}
function contrast(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("release accessibility and GitHub Pages asset-path regressions", async () => {
  const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");
  const app = await readFile(new URL("../src/app.js", import.meta.url), "utf8");
  assert.ok(contrast("e6eee8", "102e23") >= 4.5, "footer link color must meet WCAG AA normal-text contrast");
  assert.ok(contrast("795b19", "ffffff") >= 4.5, "workspace eyebrow must meet WCAG AA on light surface");
  assert.ok(contrast("f1d58b", "17251e") >= 4.5, "workspace eyebrow must meet WCAG AA on dark surface");
  assert.match(css, /\.site-footer \.footer-links a:focus-visible/);
  assert.match(app, /languageButton\.setAttribute\("aria-label", languageLabel/);
  assert.match(app, /languageButton\.textContent = languageLabel/);

  const outputDir = await mkdtemp(join(tmpdir(), "banind-release-build-"));
  try {
    const baseUrl = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";
    const result = await buildSite({ baseUrl, outputDir });
    assert.equal(result.routeCount, INDEXABLE_ROUTES.length);
    for (const route of INDEXABLE_ROUTES) {
      const relative = route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
      const html = await readFile(join(outputDir, relative), "utf8");
      const favicon = '<link rel="icon" type="image/svg+xml" href="https://apex-global-labs.github.io/Ban-Indlandcalculator/icons/icon.svg">';
      assert.equal(html.split(favicon).length - 1, 1, route + " must have exactly one project-scoped favicon");
      assert.doesNotMatch(html, /<a\b(?=[^>]*\bclass=["'][^"']*\bbrand\b)[^>]*\saria-label=/i,
        route + " brand must expose its visible text as its accessible name");
    }
    const faviconPath = join(outputDir, "icons", "icon.svg");
    const favicon = await readFile(faviconPath, "utf8");
    assert.match(favicon, /<svg/i, "favicon target must exist in the built site");
  } finally {
    await rm(outputDir, { recursive: true, force: true });
  }
});

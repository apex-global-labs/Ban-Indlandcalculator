import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const pages = [
  "index.html", "en/index.html", "about.html", "contact.html", "privacy.html", "disclaimer.html",
  "calculators/area-converter.html", "calculators/ownership-share.html", "calculators/plot-perimeter.html",
  "calculators/polygon-area.html", "calculators/quadrilateral-area.html", "calculators/rectangle-area.html",
  "calculators/triangle-area.html", "calculators/map-scale.html",
  "calculators/rect-perimeter.html", "calculators/plot-price-comparison.html", "en/calculators/area-converter.html", "en/calculators/ownership-share.html",
  "en/calculators/plot-perimeter.html", "en/calculators/polygon-area.html", "en/calculators/quadrilateral-area.html",
  "en/calculators/rectangle-area.html", "en/calculators/triangle-area.html", "en/calculators/map-scale.html",
  "en/calculators/rect-perimeter.html", "en/calculators/plot-price-comparison.html"
];

test("Google Fonts is mobile-only, preloaded asynchronously and has a no-JavaScript stylesheet fallback", async () => {
  for (const file of pages) {
    const html = await readFile(join(root, file), "utf8");
    assert.ok(html.includes('rel="preload" as="style" media="(max-width: 700px)"'), file);
    assert.ok(html.includes("display=optional\" onload=\"this.onload=null;this.rel='stylesheet'\">"), file);
    assert.ok(html.includes('<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:'), file);
    assert.ok(html.includes('display=optional"></noscript>'), file);
    assert.doesNotMatch(html, /fonts\.googleapis\.com[^\n]*display=swap/, file);
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const hindiRoutes = [
  "hi/index.html",
  "hi/about.html",
  "hi/contact.html",
  "hi/privacy.html",
  "hi/disclaimer.html",
  "hi/calculators/area-converter.html",
  "hi/calculators/circle-area.html",
  "hi/calculators/map-scale.html",
  "hi/calculators/multi-plot-area.html",
  "hi/calculators/ownership-share.html",
  "hi/calculators/plot-perimeter.html",
  "hi/calculators/plot-price-comparison.html",
  "hi/calculators/polygon-area.html",
  "hi/calculators/quadrilateral-area.html",
  "hi/calculators/rect-perimeter.html",
  "hi/calculators/rectangle-area.html",
  "hi/calculators/trapezoid-area.html",
  "hi/calculators/triangle-area.html"
];

test("all 18 Hindi routes declare Hindi and request Noto Sans Devanagari", async () => {
  for (const route of hindiRoutes) {
    const html = await readFile(new URL("../" + route, import.meta.url), "utf8");
    assert.ok(html.includes('<html lang="hi">'), route + " must declare lang=hi");
    assert.ok(html.includes("family=Noto+Sans+Devanagari:wght@400;500;600;700&display=optional"), route + " must request Noto Sans Devanagari");
    assert.ok(!html.includes("family=Hind+Siliguri"), route + " must not request the Bengali-focused font");
  }
});

test("Hindi font overrides are scoped and Bengali defaults remain unchanged", async () => {
  const styles = await readFile(new URL("../styles.css", import.meta.url), "utf8");
  const pages = await readFile(new URL("../pages.css", import.meta.url), "utf8");
  const bengaliHome = await readFile(new URL("../index.html", import.meta.url), "utf8");

  assert.ok(styles.includes('font-family:"Hind Siliguri",system-ui,sans-serif'), "calculator default must remain Bengali Hind Siliguri");
  assert.ok(styles.includes('html[lang="hi"] body { font-family:"Noto Sans Devanagari"'), "Hindi calculator override must be scoped to lang=hi");
  assert.ok(pages.includes(':root{font-family:"Hind Siliguri",system-ui,sans-serif'), "policy-page default must remain Bengali Hind Siliguri");
  assert.ok(pages.includes('html[lang="hi"], html[lang="hi"] body { font-family:"Noto Sans Devanagari"'), "Hindi policy override must be scoped to lang=hi");
  assert.ok(bengaliHome.includes('<html lang="bn">'), "Bengali homepage language must remain unchanged");
});

test("Hindi privacy policy accurately identifies its Devanagari font", async () => {
  const privacy = await readFile(new URL("../hi/privacy.html", import.meta.url), "utf8");
  assert.ok(privacy.includes("हिन्दी फ़ॉन्ट Noto Sans Devanagari Google Fonts से लोड होता है"));
  assert.ok(!privacy.includes("बंगाली फ़ॉन्ट Google Fonts से लोड होता है"));
});

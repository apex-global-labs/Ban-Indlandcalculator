import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  INDEXABLE_ROUTES,
  buildSitemapXml,
  normalizeSitemapBaseUrl
} from "../scripts/generate-sitemap.js";

const validBase = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";

test("sitemap base URL is normalized to the exact HTTPS project path", () => {
  assert.equal(normalizeSitemapBaseUrl("https://apex-global-labs.github.io/Ban-Indlandcalculator"), validBase);
  assert.equal(normalizeSitemapBaseUrl(validBase), validBase);
});

test("sitemap base URL rejects missing, insecure, wrong-host and wrong-path values", () => {
  assert.throws(() => normalizeSitemapBaseUrl(""), /required/);
  assert.throws(() => normalizeSitemapBaseUrl("http://apex-global-labs.github.io/Ban-Indlandcalculator/"), /HTTPS/);
  assert.throws(() => normalizeSitemapBaseUrl("https://example.com/Ban-Indlandcalculator/"), /host must be/);
  assert.throws(() => normalizeSitemapBaseUrl("https://apex-global-labs.github.io/"), /base path must be/);
  assert.throws(() => normalizeSitemapBaseUrl(validBase + "?preview=1"), /query parameters/);
});

test("sitemap contains only the unique approved Bengali, English, Hindi calculator and policy routes", () => {
  const xml = buildSitemapXml(validBase);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.equal(locs.length, INDEXABLE_ROUTES.length);
  assert.equal(new Set(locs).size, locs.length);
  assert.ok(locs.includes(validBase));
  assert.ok(locs.includes(validBase + "en/"));
  assert.ok(locs.includes(validBase + "hi/"));
  assert.ok(locs.includes(validBase + "calculators/area-converter.html"));
  assert.ok(locs.includes(validBase + "en/calculators/ownership-share.html"));
  assert.ok(locs.includes(validBase + "hi/calculators/ownership-share.html"));
  assert.ok(locs.includes(validBase + "calculators/polygon-area.html"));
  assert.ok(locs.includes(validBase + "calculators/plot-perimeter.html"));
  assert.ok(locs.includes(validBase + "en/calculators/polygon-area.html"));
  assert.ok(locs.includes(validBase + "en/calculators/plot-perimeter.html"));
  assert.ok(locs.includes(validBase + "hi/calculators/plot-perimeter.html"));
  assert.ok(locs.includes(validBase + "calculators/rect-perimeter.html"));
  assert.ok(locs.includes(validBase + "calculators/plot-price-comparison.html"));
  assert.ok(locs.includes(validBase + "calculators/map-scale.html"));
  assert.ok(locs.includes(validBase + "en/calculators/rect-perimeter.html"));
  assert.ok(locs.includes(validBase + "en/calculators/plot-price-comparison.html"));
  assert.ok(locs.includes(validBase + "en/calculators/map-scale.html"));
  for (const slug of ["circle-area.html","trapezoid-area.html","multi-plot-area.html"]) {
    assert.ok(locs.includes(validBase + "calculators/" + slug));
    assert.ok(locs.includes(validBase + "en/calculators/" + slug));
    assert.ok(locs.includes(validBase + "hi/calculators/" + slug));
  }
  assert.ok(locs.includes(validBase + "privacy.html"));
  for (const slug of ["about.html", "contact.html", "privacy.html", "disclaimer.html"]) assert.ok(locs.includes(validBase + "hi/" + slug));
  for (const loc of locs) {
    const url = new URL(loc);
    assert.equal(url.protocol, "https:");
    assert.equal(url.hostname, "apex-global-labs.github.io");
    assert.ok(url.pathname.startsWith("/Ban-Indlandcalculator/"));
    assert.equal(url.search, "");
    assert.equal(url.hash, "");
  }
});

test("sitemap output is valid XML structure and does not include unapproved query variants", () => {
  const xml = buildSitemapXml(validBase);
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.equal((xml.match(/<url>/g) || []).length, INDEXABLE_ROUTES.length);
  assert.doesNotMatch(xml, /\?lang=|#|localhost|\.netlify\.app/);
});

test("every allowlisted route maps to an existing HTML file in the repository", async () => {
  const { access } = await import("node:fs/promises");
  const { fileURLToPath } = await import("node:url");
  const { dirname, resolve } = await import("node:path");
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  for (const route of INDEXABLE_ROUTES) {
    const relativeFile = route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
    try { await access(resolve(root, relativeFile)); } catch { assert.fail(`Missing sitemap route file: ${relativeFile}`); }
  }
});


test("robots.txt allows crawling and advertises the exact project sitemap", async () => {
  const robots = await readFile(new URL("../robots.txt", import.meta.url), "utf8");
  assert.match(robots, /^User-agent:\s*\*\s*$/m);
  assert.match(robots, /^Allow:\s*\/\s*$/m);
  assert.equal(
    robots.match(/^Sitemap:\s*(\S+)\s*$/m)?.[1],
    validBase + "sitemap.xml"
  );
});

test("each localized homepage links directly to all 13 calculator landing pages", async () => {
  const calculatorRoutes = INDEXABLE_ROUTES.filter(route => route.startsWith("calculators/"));
  assert.equal(calculatorRoutes.length, 13);
  for (const [homepage, directory] of [
    ["index.html", ""],
    ["en/index.html", "en/"],
    ["hi/index.html", "hi/"]
  ]) {
    const html = await readFile(new URL("../" + homepage, import.meta.url), "utf8");
    for (const route of calculatorRoutes) {
      assert.ok(
        html.includes('href="./' + route + '"'),
        homepage + " must link to " + directory + route
      );
    }
  }
});

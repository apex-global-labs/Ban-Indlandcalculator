import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { mkdtemp, rm, access } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { INDEXABLE_ROUTES, buildSitemapXml, normalizeSitemapBaseUrl } from "../scripts/generate-sitemap.js";
import { buildSite } from "../scripts/build-site.js";

const validBase = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";
const routeFile = route => route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;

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
test("sitemap contains only unique approved clean calculator URLs", () => {
  const xml = buildSitemapXml(validBase);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.equal(locs.length, INDEXABLE_ROUTES.length);
  assert.equal(new Set(locs).size, locs.length);
  assert.ok(locs.includes(validBase));
  assert.ok(locs.includes(validBase + "en/"));
  assert.ok(locs.includes(validBase + "hi/"));
  assert.ok(locs.includes(validBase + "calculators/area-converter/"));
  assert.ok(locs.includes(validBase + "en/calculators/ownership-share/"));
  assert.ok(locs.includes(validBase + "hi/calculators/ownership-share/"));
  assert.ok(locs.includes(validBase + "calculators/polygon-area/"));
  assert.ok(locs.includes(validBase + "calculators/plot-perimeter/"));
  assert.ok(locs.includes(validBase + "privacy/"));
  for (const loc of locs) {
    const url = new URL(loc);
    assert.equal(url.protocol, "https:");
    assert.equal(url.hostname, "apex-global-labs.github.io");
    assert.ok(url.pathname.startsWith("/Ban-Indlandcalculator/"));
    assert.equal(url.search, "");
    assert.equal(url.hash, "");
    assert.doesNotMatch(url.pathname, /\.html$/i, "sitemap must never index .html URLs");
  }
});
test("sitemap output is valid XML and excludes query variants", () => {
  const xml = buildSitemapXml(validBase);
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.equal((xml.match(/<url>/g) || []).length, INDEXABLE_ROUTES.length);
  assert.doesNotMatch(xml, /\?lang=|#|localhost|\.netlify\.app|\.html<\/loc>/i);
});
test("all allowlisted routes build to real files while calculator source files remain legacy inputs", async () => {
  const outputDir = await mkdtemp(join(tmpdir(), "banind-sitemap-build-"));
  try {
    await buildSite({ baseUrl: validBase, outputDir });
    for (const route of INDEXABLE_ROUTES) await access(resolve(outputDir, routeFile(route)));
    for (const route of INDEXABLE_ROUTES.filter(route => /^(?:en\/|hi\/)?calculators\/.+\/$/.test(route))) {
      await access(resolve(outputDir, route.slice(0, -1) + ".html"));
    }
  } finally { await rm(outputDir, { recursive: true, force: true }); }
});
test("robots.txt advertises the exact project sitemap", async () => {
  const robots = await readFile(new URL("../robots.txt", import.meta.url), "utf8");
  assert.match(robots, /^User-agent:\s*\*\s*$/m);
  assert.match(robots, /^Allow:\s*\/\s*$/m);
  assert.equal(robots.match(/^Sitemap:\s*(\S+)\s*$/m)?.[1], validBase + "sitemap.xml");
});
test("each built localized homepage links directly to all 13 clean calculator landing pages", async () => {
  const outputDir = await mkdtemp(join(tmpdir(), "banind-home-links-"));
  try {
    await buildSite({ baseUrl: validBase, outputDir });
    const calculatorRoutes = INDEXABLE_ROUTES.filter(route => /^(?:en\/|hi\/)?calculators\/.+\/$/.test(route) && !route.startsWith("hi/"));
    assert.equal(calculatorRoutes.length, 26);
    for (const [homepage, directory] of [["index.html", ""], ["en/index.html", "en/"], ["hi/index.html", "hi/"]]) {
      const html = await readFile(resolve(outputDir, homepage), "utf8");
      const prefix = directory === "hi/" ? "hi/" : directory;
      const routes = INDEXABLE_ROUTES.filter(route => route.startsWith(prefix + "calculators/"));
      assert.equal(routes.length, 13);
      const hrefs = [...html.matchAll(/href=["']([^"']+)["']/g)].map(match => match[1]);
      for (const route of routes) {
        const expected = new URL(route, validBase).href;
        const resolved = hrefs.map(href => { try { return new URL(href, new URL(directory || "", validBase)).href; } catch { return ""; } });
        assert.ok(resolved.includes(expected), homepage + " must link to " + route);
      }
      assert.doesNotMatch(html, /href=["'][^"']*calculators\/[a-z0-9-]+\.html["']/i);
    }
  } finally { await rm(outputDir, { recursive: true, force: true }); }
});

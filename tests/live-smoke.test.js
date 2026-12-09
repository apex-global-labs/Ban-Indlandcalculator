import test from "node:test";
import assert from "node:assert/strict";
import { runLiveSmokeTest, GOOGLE_SITE_VERIFICATION_TOKEN } from "../scripts/smoke-test-deployed.js";
import { INDEXABLE_ROUTES, buildSitemapXml } from "../scripts/generate-sitemap.js";
import { BILINGUAL_PAIRS, POLICY_PAGE_PAIRS } from "../scripts/bilingual-routes.js";
const base = "https://apex-global-labs.github.io/Ban-Indlandcalculator/";
const assets = ["styles.css", "pages.css", "pages.js", "src/app.js", "src/calculations.js", "src/hindi-content.js"];
function fixtureFetch({ missingRoute = null, badCanonical = null, badSitemap = false } = {}) {
  return async input => {
    const url = new URL(input);
    const route = url.href.startsWith(base) ? url.href.slice(base.length) : null;
    if (route === "robots.txt") return new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL("sitemap.xml", base).href}\n`, { status: 200, headers: { "content-type": "text/plain" } });
    if (route === "sitemap.xml") {
      const body = badSitemap ? buildSitemapXml(base).replace("</urlset>", "<url><loc>https://example.com/rogue</loc></url></urlset>") : buildSitemapXml(base);
      return new Response(body, { status: 200, headers: { "content-type": "application/xml" } });
    }
    if (route === null || route === missingRoute) return new Response("not found", { status: 404, headers: { "content-type": "text/plain" } });
    if (assets.includes(route)) return new Response("fixture", { status: 200, headers: { "content-type": route.endsWith(".css") ? "text/css" : "text/javascript" } });
    if (INDEXABLE_ROUTES.includes(route)) {
      const lang = route.startsWith("en/") ? "en" : route.startsWith("hi/") ? "hi" : "bn";
      const canonical = route === badCanonical ? "https://example.com/wrong" : url.href;
      const pair = BILINGUAL_PAIRS.find(item => item.bn === route || item.en === route || item.hi === route) || POLICY_PAGE_PAIRS.find(item => item.bn === route || item.hi === route);
      const alternates = pair ? `<link rel="alternate" hreflang="bn" href="${new URL(pair.bn, base).href}"><link rel="alternate" hreflang="en" href="${new URL(pair.en, base).href}"><link rel="alternate" hreflang="hi" href="${new URL(pair.hi, base).href}">` : "";
      const verification = route === "" ? `<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION_TOKEN}">` : "";
      const html = `<!doctype html><html lang="${lang}"><head>${verification}<link rel="canonical" href="${canonical}">${alternates}</head><body>fixture</body></html>`;
      return new Response(html, { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });
    }
    return new Response("not found", { status: 404, headers: { "content-type": "text/plain" } });
  };
}
test("live smoke gate verifies all allowlisted pages, 5 assets and sitemap", async () => {
  const result = await runLiveSmokeTest({ baseUrl: base, fetchImpl: fixtureFetch() });
  assert.deepEqual(result, { baseUrl: base, checkedPages: 54, checkedAssets: 6, sitemapUrls: 54 });
});
test("live smoke gate fails when a published route is missing", async () => {
  await assert.rejects(runLiveSmokeTest({ baseUrl: base, fetchImpl: fixtureFetch({ missingRoute: "calculators/polygon-area.html" }) }), /expected HTTP 200, received 404/);
});
test("live smoke gate fails on incorrect canonical metadata", async () => {
  await assert.rejects(runLiveSmokeTest({ baseUrl: base, fetchImpl: fixtureFetch({ badCanonical: "en/calculators/area-converter.html" }) }), /canonical mismatch/);
});
test("live smoke gate fails when sitemap includes an unapproved URL", async () => {
  await assert.rejects(runLiveSmokeTest({ baseUrl: base, fetchImpl: fixtureFetch({ badSitemap: true }) }), /expected 54 URLs, found 55/);
});
test("live smoke gate rejects unverified project hosts", async () => {
  await assert.rejects(runLiveSmokeTest({ baseUrl: "https://example.com/", fetchImpl: fixtureFetch() }), /host must be/);
});

test("live smoke gate fails when homepage verification token is missing", async () => {
  const fetchImpl = async input => {
    const url = new URL(input);
    if (url.href === base) return new Response("<!doctype html><html lang=bn><head></head></html>", { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });
    return fixtureFetch()(input);
  };
  await assert.rejects(runLiveSmokeTest({ baseUrl: base, fetchImpl }), /exact Google site verification meta tag is missing or incorrect/);
});
test("live smoke gate fails when homepage verification token is incorrect", async () => {
  const fetchImpl = async input => {
    const response = await fixtureFetch()(input);
    const url = new URL(input);
    if (url.href !== base) return response;
    const html = (await response.text()).replace(GOOGLE_SITE_VERIFICATION_TOKEN, "incorrect-token");
    return new Response(html, { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });
  };
  await assert.rejects(runLiveSmokeTest({ baseUrl: base, fetchImpl }), /exact Google site verification meta tag is missing or incorrect/);
});

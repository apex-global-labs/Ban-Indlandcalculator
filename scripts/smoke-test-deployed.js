import { INDEXABLE_ROUTES, normalizeSitemapBaseUrl } from "./generate-sitemap.js";
import { BILINGUAL_PAIRS, POLICY_PAGE_PAIRS } from "./bilingual-routes.js";

const REQUIRED_ASSETS = ["styles.css", "pages.css", "pages.js", "src/app.js", "src/calculations.js", "src/hindi-content.js"];
const CONCURRENCY = 4;
export const GOOGLE_SITE_VERIFICATION_TOKEN = "8fuhNgt2wYzYkhslL69sNfC5l1v-7NF4NUTamzw9PZ8";
function assert(condition, message) { if (!condition) throw new Error(message); }
async function fetchOk(fetchImpl, url, label) {
  const response = await fetchImpl(url, { redirect: "follow", headers: { "user-agent": "Ban-Ind-Land-Calculator-Release-Smoke/1.0" } });
  assert(response.status === 200, `${label}: expected HTTP 200, received ${response.status}`);
  return response;
}
export async function runLiveSmokeTest({ baseUrl, fetchImpl = fetch, concurrency = CONCURRENCY }) {
  const base = normalizeSitemapBaseUrl(baseUrl);
  const sitemapUrl = new URL("sitemap.xml", base).href;
  const robotsUrl = new URL("robots.txt", base).href;
  const robotsResponse = await fetchOk(fetchImpl, robotsUrl, "robots.txt");
  const robotsText = await robotsResponse.text();
  assert(/^\\s*User-agent:\\s*\\*\\s*$/im.test(robotsText), "robots.txt must define the wildcard user-agent");
  assert(/^\\s*Allow:\\s*\\/\\s*$/im.test(robotsText), "robots.txt must allow crawling");
  const sitemapDirective = robotsText.match(/^\\s*Sitemap:\\s*(\\S+)\\s*$/im)?.[1];
  assert(sitemapDirective === sitemapUrl, "robots.txt must advertise the exact submitted sitemap URL");
  const sitemapResponse = await fetchOk(fetchImpl, sitemapUrl, "sitemap.xml");
  const sitemapType = sitemapResponse.headers.get("content-type") || "";
  assert(/xml|text\/plain/i.test(sitemapType), `sitemap.xml: unexpected content-type ${sitemapType || "(missing)"}`);
  const xml = await sitemapResponse.text();
  const sitemapLocs = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(match => match[1].trim());
  const expectedUrls = INDEXABLE_ROUTES.map(route => new URL(route, base).href);
  assert(sitemapLocs.length === expectedUrls.length, `sitemap.xml: expected ${expectedUrls.length} URLs, found ${sitemapLocs.length}`);
  assert(new Set(sitemapLocs).size === sitemapLocs.length, "sitemap.xml contains duplicate URLs");
  const actualSorted = [...sitemapLocs].sort();
  assert(expectedUrls.every(url => actualSorted.includes(url)), "sitemap.xml URLs do not exactly match the approved route allowlist");
  const queue = [
    ...INDEXABLE_ROUTES.map(route => ({ url: new URL(route, base).href, label: route || "homepage", kind: "page", route })),
    ...REQUIRED_ASSETS.map(asset => ({ url: new URL(asset, base).href, label: asset, kind: "asset" }))
  ];
  const failures = [];
  let cursor = 0;
  async function worker() {
    while (cursor < queue.length) {
      const item = queue[cursor++];
      try {
        const response = await fetchOk(fetchImpl, item.url, item.label);
        const contentType = response.headers.get("content-type") || "";
        if (item.kind === "page") {
          assert(/text\/html/i.test(contentType), `${item.label}: expected HTML content-type, received ${contentType || "(missing)"}`);
          const html = await response.text();
          if (item.route === "") {
            const expectedTag = `<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION_TOKEN}">`;
            assert(html.includes(expectedTag), "homepage: exact Google site verification meta tag is missing or incorrect");
          }
          const canonical = [...html.matchAll(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["'][^>]*>/gi)].map(match => match[1]);
          assert(canonical.length === 1, `${item.label}: expected exactly one canonical link, found ${canonical.length}`);
          assert(canonical[0] === item.url, `${item.label}: canonical mismatch (${canonical[0]})`);
          const language = item.route.startsWith("en/") ? "en" : item.route.startsWith("hi/") ? "hi" : "bn";
          assert(new RegExp(`<html\\b[^>]*\\blang=["']${language}["']`, "i").test(html), `${item.label}: expected html lang=${language}`);
          const pair = BILINGUAL_PAIRS.find(candidate => candidate.bn === item.route || candidate.en === item.route || candidate.hi === item.route) || POLICY_PAGE_PAIRS.find(candidate => candidate.bn === item.route || candidate.hi === item.route);
          if (pair) {
            const alternates = [...html.matchAll(/<link\s+rel=["']alternate["']\s+hreflang=["'](bn|en|hi)["']\s+href=["']([^"']+)["'][^>]*>/gi)].map(match => [match[1], match[2]]);
            const expected = [["bn", new URL(pair.bn, base).href], ["en", new URL(pair.en, base).href], ["hi", new URL(pair.hi, base).href]];
            assert(alternates.length === 3 && expected.every(([lang, url]) => alternates.some(([actualLang, actualUrl]) => actualLang === lang && actualUrl === url)), `${item.label}: reciprocal hreflang links missing or incorrect`);
          }
        } else {
          assert(/text\/css|javascript|ecmascript/i.test(contentType), `${item.label}: unexpected asset content-type ${contentType || "(missing)"}`);
        }
      } catch (error) { failures.push(error.message); }
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, Math.min(concurrency, queue.length)) }, worker));
  assert(failures.length === 0, `Live smoke checks failed:\n- ${failures.join("\n- ")}`);
  return { baseUrl: base, checkedPages: INDEXABLE_ROUTES.length, checkedAssets: REQUIRED_ASSETS.length, sitemapUrls: sitemapLocs.length };
}
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  runLiveSmokeTest({ baseUrl: process.env.SITE_BASE_URL }).then(result => {
    process.stdout.write(`Live Pages smoke PASS: ${result.checkedPages} routes, ${result.checkedAssets} assets, ${result.sitemapUrls} sitemap URLs.\n`);
  }).catch(error => { process.stderr.write(`Live Pages smoke FAIL: ${error.message}\n`); process.exitCode = 1; });
}

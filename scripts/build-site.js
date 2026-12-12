import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSitemapXml, INDEXABLE_ROUTES, normalizeSitemapBaseUrl } from "./generate-sitemap.js";
import { BILINGUAL_PAIRS, POLICY_PAGE_PAIRS } from "./bilingual-routes.js";
import { HINDI_UI, HINDI_TOOL_CONTENT } from "../src/hindi-content.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_FILES = [
  "index.html", "about.html", "contact.html", "privacy.html", "disclaimer.html",
  "styles.css", "pages.css", "pages.js", "robots.txt", "src", "calculators", "en", "hi", "guides", "manifest.webmanifest", "service-worker.js", "offline.html", "icons"
];

function routeFile(route) {
  return route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
}
function sourceRouteFile(route) {
  if (route.endsWith("/") && route !== "" && route !== "en/" && route !== "hi/") return route.slice(0, -1) + ".html";
  return routeFile(route);
}
function publicUrl(route, baseUrl) {
  return new URL(route, baseUrl).href;
}

function rewriteLocalReferences(html, sourceRoute, baseUrl) {
  const sourceUrl = new URL(sourceRoute || "index.html", baseUrl);
  return html.replace(/\b(href|src)=(['"])(.*?)\2/gi, (match, attribute, quote, value) => {
    if (!value || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value)) return match;
    let target;
    try { target = new URL(value, sourceUrl); } catch { return match; }
    if (target.origin !== sourceUrl.origin) return match;
    if (/\/index\.html$/i.test(target.pathname)) target.pathname = target.pathname.replace(/index\.html$/i, "");
    else if (/\.html$/i.test(target.pathname)) target.pathname = target.pathname.replace(/\.html$/i, "") + "/";
    return attribute + "=" + quote + target.href + quote;
  });
}

function ensureCalculatorFormName(html) {
  if (!/<body\b[^>]*\bdata-tool=/.test(html)) return html;
  return html.replace(/<form\b(?=[^>]*\bid=["']calculator-form["'])[^>]*>/i, tag =>
    /\baria-labelledby=/i.test(tag) ? tag : tag.replace(/>$/, ' aria-labelledby="tool-title">'));
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function replaceElementText(html, id, value) {
  const pattern = new RegExp('(<[^>]+\\bid="' + id + '"[^>]*>)[\\s\\S]*?(</[^>]+>)', "i");
  if (!pattern.test(html)) throw new Error("Missing #" + id + " in Hindi static route");
  return html.replace(pattern, "$1" + escapeHtml(value) + "$2");
}
function replaceMetaContent(html, attribute, key, value) {
  const pattern = new RegExp('<meta\\b(?=[^>]*\\b' + attribute + '="' + key + '")[^>]*>', "i");
  if (!pattern.test(html)) return html;
  return html.replace(pattern, tag => tag.replace(/\bcontent="[^"]*"/i, 'content="' + escapeHtml(value) + '"'));
}
function localizeHindiCalculatorHtml(html, tool) {
  const content = HINDI_TOOL_CONTENT[tool];
  if (!content) throw new Error("Missing Hindi calculator content for " + tool);
  // The quadrilateral calculator uses the established "Quad" translation key.
  const suffix = tool === "quadrilateral" ? "Quad" : tool[0].toUpperCase() + tool.slice(1);
  const description = HINDI_UI["desc" + suffix];
  const formula = HINDI_UI["formula" + suffix];
  if (!description || !formula) throw new Error("Missing Hindi description or formula for " + tool);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeHtml(content.seoTitle) + "</title>");
  html = replaceMetaContent(html, "name", "description", content.seoDescription);
  html = replaceMetaContent(html, "property", "og:title", content.seoTitle);
  html = replaceMetaContent(html, "property", "og:description", content.seoDescription);
  html = replaceMetaContent(html, "name", "twitter:title", content.seoTitle);
  html = replaceMetaContent(html, "name", "twitter:description", content.seoDescription);
  html = replaceElementText(html, "tool-title", content.title);
  html = replaceElementText(html, "tool-description", description);
  html = replaceElementText(html, "formula-explanation", formula);
  html = replaceElementText(html, "worked-example", content.example);
  html = replaceElementText(html, "faq-question", content.faq[0]);
  html = replaceElementText(html, "faq-answer", content.faq[1]);
  return html;
}

function promoteCalculatorLandingHeading(html) {
  if (!/<body\b[^>]*\bdata-tool=/.test(html)) return html;
  const toolTitle = html.match(/<h2\b[^>]*\bid="tool-title"[^>]*>([\s\S]*?)<\/h2>/i)?.[1]?.trim();
  if (!toolTitle) throw new Error("Calculator landing page is missing its tool-specific title.");
  return html.replace(/<h1\b[^>]*data-i18n=["']heroTitle["'][^>]*>[\s\S]*?<\/h1>/i, '<h1>' + toolTitle + '</h1>');
}

function seoHeadLinks(route, baseUrl) {
  const tags = [
    `<link rel="canonical" href="${publicUrl(route, baseUrl)}">`,
    `<link rel="icon" type="image/svg+xml" href="${publicUrl("icons/icon.svg", baseUrl)}">`
  ];
  const pair = BILINGUAL_PAIRS.find(item => item.bn === route || item.en === route || item.hi === route) || POLICY_PAGE_PAIRS.find(item => item.bn === route || item.hi === route);
  if (pair) {
    tags.push(`<link rel="alternate" hreflang="bn" href="${publicUrl(pair.bn, baseUrl)}">`);
    tags.push(`<link rel="alternate" hreflang="en" href="${publicUrl(pair.en, baseUrl)}">`);
    tags.push(`<link rel="alternate" hreflang="hi" href="${publicUrl(pair.hi, baseUrl)}">`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${publicUrl(pair.en, baseUrl)}">`);
  }
  return tags.join("\n  ");
}

// Reuse the existing build pipeline to expose the four public authority guides from every indexable page.
function authorityGuideNav(route, baseUrl) {
  const language = route.startsWith("en/") ? "en" : route.startsWith("hi/") ? "hi" : "bn";
  const labels = language === "en"
    ? ["Bangladesh land units (Bangla)", "Assam land units (Bangla)", "Coordinate polygon guide (Bangla)", "Land measurement checklist (Bangla)"]
    : language === "hi"
      ? ["बांग्लादेश भूमि इकाइयाँ (बांग्ला)", "असम भूमि इकाइयाँ (बांग्ला)", "निर्देशांक बहुभुज मार्गदर्शिका (बांग्ला)", "भूमि मापन जाँचसूची (बांग्ला)"]
      : ["বাংলাদেশের ভূমি একক", "আসামের ভূমি একক", "স্থানাঙ্কে জমির ক্ষেত্রফল", "জমি মাপার চেকলিস্ট"];
  const routes = ["bangladesh-land-units/", "assam-land-units/", "coordinate-polygon-measurement/", "land-measurement-checklist/"];
  const aria = language === "en" ? "Land measurement guides" : language === "hi" ? "भूमि मापन मार्गदर्शिकाएँ" : "জমি মাপার নির্দেশিকা";
  const links = routes.map((path, index) => '<a href="' + publicUrl("guides/" + path, baseUrl) + '">' + labels[index] + '</a>').join("");
  return '<nav class="footer-links" data-authority-guides aria-label="' + aria + '">' + links + '</nav>';
}

export async function buildSite({ baseUrl, outputDir = resolve(ROOT, "dist") }) {
  const normalizedBase = normalizeSitemapBaseUrl(baseUrl);
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });

  for (const entry of PUBLIC_FILES) {
    await cp(resolve(ROOT, entry), join(outputDir, entry), { recursive: true });
  }

  for (const route of INDEXABLE_ROUTES) {
    const sourceFile = join(outputDir, sourceRouteFile(route));
    const file = join(outputDir, routeFile(route));
    await mkdir(dirname(file), { recursive: true });
    let html = await readFile(sourceFile, "utf8");
    const hindiRoute = BILINGUAL_PAIRS.find(item => item.hi === route && item.tool);
    if (hindiRoute) html = localizeHindiCalculatorHtml(html, hindiRoute.tool);
    html = html.replace(/\n?\s*<link\s+rel=["']canonical["'][^>]*>/gi, "");
    html = html.replace(/\n?\s*<link\s+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>/gi, "");
    // Let the visible brand text provide its accessible name; a conflicting aria-label
    // hides that visible wording from assistive technology (WCAG 2.5.3).
    html = html.replace(/(<a\b(?=[^>]*\bclass=["'][^"']*\bbrand\b)[^>]*)\s+aria-label=["'][^"']*["']/gi, "$1");
    html = html.replace(/(<a\b(?=[^>]*\bclass=["'][^"']*\bbrand\b)[^>]*)\s+data-i18n-aria-label=["'][^"']*["']/gi, "$1");
    const hasExpectedStylesheet = /<link\s+rel=["']stylesheet["']\s+href=["'][^"']*(?:styles|pages)\.css["']\s*>/i.test(html);
    if (!hasExpectedStylesheet) {
      throw new Error("Missing expected stylesheet in indexable route: " + routeFile(route));
    }
    const headClose = html.indexOf("</head>");
    if (headClose < 0) throw new Error(`Missing </head> in indexable route: ${routeFile(route)}`);
    const tags = seoHeadLinks(route, normalizedBase);
    html = html.slice(0, headClose) + "  " + tags + "\n" + html.slice(headClose);
    html = promoteCalculatorLandingHeading(html);
    html = html.replaceAll("<strong>Ban-Ind Land Calculator</strong>", "<strong>Ban-Ind Land Calculator Pro</strong>");
    let footerMeta = html.match(/<p class="footer-meta">[\s\S]*?<\/p>/i)?.[0]
      ?.replace(/<span[^>]*data-i18n=["']maintainer["'][^>]*>[\s\S]*?<\/span>/i, "<span>Ban-Ind Land Calculator Pro</span>")
      ?.replace(/<span id="year"><\/span>/i, '<span id="year">2026</span>');
    if (footerMeta) html = html.replace(/<p class="footer-meta">[\s\S]*?<\/p>/i, "");
    html = ensureCalculatorFormName(html);
    html = rewriteLocalReferences(html, sourceRouteFile(route), normalizedBase);
    if (!html.includes("data-authority-guides")) html = html.replace("</footer>", authorityGuideNav(route, normalizedBase) + "\n</footer>");
    if (!footerMeta) footerMeta = '<p class="footer-meta">© <span id="year">2026</span> <span>Ban-Ind Land Calculator Pro</span></p>';
    if (!/<\/footer>/i.test(html)) throw new Error("Missing footer in indexable route: " + route);
    html = html.replace(/<\/footer>/i, footerMeta + "\n</footer>");
    await writeFile(file, html, "utf8");
    if (sourceFile !== file) {
      const cleanUrl = publicUrl(route, normalizedBase);
      const redirect = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="' + cleanUrl + '"><meta http-equiv="refresh" content="0;url=' + cleanUrl + '"><title>Page moved</title></head><body><p>This calculator has moved to <a href="' + cleanUrl + '">its clean URL</a>.</p><script>location.replace(' + JSON.stringify(cleanUrl) + ');</script></body></html>';
      await writeFile(sourceFile, redirect, "utf8");
    }
  }

  const offlinePath = join(outputDir, "offline.html");
  const offlineHtml = await readFile(offlinePath, "utf8");
  await writeFile(offlinePath, rewriteLocalReferences(offlineHtml, "offline.html", normalizedBase), "utf8");

  await writeFile(join(outputDir, "sitemap.xml"), buildSitemapXml(normalizedBase), "utf8");
  return { outputDir, routeCount: INDEXABLE_ROUTES.length, baseUrl: normalizedBase };
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  buildSite({ baseUrl: process.env.SITEMAP_BASE_URL }).then(result => {
    process.stdout.write(`Built ${result.routeCount} indexable routes into ${result.outputDir}.\n`);
  }).catch(error => {
    process.stderr.write(`Site build failed: ${error.message}\n`);
    process.exitCode = 1;
  });
}

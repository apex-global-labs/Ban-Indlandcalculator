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
function publicUrl(route, baseUrl) {
  return new URL(route, baseUrl).href;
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
function authorityGuideNav(route) {
  const segments = route.split("/").filter(Boolean);
  const parentDepth = route.endsWith("/") ? segments.length : Math.max(0, segments.length - 1);
  const prefix = "../".repeat(parentDepth);
  const language = route.startsWith("en/") ? "en" : route.startsWith("hi/") ? "hi" : "bn";
  const labels = language === "en"
    ? ["Bangladesh land units (Bangla)", "Assam land units (Bangla)", "Coordinate polygon guide (Bangla)", "Land measurement checklist (Bangla)"]
    : language === "hi"
      ? ["बांग्लादेश भूमि इकाइयाँ (बांग्ला)", "असम भूमि इकाइयाँ (बांग्ला)", "निर्देशांक बहुभुज मार्गदर्शिका (बांग्ला)", "भूमि मापन जाँचसूची (बांग्ला)"]
      : ["বাংলাদেশের ভূমি একক", "আসামের ভূমি একক", "স্থানাঙ্কে জমির ক্ষেত্রফল", "জমি মাপার চেকলিস্ট"];
  const routes = ["bangladesh-land-units.html", "assam-land-units.html", "coordinate-polygon-measurement.html", "land-measurement-checklist.html"];
  const aria = language === "en" ? "Land measurement guides" : language === "hi" ? "भूमि मापन मार्गदर्शिकाएँ" : "জমি মাপার নির্দেশিকা";
  const links = routes.map((path, index) => '<a href="' + prefix + 'guides/' + path + '">' + labels[index] + '</a>').join("");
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
    const file = join(outputDir, routeFile(route));
    let html = await readFile(file, "utf8");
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
    const routeDepth = route.split("/").filter(Boolean).length - (route.endsWith("/") ? 0 : 1);
    const assetPrefix = "../".repeat(Math.max(0, routeDepth));
    html = html.replace(/<span class="brand-mark"[^>]*>[\s\S]*?<\/span>/i,
      '<img class="brand-logo" src="' + assetPrefix + 'icons/brand-mark.svg" alt="" width="48" height="48" decoding="async">');
    const isCalculatorRoute = /^(?:en\/|hi\/)?calculators\//.test(route);
    if (isCalculatorRoute) {
      const toolTitle = html.match(/<h2 id="tool-title"[^>]*>([\s\S]*?)<\/h2>/i)?.[1];
      const toolDescription = html.match(/<p\b(?=[^>]*\bid="tool-description")[^>]*>([\s\S]*?)<\/p>/i)?.[1];
      if (!toolTitle || !toolDescription) throw new Error("Missing static calculator title or description: " + route);
      html = html.replace(/<h1\b[^>]*data-i18n=["']heroTitle["'][^>]*>[\s\S]*?<\/h1>/i, '<h1 id="calculator-hero-title">' + toolTitle + '</h1>');
      html = html.replace(/<p\b[^>]*data-i18n=["']heroText["'][^>]*>[\s\S]*?<\/p>/i, '<p id="calculator-hero-description">' + toolDescription + '</p>');
    }
    const headClose = html.indexOf("</head>");
    if (headClose < 0) throw new Error(`Missing </head> in indexable route: ${routeFile(route)}`);
    const tags = seoHeadLinks(route, normalizedBase);
    html = html.slice(0, headClose) + "  " + tags + "\n" + html.slice(headClose);
    if (!html.includes("data-authority-guides")) html = html.replace("</footer>", authorityGuideNav(route) + "\n</footer>");
    await writeFile(file, html, "utf8");
  }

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

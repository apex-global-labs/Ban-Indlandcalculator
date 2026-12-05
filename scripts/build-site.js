import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSitemapXml, INDEXABLE_ROUTES, normalizeSitemapBaseUrl } from "./generate-sitemap.js";
import { BILINGUAL_PAIRS } from "./bilingual-routes.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_FILES = [
  "index.html", "about.html", "contact.html", "privacy.html", "disclaimer.html",
  "styles.css", "pages.css", "pages.js", "robots.txt", "src", "calculators", "en", "manifest.webmanifest", "service-worker.js", "offline.html", "icons"
];

function routeFile(route) {
  return route === "" ? "index.html" : route.endsWith("/") ? route + "index.html" : route;
}
function publicUrl(route, baseUrl) {
  return new URL(route, baseUrl).href;
}
function seoHeadLinks(route, baseUrl) {
  const tags = [`<link rel="canonical" href="${publicUrl(route, baseUrl)}">`];
  const pair = BILINGUAL_PAIRS.find(item => item.bn === route || item.en === route);
  if (pair) {
    tags.push(`<link rel="alternate" hreflang="bn" href="${publicUrl(pair.bn, baseUrl)}">`);
    tags.push(`<link rel="alternate" hreflang="en" href="${publicUrl(pair.en, baseUrl)}">`);
  }
  return tags.join("\n  ");
}

export async function buildSite({ baseUrl, outputDir = resolve(ROOT, "dist") }) {
  const normalizedBase = normalizeSitemapBaseUrl(baseUrl);
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });

  for (const entry of PUBLIC_FILES) {
    await cp(resolve(ROOT, entry), join(outputDir, entry), { recursive: true });
  }

  const criticalCss = await readFile(resolve(ROOT, "critical.css"), "utf8");

  for (const route of INDEXABLE_ROUTES) {
    const file = join(outputDir, routeFile(route));
    let html = await readFile(file, "utf8");
    html = html.replace(/\n?\s*<link\s+rel=["']canonical["'][^>]*>/gi, "");
    html = html.replace(/\n?\s*<link\s+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>/gi, "");
    const stylesheetMatch = html.match(/<link\\s+rel=["']stylesheet["']\\s+href=["']([^"']*styles\\.css)["']\\s*>/i);
    if (stylesheetMatch) {
      const stylesheetHref = stylesheetMatch[1];
      const criticalStylesheet = '<style data-critical-css>\\n' + criticalCss + '\\n</style>\\n  <link rel="preload" as="style" href="' + stylesheetHref + '" onload="this.onload=null;this.rel=\\'stylesheet\\'">\\n  <noscript><link rel="stylesheet" href="' + stylesheetHref + '"></noscript>';
      html = html.replace(stylesheetMatch[0], criticalStylesheet);
    } else if (!/<link\\s+rel=["']stylesheet["']\\s+href=["'][^"']*pages\\.css["']\\s*>/i.test(html)) {
      throw new Error("Missing expected stylesheet in indexable route: " + routeFile(route));
    }
    const headClose = html.indexOf("</head>");
    if (headClose < 0) throw new Error(`Missing </head> in indexable route: ${routeFile(route)}`);
    const tags = seoHeadLinks(route, normalizedBase);
    html = html.slice(0, headClose) + "  " + tags + "\n" + html.slice(headClose);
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

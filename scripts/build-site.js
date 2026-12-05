import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSitemapXml, INDEXABLE_ROUTES, normalizeSitemapBaseUrl } from "./generate-sitemap.js";
import { BILINGUAL_PAIRS } from "./bilingual-routes.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_FILES = [
  "index.html", "about.html", "contact.html", "privacy.html", "disclaimer.html",
  "styles.css", "pages.css", "pages.js", "robots.txt", "favicon.svg", "src", "calculators", "en"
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

async function applyGlobalMarkup(directory, outputDir = directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await applyGlobalMarkup(file, outputDir);
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
    let html = await readFile(file, "utf8");
    html = html.replace(
      /<link href="(https:\/\/fonts\.googleapis\.com\/css2\?family=Hind\+Siliguri[^"]*)" rel="stylesheet">/g,
      (_match, originalHref) => {
        const href = originalHref.replace("display=swap", "display=optional");
        return `<link href="${href}" rel="stylesheet" media="print" onload="this.media='all'">\\n  <noscript><link href="${href}" rel="stylesheet"></noscript>`;
      }
    );
    html = html.replace(/(<a class="brand" href="[^"]+") aria-label="Ban-Ind Land Calculator Pro home">/g, "$1>");
    html = html.replace(/(<button id="language-toggle" class="quiet-button" type="button") aria-label="Switch language">/g, "$1>");
    if (!html.includes('rel="icon"')) {
      let iconHref = relative(dirname(file), join(outputDir, "favicon.svg")).replaceAll("\\\\", "/");
      if (!iconHref.startsWith(".")) iconHref = `./${iconHref}`;
      html = html.replace("</title>", `</title>\\n  <link rel="icon" type="image/svg+xml" href="${iconHref}">`);
    }
    await writeFile(file, html, "utf8");
  }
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
    html = html.replace(/\n?\s*<link\s+rel=["']canonical["'][^>]*>/gi, "");
    html = html.replace(/\n?\s*<link\s+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>/gi, "");
    const headClose = html.indexOf("</head>");
    if (headClose < 0) throw new Error(`Missing </head> in indexable route: ${routeFile(route)}`);
    const tags = seoHeadLinks(route, normalizedBase);
    html = html.slice(0, headClose) + "  " + tags + "\n" + html.slice(headClose);
    await writeFile(file, html, "utf8");
  }

  await applyGlobalMarkup(outputDir, outputDir);\n\n  await writeFile(join(outputDir, "sitemap.xml"), buildSitemapXml(normalizedBase), "utf8");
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

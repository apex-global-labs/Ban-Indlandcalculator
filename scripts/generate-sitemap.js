import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

export const INDEXABLE_ROUTES = Object.freeze([
  "",
  "en/",
  "calculators/area-converter/",
  "calculators/rectangle-area/",
  "calculators/triangle-area/",
  "calculators/quadrilateral-area/",
  "calculators/ownership-share/",
  "calculators/polygon-area/",
  "calculators/plot-perimeter/",
  "calculators/rect-perimeter/",
  "calculators/plot-price-comparison/",
  "calculators/map-scale/",
  "calculators/circle-area/",
  "calculators/trapezoid-area/",
  "calculators/multi-plot-area/",
  "en/calculators/area-converter/",
  "en/calculators/rectangle-area/",
  "en/calculators/triangle-area/",
  "en/calculators/quadrilateral-area/",
  "en/calculators/ownership-share/",
  "en/calculators/polygon-area/",
  "en/calculators/plot-perimeter/",
  "en/calculators/rect-perimeter/",
  "en/calculators/plot-price-comparison/",
  "en/calculators/map-scale/",
  "en/calculators/circle-area/",
  "en/calculators/trapezoid-area/",
  "en/calculators/multi-plot-area/",
  "hi/",
  "hi/calculators/area-converter/",
  "hi/calculators/rectangle-area/",
  "hi/calculators/triangle-area/",
  "hi/calculators/quadrilateral-area/",
  "hi/calculators/ownership-share/",
  "hi/calculators/polygon-area/",
  "hi/calculators/plot-perimeter/",
  "hi/calculators/rect-perimeter/",
  "hi/calculators/plot-price-comparison/",
  "hi/calculators/map-scale/",
  "hi/calculators/circle-area/",
  "hi/calculators/trapezoid-area/",
  "hi/calculators/multi-plot-area/",
  "about.html",
  "contact.html",
  "privacy.html",
  "disclaimer.html",
  "hi/about.html",
  "hi/contact.html",
  "hi/privacy.html",
  "hi/disclaimer.html",
  "guides/bangladesh-land-units.html",
  "guides/assam-land-units.html",
  "guides/coordinate-polygon-measurement.html",
  "guides/land-measurement-checklist.html"
]);

const EXPECTED_HOST = "apex-global-labs.github.io";
const EXPECTED_PATH = "/Ban-Indlandcalculator";

export function normalizeSitemapBaseUrl(input) {
  if (typeof input !== "string" || !input.trim()) {
    throw new Error("SITEMAP_BASE_URL is required; use the verified HTTPS GitHub Pages project URL.");
  }
  const url = new URL(input);
  if (url.protocol !== "https:") throw new Error("Sitemap base URL must use HTTPS.");
  if (url.username || url.password || url.search || url.hash) {
    throw new Error("Sitemap base URL must not contain credentials, query parameters or a fragment.");
  }
  if (url.hostname !== EXPECTED_HOST) {
    throw new Error(`Sitemap host must be ${EXPECTED_HOST} for this GitHub Pages project site.`);
  }
  const path = url.pathname.replace(/\/$/, "");
  if (path !== EXPECTED_PATH) {
    throw new Error(`Sitemap base path must be ${EXPECTED_PATH}; do not omit the repository path.`);
  }
  return `https://${EXPECTED_HOST}${EXPECTED_PATH}/`;
}

export function buildSitemapXml(inputBaseUrl) {
  const baseUrl = normalizeSitemapBaseUrl(inputBaseUrl);
  const urls = INDEXABLE_ROUTES.map(route => new URL(route, baseUrl).href);
  if (new Set(urls).size !== urls.length) throw new Error("Sitemap route list contains duplicate URLs.");
  const entries = urls.map(url => `  <url>\n    <loc>${url}</loc>\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

async function main() {
  const baseUrl = process.env.SITEMAP_BASE_URL;
  const xml = buildSitemapXml(baseUrl);
  const outputPath = fileURLToPath(new URL("../sitemap.xml", import.meta.url));
  await writeFile(outputPath, xml, "utf8");
  process.stdout.write(`Generated sitemap.xml with ${INDEXABLE_ROUTES.length} URLs.\n`);
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  main().catch(error => {
    process.stderr.write(`Sitemap generation failed: ${error.message}\n`);
    process.exitCode = 1;
  });
}

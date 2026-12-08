import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

export const INDEXABLE_ROUTES = Object.freeze([
  "",
  "en/",
  "calculators/area-converter.html",
  "calculators/rectangle-area.html",
  "calculators/triangle-area.html",
  "calculators/quadrilateral-area.html",
  "calculators/ownership-share.html",
  "calculators/polygon-area.html",
  "calculators/plot-perimeter.html",
  "calculators/rect-perimeter.html",
  "calculators/plot-price-comparison.html",
  "calculators/map-scale.html",
  "calculators/circle-area.html",
  "calculators/trapezoid-area.html",
  "calculators/multi-plot-area.html",
  "en/calculators/area-converter.html",
  "en/calculators/rectangle-area.html",
  "en/calculators/triangle-area.html",
  "en/calculators/quadrilateral-area.html",
  "en/calculators/ownership-share.html",
  "en/calculators/polygon-area.html",
  "en/calculators/plot-perimeter.html",
  "en/calculators/rect-perimeter.html",
  "en/calculators/plot-price-comparison.html",
  "en/calculators/map-scale.html",
  "en/calculators/circle-area.html",
  "en/calculators/trapezoid-area.html",
  "en/calculators/multi-plot-area.html",
  "hi/",
  "hi/calculators/area-converter.html",
  "hi/calculators/rectangle-area.html",
  "hi/calculators/triangle-area.html",
  "hi/calculators/quadrilateral-area.html",
  "hi/calculators/ownership-share.html",
  "hi/calculators/polygon-area.html",
  "hi/calculators/plot-perimeter.html",
  "hi/calculators/rect-perimeter.html",
  "hi/calculators/plot-price-comparison.html",
  "hi/calculators/map-scale.html",
  "hi/calculators/circle-area.html",
  "hi/calculators/trapezoid-area.html",
  "hi/calculators/multi-plot-area.html",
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

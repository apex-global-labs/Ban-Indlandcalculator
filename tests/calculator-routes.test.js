import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = process.cwd();
const fixtures = [
  {
    slug: "area-converter",
    tool: "converter",
    inputs: { amount: "1" },
    selects: { from: "acre", to: "sqft" },
    expected: "43560",
    unit: "ft²"
  },
  {
    slug: "rectangle-area",
    tool: "rectangle",
    inputs: { length: "12", width: "5" },
    expected: "60",
    unit: "m²"
  },
  {
    slug: "triangle-area",
    tool: "triangle",
    inputs: { base: "10", height: "8" },
    expected: "40",
    unit: "m²"
  },
  {
    slug: "quadrilateral-area",
    tool: "quadrilateral",
    inputs: { a: "5", b: "5", c: "5", d: "5", diagonal: "6" },
    expected: "24",
    unit: "m²"
  },
  {
    slug: "ownership-share",
    tool: "ownership",
    inputs: { totalArea: "1000", numerator: "1", denominator: "4" },
    expected: "250",
    unit: "m²"
  },
  {
    slug: "polygon-area",
    tool: "polygon",
    inputs: {
      x1: "0", y1: "0",
      x2: "4", y2: "0",
      x3: "4", y3: "3",
      x4: "0", y4: "3"
    },
    expected: "12",
    unit: "m²"
  },
  {
    slug: "plot-perimeter",
    tool: "perimeter",
    inputs: { side1: "20", side2: "15", side3: "20", side4: "15" },
    expected: "70",
    unit: "m"
  }
];

function normalizedNumber(text) {
  const ascii = String(text).replace(/[০-৯]/g, digit => String("০১২৩৪৫৬৭৮৯".indexOf(digit)));
  const compact = ascii.replace(/,/g, "");
  const match = compact.match(/-?\d+(?:\.\d+)?/);
  return match?.[0] ?? "";
}

test("all seven calculators calculate known answers on every Bengali and English dedicated route", async t => {
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const relativePath = pathname.replace(/^\/+/, "") || "index.html";
      const filePath = normalize(join(root, relativePath));
      const pathFromRoot = relative(root, filePath);
      if (pathFromRoot.startsWith("..") || isAbsolute(pathFromRoot)) throw new Error("Invalid path");
      const body = await readFile(filePath);
      const extension = extname(filePath);
      const mime = extension === ".html" ? "text/html; charset=utf-8" :
        extension === ".css" ? "text/css; charset=utf-8" :
        extension === ".js" ? "text/javascript; charset=utf-8" : "application/octet-stream";
      res.writeHead(200, { "content-type": mime });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });

  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browserType = ({ chromium, firefox, webkit })[process.env.PLAYWRIGHT_BROWSER || "chromium"];
  if (!browserType) throw new Error(`Unsupported PLAYWRIGHT_BROWSER: ${process.env.PLAYWRIGHT_BROWSER}`);

  let browser;
  try {
    browser = await browserType.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));

    for (const fixture of fixtures) {
      for (const language of ["bn", "en"]) {
        const route = language === "bn"
          ? `calculators/${fixture.slug}.html`
          : `en/calculators/${fixture.slug}.html`;
        const response = await page.goto(`${baseUrl}/${route}`);
        assert.equal(response?.status(), 200, `${route} should load`);
        assert.equal(await page.locator("html").getAttribute("lang"), language, `${route} language`);
        assert.equal(await page.locator("body").getAttribute("data-tool"), fixture.tool, `${route} tool binding`);
        assert.ok((await page.locator("#formula-explanation").innerText()).trim().length > 20,
          `${route} should show its formula explanation`);
        assert.ok((await page.locator("#worked-example").innerText()).trim().length > 10,
          `${route} should show a worked example`);
        assert.ok((await page.locator("#faq-answer").innerText()).trim().length > 10,
          `${route} should show its FAQ answer`);

        for (const [name, value] of Object.entries(fixture.inputs)) {
          await page.locator(`#field-${name}`).fill(value);
        }
        for (const [name, value] of Object.entries(fixture.selects || {})) {
          await page.locator(`#field-${name}`).selectOption(value);
        }

        await page.locator('#calculator-form button[type="submit"]').click();
        const result = await page.locator("#result-value").innerText();
        assert.equal(normalizedNumber(result), fixture.expected,
          `${route} expected ${fixture.expected} ${fixture.unit}; got "${result}"`);
        assert.ok(result.includes(fixture.unit), `${route} should display ${fixture.unit}`);
        assert.equal(normalizedNumber(result), fixture.expected,
          route + " numeric result must be locale-independent");
        assert.equal(await page.locator('#calculator-form [data-action="copy"]').isDisabled(), false,
          `${route} should enable copy only after a successful calculation`);
      }
    }

    assert.deepEqual(pageErrors, [], "No dedicated calculator route should produce a browser page error");
    t.diagnostic(`Validated ${fixtures.length} calculators × 2 languages = ${fixtures.length * 2} live form/calculation flows in ${process.env.PLAYWRIGHT_BROWSER || "chromium"}.`);
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
});

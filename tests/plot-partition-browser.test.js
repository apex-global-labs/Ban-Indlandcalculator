import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = process.cwd();

test("2D plot partition calculates two valid areas and rejects ambiguous cuts", async t => {
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const relativePath = (pathname.startsWith("/") ? pathname.slice(1) : pathname) || "index.html";
      const filePath = normalize(join(root, relativePath));
      const pathFromRoot = relative(root, filePath);
      if (pathFromRoot.startsWith("..") || isAbsolute(pathFromRoot)) throw new Error("Invalid path");
      const body = await readFile(filePath);
      const extension = extname(filePath);
      const mime = extension === ".html" ? "text/html; charset=utf-8" :
        extension === ".css" ? "text/css; charset=utf-8" :
        extension === ".js" ? "text/javascript; charset=utf-8" : "application/octet-stream";
      res.writeHead(200, { "content-type": mime }); res.end(body);
    } catch { res.writeHead(404); res.end("Not found"); }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const browserType = ({ chromium, firefox, webkit })[process.env.PLAYWRIGHT_BROWSER || "chromium"];
  let browser;
  try {
    browser = await browserType.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await page.locator("#language-toggle").click();
    await page.evaluate(() => window.dispatchEvent(new CustomEvent("landcalc:select-tool", {detail:{tool:"polygon"}})));
    for (const [name,value] of Object.entries({x1:"0",y1:"0",x2:"8",y2:"0",x3:"8",y3:"6",x4:"0",y4:"6"})) {
      await page.locator("#field-"+name).fill(value);
    }
    for (const [name,value] of Object.entries({cutX1:"4",cutY1:"-2",cutX2:"4",cutY2:"8"})) {
      await page.locator("#field-"+name).fill(value);
    }
    assert.equal(await page.locator("#plot-canvas .plot-partition-line").count(), 1);
    await page.locator('[data-action="split-plot"]').click();
    assert.match(await page.locator("#result-value").innerText(), /24/);
    assert.match(await page.locator("#result-detail").innerText(), /48/);
    assert.equal(await page.locator('#calculator-form [data-action="copy"]').isDisabled(), false);

    await page.locator("#field-cutX1").fill("0");
    await page.locator("#field-cutY1").fill("-1");
    await page.locator("#field-cutX2").fill("0");
    await page.locator("#field-cutY2").fill("7");
    await page.locator('[data-action="split-plot"]').click();
    assert.match(await page.locator("#form-error").innerText(), /exactly two valid parts|ঠিক দুইটি বৈধ অংশ/);
    assert.equal(await page.locator('#calculator-form [data-action="copy"]').isDisabled(), true);
    await page.setViewportSize({width:320,height:844});
    assert.ok(await page.locator(".partition-grid").evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length === 1));
    assert.deepEqual(pageErrors, []);
  } finally {
    await browser?.close();
    const closed = new Promise(resolve => server.close(resolve));
    server.closeAllConnections?.();
    await closed;
  }
});

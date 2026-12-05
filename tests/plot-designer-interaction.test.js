import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = process.cwd();

test("2D plot designer synchronizes SVG, keyboard, pointer, dynamic vertices and stale-result state", async t => {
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
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    await page.goto(baseUrl);
    await page.locator('.tool-tab[data-tool="polygon"]').click();
    const coordinates = {x1:"0",y1:"0",x2:"8",y2:"0",x3:"8",y3:"6",x4:"0",y4:"6"};
    for (const [name,value] of Object.entries(coordinates)) await page.locator(`#field-${name}`).fill(value);

    await page.evaluate(() => document.fonts.ready);
    const svg = page.locator("#plot-canvas");
    assert.equal(await svg.getAttribute("role"), "group");
    assert.equal(await svg.getAttribute("aria-labelledby"), "plot-designer-title");
    assert.equal(await page.locator("#plot-status").getAttribute("aria-live"), "polite");
    assert.equal(await page.locator("#plot-canvas .plot-vertex").count(), 4);
    assert.match(await page.locator("#plot-status").innerText(), /preview ready|নকশা প্রস্তুত/i);

    await page.locator('#calculator-form button[type="submit"]').click();
    assert.equal(await page.locator('#calculator-form [data-action="copy"]').isDisabled(), false);
    const keyboardVertex = page.locator('#plot-canvas .plot-vertex[data-vertex-index="1"]');
    await keyboardVertex.focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.locator("#field-x2").inputValue(), "9");
    assert.equal(await page.locator('#calculator-form [data-action="copy"]').isDisabled(), true,
      "coordinate edits must invalidate the previously calculated result");
    assert.equal(await page.locator("#result-value").innerText(), "—");
    assert.equal(await keyboardVertex.evaluate(el => el === document.activeElement), true,
      "keyboard focus should remain on the visible vertex control after redraw");

    // Pointer drag is a browser-level interaction test, not physical-device evidence.
    const vertex = page.locator('#plot-canvas .plot-vertex[data-vertex-index="2"]');
    const box = await vertex.boundingBox();
    assert.ok(box);
    await page.mouse.move(box.x + box.width/2, box.y + box.height/2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width/2 + 16, box.y + box.height/2 - 8, {steps:4});
    assert.equal(await svg.getAttribute("data-drag-moved"), "true");
    await page.mouse.up();
    assert.notEqual(await page.locator("#field-x3").inputValue(), "8");

    // Add/remove keeps coordinates and the preview vertex count synchronized.
    await page.locator('[data-action="add-vertex"]').click();
    await page.locator("#field-x5").fill("2");
    await page.locator("#field-y5").fill("8");
    assert.equal(await page.locator("#plot-canvas .plot-vertex").count(), 5);
    assert.equal(await page.locator("#field-x1").inputValue(), "0");
    await page.locator('[data-action="remove-vertex"]').click();
    assert.equal(await page.locator("#plot-canvas .plot-vertex").count(), 4);

    await page.setViewportSize({width:320,height:844});
    await svg.scrollIntoViewIfNeeded();
    const hit = page.locator('#plot-canvas .plot-vertex-hit[data-vertex-index="0"]');
    const hitBox = await hit.boundingBox();
    assert.ok(hitBox && hitBox.width >= 24 && hitBox.height >= 24,
      "expanded SVG touch hit area should meet the 24 CSS-pixel minimum in the 320px layout");
    assert.equal(await hit.getAttribute("aria-hidden"), "true");
    assert.equal(await hit.getAttribute("focusable"), "false");
    assert.deepEqual(pageErrors, []);
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
});

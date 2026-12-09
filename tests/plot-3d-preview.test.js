import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = process.cwd();

test("3D plot preview is lazy, interactive, multilingual and derived from valid polygon coordinates", async () => {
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
    const moduleRequests = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    page.on("request", request => { if (request.url().endsWith("/src/plot-3d.js")) moduleRequests.push(request.url()); });
    await page.goto(baseUrl);
    await page.evaluate(() => window.dispatchEvent(new CustomEvent("landcalc:select-tool", { detail: { tool: "polygon" } })));
    const coordinates = {x1:"0",y1:"0",x2:"8",y2:"0",x3:"8",y3:"6",x4:"0",y4:"6"};
    for (const [name,value] of Object.entries(coordinates)) await page.locator(`#field-${name}`).fill(value);

    assert.equal(await page.locator("#plot-3d-host").count(), 1);
    assert.equal(await page.locator("#plot-3d-host svg").count(), 0, "3D module must not render before explicit user action");
    assert.equal(moduleRequests.length, 0, "3D module must not be requested before explicit user action");

    await page.locator(".plot-3d-open").click();
    await page.locator("#plot-3d-host svg").waitFor();
    assert.equal(moduleRequests.length, 1);
    assert.equal(await page.locator("#plot-3d-host .plot-3d-side").count(), 4);
    assert.equal(await page.locator("#plot-3d-host .plot-3d-top").count(), 1);
    assert.equal(await page.locator("#plot-3d-host .plot-3d-part-a").count(), 1);
    assert.equal(await page.locator("#plot-3d-host .plot-3d-part-b").count(), 1);
    assert.equal(await page.locator("#plot-3d-host [type=range]").count(), 3);
    assert.equal(await page.locator("#plot-3d-host input[type=checkbox]").isChecked(), true);

    const initialPoints = await page.locator("#plot-3d-host .plot-3d-top").getAttribute("points");
    await page.locator("#plot-3d-host input[type=range]").nth(0).evaluate(el => { el.value = "120"; el.dispatchEvent(new Event("input", { bubbles: true })); });
    const rotatedPoints = await page.locator("#plot-3d-host .plot-3d-top").getAttribute("points");
    assert.notEqual(rotatedPoints, initialPoints, "rotation control should change the projected plot geometry");

    await page.locator("#plot-3d-host input[type=checkbox]").uncheck();
    assert.equal(await page.locator("#plot-3d-host .plot-3d-part-a").count(), 0);
    await page.locator("#plot-3d-host input[type=checkbox]").check();

    await page.locator("#field-x2").fill("10");
    await page.locator("#plot-3d-host .plot-3d-status").waitFor();
    assert.match(await page.locator("#plot-3d-host .plot-3d-status").innerText(), /10/);

    await page.locator("#language-toggle").click();
    assert.equal(await page.locator("#plot-3d-host svg").count(), 0, "changing language should unmount the lazy preview with the rerendered tool form");
    assert.equal(await page.locator(".plot-3d-open").count(), 1);
    for (const [name,value] of Object.entries(coordinates)) await page.locator(`#field-${name}`).fill(value);
    await page.locator(".plot-3d-open").click();
    await page.locator("#plot-3d-host svg").waitFor();
    assert.match(await page.locator("#plot-3d-heading").innerText(), /Interactive 3D plot preview/);

    await page.setViewportSize({width:320,height:844});
    const box = await page.locator("#plot-3d-host svg").boundingBox();
    assert.ok(box && box.width <= 320 && box.width > 0, "3D preview should fit narrow mobile viewport");

    // Self-crossing boundaries are rejected using the existing polygon validator.
    await page.locator("#field-x2").fill("8");
    await page.locator("#field-y2").fill("6");
    await page.locator("#field-x3").fill("8");
    await page.locator("#field-y3").fill("0");
    assert.equal(await page.locator("#plot-3d-host svg").count(), 0);
    assert.match(await page.locator("#plot-3d-host .plot-3d-status").innerText(), /valid, non-crossing polygon|বৈধ, পরস্পর না-কাটা/i);
    assert.deepEqual(pageErrors, []);
  } finally {
    await browser?.close();
    const serverClosed = new Promise(resolve => server.close(resolve));
    server.closeAllConnections?.();
    await serverClosed;
  }
});

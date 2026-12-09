import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = process.cwd();

test("2D Plot Designer: mobile touch-pointer emulation updates canonical coordinates", async t => {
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
    const context = await browser.newContext({
      viewport: { width: 320, height: 844 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2
    });
    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));

    await page.goto(baseUrl);
    await page.locator("#tool-title").waitFor();
    await page.evaluate(() => window.dispatchEvent(new CustomEvent("landcalc:select-tool", {detail:{tool:"polygon"}})));
    for (const [name, value] of Object.entries({
      x1: "0", y1: "0",
      x2: "8", y2: "0",
      x3: "8", y3: "6",
      x4: "0", y4: "6"
    })) {
      await page.locator(`#field-${name}`).fill(value);
    }

    const svg = page.locator("#plot-canvas");
    const vertex = page.locator('#plot-canvas .plot-vertex-hit[data-vertex-index="0"]');
    await svg.scrollIntoViewIfNeeded();
    const beforeX = Number(await page.locator("#field-x1").inputValue());
    const beforeY = Number(await page.locator("#field-y1").inputValue());
    const box = await vertex.boundingBox();
    assert.ok(box, "The first vertex should be visible in the mobile viewport");
    assert.equal(await vertex.getAttribute("r"), "34", "The touch target must retain its expanded 34-unit radius");
    assert.equal(await vertex.getAttribute("aria-hidden"), "true", "The enlarged hit target must not duplicate the keyboard/screen-reader control");
    assert.equal(await vertex.getAttribute("focusable"), "false");
    const visibleHandle = await page.locator('#plot-canvas .plot-vertex[data-vertex-index="0"]').boundingBox();
    assert.ok(visibleHandle, "The visible keyboard handle should also be rendered");
    const start = { x: box.x + box.width / 2 + 10, y: box.y + box.height / 2 };
    assert.ok(start.x > visibleHandle.x + visibleHandle.width / 2,
      "The test contact point must fall outside the visible handle but inside the expanded hit target");
    const target = { x: start.x + 18, y: start.y - 12 };

    // Dispatch a touch-typed PointerEvent sequence in a touch-capable mobile
    // browser context. This validates the application's pointer pipeline,
    // but intentionally does not claim physical-device or OS gesture QA.
    await page.evaluate(({ start, target }) => {
      const svg = document.querySelector("#plot-canvas");
      const pointer = (type, point) => new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: 41,
        pointerType: "touch",
        isPrimary: true,
        clientX: point.x,
        clientY: point.y
      });
      const hitTarget = document.querySelector("#plot-canvas .plot-vertex-hit[data-vertex-index='0']");
      if (!hitTarget) throw new Error("Expanded touch hit target is missing");
      const down = pointer("pointerdown", start);
      hitTarget.dispatchEvent(down);
      document.dispatchEvent(pointer("pointermove", target));
      document.dispatchEvent(pointer("pointerup", target));
      window.__touchPointerSequence = {
        supported: "PointerEvent" in window,
        pointerType: down.pointerType,
        svgPresent: Boolean(svg)
      };
    }, { start, target });

    const touch = await page.evaluate(() => window.__touchPointerSequence);
    assert.equal(touch.supported, true);
    assert.equal(touch.pointerType, "touch", "The dispatched pointer sequence should identify as touch input");
    assert.equal(touch.svgPresent, true);
    assert.ok(box.width >= 24 && box.height >= 24,
      "The transparent vertex target should meet the 24 CSS-pixel minimum at the mobile viewport");
    const afterX = Number(await page.locator("#field-x1").inputValue());
    const afterY = Number(await page.locator("#field-y1").inputValue());
    assert.notEqual(afterX, beforeX, "A touch-typed pointer drag should update the first vertex X coordinate");
    assert.notEqual(afterY, beforeY, "A touch-typed pointer drag should update the first vertex Y coordinate");
    assert.equal(await page.locator('#calculator-form [data-action="copy"]').isDisabled(), true,
      "Touch editing must invalidate any stale calculation result");
    assert.match(await page.locator("#plot-status").innerText(), /preview ready|coordinates|নকশা প্রস্তুত|স্থানাঙ্ক/i);
    assert.deepEqual(pageErrors, []);
    t.diagnostic("Passed mobile viewport + touch-capable context + touch-typed pointerdown/move/up pipeline; physical device validation remains separate.");
    await context.close();
  } finally {
    await browser?.close();
    const serverClosed = new Promise(resolve => server.close(resolve));
    server.closeAllConnections?.();
    await serverClosed;
  }
});

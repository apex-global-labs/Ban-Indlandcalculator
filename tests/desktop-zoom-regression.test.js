import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = process.cwd();
const zoomLevels = [80, 90, 100, 110, 125, 150, 175];
const physicalDesktopWidth = 1366;

test("desktop browser zoom keeps all calculator tools visible without horizontal overflow", async (t) => {
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const requested = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
      const filePath = normalize(join(root, requested));
      const fromRoot = relative(root, filePath);
      if (fromRoot.startsWith("..") || isAbsolute(fromRoot)) throw new Error("Invalid path");
      const body = await readFile(filePath);
      const mime = ({
        ".html": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".js": "text/javascript; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".png": "image/png",
        ".webp": "image/webp",
        ".woff2": "font/woff2"
      })[extname(filePath)] || "application/octet-stream";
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
  const browser = await browserType.launch({ headless: true });

  t.after(async () => {
    await browser.close();
    if (server.listening) {
      const closed = new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
      server.closeAllConnections?.();
      await closed;
    }
  });

  const page = await browser.newPage({ viewport: { width: physicalDesktopWidth, height: 1000 } });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.locator("#tool-tabs").waitFor();

  const expectedTools = [
    "converter", "rectangle", "triangle", "quadrilateral", "ownership",
    "polygon", "perimeter", "rectPerimeter", "plotPrice", "mapScale",
    "circleArea", "trapezoidArea", "multiPlotArea"
  ];

  for (const zoom of zoomLevels) {
    // Browser zoom reduces the effective CSS viewport. This viewport emulation
    // exercises the same responsive breakpoints in a deterministic CI browser.
    const effectiveWidth = Math.floor(physicalDesktopWidth / (zoom / 100));
    await page.setViewportSize({ width: effectiveWidth, height: 1000 });
    await page.waitForTimeout(50);

    const result = await page.evaluate(() => {
      const nav = document.querySelector("#tool-tabs");
      const tabs = [...document.querySelectorAll("#tool-tabs .tool-tab")];
      const doc = document.documentElement;
      const body = document.body;
      return {
        viewport: doc.clientWidth,
        documentScrollWidth: Math.max(doc.scrollWidth, body.scrollWidth),
        navClientWidth: nav.clientWidth,
        navScrollWidth: nav.scrollWidth,
        gridColumns: getComputedStyle(nav).gridTemplateColumns.trim().split(/\s+/).length,
        tools: tabs.map(tab => ({
          key: tab.dataset.tool,
          visible: tab.getBoundingClientRect().width > 0 && tab.getBoundingClientRect().height > 0,
          clipped: tab.scrollWidth > tab.clientWidth + 1 || tab.scrollHeight > tab.clientHeight + 1,
          label: tab.innerText.trim()
        }))
      };
    });

    assert.ok(result.documentScrollWidth <= result.viewport + 1,
      `at ${zoom}% zoom: page has horizontal overflow (${result.documentScrollWidth}px > ${result.viewport}px)`);
    assert.ok(result.navScrollWidth <= result.navClientWidth + 1,
      `at ${zoom}% zoom: calculator navigation overflows horizontally`);
    assert.deepEqual(result.tools.map(tool => tool.key), expectedTools,
      `at ${zoom}% zoom: calculator tool inventory changed`);
    assert.ok(result.tools.every(tool => tool.visible),
      `at ${zoom}% zoom: one or more calculator buttons are not visible`);
    assert.ok(result.tools.every(tool => !tool.clipped),
      `at ${zoom}% zoom: one or more calculator buttons clip their contents`);

    if (effectiveWidth <= 1100 && effectiveWidth >= 701) {
      assert.equal(result.gridColumns, 3,
        `at ${zoom}% zoom: intermediate desktop layout should use three columns`);
    } else {
      assert.equal(result.gridColumns, 5,
        `at ${zoom}% zoom: wide desktop layout should retain five columns`);
    }
  }
});

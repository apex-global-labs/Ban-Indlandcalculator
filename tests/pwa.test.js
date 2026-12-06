import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = process.cwd();

test("PWA manifest and service worker install, cache routes and serve offline pages", async () => {
  const manifest = JSON.parse(await readFile(join(root, "manifest.webmanifest"), "utf8"));
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.start_url, "./index.html");
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.icons.some(icon => icon.src === "./icons/icon.svg" && icon.sizes === "any"));
  const workerSource = await readFile(join(root, "service-worker.js"), "utf8");
  assert.match(workerSource, /cache\.addAll\(SHELL/);
  assert.match(workerSource, /type === "SKIP_WAITING"/, "worker activation must require an explicit user message");
  assert.doesNotMatch(workerSource, /await self\.skipWaiting\(\)/, "updates must not activate automatically");
  const pwaSource = await readFile(join(root, "src/pwa.js"), "utf8");
  for (const phrase of ["An update is ready.", "एक नया अपडेट उपलब्ध है।", "নতুন আপডেট প্রস্তুত।", "controllerchange", "registration.waiting"]) assert.ok(pwaSource.includes(phrase), `PWA update lifecycle must include ${phrase}`);
  assert.match(workerSource, /src\/workspace-loader\.js/, "the lazy loader must be available offline");
  assert.match(workerSource, /request\.mode === "navigate"/);
  assert.match(workerSource, /offline\.html/);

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
        extension === ".js" ? "text/javascript; charset=utf-8" :
        extension === ".webmanifest" ? "application/manifest+json" :
        extension === ".svg" ? "image/svg+xml" : "application/octet-stream";
      res.writeHead(200, { "content-type": mime });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}/`;
  const browserType = ({ chromium, firefox, webkit })[process.env.PLAYWRIGHT_BROWSER || "chromium"];
  let browser;
  try {
    browser = await browserType.launch({ headless: true });
    const context = await browser.newContext({ serviceWorkers: "allow" });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(baseUrl);
    const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
    assert.equal(scope, baseUrl);
    await page.reload();
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    const cacheKeys = await page.evaluate(() => caches.keys());
    assert.ok(cacheKeys.includes("ban-ind-land-shell-v3"));
    const hasOfflineFallback = await page.evaluate(async () => Boolean(await caches.match(new URL("offline.html", location.href).href)));
    assert.equal(hasOfflineFallback, true);

    await context.setOffline(true);
    await page.goto(new URL("hi/calculators/rect-perimeter.html", baseUrl).href);
    assert.equal(await page.locator("html").getAttribute("lang"), "hi");
    assert.match(await page.title(), /आयत परिमिति/);
    await page.goto(new URL("calculators/rect-perimeter.html", baseUrl).href);
    assert.match(await page.title(), /Rectangle Perimeter|আয়তাকার জমির পরিসীমা/i);
    if (browserType === chromium) {
      await page.goto(new URL("not-in-precache.html", baseUrl).href);
      assert.match(await page.locator("h1").innerText(), /You are offline/);
    }
    await context.setOffline(false);
    assert.deepEqual(errors, []);
  } finally {
    await browser?.close();
    const serverClosed = new Promise(resolve => server.close(resolve));
    server.closeAllConnections?.();
    await serverClosed;
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = process.cwd();

test("PWA installs, preserves offline routes, and applies updates only after user approval", { timeout: 90000 }, async () => {
  const manifest = JSON.parse(await readFile(join(root, "manifest.webmanifest"), "utf8"));
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.start_url, "./index.html");
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.icons.some(icon => icon.src === "./icons/icon.svg" && icon.sizes === "any"));

  const workerSource = await readFile(join(root, "service-worker.js"), "utf8");
  const pwaSource = await readFile(join(root, "src/pwa.js"), "utf8");
  assert.match(workerSource, /cache\.addAll\(SHELL/);
  assert.match(workerSource, /request\.mode === "navigate"/);
  assert.match(workerSource, /offline\.html/);
  assert.match(workerSource, /SKIP_WAITING/);
  assert.doesNotMatch(workerSource, /await self\.skipWaiting\(\)/, "new workers must wait for explicit user approval");
  assert.match(pwaSource, /registration\.waiting/);
  assert.match(pwaSource, /controllerchange/);
  assert.match(pwaSource, /Reload now/);

  let workerRevision = 1;
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      const relativePath = (pathname.startsWith("/") ? pathname.slice(1) : pathname) || "index.html";
      const filePath = normalize(join(root, relativePath));
      const pathFromRoot = relative(root, filePath);
      if (pathFromRoot.startsWith("..") || isAbsolute(pathFromRoot)) throw new Error("Invalid path");
      let body = await readFile(filePath);
      const extension = extname(filePath);
      if (pathname.endsWith("/service-worker.js") || pathname === "/service-worker.js") {
        let source = body.toString("utf8");
        if (workerRevision === 2) source = source.replace("ban-ind-land-shell-v1", "ban-ind-land-shell-v2");
        body = Buffer.from(source);
        res.setHeader("cache-control", "no-cache");
      }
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
  let context;
  try {
    browser = await browserType.launch({ headless: true });
    context = await browser.newContext({ serviceWorkers: "allow" });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(baseUrl);
    const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
    assert.equal(scope, baseUrl);
    await page.reload();
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    assert.ok((await page.evaluate(() => caches.keys())).includes("ban-ind-land-shell-v1"));
    assert.equal(await page.evaluate(async () => Boolean(await caches.match(new URL("offline.html", location.href).href))), true);

    await context.setOffline(true);
    await page.goto(new URL("calculators/rect-perimeter.html", baseUrl).href);
    assert.match(await page.title(), /Rectangle Perimeter|আয়তাকার জমির পরিসীমা/i);
    if (browserType === chromium) {
      await page.goto(new URL("not-in-precache.html", baseUrl).href);
      assert.match(await page.locator("h1").innerText(), /You are offline/);
    }
    await context.setOffline(false);

    workerRevision = 2;
    await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      await registration.update();
    });
    await page.waitForFunction(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      return Boolean(registration?.waiting);
    }, undefined, { timeout: 30000 });
    await page.getByRole("button", { name: "Reload now" }).waitFor({ state: "visible", timeout: 10000 });
    assert.equal(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)), true);
    await page.getByRole("button", { name: "Reload now" }).click();
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller?.scriptURL), { timeout: 30000 });
    await page.waitForFunction(async () => (await caches.keys()).includes("ban-ind-land-shell-v2"), undefined, { timeout: 30000 });
    assert.equal(await page.locator("[data-pwa-update]").count(), 0);
    assert.deepEqual(errors, []);
  } finally {
    await context?.close();
    await browser?.close();
    const serverClosed = new Promise(resolve => server.close(resolve));
    server.closeAllConnections?.();
    await serverClosed;
  }
});

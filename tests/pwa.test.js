import test from "node:test";
import { runInNewContext } from "node:vm";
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
  const productionWorkerSource = await readFile(join(root, "service-worker.js"), "utf8");
  const workerSource = productionWorkerSource.replace("ban-ind-land-shell-v7", "ban-ind-land-shell-v4");
  const updatedWorkerSource = productionWorkerSource;
  assert.match(workerSource, /cache\.addAll\(SHELL/);
  assert.match(workerSource, /src\/workspace-loader\.js/, "the lazy loader must be available offline");
  for (const asset of ["src/geo-tools.js", "src/geo.js", "src/geolocation.js"]) {
    assert.ok(workerSource.includes(asset), asset + " must be precached for offline GIS tools");
  }
  assert.match(workerSource, /request\.mode === "navigate"/);
  assert.match(workerSource, /offline\.html/);

  let serveUpdatedWorker = false;
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      if (pathname.endsWith("/service-worker.js")) {
        res.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" });
        res.end(serveUpdatedWorker ? updatedWorkerSource : workerSource);
        return;
      }
      const requestedPath = pathname.startsWith("/") ? pathname.slice(1) : pathname;
      const relativePath = !requestedPath ? "index.html" : requestedPath.endsWith("/") ? `${requestedPath}index.html` : requestedPath;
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
  const hindiDirectoryResponse = await fetch(new URL("hi/", baseUrl));
  assert.equal(hindiDirectoryResponse.status, 200, "directory requests in the precache must resolve to index.html");
  const browserType = ({ chromium, firefox, webkit })[process.env.PLAYWRIGHT_BROWSER || "chromium"];
  let browser;
  try {
    browser = await browserType.launch({ headless: true });
    const context = await browser.newContext({ serviceWorkers: "allow" });
    const page = await context.newPage();
    let pageLoadCount = 0;
    page.on("load", () => { pageLoadCount += 1; });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(baseUrl);
    const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
    assert.equal(scope, baseUrl);
    await page.reload();
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    const cacheKeys = await page.evaluate(() => caches.keys());
    assert.ok(cacheKeys.includes("ban-ind-land-shell-v4"));
    assert.ok(!cacheKeys.includes("ban-ind-land-shell-v6"), "the v6 worker must remain waiting until an explicit user update");
    const hasOfflineFallback = await page.evaluate(async () => Boolean(await caches.match(new URL("offline.html", location.href).href)));
    assert.equal(hasOfflineFallback, true);
    const gisAssetsCached = await page.evaluate(async () =>
      Promise.all(["src/geo-tools.js", "src/geo.js", "src/geolocation.js"].map(async path =>
        Boolean(await caches.match(new URL(path, location.href).href))))
    );
    assert.deepEqual(gisAssetsCached, [true, true, true], "GIS and GPS modules must be available offline after install");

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
    await page.goto(new URL("calculators/rect-perimeter.html", baseUrl).href);
    await page.waitForFunction(() => document.documentElement.dataset.pwaRegistered === "true");

    const loadCountBeforeUpdate = pageLoadCount;
    serveUpdatedWorker = true;
    await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      await registration.update();
    });
    await page.locator("#pwa-update-notice").waitFor({ state: "visible" });
    assert.equal(await page.evaluate(async () => (await navigator.serviceWorker.getRegistration()).waiting?.state), "installed");
    assert.equal(pageLoadCount, loadCountBeforeUpdate, "the page must remain loaded until the user approves the update");
    const reloadAfterApproval = page.waitForEvent("load");
    await page.locator("#pwa-update-notice button").click();
    await reloadAfterApproval;
    assert.ok(pageLoadCount > loadCountBeforeUpdate, "the page reloads after user approval");
    await page.waitForFunction(async () => {
      const keys=await caches.keys();
      return keys.includes("ban-ind-land-shell-v7") && !keys.includes("ban-ind-land-shell-v4");
    });
    assert.equal(await page.evaluate(async () => (await navigator.serviceWorker.getRegistration()).waiting), null);
    assert.deepEqual(errors, []);
  } finally {
    await browser?.close();
    const serverClosed = new Promise(resolve => server.close(resolve));
    server.closeAllConnections?.();
    await serverClosed;
  }
});

test("service worker updates wait for an explicit user activation request", async () => {
  const workerSource = await readFile(join(root, "service-worker.js"), "utf8");
  const pwaSource = await readFile(join(root, "src/pwa.js"), "utf8");
  assert.match(workerSource, /event\.data\?\.type === "SKIP_WAITING"/);
  const installHandler = workerSource.match(/self\.addEventListener\("install",[\s\S]*?\n\}\);/)?.[0] || "";
  assert.ok(installHandler, "service worker install handler must be present");
  assert.doesNotMatch(installHandler, /skipWaiting/, "new workers must not activate without user approval");
  assert.match(workerSource, /ban-ind-land-shell-v7/, "new shell version must use an isolated cache");
  assert.match(workerSource, /names\.filter\(name => name\.startsWith\("ban-ind-land-shell-"\) && name !== CACHE_NAME\)/);
  assert.match(pwaSource, /registration\.waiting/);
  assert.match(pwaSource, /navigator\.serviceWorker\.controller/);
  assert.match(pwaSource, /waiting\.postMessage\(\{ type: "SKIP_WAITING" \}\)/);
  assert.match(pwaSource, /if \(!reloadAfterUpdate\) return/);
  assert.match(pwaSource, /window\.location\.reload\(\)/);
  assert.match(pwaSource, /aria-live/);
  for (const language of ["bn", "en", "hi"]) assert.ok(pwaSource.includes(language), language + " update copy must be present");
});


test("a simulated v8 activation removes legacy v4, v5, v6 and active v7 shell caches", async () => {
  const source = await readFile(join(root, "service-worker.js"), "utf8");
  const simulatedV8 = source.replace(
    'const CACHE_NAME = "ban-ind-land-shell-v7";',
    'const CACHE_NAME = "ban-ind-land-shell-v8";'
  );
  assert.notEqual(simulatedV8, source, "the simulated worker must use a new v8 cache name");

  const handlers = {};
  let names = [
    "ban-ind-land-shell-v4",
    "ban-ind-land-shell-v5",
    "ban-ind-land-shell-v6",
    "ban-ind-land-shell-v7",
    "unrelated-application-cache"
  ];
  const deleted = [];
  // The newly installed v8 worker has already created its shell cache before activation.
  names.push("ban-ind-land-shell-v8");
  const self = {
    registration: { scope: "https://example.test/" },
    location: { origin: "https://example.test" },
    clients: { claim: async () => {} },
    addEventListener: (type, handler) => { handlers[type] = handler; },
    skipWaiting: () => {}
  };
  const caches = {
    keys: async () => [...names],
    delete: async name => {
      deleted.push(name);
      names = names.filter(existing => existing !== name);
      return true;
    },
    open: async name => { if (!names.includes(name)) names.push(name); return { addAll: async () => {} }; }
  };

  runInNewContext(simulatedV8, { self, caches, URL });
  assert.equal(typeof handlers.activate, "function", "the worker must register an activate handler");

  let activation;
  handlers.activate({ waitUntil: promise => { activation = promise; } });
  await activation;

  assert.deepEqual(deleted.sort(), ["ban-ind-land-shell-v4", "ban-ind-land-shell-v5", "ban-ind-land-shell-v6", "ban-ind-land-shell-v7"]);
  assert.deepEqual(names.sort(), ["ban-ind-land-shell-v8", "unrelated-application-cache"]);
});

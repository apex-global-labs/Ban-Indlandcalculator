import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();

test("calculator and public-page runtime do not add network, tracking, or persistent-storage APIs", async () => {
  const runtimeFiles = ["src/app.js", "pages.js"];
  const forbiddenApis = [
    ["fetch", /\bfetch\s*\(/i],
    ["XMLHttpRequest", /\bXMLHttpRequest\b/],
    ["WebSocket", /\bWebSocket\b/],
    ["sendBeacon", /\bsendBeacon\b/],
    ["localStorage", /\blocalStorage\b/],
    ["sessionStorage", /\bsessionStorage\b/],
    ["IndexedDB", /\bindexedDB\b/i],
    ["service worker", /\bserviceWorker\b/],
    ["geolocation", /\bgeolocation\b/],
    ["document cookies", /\bdocument\s*\.\s*cookie\b/]
  ];

  for (const file of runtimeFiles) {
    const source = await readFile(join(root, file), "utf8");
    for (const [api, pattern] of forbiddenApis) {
      assert.doesNotMatch(source, pattern, `${file} must not use ${api}`);
    }
  }
});

test("runtime script tags stay first-party; external font requests are explicit", async () => {
  const htmlFiles = [
    "index.html", "en/index.html",
    "about.html", "contact.html", "privacy.html", "disclaimer.html"
  ];
  const externalScriptSources = [];

  for (const file of htmlFiles) {
    const html = await readFile(join(root, file), "utf8");
    for (const match of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
      const source = match[1];
      if (/^https?:\/\//i.test(source)) externalScriptSources.push(`${file}: ${source}`);
    }
  }

  assert.deepEqual(externalScriptSources, [], "No third-party executable scripts should load on public pages");
  const home = await readFile(join(root, "index.html"), "utf8");
  assert.match(home, /fonts\.googleapis\.com/, "The documented Google Fonts stylesheet should remain explicit");
});

test("clipboard access is limited to the enabled user-activated copy action", async () => {
  const source = await readFile(join(root, "src/app.js"), "utf8");
  assert.match(source, /form\.addEventListener\("click",async event=>/);
  assert.match(source, /if\(!copyButton\|\|copyButton\.disabled\)return/);
  assert.match(source, /const textToCopy=currentResultText/);
  assert.match(source, /if\(!navigator\.clipboard\?\.writeText\)throw new Error\("Clipboard API unavailable"\)/, "Clipboard API availability must be checked before writing");
  assert.match(source, /navigator\.clipboard\.writeText\(textToCopy\)/, "Clipboard write must use the current result payload");
});


test("opt-in workspace uses browser-local IndexedDB only and does not transmit project data", async () => {
  const source = await readFile(join(root, "src/workspace.js"), "utf8");
  assert.match(source, /indexedDB\.open\(DB_NAME, DB_VERSION\)/);
  assert.match(source, /if \(!enabled\) return/);
  for (const [api, pattern] of [
    ["fetch", /\\bfetch\\s*\\(/i],
    ["XMLHttpRequest", /\\bXMLHttpRequest\\b/],
    ["WebSocket", /\\bWebSocket\\b/],
    ["sendBeacon", /\\bsendBeacon\\b/],
    ["localStorage", /\\blocalStorage\\b/],
    ["sessionStorage", /\\bsessionStorage\\b/],
    ["document cookies", /document\\s*\\.\\s*cookie/]
  ]) assert.doesNotMatch(source, pattern, `Workspace must not use ${api}`);
  const privacy = await readFile(join(root, "privacy.html"), "utf8");
  assert.match(privacy, /IndexedDB/);
  assert.match(privacy, /JSON Backup/);
});


test("PWA caches only same-origin public assets and does not persist calculator inputs", async () => {
  const worker = await readFile(join(root, "service-worker.js"), "utf8");
  const registration = await readFile(join(root, "src/pwa.js"), "utf8");
  assert.match(registration, /navigator\.serviceWorker\.register/);
  assert.match(worker, /request\.method !== "GET"/);
  assert.match(worker, /url\.origin !== self\.location\.origin/);
  assert.match(worker, /offline\.html/);
  assert.doesNotMatch(worker, /localStorage|sessionStorage|indexedDB|document\.cookie/i);
  assert.doesNotMatch(registration, /fetch\s*\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage/i);
});

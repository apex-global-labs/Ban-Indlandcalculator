import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();

test("calculator and public-page runtime do not add network, tracking, or persistent-storage APIs", async () => {
  const runtimeFiles = ["src/app.js", "src/geo-tools.js", "pages.js"];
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
      // The GIS UI may call the isolated one-shot helper; the helper itself
      // is separately constrained below to getCurrentPosition only.
      if (file === "src/geo-tools.js" && api === "geolocation") continue;
      assert.doesNotMatch(source, pattern, `${file} must not use ${api}`);
    }
  }
});

test("GPS is one-shot, user-activated and never watched or uploaded", async () => {
  const ui = await readFile(join(root, "src/geo-tools.js"), "utf8");
  const helper = await readFile(join(root, "src/geolocation.js"), "utf8");
  assert.match(ui, /gis-capture-gps[\s\S]*?addEventListener\("click"/);
  assert.match(ui, /captureCurrentPosition\(\)/);
  assert.match(helper, /getCurrentPosition/);
  assert.doesNotMatch(helper, /watchPosition|clearWatch|fetch\s*\(|XMLHttpRequest|sendBeacon|indexedDB|localStorage/);
  assert.match(helper, /maximumAge:\s*0/);
});

test("runtime script tags stay first-party; external font requests are explicit", async () => {
  const htmlFiles = [
    "index.html", "en/index.html",
    "about.html", "contact.html", "privacy.html", "disclaimer.html", "hi/about.html", "hi/contact.html", "hi/privacy.html", "hi/disclaimer.html"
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
  assert.ok(source.includes("indexedDB.open(DB_NAME, DB_VERSION)"));
  assert.ok(source.includes("if (!enabled) return"));
  for (const token of ["fetch(", "XMLHttpRequest", "WebSocket", "sendBeacon", "localStorage", "sessionStorage", "document.cookie"]) {
    assert.equal(source.includes(token), false, `Workspace must not use ${token}`);
  }
  const privacy = await readFile(join(root, "privacy.html"), "utf8");
  assert.ok(privacy.includes("IndexedDB"));
  assert.ok(privacy.includes("JSON Backup"));
  assert.match(privacy, /Site data\/Storage/);
  assert.match(privacy, /clear this site's storage\/site data/i);
  const hindiPrivacy = await readFile(join(root, "hi/privacy.html"), "utf8");
  assert.match(hindiPrivacy, /Site data\/Storage/);
});

test("PWA caches only same-origin public assets and does not persist calculator inputs", async () => {
  const worker = await readFile(join(root, "service-worker.js"), "utf8");
  const registration = await readFile(join(root, "src/pwa.js"), "utf8");
  assert.ok(registration.includes("navigator.serviceWorker.register"));
  assert.ok(worker.includes('if (request.method !== "GET") return;'));
  assert.ok(worker.includes("url.origin !== self.location.origin"));
  assert.ok(worker.includes("offline.html"));
  for (const token of ["localStorage", "sessionStorage", "indexedDB", "document.cookie"]) {
    assert.equal(worker.includes(token), false, `Service worker must not persist ${token}`);
  }
  for (const token of ["fetch(", "XMLHttpRequest", "sendBeacon", "localStorage", "sessionStorage"]) {
    assert.equal(registration.includes(token), false, `Registration module must not use ${token}`);
  }
});


test("privacy policy discloses GitHub Pages IP logging and Google Fonts requests in both languages", async () => {
  const privacy = await readFile(join(root, "privacy.html"), "utf8");
  assert.match(privacy, /GitHub Pages/);
  assert.match(privacy, /IP address is logged and stored/);
  assert.match(privacy, /Google Fonts/);
  assert.match(privacy, /developers\.google\.com\/fonts\/faq/);
  assert.match(privacy, /docs\.github\.com\/en\/pages\/getting-started-with-github-pages\/what-is-github-pages/);
  assert.match(privacy, /data-language-content="bn"/);
  assert.match(privacy, /data-language-content="en"/);
  assert.match(privacy, /হোস্টিং ও সার্ভার লগ/);
  assert.match(privacy, /তৃতীয় পক্ষের ফন্ট সেবা/);
  assert.match(privacy, /Hosting and server logs/);
  assert.match(privacy, /Third-party font service/);
  const hindiPrivacy = await readFile(join(root, "hi/privacy.html"), "utf8");
  for (const phrase of ["गोपनीयता नीति", "IndexedDB", "GitHub Pages", "IP पता", "Google Fonts", "Google की गोपनीयता नीति", "ऑफ़लाइन", "एनालिटिक्स"]) assert.ok(hindiPrivacy.includes(phrase), `Hindi privacy policy must disclose ${phrase}`);
  assert.match(hindiPrivacy, /docs\.github\.com\/en\/pages\/getting-started-with-github-pages\/what-is-github-pages/);
  assert.match(hindiPrivacy, /developers\.google\.com\/fonts\/faq/);
});


test("dependency security workflow uses a reproducible install, retains audit evidence and blocks vulnerabilities", async () => {
  const workflow = await readFile(join(root, ".github/workflows/dependency-security.yml"), "utf8");
  assert.match(workflow, /npm ci/);
  assert.match(workflow, /npm audit --json/);
  assert.match(workflow, /npm-audit\.json/);
  assert.match(workflow, /npm-audit-summary\.json/);
  assert.match(workflow, /if: always\(\)/);
  assert.match(workflow, /summary\.vulnerabilities\.total > 0/);
  assert.ok(workflow.includes("process.exit(1)"), "The security gate must fail closed on audit errors");
  assert.match(workflow, /\.github\/workflows\/dependency-security\.yml/);
});

test("workspace import rejects coercive numeric types and bounds imported timestamps", async () => {
  const source = await readFile(join(root, "src/workspace.js"), "utf8");
  assert.match(source, /const strictNumber = value =>/);
  assert.match(source, /typeof value === "number" \|\| typeof value === "string" && value\.trim\(\) !== ""/);
  assert.match(source, /Math\.abs\(value\) <= 8\.64e15/);
  assert.match(source, /createdAt: boundedTimestamp\(source\.createdAt\)/);
  assert.match(source, /record\.createdAt = boundedTimestamp\(source\.createdAt\)/);
});

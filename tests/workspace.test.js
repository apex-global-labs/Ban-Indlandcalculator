import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const root = process.cwd();

test("opt-in local workspace saves projects, history, favorites and supports CSV/JSON/PDF-print workflows", async () => {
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
  let browser;
  try {
    browser = await browserType.launch({ headless: true });
    const context = await browser.newContext({ acceptDownloads: true });
    const page = await context.newPage();
    await page.setViewportSize({ width: 390, height: 500 });
    const pageErrors = [];
    const workspaceRequests = [];
    page.on("request", request => { if (new URL(request.url()).pathname.endsWith("/src/workspace.js")) workspaceRequests.push(request.url()); });
    page.on("pageerror", error => pageErrors.push(error.message));
    const promptAnswers = [];
    const dialogMessages = [];
    page.on("dialog", async dialog => {
      dialogMessages.push({ type: dialog.type(), message: dialog.message() });
      const answer = dialog.type() === "prompt"
        ? (promptAnswers.length ? promptAnswers.shift() : dialog.message().includes("Unlock method") ? "password" : "a sufficiently long test password")
        : undefined;
      await dialog.accept(answer);
    });
    await page.goto(baseUrl);
    await page.locator("#workspace-enable").waitFor();
    assert.equal(await page.locator("#workspace-panel").isVisible(), false);
    assert.ok(workspaceRequests.length <= 1, "workspace module should load at most once during initial startup");

    await page.evaluate(() => window.dispatchEvent(new CustomEvent("landcalc:select-tool", { detail: { tool: "rectPerimeter" } })));
    await page.locator("#field-length").fill("20");
    await page.locator("#field-width").fill("10");
    await page.locator('#calculator-form button[type="submit"]').click();
    assert.ok(workspaceRequests.length <= 1, "calculator result should remain cached whether or not the near-viewport workspace module has loaded");
    assert.equal(await page.evaluate(() => Boolean(window.__landcalcLastResult?.result)), true, "latest calculation must be cached before workspace initialization");

    await page.locator("#workspace-enable").click();
    await page.waitForFunction(() => {
      const panel = document.querySelector("#workspace-panel");
      const button = document.querySelector("#workspace-enable");
      const status = document.querySelector("#workspace-message");
      return !panel?.hidden || button?.disabled || status?.dataset.state === "error";
    }, { timeout: 8000 }).catch(() => {});
    const workspaceState = await page.evaluate(() => ({
      ready: window.__landcalcWorkspaceReady === true,
      panelHidden: document.querySelector("#workspace-panel")?.hidden,
      buttonDisabled: document.querySelector("#workspace-enable")?.disabled,
      message: document.querySelector("#workspace-message")?.textContent || ""
    }));
    assert.equal(workspaceState.panelHidden, false, "workspace activation did not open its panel: " + JSON.stringify(workspaceState));
    await page.waitForFunction(() => window.__landcalcWorkspaceReady === true);
    assert.equal(workspaceRequests.length, 1, "workspace module should load on explicit interaction");
    assert.equal(await page.locator("#workspace-export-report").isEnabled(), true, "cached result must remain available to report export after lazy initialization");
    await page.evaluate(() => window.dispatchEvent(new CustomEvent("landcalc:select-tool", { detail: { tool: "polygon" } })));
    for (const [name,value] of Object.entries({x1:"0",y1:"0",x2:"20",y2:"0",x3:"20",y3:"10",x4:"0",y4:"10"})) {
      await page.locator("#field-"+name).fill(value);
    }
    await page.locator(".plot-3d-open").click();
    const plot3dStage = page.locator(".plot-3d-stage");
    await plot3dStage.focus();
    const initialRotation = await page.locator(".plot-3d-control input").nth(0).inputValue();
    await plot3dStage.press("ArrowRight");
    assert.notEqual(await page.locator(".plot-3d-control input").nth(0).inputValue(), initialRotation,
      "the focused 3D preview must support keyboard rotation");
    await plot3dStage.press("Home");
    assert.equal(await page.locator(".plot-3d-control input").nth(0).inputValue(), "35",
      "Home must restore the default 3D view");
    assert.match(await plot3dStage.getAttribute("aria-label"), /Arrow keys/);
    assert.match(await plot3dStage.locator(".plot-3d-dimension-label").textContent(), /\d.*×.*\d.*(?:m|মি|मीटर)/i);
    await page.locator("#workspace-subdivision-create-plan").click();
    await page.waitForFunction(() => document.querySelectorAll("#workspace-subdivision-list .workspace-subdivision-plan .workspace-subdivision-plot").length === 1);
    assert.equal(await page.locator("#workspace-subdivision-update-plot").isEnabled(),true,
      "a standalone root plot can be edited before subdivision");
    await page.locator("#workspace-subdivision-list button").first().click();
    await page.waitForFunction(() => document.querySelector("#field-x1")?.value === "0");
    await page.locator("#field-x3").fill("21");
    await page.locator("#field-x4").fill("1");
    await page.locator("#workspace-subdivision-update-plot").click();
    await page.waitForFunction(() => /boundary saved|সীমানা সংরক্ষিত/i.test(document.querySelector("#workspace-message")?.textContent || ""));
    const updatedRootVertices = await page.evaluate(async () => {
      const request=indexedDB.open("ban-ind-land-workspace",3);
      const db=await new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
      const plans=await new Promise((resolve,reject)=>{const get=db.transaction("subdivisions","readonly").objectStore("subdivisions").getAll();get.onsuccess=()=>resolve(get.result);get.onerror=()=>reject(get.error);});
      db.close();return plans[0].plots[0].vertices;
    });
    assert.deepEqual(updatedRootVertices,[{x:0,y:0},{x:20,y:0},{x:21,y:10},{x:1,y:10}]);
    await page.evaluate(() => window.dispatchEvent(new CustomEvent("landcalc:partition", {detail:{
      vertices:[{x:0,y:0},{x:20,y:0},{x:21,y:10},{x:1,y:10}],
      lineStart:{x:9.5,y:-5},lineEnd:{x:11.5,y:15},originalArea:200,
      parts:[
        {vertices:[{x:10,y:0},{x:20,y:0},{x:21,y:10},{x:11,y:10}],area:100},
        {vertices:[{x:11,y:10},{x:1,y:10},{x:0,y:0},{x:10,y:0}],area:100}
      ]
    }})));
    await page.waitForFunction(() => document.querySelectorAll("#workspace-subdivision-list .workspace-subdivision-plan .workspace-subdivision-plot").length === 3);
    assert.equal(await page.locator(".workspace-subdivision-plan .workspace-subdivision-plot").count(),3);
    await page.locator("#workspace-subdivision-list button").first().click();
    await page.waitForFunction(() => document.querySelector("#field-x1")?.value === "10");
    assert.equal(await page.locator("#workspace-subdivision-update-plot").isDisabled(),true,
      "child plots cannot be edited independently without adjacent-plot rebalancing");
    await page.evaluate(() => window.dispatchEvent(new CustomEvent("landcalc:partition", {detail:{
      vertices:[{x:10,y:0},{x:20,y:0},{x:21,y:10},{x:11,y:10}],
      lineStart:{x:14.5,y:-5},lineEnd:{x:16.5,y:15},originalArea:100,
      parts:[
        {vertices:[{x:15,y:0},{x:20,y:0},{x:21,y:10},{x:16,y:10}],area:50},
        {vertices:[{x:16,y:10},{x:11,y:10},{x:10,y:0},{x:15,y:0}],area:50}
      ]
    }})));
    await page.waitForFunction(() => document.querySelectorAll("#workspace-subdivision-list .workspace-subdivision-plot").length === 5);
        const subdivisionBackup = await page.evaluate(async () => {
      const request = indexedDB.open("ban-ind-land-workspace", 3);
      const db = await new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
      const tx=db.transaction("subdivisions","readonly");
      const plans=await new Promise((resolve,reject)=>{const get=tx.objectStore("subdivisions").getAll();get.onsuccess=()=>resolve(get.result);get.onerror=()=>reject(get.error);});
      db.close();
      return plans[0];
    });
    assert.equal(subdivisionBackup.plots.length, 5);
    assert.deepEqual(subdivisionBackup.plots[0].vertices,[{x:0,y:0},{x:20,y:0},{x:21,y:10},{x:1,y:10}]);
    assert.equal(subdivisionBackup.cuts.length, 2);
    assert.equal(subdivisionBackup.cuts[1].parentPlotId, subdivisionBackup.plots[1].id);
    assert.equal(subdivisionBackup.rootAreaM2, 200);
    const leafArea = subdivisionBackup.plots.filter(plot=>plot.children.length===0).reduce((sum,plot)=>sum+plot.areaM2,0);
    assert.equal(leafArea, 200, "multi-stage leaf plots must reconcile to the original area");
    const subdivisionReportPromise = page.waitForEvent("download");
    await page.locator(".workspace-subdivision-plan").first().getByRole("button", { name: /Export complete report|পূর্ণাঙ্গ রিপোর্ট Export/ }).click();
    const subdivisionReportDownload = await subdivisionReportPromise;
    assert.ok(subdivisionReportDownload.suggestedFilename().startsWith("ban-ind-land-subdivision-report-"));
    const subdivisionReportHtml = await readFile(await subdivisionReportDownload.path(), "utf8");
    assert.match(subdivisionReportHtml, /Complete Land Subdivision Report|জমি ভাগের পূর্ণাঙ্গ রিপোর্ট/);
    assert.ok(subdivisionReportHtml.includes("<svg") && subdivisionReportHtml.includes("<polygon") && subdivisionReportHtml.indexOf("<svg") < subdivisionReportHtml.indexOf("<polygon"), "subdivision report must contain an SVG plot boundary");
    assert.ok(subdivisionReportHtml.includes('<clipPath id="plot-boundary">') && subdivisionReportHtml.includes('clip-path="url(#plot-boundary)"'), "cut lines must be clipped to the original plot boundary");
    assert.match(subdivisionReportHtml, /Cut lines and inputs|কাটার রেখা ও ইনপুট/);
    assert.match(subdivisionReportHtml, /Area reconciliation|ক্ষেত্রফল মিল/);
    assert.match(subdivisionReportHtml, /Important limitations|গুরুত্বপূর্ণ সীমাবদ্ধতা/);
    assert.match(subdivisionReportHtml, /Method and data provenance|পদ্ধতি ও তথ্যের উৎস/);
    assert.match(subdivisionReportHtml, /Coordinate basis|স্থানাঙ্কের ভিত্তি/);
    assert.match(subdivisionReportHtml, /not been independently verified|স্বাধীনভাবে যাচাই করা হয়নি/);
    assert.match(subdivisionReportHtml, /Plot 2|Plot 3|प्लॉट 2|প্লট 3|প্লট 2|প্লট 3/, "report parent references should be readable plot labels rather than internal IDs");
    const reportPreview = await page.context().newPage();
    await reportPreview.setContent(subdivisionReportHtml);
    await reportPreview.evaluate(() => { window.__printInvoked=false;window.print=()=>{window.__printInvoked=true;}; });
    await reportPreview.locator(".toolbar button").click();
    assert.equal(await reportPreview.evaluate(() => window.__printInvoked),true,"subdivision report must expose Print / Save PDF");
    await reportPreview.close();
    await page.locator("#language-toggle").click();
    await page.waitForFunction(() => document.documentElement.lang === "en");
    await page.locator("#language-toggle").click();
    await page.waitForFunction(() => document.documentElement.lang === "hi");
    const hindiReportPromise=page.waitForEvent("download");
    await page.locator(".workspace-subdivision-plan").first().getByRole("button", { name: /Export complete report|পূর্ণাঙ্গ রিপোর্ট Export/ }).click();
    const hindiReportDownload=await hindiReportPromise;
    const hindiReportHtml=await readFile(await hindiReportDownload.path(),"utf8");
    assert.match(hindiReportHtml,/भूमि विभाजन की पूर्ण रिपोर्ट/);
    assert.match(hindiReportHtml,/क्षेत्रफल मिलान/);
    await page.locator("#language-toggle").click();
    await page.waitForFunction(() => document.documentElement.lang === "bn");






    await page.evaluate(() => window.dispatchEvent(new CustomEvent("landcalc:select-tool", { detail: { tool: "rectPerimeter" } })));
    await page.locator("#field-length").fill("20");
    await page.locator("#field-width").fill("10");
    await page.locator('#calculator-form button[type="submit"]').click();
    await page.waitForFunction(() => document.querySelector("#workspace-history-count")?.textContent === "1");

    await page.locator("#workspace-project-name").fill("=1+1");
    await page.locator("#workspace-save").click();
    await page.waitForFunction(() => document.querySelector("#workspace-project-count")?.textContent === "1");
    await page.locator("#workspace-projects li button").nth(1).click();
    await page.waitForFunction(() => document.querySelector("#workspace-favorite-count")?.textContent === "1");

    await page.locator("#workspace-land-name").fill("North <script>alert(1)</script>");
    await page.locator("#workspace-land-location").fill("Ward 4");
    await page.locator("#workspace-land-area").fill("1200");
    await page.locator("#workspace-land-numerator").fill("5");
    await page.locator("#workspace-land-denominator").fill("4");
    await page.locator("#workspace-land-save").click();
    assert.match(await page.locator("#workspace-message").textContent(), /লব হরের বেশি|numerator cannot exceed/i);
    await page.locator("#workspace-land-numerator").fill("1");
    await page.locator("#workspace-land-denominator").fill("4");
    await page.locator("#workspace-land-notes").fill("Field A");
    await page.locator("#workspace-land-save").click();
    await page.waitForFunction(() => document.querySelector("#workspace-land-count")?.textContent === "1");
    assert.match(await page.locator("#workspace-owned-total").textContent(), /m²/);
    assert.equal(await page.locator("#workspace-land-records script").count(), 0, "land record labels must be rendered as text, not HTML");
    await page.locator("#workspace-land-search").fill("North");
    await page.waitForFunction(() => document.querySelectorAll("#workspace-land-records li").length === 1);
    await page.locator("#workspace-land-search").fill("no-match");
    await page.waitForFunction(() => document.querySelectorAll("#workspace-land-records li").length === 0);
    await page.locator("#workspace-land-search").fill("");

    const beforeEdit = await page.evaluate(async () => {
      const request = indexedDB.open("ban-ind-land-workspace", 3);
      const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
      const record = await new Promise((resolve, reject) => { const get = db.transaction("landRecords").objectStore("landRecords").getAll(); get.onsuccess = () => resolve(get.result[0]); get.onerror = () => reject(get.error); });
      db.close();
      return record;
    });
    await page.locator("#workspace-land-records li button").first().click();
    assert.equal(await page.locator("#workspace-land-edit-id").inputValue(), beforeEdit.id);
    assert.equal(await page.locator("#workspace-land-name").inputValue(), "North <script>alert(1)</script>");
    assert.equal(await page.locator("#workspace-land-cancel").isVisible(), true);
    await page.locator("#workspace-land-name").fill("North Field Updated");
    await page.locator("#workspace-land-area").fill("1600");
    await page.locator("#workspace-land-numerator").fill("1");
    await page.locator("#workspace-land-denominator").fill("2");
    await page.locator("#workspace-land-save").click();
    await page.waitForFunction(() => document.querySelector("#workspace-land-count")?.textContent === "1" && /1,600|১,৬০০/.test(document.querySelector("#workspace-land-total")?.textContent || ""));
    assert.equal(await page.locator("#workspace-land-cancel").isVisible(), false);
    const afterEdit = await page.evaluate(async () => {
      const request = indexedDB.open("ban-ind-land-workspace", 3);
      const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
      const record = await new Promise((resolve, reject) => { const get = db.transaction("landRecords").objectStore("landRecords").getAll(); get.onsuccess = () => resolve(get.result[0]); get.onerror = () => reject(get.error); });
      db.close();
      return record;
    });
    assert.equal(afterEdit.id, beforeEdit.id, "editing must preserve the stable record ID");
    assert.equal(afterEdit.createdAt, beforeEdit.createdAt, "editing must preserve original creation time");
    assert.ok(afterEdit.updatedAt >= beforeEdit.updatedAt, "editing updates the modification time");
    assert.equal(afterEdit.areaM2, 1600);
    assert.equal(afterEdit.shareNumerator, 1);
    assert.equal(afterEdit.shareDenominator, 2);
    assert.equal(afterEdit.name, "North Field Updated");
    await page.locator("#workspace-land-records li button").first().click();
    await page.locator("#workspace-land-cancel").click();
    assert.equal(await page.locator("#workspace-land-edit-id").inputValue(), "");
    assert.equal(await page.locator("#workspace-land-area").inputValue(), "");
    await page.locator("#workspace-land-area").fill("1200");
    await page.locator("#workspace-land-numerator").fill("1");
    await page.locator("#workspace-land-denominator").fill("4");
    await page.locator("#workspace-land-notes").fill("Field A");

    await page.locator("#workspace-projects li button").nth(0).click();
    assert.equal(await page.locator("body").getAttribute("data-tool"), "rectPerimeter",
      "the homepage stays a shared entry point; the active calculator is controlled by its selected tab");
    assert.equal(await page.locator("#field-length").inputValue(), "20");
    assert.equal(await page.locator("#field-width").inputValue(), "10");

    const csvPromise = page.waitForEvent("download");
    await page.locator("#workspace-export-csv").click();
    const csvDownload = await csvPromise;
    assert.equal(csvDownload.suggestedFilename(), "ban-ind-land-workspace.csv");
    assert.equal(await csvDownload.failure(), null);
    const csvPath = await csvDownload.path();
    assert.ok((await readFile(csvPath, "utf8")).includes("'=1+1"), "CSV text cells must be protected from spreadsheet formula injection");

    const jsonPromise = page.waitForEvent("download");
    await page.locator("#workspace-export-json").click();
    const jsonDownload = await jsonPromise;
    assert.equal(jsonDownload.suggestedFilename(), "ban-ind-land-workspace-backup.json");
    const backupPath = await jsonDownload.path();
    const backup = JSON.parse(await readFile(backupPath, "utf8"));
    assert.equal(backup.schemaVersion, 3);
    assert.equal(backup.landRecords.length, 1);
    assert.equal(backup.landRecords[0].areaM2, 1600);
    assert.equal(backup.landRecords[0].shareNumerator, 1);
    assert.equal(backup.landRecords[0].shareDenominator, 2);
    assert.equal(backup.subdivisions.length, 1);
    assert.equal(backup.subdivisions[0].plots.length, 5);
    assert.equal(backup.projects.length, 1);
    assert.equal(backup.history.length, 1);
    assert.equal(backup.favorites.length, 1);

    const encryptedDownloadPromise = page.waitForEvent("download");
    await page.locator("#workspace-export-encrypted").click();
    const encryptedDownload = await encryptedDownloadPromise;
    assert.equal(encryptedDownload.suggestedFilename(), "ban-ind-land-workspace-encrypted-backup.json");
    const encryptedPath = await encryptedDownload.path();
    const encryptedEnvelope = JSON.parse(await readFile(encryptedPath, "utf8"));
    assert.equal(encryptedEnvelope.format, "ban-ind-land-encrypted-backup");
    assert.equal(encryptedEnvelope.cipher, "AES-256-GCM");
    assert.ok(!JSON.stringify(encryptedEnvelope).includes("North Field Updated"));
    const recoveryDialog = page.locator("#workspace-recovery-key-dialog");
    await recoveryDialog.waitFor({ state: "visible" });
    const recoveryKey = await page.locator("#workspace-recovery-key-value").inputValue();
    assert.match(recoveryKey, /^[A-Za-z0-9_-]{43}$/, "encrypted export must present a 256-bit recovery key once");
    assert.equal(await page.locator("#workspace-recovery-key-close").isVisible(), true);
    await page.locator("#workspace-recovery-key-close").click();
    await page.waitForFunction(() => !document.querySelector("#workspace-recovery-key-dialog")?.open);
    assert.equal(await page.locator("#workspace-recovery-key-value").inputValue(), "",
      "recovery key must be cleared from the dialog after the user closes it");

    const reportPromise = page.waitForEvent("download");
    await page.locator("#workspace-export-report").click();
    const reportDownload = await reportPromise;
    assert.ok(reportDownload.suggestedFilename().startsWith("ban-ind-land-calculation-report-") && reportDownload.suggestedFilename().endsWith(".html"));
    const reportPath = await reportDownload.path();
    const reportHtml = await readFile(reportPath, "utf8");
    assert.match(reportHtml, /Land Calculation Report|জমির হিসাবের রিপোর্ট/);
    assert.match(reportHtml, /Rectangular plot perimeter|আয়তাকার জমির মোট পরিসীমা/);
    assert.match(reportHtml, /Formula and method|সূত্র ও পদ্ধতি/);
    assert.match(reportHtml, /Important limitation|গুরুত্বপূর্ণ সীমাবদ্ধতা/);
    assert.match(reportHtml, /20/);
    assert.match(reportHtml, /10/);
    assert.ok(reportHtml.includes("does not establish legal boundaries") || reportHtml.includes("আইনি/দলিলগত সীমানা"));

    // Dedicated calculator routes intentionally keep the calculator-focused page shell.
    // Return to the homepage before reloading to verify persisted Workspace data there.
    await page.goto(baseUrl);
    await page.locator("#workspace").scrollIntoViewIfNeeded();
    await page.locator("#workspace-panel").waitFor({state:"visible"});
    await page.waitForFunction(() => document.querySelector("#workspace-land-count")?.textContent === "1",
      { timeout: 5000 });

    await page.locator("#workspace-clear-history").click();
    await page.waitForFunction(() => document.querySelector("#workspace-history-count")?.textContent === "0");
    await page.locator("#workspace-import-json").setInputFiles({
      name: "workspace-backup.json",
      mimeType: "application/json",
      buffer: await readFile(backupPath)
    });
    await page.locator("#workspace-restore-preview").waitFor({ state: "visible" });
    const previewText = await page.locator("#workspace-restore-preview-summary").textContent();
    assert.match(previewText, /Projects: 1/);
    assert.match(previewText, /History: 1/);
    await page.locator("#workspace-restore-cancel").click();
    await page.waitForFunction(() => /Restore cancelled|Restore বাতিল করা হয়েছে/.test(document.querySelector("#workspace-message")?.textContent || ""));
    assert.equal(await page.locator("#workspace-project-count").textContent(), "1",
      "cancelling the import preview must leave existing workspace records untouched");

    // Subsequent import cases in this regression suite exercise validation and
    // rollback behavior; explicitly accept each preview so they reach restore.
    await page.evaluate(() => {
      const dialog = document.querySelector("#workspace-restore-preview");
      const observer = new MutationObserver(() => {
        if (dialog.open) document.querySelector("#workspace-restore-confirm")?.click();
      });
      observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
      window.__restorePreviewAutoConfirm = observer;
    });

    await page.locator("#workspace-import-json").setInputFiles({
      name: "workspace-backup-confirmed.json",
      mimeType: "application/json",
      buffer: await readFile(backupPath)
    });
    // The observer auto-confirms immediately; wait for the durable restore result,
    // not dialog visibility (the dialog may close before Playwright samples it).
    await page.waitForFunction(() => document.querySelector("#workspace-project-count")?.textContent === "1");
    await page.waitForFunction(() => document.querySelector("#workspace-history-count")?.textContent === "1");
    await page.waitForFunction(() => document.querySelector("#workspace-favorite-count")?.textContent === "1");
    await page.waitForFunction(() => document.querySelector("#workspace-land-count")?.textContent === "1");
    await page.waitForFunction(() => document.querySelectorAll("#workspace-subdivision-list .workspace-subdivision-plan").length === 1);

    // Re-importing the exact same backup must be idempotent across all stores.
    await page.locator("#workspace-message").evaluate(element => { element.textContent = "pending"; });
    await page.locator("#workspace-import-json").setInputFiles({
      name: "workspace-backup-repeat.json",
      mimeType: "application/json",
      buffer: await readFile(backupPath)
    });
    await page.waitForFunction(() => document.querySelector("#workspace-message")?.textContent !== "pending");
    await page.waitForFunction(() => document.querySelector("#workspace-project-count")?.textContent === "1");
    await page.waitForFunction(() => document.querySelector("#workspace-history-count")?.textContent === "1");
    await page.waitForFunction(() => document.querySelector("#workspace-favorite-count")?.textContent === "1");
    await page.waitForFunction(() => document.querySelector("#workspace-land-count")?.textContent === "1");
    await page.waitForFunction(() => document.querySelectorAll("#workspace-subdivision-list .workspace-subdivision-plan").length === 1);

    // A wrong password must fail before the restore preview and before any IndexedDB write.
    const beforeWrongPassword = await page.locator("#workspace-project-count").textContent();
    promptAnswers.push("password", "definitely the wrong password");
    await page.locator("#workspace-import-json").setInputFiles({
      name: "encrypted-wrong-password.json",
      mimeType: "application/json",
      buffer: await readFile(encryptedPath)
    });
    await page.waitForFunction(() => /Could not unlock this backup/.test(document.querySelector("#workspace-message")?.textContent || ""));
    assert.equal(await page.locator("#workspace-project-count").textContent(), beforeWrongPassword);

    // Unlock through the password and then through the independent recovery key.
    promptAnswers.push("password", "a sufficiently long test password");
    await page.locator("#workspace-import-json").setInputFiles({
      name: "encrypted-password-restore.json",
      mimeType: "application/json",
      buffer: await readFile(encryptedPath)
    });
    await page.waitForFunction(() => /Backup restored|Backup এই ব্রাউজারে Restore/.test(document.querySelector("#workspace-message")?.textContent || ""));
    promptAnswers.push("recovery", recoveryKey);
    await page.locator("#workspace-import-json").setInputFiles({
      name: "encrypted-recovery-restore.json",
      mimeType: "application/json",
      buffer: await readFile(encryptedPath)
    });
    await page.waitForFunction(() => /Backup restored|Backup এই ব্রাউজারে Restore/.test(document.querySelector("#workspace-message")?.textContent || ""));
    const secretsPersisted = await page.evaluate(async () => {
      const names = ["projects","history","favorites","landRecords","subdivisions"];
      const request = indexedDB.open("ban-ind-land-workspace",3);
      const db = await new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
      const all = await Promise.all(names.map(name => new Promise((resolve,reject) => {
        const get = db.transaction(name,"readonly").objectStore(name).getAll();
        get.onsuccess=()=>resolve(get.result);get.onerror=()=>reject(get.error);
      })));
      db.close();
      return JSON.stringify(all).includes("a sufficiently long test password");
    });
    assert.equal(secretsPersisted, false, "backup credentials must never be written into workspace records");

    const countsBeforeInjectedFailure = await page.evaluate(async () => {
      const request = indexedDB.open("ban-ind-land-workspace", 3);
      const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
      const names = ["projects","history","favorites","landRecords","subdivisions"];
      const counts = await Promise.all(names.map(name => new Promise((resolve, reject) => {
        const get = db.transaction(name).objectStore(name).count();
        get.onsuccess = () => resolve(get.result);
        get.onerror = () => reject(get.error);
      })));
      db.close();
      return counts;
    });
    await page.evaluate(() => {
      const originalPut = IDBObjectStore.prototype.put;
      let calls = 0;
      IDBObjectStore.prototype.put = function (...args) {
        calls += 1;
        if (calls === 2) throw new Error("Injected restore write failure");
        return originalPut.apply(this, args);
      };
      window.__restorePutOriginal = originalPut;
    });
    await page.locator("#workspace-message").evaluate(element => { element.textContent = "pending"; });
    const atomicFailureBackup = JSON.parse(JSON.stringify(backup));
    atomicFailureBackup.projects[0].name += " atomic failure";
    atomicFailureBackup.history[0].result += " atomic failure";
    atomicFailureBackup.landRecords[0].name += " atomic failure";
    atomicFailureBackup.subdivisions[0].name += " atomic failure";
    await page.locator("#workspace-import-json").setInputFiles({
      name: "injected-atomic-restore-failure.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(atomicFailureBackup))
    });
    // The active preview observer confirms this modal; wait for the injected
    // transaction error instead of racing the short-lived dialog visibility.
    await page.waitForFunction(() => /Injected restore write failure/.test(document.querySelector("#workspace-message")?.textContent || ""));
    const countsAfterInjectedFailure = await page.evaluate(async () => {
      IDBObjectStore.prototype.put = window.__restorePutOriginal;
      delete window.__restorePutOriginal;
      const request = indexedDB.open("ban-ind-land-workspace", 3);
      const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
      const names = ["projects","history","favorites","landRecords","subdivisions"];
      const counts = await Promise.all(names.map(name => new Promise((resolve, reject) => {
        const get = db.transaction(name).objectStore(name).count();
        get.onsuccess = () => resolve(get.result);
        get.onerror = () => reject(get.error);
      })));
      db.close();
      return counts;
    });
    assert.deepEqual(countsAfterInjectedFailure, countsBeforeInjectedFailure,
      "an injected write failure must abort the whole restore without partially changing any workspace store");
    const mismatchedCutBackup=JSON.parse(JSON.stringify(backup));
    // This case targets only invalid subdivision geometry. Do not re-import
    // projects/history/land records, because restore intentionally merges them.
    mismatchedCutBackup.projects=[];
    mismatchedCutBackup.history=[];
    mismatchedCutBackup.favorites=[];
    mismatchedCutBackup.landRecords=[];
    mismatchedCutBackup.subdivisions[0].cuts[0].start.x=15;
    mismatchedCutBackup.subdivisions[0].cuts[0].end.x=15;
    await page.locator("#workspace-message").evaluate(element=>{element.textContent="pending";});
    await page.locator("#workspace-import-json").setInputFiles({
      name:"subdivision-cut-geometry-mismatch.json",
      mimeType:"application/json",
      buffer:Buffer.from(JSON.stringify(mismatchedCutBackup))
    });
    await page.waitForFunction(()=>document.querySelector("#workspace-message")?.textContent!=="pending");
    assert.equal(await page.locator("#workspace-subdivision-list .workspace-subdivision-plan").count(),1,
      "a cut line that does not reproduce the saved child polygons must not be imported");

    await page.locator("#workspace-import-json").setInputFiles({
      name: "legacy-workspace-v1.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify({ schemaVersion: 1, projects: [], history: [], favorites: [] }))
    });
    await page.waitForFunction(() => document.querySelector("#workspace-land-count")?.textContent === "1",
      { timeout: 5000 });
    assert.match(await page.locator("#workspace-message").textContent(), /Restore|restored/i);
    await page.locator("#workspace-import-json").setInputFiles({
      name: "legacy-workspace-v2.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify({schemaVersion:2,projects:[],history:[],favorites:[],landRecords:[]}))
    });
    await page.waitForFunction(() => document.querySelectorAll("#workspace-subdivision-list .workspace-subdivision-plan").length === 1);
    assert.match(await page.locator("#workspace-message").textContent(), /Restore|restored/i);

    await page.locator("#workspace-land-count").evaluate(element => { element.textContent = "pending"; });
    await page.locator("#workspace-import-json").setInputFiles({
      name: "malformed-land-records.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify({
        schemaVersion: 2, projects: [], history: [], favorites: [],
        landRecords: [
          { name: "Boolean values", areaM2: true, shareNumerator: true, shareDenominator: true },
          { name: "Array values", areaM2: [], shareNumerator: 1, shareDenominator: 1 }
        ]
      }))
    });
    await page.waitForFunction(() => document.querySelector("#workspace-land-count")?.textContent === "1");
    assert.equal(await page.locator("#workspace-land-count").textContent(), "1",
      "malformed imported numeric types must be rejected without creating land records");
    await page.locator("#workspace-message").evaluate(element => { element.textContent = "pending"; });
    await page.locator("#workspace-import-json").setInputFiles({
      name: "malformed-subdivision-tree.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify({
        schemaVersion:3,projects:[],history:[],favorites:[],landRecords:[],
        subdivisions:[{id:"bad",name:"Broken tree",rootAreaM2:200,rootPlotId:"root",plots:[
          {id:"root",label:"Root",parentId:"",children:["missing","missing"],vertices:[{x:0,y:0},{x:20,y:0},{x:20,y:10},{x:0,y:10}],areaM2:200,createdAt:1}
        ],cuts:[]}]
      }))
    });
    await page.waitForFunction(() => document.querySelector("#workspace-message")?.textContent !== "pending");
    assert.equal(await page.locator("#workspace-subdivision-list .workspace-subdivision-plan").count(),1,
      "malformed subdivision trees must be rejected without damaging existing saved plans");

    await page.locator("#workspace-import-json").setInputFiles({
      name: "out-of-range-history-timestamp.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify({
        schemaVersion: 1, projects: [],
        history: [{ tool: "converter", inputs: {}, result: "test", createdAt: 9e15 }],
        favorites: []
      }))
    });
    await page.waitForFunction(async () => {
      const request = indexedDB.open("ban-ind-land-workspace", 3);
      const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
      const records = await new Promise((resolve, reject) => { const get = db.transaction("history").objectStore("history").getAll(); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
      db.close();
      return records.length === 2;
    });
    const importedHistoryTimestamps = await page.evaluate(async () => {
      const request = indexedDB.open("ban-ind-land-workspace", 3);
      const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
      const records = await new Promise((resolve, reject) => { const get = db.transaction("history").objectStore("history").getAll(); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
      db.close();
      return records.map(record => record.createdAt);
    });
    assert.ok(importedHistoryTimestamps.every(value => Number.isFinite(value) && Math.abs(value) <= 8.64e15),
      "imported history timestamps must stay within the valid JavaScript Date range");

    await page.evaluate(() => { window.__printInvoked = false; window.print = () => { window.__printInvoked = true; }; });
    await page.locator("#workspace-print").click();
    assert.equal(await page.evaluate(() => window.__printInvoked), true);

    const readWorkspaceSnapshot = async () => page.evaluate(async () => {
      const names = ["projects","history","favorites","landRecords","subdivisions","settings"];
      const request = indexedDB.open("ban-ind-land-workspace",3);
      const db = await new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
      const tx = db.transaction(names,"readonly");
      const values = await Promise.all(names.map(name => new Promise((resolve,reject) => {
        const get = tx.objectStore(name).getAll();
        get.onsuccess=()=>resolve(get.result);get.onerror=()=>reject(get.error);
      })));
      db.close();
      const records = Object.fromEntries(names.map((name,index)=>[name,values[index]]));
      return { counts: Object.fromEntries(names.slice(0,5).map(name=>[name,records[name].length])), enabled: records.settings.some(item=>item.key==="enabled"&&item.value===true) };
    });
    const beforeClear = await readWorkspaceSnapshot();
    await page.locator("#workspace-clear-all").click();
    await page.locator("#workspace-clear-all-dialog").waitFor({state:"visible"});
    assert.equal(await page.locator("#workspace-clear-all-confirm").isDisabled(), true);
    await page.locator("#workspace-clear-all-confirmation").fill("delete");
    assert.equal(await page.locator("#workspace-clear-all-confirm").isDisabled(), true,
      "the destructive action must require the exact confirmation phrase");
    await page.locator("#workspace-clear-all-cancel").click();
    await page.locator("#workspace-clear-all-dialog").waitFor({state:"hidden"});
    assert.deepEqual(await readWorkspaceSnapshot(), beforeClear,
      "cancelling the data lifecycle dialog must leave all records and settings unchanged");

    await page.locator("#workspace-clear-all").click();
    await page.locator("#workspace-clear-all-confirmation").fill("DELETE");
    assert.equal(await page.locator("#workspace-clear-all-confirm").isDisabled(), false);
    await page.locator("#workspace-clear-all-confirm").click();
    await page.waitForFunction(() => /All workspace data in this browser has been cleared|এই ব্রাউজারের সব Workspace তথ্য মুছে ফেলা হয়েছে/.test(document.querySelector("#workspace-message")?.textContent || ""));
    const afterClear = await readWorkspaceSnapshot();
    assert.deepEqual(afterClear.counts, {projects:0,history:0,favorites:0,landRecords:0,subdivisions:0});
    assert.equal(afterClear.enabled, true, "clearing user records must preserve the workspace-enabled setting");
    assert.deepEqual(pageErrors, []);
  } finally {
    await browser?.close();
    const serverClosed = new Promise(resolve => server.close(resolve));
    server.closeAllConnections?.();
    await serverClosed;
  }
});
import { HINDI_WORKSPACE } from "./hindi-content.js";

const DB_NAME = "ban-ind-land-workspace";
const DB_VERSION = 2;
const ALLOWED_TOOLS = new Set(["converter","rectangle","triangle","quadrilateral","ownership","polygon","perimeter","rectPerimeter","plotPrice","mapScale","circleArea","trapezoidArea","multiPlotArea"]);
let dbPromise;
let enabled = false;
let lastResult = null;

const byId = id => document.getElementById(id);
const tr = (bn, en) => document.documentElement.lang === "bn" ? bn : document.documentElement.lang === "hi" ? (HINDI_WORKSPACE[bn] || HINDI_WORKSPACE[en] || en) : en;
const id = () => globalThis.crypto?.randomUUID?.() || `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const safeText = (value, max = 10000) => typeof value === "string" ? value.slice(0, max) : "";
const plainObject = value => value && typeof value === "object" && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
const boundedTimestamp = value => typeof value === "number" && Number.isFinite(value) && Math.abs(value) <= 8.64e15 ? value : Date.now();
const strictNumber = value => (typeof value === "number" || typeof value === "string" && value.trim() !== "") ? Number(value) : NaN;

function openDatabase() {
  if (!("indexedDB" in globalThis)) return Promise.reject(new Error("This browser does not support local workspace storage."));
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("projects")) db.createObjectStore("projects", { keyPath: "id" });
      if (!db.objectStoreNames.contains("history")) db.createObjectStore("history", { keyPath: "id" });
      if (!db.objectStoreNames.contains("favorites")) db.createObjectStore("favorites", { keyPath: "id" });
      if (!db.objectStoreNames.contains("settings")) db.createObjectStore("settings", { keyPath: "key" });
      if (!db.objectStoreNames.contains("landRecords")) db.createObjectStore("landRecords", { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open local workspace."));
    request.onblocked = () => reject(new Error("Close other tabs using this workspace, then reload."));
  });
  return dbPromise;
}

async function storeRequest(storeName, mode, action) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const request = action(tx.objectStore(storeName));
    let result;
    if (request) {
      request.onsuccess = () => { result = request.result; };
      request.onerror = () => reject(request.error || new Error("Local workspace request failed."));
    }
    tx.oncomplete = () => resolve(result);
    tx.onerror = () => reject(tx.error || new Error("Local workspace transaction failed."));
    tx.onabort = () => reject(tx.error || new Error("Local workspace transaction was cancelled."));
  });
}
const getAll = store => storeRequest(store, "readonly", objectStore => objectStore.getAll());
const put = (store, value) => storeRequest(store, "readwrite", objectStore => objectStore.put(value));
const remove = (store, key) => storeRequest(store, "readwrite", objectStore => objectStore.delete(key));
const clear = store => storeRequest(store, "readwrite", objectStore => objectStore.clear());
const get = (store, key) => storeRequest(store, "readonly", objectStore => objectStore.get(key));

function setStatus(message, error = false) {
  const status = byId("workspace-message");
  if (!status) return;
  status.textContent = message;
  status.dataset.state = error ? "error" : "ok";
}

function makeButton(label, action, className = "workspace-action") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

function renderRows(container, records, kind) {
  container.replaceChildren();
  if (!records.length) {
    const empty = document.createElement("p");
    empty.className = "workspace-empty";
    empty.textContent = kind === "projects" ? tr("এখনো কোনো Saved Project নেই।","No saved projects yet.") :
      kind === "history" ? tr("এখনো কোনো History নেই।","No recent calculations yet.") : tr("এখনো কোনো Favorite নেই।","No favourites yet.");
    container.append(empty);
    return;
  }
  const list = document.createElement("ul");
  list.className = "workspace-list";
  for (const record of records) {
    const item = document.createElement("li");
    const copy = document.createElement("div");
    copy.className = "workspace-record";
    const title = document.createElement("strong");
    title.textContent = safeText(record.name || record.title || record.tool, 120) || tr("সংরক্ষিত হিসাব","Saved calculation");
    const detail = document.createElement("small");
    detail.textContent = [safeText(record.result, 200), new Date(record.updatedAt || record.createdAt || Date.now()).toLocaleString()].filter(Boolean).join(" · ");
    copy.append(title, detail);
    item.append(copy);
    if (kind === "projects") {
      item.append(
        makeButton(tr("খুলুন","Open"), () => window.dispatchEvent(new CustomEvent("landcalc:restore", { detail: record }))),
        makeButton(record.favorite ? tr("★ পছন্দের","★ Favourite") : tr("☆ পছন্দে যোগ","☆ Favourite"), async () => {
          record.favorite = !record.favorite;
          record.updatedAt = Date.now();
          await put("projects", record);
          if (record.favorite) await put("favorites", { id: record.id, projectId: record.id, createdAt: Date.now() });
          else await remove("favorites", record.id);
          await renderDashboard();
        }),
        makeButton(tr("মুছুন","Delete"), async () => {
          if (!window.confirm(tr("এই ব্রাউজার থেকে Saved Project মুছে ফেলবেন?","Delete this saved project from this browser?"))) return;
          await remove("projects", record.id);
          await remove("favorites", record.id);
          await renderDashboard();
          setStatus(tr("Saved Project এই ব্রাউজার থেকে মুছে ফেলা হয়েছে।","Saved project deleted from this browser."));
        })
      );
    } else {
      item.append(makeButton(tr("আবার ব্যবহার","Reuse"), () => window.dispatchEvent(new CustomEvent("landcalc:restore", { detail: record }))));
    }
    list.append(item);
  }
  container.append(list);
}

function formatArea(value) {
  return new Intl.NumberFormat(document.documentElement.lang === "bn" ? "bn-BD" : document.documentElement.lang === "hi" ? "hi-IN-u-nu-deva" : "en-IN", { maximumFractionDigits: 2 }).format(value);
}

function makeLandRecord(source) {
  if (!plainObject(source)) throw new Error(tr("রেকর্ডের তথ্য সঠিক নয়।","The land record is invalid."));
  const areaM2 = strictNumber(source.areaM2);
  const numerator = strictNumber(source.shareNumerator);
  const denominator = strictNumber(source.shareDenominator);
  if (!Number.isFinite(areaM2) || areaM2 <= 0 || areaM2 > 1e12) throw new Error(tr("ক্ষেত্রফল ০-এর বেশি এবং অনুমোদিত সীমার মধ্যে দিন।","Enter an area greater than zero and within the supported limit."));
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || numerator < 0 || denominator <= 0 || numerator > denominator || denominator > 1e9) {
    throw new Error(tr("মালিকানার অংশের লব ও হর সঠিক পূর্ণসংখ্যা হতে হবে; লব হরের বেশি হতে পারবে না।","Enter valid whole-number ownership shares; the numerator cannot exceed the denominator."));
  }
  return {
    id: id(),
    name: safeText(source.name, 120).trim(),
    location: safeText(source.location, 160).trim(),
    areaM2,
    shareNumerator: numerator,
    shareDenominator: denominator,
    notes: safeText(source.notes, 500).trim(),
    createdAt: boundedTimestamp(source.createdAt),
    updatedAt: Date.now()
  };
}

async function renderLandRecords() {
  const records = await getAll("landRecords");
  records.sort((a,b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  const query = safeText(byId("workspace-land-search")?.value || "", 120).trim().toLocaleLowerCase();
  const filtered = records.filter(record => [record.name, record.location, record.notes].some(value => safeText(value, 500).toLocaleLowerCase().includes(query)));
  const total = records.reduce((sum, record) => sum + record.areaM2, 0);
  const owned = records.reduce((sum, record) => sum + record.areaM2 * record.shareNumerator / record.shareDenominator, 0);
  byId("workspace-land-count").textContent = String(records.length);
  byId("workspace-land-total").textContent = formatArea(total) + " m²";
  byId("workspace-owned-total").textContent = formatArea(owned) + " m²";
  const container = byId("workspace-land-records");
  container.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "workspace-empty";
    empty.textContent = records.length ? tr("কোনো মিল পাওয়া যায়নি।","No matching land records.") : tr("এখনো কোনো Land Record নেই।","No land records yet.");
    container.append(empty);
    return;
  }
  const list = document.createElement("ul");
  list.className = "workspace-list";
  for (const record of filtered) {
    const item = document.createElement("li");
    const copy = document.createElement("div");
    copy.className = "workspace-record";
    const title = document.createElement("strong");
    title.textContent = record.name || tr("নামহীন জমির রেকর্ড","Unnamed land record");
    const ownedArea = record.areaM2 * record.shareNumerator / record.shareDenominator;
    const detail = document.createElement("small");
    detail.textContent = [
      record.location,
      formatArea(record.areaM2) + " m²",
      tr("অংশ","Share") + " " + record.shareNumerator + "/" + record.shareDenominator,
      tr("আপনার অংশ","Owned share") + " " + formatArea(ownedArea) + " m²",
      record.notes
    ].filter(Boolean).join(" · ");
    copy.append(title, detail);
    item.append(copy,
      makeButton(tr("সম্পাদনা","Edit"), () => {
        byId("workspace-land-edit-id").value = record.id;
        byId("workspace-land-name").value = record.name;
        byId("workspace-land-location").value = record.location;
        byId("workspace-land-area").value = String(record.areaM2);
        byId("workspace-land-numerator").value = String(record.shareNumerator);
        byId("workspace-land-denominator").value = String(record.shareDenominator);
        byId("workspace-land-notes").value = record.notes;
        byId("workspace-land-save").textContent = tr("পরিবর্তন সংরক্ষণ","Save changes");
        byId("workspace-land-cancel").hidden = false;
        byId("workspace-land-name").focus();
        setStatus(tr("রেকর্ড সম্পাদনা করুন, তারপর পরিবর্তন সংরক্ষণ করুন।","Edit the record, then save your changes."));
      }),
      makeButton(tr("মুছুন","Delete"), async () => {
        if (!window.confirm(tr("এই Land Record এই ব্রাউজার থেকে মুছবেন?","Delete this land record from this browser?"))) return;
        await remove("landRecords", record.id);
        if (byId("workspace-land-edit-id").value === record.id) resetLandForm();
        await renderDashboard();
        setStatus(tr("Land Record মুছে ফেলা হয়েছে।","Land record deleted from this browser."));
      })
    );
    list.append(item);
  }
  container.append(list);
}

function resetLandForm() {
  byId("workspace-land-edit-id").value = "";
  for (const field of ["workspace-land-name","workspace-land-location","workspace-land-area","workspace-land-notes"]) byId(field).value = "";
  byId("workspace-land-numerator").value = "1";
  byId("workspace-land-denominator").value = "1";
  byId("workspace-land-save").textContent = tr("রেকর্ড সংরক্ষণ","Save land record");
  byId("workspace-land-cancel").hidden = true;
}

async function renderDashboard() {
  const [projects, history, favorites] = await Promise.all([getAll("projects"), getAll("history"), getAll("favorites")]);
  projects.sort((a,b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  history.sort((a,b) => (b.createdAt || 0) - (a.createdAt || 0));
  const favoriteIds = new Set(favorites.map(item => item.projectId));
  projects.forEach(project => { project.favorite = favoriteIds.has(project.id); });
  const favouriteProjects = projects.filter(project => favoriteIds.has(project.id));
  byId("workspace-project-count").textContent = String(projects.length);
  byId("workspace-history-count").textContent = String(history.length);
  byId("workspace-favorite-count").textContent = String(favouriteProjects.length);
  renderRows(byId("workspace-projects"), projects, "projects");
  renderRows(byId("workspace-history"), history.slice(0, 20), "history");
  renderRows(byId("workspace-favorites"), favouriteProjects, "favorites");
  await renderLandRecords();
}

function makeRecord(detail, name = "") {
  const inputs = plainObject(detail.inputs) ? detail.inputs : {};
  return {
    id: id(),
    name: safeText(name, 120) || safeText(detail.title, 120) || tr("জমির হিসাব","Land calculation"),
    title: safeText(detail.title, 120),
    tool: ALLOWED_TOOLS.has(detail.tool) ? detail.tool : "converter",
    inputs: Object.fromEntries(Object.entries(inputs).filter(([key,value]) =>
      /^[a-zA-Z][a-zA-Z0-9]{0,30}$/.test(key) && (typeof value === "string" || typeof value === "number")
    ).map(([key,value]) => [key, String(value).slice(0, 100)])),
    result: safeText(detail.result, 500),
    detail: safeText(detail.detail, 2000),
    language: detail.language === "en" ? "en" : "bn",
    createdAt: boundedTimestamp(detail.createdAt),
    updatedAt: Date.now(),
    favorite: false
  };
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function exportCalculationReport() {
  if (!lastResult) {
    setStatus(tr("প্রথমে একটি হিসাব করুন, তারপর রিপোর্ট তৈরি করুন।","Calculate something first, then create a report."), true);
    return;
  }
  const record = lastResult;
  const language = record.language === "en" ? "en" : "bn";
  const labels = language === "bn"
    ? {title:"জমির হিসাবের রিপোর্ট",tool:"ক্যালকুলেটর",date:"তৈরির সময়",inputs:"ব্যবহৃত ইনপুট",field:"ইনপুট",value:"মান",result:"হিসাবের ফলাফল",formula:"সূত্র ও পদ্ধতি",example:"উদাহরণ",faq:"সাধারণ প্রশ্ন",disclaimer:"গুরুত্বপূর্ণ সীমাবদ্ধতা",footer:"এই রিপোর্টটি প্রদত্ত ইনপুট ও ক্যালকুলেটরের প্রদর্শিত সূত্রের ভিত্তিতে তৈরি। আইনি/দলিলগত সীমানা বা মালিকানা প্রমাণ করে না।"}
    : {title:"Land Calculation Report",tool:"Calculator",date:"Generated",inputs:"Inputs used",field:"Input",value:"Value",result:"Calculation result",formula:"Formula and method",example:"Worked example",faq:"Frequently asked question",disclaimer:"Important limitation",footer:"This report is generated from the supplied inputs and the calculator's displayed method. It does not establish legal boundaries or ownership."};
  const inputRows = Object.entries(record.inputs || {}).map(([key,value]) =>
    "<tr><th>" + escapeHtml(key) + "</th><td>" + escapeHtml(value) + "</td></tr>"
  ).join("");
  const generated = new Date(record.createdAt || Date.now()).toLocaleString(language === "bn" ? "bn-BD" : "en-IN");
  const sections = [
    [labels.formula, record.formula],
    [labels.example, record.example],
    [labels.faq, [record.faqQuestion,record.faqAnswer].filter(Boolean).join("\n")],
    [labels.disclaimer, record.disclaimer]
  ].filter(([,value]) => value);
  const sectionHtml = sections.map(([heading,body]) =>
    "<section><h2>" + escapeHtml(heading) + "</h2><p>" + escapeHtml(body).replace(/\n/g,"<br>") + "</p></section>"
  ).join("");
  const documentHtml = "<!doctype html><html lang=\"" + language + "\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>" + escapeHtml(labels.title) + "</title><style>body{font:16px/1.6 system-ui,sans-serif;max-width:850px;margin:36px auto;padding:0 20px;color:#17251d}h1{color:#174b35}h2{font-size:1.1rem;border-bottom:1px solid #ccd8cf;padding-bottom:6px}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:9px;border:1px solid #d5ded8;overflow-wrap:anywhere}th{width:35%;background:#f2f6f3}.result{padding:16px;background:#edf5ef;border-left:4px solid #28734c;font-size:1.2rem;font-weight:700}footer{margin-top:28px;padding-top:12px;border-top:1px solid #ccd8cf;color:#526258;font-size:.9rem}@media print{body{margin:0;max-width:none}}</style></head><body><h1>" + escapeHtml(labels.title) + "</h1><p><strong>" + escapeHtml(labels.tool) + ":</strong> " + escapeHtml(record.title || record.tool) + "</p><p><strong>" + escapeHtml(labels.date) + ":</strong> " + escapeHtml(generated) + "</p><section><h2>" + escapeHtml(labels.inputs) + "</h2><table><thead><tr><th>" + escapeHtml(labels.field) + "</th><th>" + escapeHtml(labels.value) + "</th></tr></thead><tbody>" + inputRows + "</tbody></table></section><section><h2>" + escapeHtml(labels.result) + "</h2><p class=\"result\">" + escapeHtml(record.result) + "</p><p>" + escapeHtml(record.detail || "") + "</p></section>" + sectionHtml + "<footer>" + escapeHtml(labels.footer) + "</footer></body></html>";
  const filename = "ban-ind-land-calculation-report-" + new Date(record.createdAt || Date.now()).toISOString().slice(0,10) + ".html";
  downloadFile(filename, documentHtml, "text/html;charset=utf-8");
  setStatus(tr("সম্পূর্ণ Calculation Report HTML তৈরি হয়েছে; খুলে Print / Save PDF করতে পারবেন।","Standalone calculation report created as HTML; open it to print or save as PDF."));
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function csvCell(value) {
  let text = typeof value === "string" ? value : JSON.stringify(value ?? "");
  if (/^[\\s]*[=+@-]/.test(text)) text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
}

async function exportCsv() {
  const [projects, history, landRecords] = await Promise.all([getAll("projects"), getAll("history"), getAll("landRecords")]);
  const rows = [["Type","Name","Calculator / Location","Inputs / Area m²","Result / Ownership share","Created"]];
  for (const item of projects) rows.push(["Project",item.name,item.tool,item.inputs,item.result,new Date(item.createdAt).toISOString()]);
  for (const item of history) rows.push(["History",item.title,item.tool,item.inputs,item.result,new Date(item.createdAt).toISOString()]);
  for (const item of landRecords) rows.push(["Land record",item.name,item.location,item.areaM2,`${item.shareNumerator}/${item.shareDenominator}`,new Date(item.createdAt).toISOString()]);
  downloadFile("ban-ind-land-workspace.csv", rows.map(row => row.map(csvCell).join(",")).join("\r\n"), "text/csv;charset=utf-8");
  setStatus(tr("CSV ফাইল তৈরি হয়েছে।","CSV export prepared."));
}

async function exportJson() {
  const [projects, history, favorites, landRecords] = await Promise.all([getAll("projects"), getAll("history"), getAll("favorites"), getAll("landRecords")]);
  const backup = { schemaVersion: 2, exportedAt: new Date().toISOString(), projects, history, favorites, landRecords };
  downloadFile("ban-ind-land-workspace-backup.json", JSON.stringify(backup, null, 2), "application/json");
  setStatus(tr("JSON Backup ডাউনলোড হয়েছে। নিরাপদ স্থানে রাখুন।","JSON backup downloaded. Keep it somewhere safe."));
}

async function restoreJson(file) {
  if (file.size > 5 * 1024 * 1024) throw new Error(tr("Backup ফাইল ৫ MB-এর বেশি হতে পারবে না।","Backup file must be 5 MB or smaller."));
  const parsed = JSON.parse(await file.text());
  if (!parsed || ![1, 2].includes(parsed.schemaVersion) || !Array.isArray(parsed.projects) || !Array.isArray(parsed.history) || !Array.isArray(parsed.favorites) || (parsed.schemaVersion === 2 && !Array.isArray(parsed.landRecords))) {
    throw new Error(tr("এটি সমর্থিত Ban-Ind Land Calculator Backup নয়।","This is not a supported Ban-Ind Land Calculator backup."));
  }
  if (parsed.projects.length > 2000 || parsed.history.length > 5000 || parsed.favorites.length > 2000 || (parsed.landRecords?.length || 0) > 2000) {
    throw new Error(tr("Backup-এ অনুমোদিত সীমার চেয়ে বেশি রেকর্ড আছে।","The backup contains more records than this workspace accepts."));
  }
  const idMap = new Map();
  for (const source of parsed.projects) {
    if (!plainObject(source) || !ALLOWED_TOOLS.has(source.tool) || !plainObject(source.inputs)) continue;
    const record = makeRecord(source, safeText(source.name, 120));
    record.createdAt = boundedTimestamp(source.createdAt);
    record.updatedAt = Date.now();
    idMap.set(source.id, record.id);
    await put("projects", record);
  }
  for (const source of parsed.history) {
    if (!plainObject(source) || !ALLOWED_TOOLS.has(source.tool) || !plainObject(source.inputs)) continue;
    const record = makeRecord(source, safeText(source.title, 120));
    record.createdAt = boundedTimestamp(source.createdAt);
    await put("history", record);
  }
  for (const source of parsed.favorites) {
    const mapped = idMap.get(source?.projectId);
    if (mapped) await put("favorites", { id: mapped, projectId: mapped, createdAt: Date.now() });
  }
  for (const source of parsed.landRecords || []) {
    if (!plainObject(source)) continue;
    try { await put("landRecords", makeLandRecord(source)); } catch { /* Skip malformed optional records without blocking valid backup data. */ }
  }
  await renderDashboard();
  setStatus(parsed.schemaVersion === 1 ? tr("পুরোনো JSON Backup সফলভাবে Restore হয়েছে।","Legacy JSON backup restored successfully.") : tr("Backup এই ব্রাউজারে Restore হয়েছে। আগের রেকর্ড রাখা হয়েছে।","Backup restored into this browser. Existing records were kept."));
}

async function enableWorkspace() {
  await put("settings", { key: "enabled", value: true });
  enabled = true;
  byId("workspace-enable").hidden = true;
  byId("workspace-panel").hidden = false;
  await renderDashboard();
  setStatus(tr("Local Workspace চালু হয়েছে। তথ্য এই ব্রাউজারেই থাকবে।","Local workspace enabled. Data stays in this browser profile."));
}

async function initWorkspace() {
  lastResult = window.__landcalcLastResult || lastResult;
  const root = byId("workspace");
  const cachedReportButton = byId("workspace-export-report");
  if (lastResult && cachedReportButton) cachedReportButton.disabled = false;
  if (!root) return;
  window.addEventListener("landcalc:result", async event => {
    lastResult = event.detail;
    const reportButton = byId("workspace-export-report");
    if (reportButton) reportButton.disabled = false;
    if (!enabled) return;
    try {
      const record = makeRecord(event.detail, safeText(event.detail.title, 120));
      await put("history", record);
      const history = await getAll("history");
      history.sort((a,b) => (b.createdAt || 0) - (a.createdAt || 0));
      for (const old of history.slice(500)) await remove("history", old.id);
      await renderDashboard();
    } catch (error) { setStatus(error.message || "Could not add to local history.", true); }
  });
  byId("workspace-enable").addEventListener("click", () => enableWorkspace().catch(error => setStatus(error.message, true)));
  byId("workspace-save").addEventListener("click", async () => {
    if (!enabled || !lastResult) return setStatus(tr("প্রথমে একটি হিসাব করুন, তারপর Project হিসেবে Save করুন।","Calculate a result first, then save it as a project."), true);
    const record = makeRecord(lastResult, byId("workspace-project-name").value.trim());
    await put("projects", record);
    byId("workspace-project-name").value = "";
    await renderDashboard();
    setStatus(tr("Project এই ব্রাউজারে সংরক্ষণ করা হয়েছে।","Project saved locally in this browser."));
  });
  byId("workspace-export-csv").addEventListener("click", () => exportCsv().catch(error => setStatus(error.message, true)));
  byId("workspace-export-json").addEventListener("click", () => exportJson().catch(error => setStatus(error.message, true)));
  byId("workspace-import-json").addEventListener("change", async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try { await restoreJson(file); }
    catch (error) { setStatus(error.message || "Could not restore this backup.", true); }
    finally { event.target.value = ""; }
  });
  const reportExportButton = byId("workspace-export-report");
  if (reportExportButton) reportExportButton.addEventListener("click", exportCalculationReport);
  byId("workspace-print").addEventListener("click", () => window.print());
  byId("workspace-land-save").addEventListener("click", async () => {
    try {
      const editingId = byId("workspace-land-edit-id").value;
      const existing = editingId ? await get("landRecords", editingId) : null;
      if (editingId && !existing) throw new Error(tr("সম্পাদনার রেকর্ডটি আর পাওয়া যাচ্ছে না।","The record being edited no longer exists."));
      const record = makeLandRecord({
        name: byId("workspace-land-name").value,
        location: byId("workspace-land-location").value,
        areaM2: byId("workspace-land-area").value,
        shareNumerator: byId("workspace-land-numerator").value,
        shareDenominator: byId("workspace-land-denominator").value,
        notes: byId("workspace-land-notes").value,
        createdAt: existing?.createdAt
      });
      if (!record.name) throw new Error(tr("রেকর্ডের নাম দিন।","Enter a record name."));
      if (existing) {
        record.id = existing.id;
        record.createdAt = existing.createdAt;
      }
      await put("landRecords", record);
      resetLandForm();
      await renderDashboard();
      setStatus(existing ? tr("Land Record-এর পরিবর্তন সংরক্ষণ হয়েছে।","Land record changes saved.") : tr("Land Record এই ব্রাউজারে সংরক্ষণ হয়েছে।","Land record saved in this browser."));
    } catch (error) { setStatus(error.message || "Could not save land record.", true); }
  });
  byId("workspace-land-cancel").addEventListener("click", () => {
    resetLandForm();
    setStatus(tr("সম্পাদনা বাতিল হয়েছে।","Editing cancelled."));
  });
  byId("workspace-land-search").addEventListener("input", () => renderLandRecords().catch(error => setStatus(error.message, true)));
  byId("workspace-clear-history").addEventListener("click", async () => {
    if (!window.confirm(tr("এই ব্রাউজারে সংরক্ষিত History মুছবেন? Saved Projects থাকবে।","Clear calculation history stored in this browser? Saved projects will remain."))) return;
    await clear("history");
    await renderDashboard();
    setStatus(tr("স্থানীয় History মুছে ফেলা হয়েছে।","Local calculation history cleared."));
  });
  try {
    await openDatabase();
    const setting = await get("settings", "enabled");
    enabled = setting?.value === true;
    if (enabled) {
      byId("workspace-enable").hidden = true;
      byId("workspace-panel").hidden = false;
      await renderDashboard();
    }
  } catch (error) {
    byId("workspace-enable").disabled = true;
    setStatus(error.message || "Local workspace is unavailable.", true);
  }


}

initWorkspace();
// The module is ready once its event handlers are registered; IndexedDB initialization continues asynchronously.
window.__landcalcWorkspaceReady = true;

import { polygonArea, splitPolygonByLine } from "./calculations.js";
import { encryptBackup, decryptBackup, isEncryptedBackup } from "./backup-crypto.js";
import { HINDI_WORKSPACE } from "./hindi-content.js";

const DB_NAME = "ban-ind-land-workspace";
const DB_VERSION = 3;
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
      if (!db.objectStoreNames.contains("subdivisions")) db.createObjectStore("subdivisions", { keyPath: "id" });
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

async function clearAllWorkspaceRecords() {
  const storeNames = ["projects", "history", "favorites", "landRecords", "subdivisions"];
  const db = await openDatabase();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(storeNames, "readwrite");
    for (const storeName of storeNames) tx.objectStore(storeName).clear();
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error || new Error("Could not clear local workspace data."));
    tx.onabort = () => reject(tx.error || new Error("Local workspace clear was rolled back."));
  });
}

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

async function createBackupSnapshot() {
  const [projects, history, favorites, landRecords, subdivisions] = await Promise.all([getAll("projects"), getAll("history"), getAll("favorites"), getAll("landRecords"), getAll("subdivisions")]);
  return { schemaVersion: 3, exportedAt: new Date().toISOString(), projects, history, favorites, landRecords, subdivisions };
}

async function exportJson() {
  const backup = await createBackupSnapshot();
  downloadFile("ban-ind-land-workspace-backup.json", JSON.stringify(backup, null, 2), "application/json");
  setStatus(tr("JSON Backup ডাউনলোড হয়েছে। নিরাপদ স্থানে রাখুন।","JSON backup downloaded. Keep it somewhere safe."));
}

async function showRecoveryKeyDialog(recoveryKey) {
  const dialog = byId("workspace-recovery-key-dialog");
  const keyField = byId("workspace-recovery-key-value");
  const status = byId("workspace-recovery-key-status");
  const copyButton = byId("workspace-recovery-key-copy");
  const closeButton = byId("workspace-recovery-key-close");
  const language = document.documentElement.lang;
  const labels = language === "bn"
    ? {title:"আপনার Recovery Key সংরক্ষণ করুন",warning:"এই key একবারই দেখানো হচ্ছে। Backup থেকে আলাদা নিরাপদ স্থানে রাখুন। Backup ও key দুটো যার কাছে থাকবে, সে আপনার তথ্য খুলতে পারবে। Key এবং password দুটোই হারালে backup আর উদ্ধার করা যাবে না।",field:"Recovery Key",copy:"Copy হয়েছে। নিরাপদ স্থানে রাখুন।",fallback:"Key নির্বাচন করা হয়েছে। Copy করে আলাদা নিরাপদ স্থানে রাখুন।",close:"Key সংরক্ষণ করেছি"}
    : language === "hi"
      ? {title:"अपनी Recovery Key सुरक्षित रखें",warning:"यह key केवल एक बार दिखाई जाती है। इसे backup से अलग सुरक्षित रखें। backup और key दोनों वाला व्यक्ति आपका डेटा खोल सकता है। दोनों credentials खोने पर backup वापस नहीं मिल सकता।",field:"Recovery Key",copy:"Key copy हो गई। इसे सुरक्षित रखें।",fallback:"Key चुनी गई है। इसे copy करके अलग सुरक्षित रखें।",close:"मैंने key सुरक्षित रख ली है"}
      : {title:"Save your recovery key",warning:"This key is shown once. Store it separately from your backup. Anyone with both the backup and key can unlock your data. If you lose both the key and password, the backup cannot be recovered.",field:"Recovery key",copy:"Key copied. Store it somewhere safe.",fallback:"The key is selected. Copy it and store it separately.",close:"I have saved the key"};
  if (!dialog || typeof dialog.showModal !== "function") {
    window.alert(labels.warning + "\n\n" + recoveryKey);
    return;
  }
  if (dialog.parentElement !== document.body) document.body.append(dialog);
  byId("workspace-recovery-key-title").textContent = labels.title;
  byId("workspace-recovery-key-warning").textContent = labels.warning;
  document.querySelector('label[for="workspace-recovery-key-value"]').textContent = labels.field;
  copyButton.textContent = language === "bn" ? "Copy Key" : language === "hi" ? "Key कॉपी करें" : "Copy key";
  closeButton.textContent = labels.close;
  keyField.value = recoveryKey;
  status.textContent = "";
  return new Promise(resolve => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      copyButton.removeEventListener("click", onCopy);
      closeButton.removeEventListener("click", finish);
      dialog.removeEventListener("cancel", onCancel);
      if (dialog.open) dialog.close();
      keyField.value = "";
      status.textContent = "";
      resolve();
    };
    const onCopy = async () => {
      try {
        await navigator.clipboard.writeText(recoveryKey);
        status.textContent = labels.copy;
      } catch {
        keyField.focus();
        keyField.select();
        status.textContent = labels.fallback;
      }
    };
    const onCancel = event => { event.preventDefault(); finish(); };
    copyButton.addEventListener("click", onCopy);
    closeButton.addEventListener("click", finish);
    dialog.addEventListener("cancel", onCancel);
    dialog.showModal();
    closeButton.focus();
  });
}

async function exportEncryptedJson() {
  let password = window.prompt(tr("Encrypted Backup-এর জন্য কমপক্ষে ১২ অক্ষরের একটি পাসওয়ার্ড দিন। এটি কোথাও সংরক্ষণ করা হবে না।","Set a backup password of at least 12 characters. It will not be stored."));
  if (password === null) return;
  let confirmation = window.prompt(tr("একই পাসওয়ার্ড আবার লিখুন।","Enter the same password again."));
  if (confirmation === null) { password = ""; return; }
  try {
    if (password !== confirmation) throw new Error(tr("দুইবার দেওয়া পাসওয়ার্ড মেলেনি।","The passwords do not match."));
    const snapshot = await createBackupSnapshot();
    const { envelope, recoveryKey } = await encryptBackup(snapshot, password);
    password = "";
    confirmation = "";
    downloadFile("ban-ind-land-workspace-encrypted-backup.json", JSON.stringify(envelope, null, 2), "application/json");
    await showRecoveryKeyDialog(recoveryKey);
    setStatus(tr("Encrypted Backup তৈরি হয়েছে। Recovery Key আলাদা করে সংরক্ষণ করুন।","Encrypted backup created. Store the recovery key separately."));
  } finally {
    password = "";
    confirmation = "";
  }
}

function showRestorePreview(summary) {
  const dialog = byId("workspace-restore-preview");
  const summaryNode = byId("workspace-restore-preview-summary");
  const warningNode = byId("workspace-restore-preview-warning");
  if (!dialog || typeof dialog.showModal !== "function") {
    return Promise.resolve(window.confirm(summary.text + "\n\n" + summary.warning));
  }
  // Keep the modal at document level: workspace-panel can be hidden during
  // lazy initialization, and a dialog inside a hidden ancestor cannot render.
  if (dialog.parentElement !== document.body) document.body.append(dialog);
  summaryNode.textContent = summary.text;
  warningNode.textContent = summary.warning;
  return new Promise(resolve => {
    const confirmButton = byId("workspace-restore-confirm");
    const cancelButton = byId("workspace-restore-cancel");
    let settled = false;
    const finish = accepted => {
      if (settled) return;
      settled = true;
      confirmButton.removeEventListener("click", onConfirm);
      cancelButton.removeEventListener("click", onCancel);
      dialog.removeEventListener("cancel", onDialogCancel);
      if (dialog.open) dialog.close();
      resolve(accepted);
    };
    const onConfirm = () => finish(true);
    const onCancel = () => finish(false);
    const onDialogCancel = event => { event.preventDefault(); finish(false); };
    confirmButton.addEventListener("click", onConfirm);
    cancelButton.addEventListener("click", onCancel);
    dialog.addEventListener("cancel", onDialogCancel);
    dialog.showModal();
  });
}

async function restoreJson(file, parsedOverride = null) {
  if (!parsedOverride && file.size > 5 * 1024 * 1024) throw new Error(tr("Backup ফাইল ৫ MB-এর বেশি হতে পারবে না।","Backup file must be 5 MB or smaller."));
  const parsed = parsedOverride || JSON.parse(await file.text());
  if (!parsed || ![1, 2, 3].includes(parsed.schemaVersion) || !Array.isArray(parsed.projects) || !Array.isArray(parsed.history) || !Array.isArray(parsed.favorites) || (parsed.schemaVersion >= 2 && !Array.isArray(parsed.landRecords)) || (parsed.schemaVersion >= 3 && !Array.isArray(parsed.subdivisions))) {
    throw new Error(tr("এটি সমর্থিত Ban-Ind Land Calculator Backup নয়।","This is not a supported Ban-Ind Land Calculator backup."));
  }
  if (parsed.projects.length > 2000 || parsed.history.length > 5000 || parsed.favorites.length > 2000 || (parsed.landRecords?.length || 0) > 2000 || (parsed.subdivisions?.length || 0) > 500) {
    throw new Error(tr("Backup-এ অনুমোদিত সীমার চেয়ে বেশি রেকর্ড আছে।","The backup contains more records than this workspace accepts."));
  }

  // Read current records before preparing the import. Semantic fingerprints prevent
  // repeated imports from duplicating records even though imported records get new IDs.
  const [existingProjects, existingHistory, existingFavorites, existingLandRecords, existingSubdivisions] = await Promise.all([
    getAll("projects"), getAll("history"), getAll("favorites"), getAll("landRecords"), getAll("subdivisions")
  ]);
  const canonical = value => {
    if (Array.isArray(value)) return value.map(canonical);
    if (plainObject(value)) return Object.fromEntries(Object.keys(value).sort()
      .filter(key => !["id", "createdAt", "updatedAt"].includes(key))
      .map(key => [key, canonical(value[key])]));
    return value;
  };
  const fingerprint = value => JSON.stringify(canonical(value));
  const projectKey = record => fingerprint({
    tool: record.tool, name: safeText(record.name, 120).trim(),
    title: safeText(record.title, 120).trim(), inputs: record.inputs, result: record.result
  });
  const historyKey = record => fingerprint({
    tool: record.tool, title: safeText(record.title, 120).trim(),
    name: safeText(record.name, 120).trim(), inputs: record.inputs, result: record.result
  });
  const landKey = record => fingerprint({
    name: record.name, location: record.location, areaM2: record.areaM2,
    shareNumerator: record.shareNumerator, shareDenominator: record.shareDenominator, notes: record.notes
  });
  const idMap = new Map();
  const projects = [], history = [], favorites = [], landRecords = [], subdivisions = [];
  const duplicate = { projects: 0, history: 0, favorites: 0, landRecords: 0, subdivisions: 0 };
  const projectSeen = new Map(existingProjects.map(record => [projectKey(record), record]));
  const historySeen = new Set(existingHistory.map(historyKey));
  const favoriteSeen = new Set(existingFavorites.map(record => record.projectId));
  const landSeen = new Set(existingLandRecords.map(landKey));
  const subdivisionSeen = new Set(existingSubdivisions.map(fingerprint));

  for (const source of parsed.projects) {
    if (!plainObject(source) || !ALLOWED_TOOLS.has(source.tool) || !plainObject(source.inputs)) continue;
    const record = makeRecord(source, safeText(source.name, 120));
    record.createdAt = boundedTimestamp(source.createdAt);
    record.updatedAt = Date.now();
    const key = projectKey(record);
    const match = projectSeen.get(key);
    if (match) {
      duplicate.projects++;
      if (typeof source.id === "string" && source.id) idMap.set(source.id, match.id);
    } else {
      projects.push(record);
      projectSeen.set(key, record);
      if (typeof source.id === "string" && source.id) idMap.set(source.id, record.id);
    }
  }
  for (const source of parsed.history) {
    if (!plainObject(source) || !ALLOWED_TOOLS.has(source.tool) || !plainObject(source.inputs)) continue;
    const record = makeRecord(source, safeText(source.title, 120));
    record.createdAt = boundedTimestamp(source.createdAt);
    const key = historyKey(record);
    if (historySeen.has(key)) duplicate.history++;
    else { history.push(record); historySeen.add(key); }
  }
  for (const source of parsed.favorites) {
    const mapped = plainObject(source) ? idMap.get(source.projectId) : null;
    if (!mapped) continue;
    if (favoriteSeen.has(mapped)) duplicate.favorites++;
    else {
      favorites.push({ id: mapped, projectId: mapped, createdAt: Date.now() });
      favoriteSeen.add(mapped);
    }
  }
  for (const source of parsed.landRecords || []) {
    if (!plainObject(source)) continue;
    try {
      const record = makeLandRecord(source), key = landKey(record);
      if (landSeen.has(key)) duplicate.landRecords++;
      else { landRecords.push(record); landSeen.add(key); }
    } catch { /* Skip malformed optional records, as before. */ }
  }
  for (const source of parsed.subdivisions || []) {
    try {
      const record = validateSubdivisionPlan(source, true), key = fingerprint(source);
      if (subdivisionSeen.has(key)) duplicate.subdivisions++;
      else { subdivisions.push(record); subdivisionSeen.add(key); }
    } catch { /* Skip malformed optional plans, as before. */ }
  }

  const accepted = {
    projects: projects.length, history: history.length, favorites: favorites.length,
    landRecords: landRecords.length, subdivisions: subdivisions.length
  };
  const skipped = {
    projects: parsed.projects.length - projects.length,
    history: parsed.history.length - history.length,
    favorites: parsed.favorites.length - favorites.length,
    landRecords: (parsed.landRecords || []).length - landRecords.length,
    subdivisions: (parsed.subdivisions || []).length - subdivisions.length
  };
  const totalAccepted = Object.values(accepted).reduce((sum, count) => sum + count, 0);
  const totalSkipped = Object.values(skipped).reduce((sum, count) => sum + count, 0);
  const totalDuplicates = Object.values(duplicate).reduce((sum, count) => sum + count, 0);
  const previewText = `Backup preview: ${totalAccepted} new records will be added — Projects: ${accepted.projects}, History: ${accepted.history}, Favorites: ${accepted.favorites}, Land records: ${accepted.landRecords}, Subdivision plans: ${accepted.subdivisions}. Duplicates skipped: ${totalDuplicates} (Projects: ${duplicate.projects}, History: ${duplicate.history}, Favorites: ${duplicate.favorites}, Land records: ${duplicate.landRecords}, Subdivision plans: ${duplicate.subdivisions}). Invalid or unsupported records skipped: ${totalSkipped - totalDuplicates}.`;
  const previewWarning = tr(
    "বর্তমান রেকর্ড মুছে ফেলা হবে না। Restore নিশ্চিত করলে Backup-এর গ্রহণযোগ্য রেকর্ডগুলো এই ব্রাউজারে যোগ হবে।",
    "Existing records will not be deleted. Confirming restore adds the accepted backup records to this browser."
  );
  const confirmed = await showRestorePreview({ text: previewText, warning: previewWarning });
  if (!confirmed) {
    setStatus(tr("Restore বাতিল করা হয়েছে। কোনো রেকর্ড পরিবর্তন হয়নি.","Restore cancelled. No records were changed."));
    return false;
  }

  const db = await openDatabase();
  await new Promise((resolve, reject) => {
    const storeNames = ["projects", "history", "favorites", "landRecords", "subdivisions"];
    const tx = db.transaction(storeNames, "readwrite");
    let writeError = null;
    tx.oncomplete = resolve;
    tx.onerror = () => reject(writeError || tx.error || new Error("Backup restore transaction failed."));
    tx.onabort = () => reject(writeError || tx.error || new Error("Backup restore was rolled back."));
    try {
      for (const record of projects) tx.objectStore("projects").put(record);
      for (const record of history) tx.objectStore("history").put(record);
      for (const record of favorites) tx.objectStore("favorites").put(record);
      for (const record of landRecords) tx.objectStore("landRecords").put(record);
      for (const record of subdivisions) tx.objectStore("subdivisions").put(record);
    } catch (error) {
      writeError = error;
      tx.abort();
    }
  });

  await renderDashboard();
  await renderSubdivisions();
  setStatus(parsed.schemaVersion === 1 ? tr("পুরোনো JSON Backup সফলভাবে Restore হয়েছে।","Legacy JSON backup restored successfully.") : tr("Backup এই ব্রাউজারে Restore হয়েছে। আগের রেকর্ড রাখা হয়েছে।","Backup restored into this browser. Existing records were kept."));
  return true;
}

async function enableWorkspace() {
  await put("settings", { key: "enabled", value: true });
  enabled = true;
  byId("workspace-enable").hidden = true;
  byId("workspace-panel").hidden = false;
  await renderDashboard();
  setStatus(tr("Local Workspace চালু হয়েছে। তথ্য এই ব্রাউজারেই থাকবে।","Local workspace enabled. Data stays in this browser profile."));
}


let activeSubdivisionPlanId = null;
let activeSubdivisionPlotId = null;
let subdivisionUpdateButton = null;
const subdivisionId = () => id();
const areaMatches = (a,b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a-b) <= Math.max(1e-7,Math.abs(b)*1e-8);
const sameVertexSet = (left,right) => {
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) return false;
  const remaining = [...right];
  const scale = Math.max(1, ...left.flatMap(point => [Math.abs(point.x), Math.abs(point.y)]),
    ...right.flatMap(point => [Math.abs(point.x), Math.abs(point.y)]));
  const tolerance = Math.max(1e-9, scale * 1e-12);
  for (const point of left) {
    const index = remaining.findIndex(candidate =>
      Math.abs(point.x - candidate.x) <= tolerance && Math.abs(point.y - candidate.y) <= tolerance);
    if (index < 0) return false;
    remaining.splice(index, 1);
  }
  return remaining.length === 0;
};

function validateSubdivisionPlan(source, importing = false) {
  if (!plainObject(source) || !Array.isArray(source.plots) || source.plots.length < 1 || source.plots.length > 200) {
    throw new Error("Invalid subdivision plan.");
  }
  const plots = source.plots.map(plot => {
    if (!plainObject(plot) || typeof plot.id !== "string" || !plot.id.trim() ||
        !Array.isArray(plot.vertices) || plot.vertices.length < 3 || plot.vertices.length > 12) {
      throw new Error("Invalid subdivision plot.");
    }
    const vertices = plot.vertices.map(point => ({x:strictNumber(point?.x),y:strictNumber(point?.y)}));
    if (vertices.some(point => !Number.isFinite(point.x) || !Number.isFinite(point.y))) {
      throw new Error("Invalid subdivision coordinates.");
    }
    const areaM2 = strictNumber(plot.areaM2);
    const measuredArea = polygonArea(vertices);
    if (!Number.isFinite(areaM2) || areaM2 <= 0 || !areaMatches(measuredArea,areaM2)) {
      throw new Error("Subdivision plot geometry and area do not match.");
    }
    const children = Array.isArray(plot.children) ? plot.children.filter(x=>typeof x==="string") : [];
    if (children.length !== (plot.children?.length || 0)) throw new Error("Invalid subdivision child identity.");
    return {id:safeText(plot.id,80),label:safeText(plot.label,80),parentId:safeText(plot.parentId,80),children,vertices,areaM2,createdAt:boundedTimestamp(plot.createdAt)};
  });
  const rootAreaM2 = strictNumber(source.rootAreaM2);
  const rootPlotId = safeText(source.rootPlotId,80);
  const ids = new Set(plots.map(plot=>plot.id));
  if (plots.some(plot=>!plot.id) || ids.size !== plots.length || !Number.isFinite(rootAreaM2) || rootAreaM2 <= 0 || !ids.has(rootPlotId)) {
    throw new Error("Invalid subdivision area or plot identity.");
  }
  const byId = new Map(plots.map(plot=>[plot.id,plot]));
  const parentCounts = new Map(plots.map(plot=>[plot.id,0]));
  const internalPlots = plots.filter(plot=>plot.children.length===2);
  for (const plot of plots) {
    if (plot.children.length !== 0 && plot.children.length !== 2) throw new Error("Invalid subdivision tree.");
    if (plot.id === rootPlotId) {
      if (plot.parentId) throw new Error("Subdivision root cannot have a parent.");
    } else if (!plot.parentId || !byId.has(plot.parentId)) {
      throw new Error("Subdivision plot has a missing parent.");
    }
    if (new Set(plot.children).size !== plot.children.length || plot.children.includes(plot.id)) {
      throw new Error("Subdivision children must be unique.");
    }
    for (const childId of plot.children) {
      const child = byId.get(childId);
      if (!child || child.parentId !== plot.id) throw new Error("Invalid subdivision parent-child link.");
      parentCounts.set(childId,parentCounts.get(childId)+1);
    }
    if (plot.children.length===2) {
      const childArea=plot.children.reduce((sum,childId)=>sum+byId.get(childId).areaM2,0);
      if(!areaMatches(childArea,plot.areaM2)) throw new Error("Child plot areas do not reconcile to their parent.");
    }
  }
  if (plots.some(plot=>plot.id!==rootPlotId && parentCounts.get(plot.id)!==1) ||
      parentCounts.get(rootPlotId)!==0 || !areaMatches(byId.get(rootPlotId).areaM2,rootAreaM2)) {
    throw new Error("Subdivision tree has an orphan, duplicate parent, or inconsistent root area.");
  }
  const visited=new Set(),visiting=new Set();
  const visit=plotId=>{
    if(visiting.has(plotId)) throw new Error("Subdivision tree contains a cycle.");
    if(visited.has(plotId)) throw new Error("Subdivision plot is referenced more than once.");
    visiting.add(plotId);
    for(const childId of byId.get(plotId).children) visit(childId);
    visiting.delete(plotId);visited.add(plotId);
  };
  visit(rootPlotId);
  if(visited.size!==plots.length) throw new Error("Subdivision tree contains unreachable plots.");
  const leaves=plots.filter(plot=>plot.children.length===0);
  const leafArea=leaves.reduce((sum,plot)=>sum+plot.areaM2,0);
  if(!areaMatches(leafArea,rootAreaM2)) throw new Error("Subdivision area does not reconcile.");
  const cuts=Array.isArray(source.cuts)?source.cuts.map(cut=>({
    id:safeText(cut?.id,80),parentPlotId:safeText(cut?.parentPlotId,80),
    start:{x:strictNumber(cut?.start?.x),y:strictNumber(cut?.start?.y)},
    end:{x:strictNumber(cut?.end?.x),y:strictNumber(cut?.end?.y)},
    childIds:Array.isArray(cut?.childIds)?cut.childIds.filter(x=>typeof x==="string"):[],
    createdAt:boundedTimestamp(cut?.createdAt)
  })): [];
  const cutParents=new Set();
  if(cuts.length!==internalPlots.length||cuts.length>199) throw new Error("Subdivision cut history is incomplete.");
  for(const cut of cuts){
    const parent=byId.get(cut.parentPlotId);
    if(!cut.id||cutParents.has(cut.parentPlotId)||!parent||parent.children.length!==2||
      !Number.isFinite(cut.start.x)||!Number.isFinite(cut.start.y)||
      !Number.isFinite(cut.end.x)||!Number.isFinite(cut.end.y)||
      (cut.start.x===cut.end.x&&cut.start.y===cut.end.y)||
      cut.childIds.length!==2||new Set(cut.childIds).size!==2||
      cut.childIds.some(childId=>!parent.children.includes(childId))) {
      throw new Error("Invalid subdivision cut history.");
    }
    const reproduced=splitPolygonByLine(parent.vertices,cut.start,cut.end);
    const firstChild=byId.get(cut.childIds[0]);
    const secondChild=byId.get(cut.childIds[1]);
    if(!sameVertexSet(reproduced.parts[0].vertices,firstChild.vertices)||
       !sameVertexSet(reproduced.parts[1].vertices,secondChild.vertices)){
      throw new Error("Saved cut line does not reproduce its two child plot geometries.");
    }
    cutParents.add(cut.parentPlotId);
  }
  if(internalPlots.some(plot=>!cutParents.has(plot.id))) throw new Error("A subdivided plot is missing its cut-line record.");
  return {id:importing?subdivisionId():safeText(source.id,80),name:safeText(source.name,120)||"Subdivision plan",rootAreaM2,rootPlotId,plots,cuts,createdAt:boundedTimestamp(source.createdAt),updatedAt:Date.now()};
}
function subdivisionSection() {
  let section = byId("workspace-subdivisions");
  if (section) {
    subdivisionUpdateButton = byId("workspace-subdivision-update-plot");
    return section;
  }
  section = document.createElement("section");
  section.id = "workspace-subdivisions";
  section.className = "workspace-land-dashboard";
  const heading = document.createElement("h3");
  heading.textContent = tr("জমি ভাগের পরিকল্পনা","Subdivision plans");
  const intro = document.createElement("p");
  intro.className = "workspace-intro";
  intro.textContent = tr("প্রতিটি ভাগ স্থানীয়ভাবে সংরক্ষণ করুন; কোনো অংশ খুলে আবার ভাগ করলে ধাপভিত্তিক নকশা তৈরি হবে।","Plans are stored locally. Load any plot and split it again to build a multi-stage subdivision.");
  const nameLabel = document.createElement("label");
  nameLabel.htmlFor = "workspace-subdivision-name";
  nameLabel.textContent = tr("পরিকল্পনার নাম","Plan name");
  const nameInput = document.createElement("input");
  nameInput.id = "workspace-subdivision-name";
  nameInput.maxLength = 120;
  nameInput.placeholder = tr("যেমন: উত্তর পাশের জমি ভাগ","e.g. North plot division");
  const createButton = makeButton(tr("বর্তমান নকশা থেকে পরিকল্পনা তৈরি","Create plan from current polygon"),()=>createSubdivisionPlanFromCurrentPolygon().catch(error=>setStatus(error.message||"Could not create subdivision plan.",true)));
  createButton.id = "workspace-subdivision-create-plan";
  const updateButton = makeButton(tr("সম্পাদিত সীমানা সংরক্ষণ","Save edited boundary"),()=>updateLoadedSubdivisionGeometry().catch(error=>setStatus(error.message||"Could not update plot geometry.",true)));
  updateButton.id = "workspace-subdivision-update-plot";
  updateButton.disabled = true;
  subdivisionUpdateButton = updateButton;
  const updateHint = document.createElement("p");
  updateHint.className = "workspace-intro";
  updateHint.textContent = tr(
    "নকশায় খোলা অবিভক্ত অংশের স্থানাঙ্ক বদলে এখানে সংরক্ষণ করুন। ভাগ করা পরিকল্পনায় মোট ক্ষেত্রফল অক্ষুণ্ণ রাখতে অংশের ক্ষেত্রফল অপরিবর্তিত থাকতে হবে।",
    "Edit the loaded unsplit plot coordinates, then save here. In an existing subdivision, the plot area must remain unchanged so the original total stays reconciled."
  );
  const list = document.createElement("div");
  list.id = "workspace-subdivision-list";
  section.append(heading,intro,nameLabel,nameInput,createButton,updateButton,updateHint,list);
  byId("workspace-panel").append(section);
  return section;
}
function exportSubdivisionReport(plan) {
  const language=document.documentElement.lang==="bn"?"bn":document.documentElement.lang==="hi"?"hi":"en";
  const labels={
    bn:{title:"জমি ভাগের পূর্ণাঙ্গ রিপোর্ট",generated:"রিপোর্ট তৈরির সময়",overview:"সারসংক্ষেপ",original:"মূল জমির ক্ষেত্রফল",plots:"প্লটের তালিকা",plot:"প্লট",area:"ক্ষেত্রফল",parent:"পূর্ববর্তী অংশ",status:"অবস্থা",leaf:"চূড়ান্ত অংশ",split:"আরও ভাগ করা হয়েছে",diagram:"জমির ভাগের নকশা",cuts:"কাটার রেখা ও ইনপুট",start:"শুরুর বিন্দু",end:"শেষ বিন্দু",vertices:"মূল জমির স্থানাঙ্ক",reconcile:"ক্ষেত্রফল মিল",total:"চূড়ান্ত অংশগুলোর যোগফল",difference:"পার্থক্য",methodTitle:"পদ্ধতি ও তথ্যের উৎস",coordinateBasis:"স্থানাঙ্কের ভিত্তি",coordinateBasisText:"ব্যবহারকারীর দেওয়া স্থানীয় Cartesian X/Y স্থানাঙ্ক, মিটারে; কোনো geodetic CRS দাবি করা হচ্ছে না।",methodText:"বহুভুজের ক্ষেত্রফল Shoelace সূত্রে এবং ভাগের ক্ষেত্রফল বিদ্যমান polygon-split গণনায় নির্ণীত।",sourceText:"স্থানাঙ্ক ও কাটার রেখা ব্যবহারকারী দিয়েছেন; স্বাধীনভাবে যাচাই করা হয়নি।",uncertaintyText:"দেখানো দশমিক ঘর কেবল গণনার ফল; মূল পরিমাপের নির্ভুলতার নিশ্চয়তা নয়।",limitations:"গুরুত্বপূর্ণ সীমাবদ্ধতা",disclaimer:"এটি প্রদত্ত স্থানাঙ্ক ও জ্যামিতিক গণনার ভিত্তিতে তৈরি আনুমানিক পরিকল্পনা। এটি ভূমি জরিপ, দলিল, খতিয়ান, মালিকানা বা আইনি সীমানার প্রমাণ নয়। আইনগত কাজে স্থানীয় ভূমি রেকর্ড ও লাইসেন্সপ্রাপ্ত জরিপকারীর পরিমাপ অনুসরণ করুন।",print:"Print / Save PDF",export:"এই HTML রিপোর্ট সংরক্ষণ করুন",back:"রিপোর্ট তৈরি হয়েছে। ব্রাউজারে Print / Save PDF ব্যবহার করুন।"},
    en:{title:"Complete Land Subdivision Report",generated:"Generated",overview:"Overview",original:"Original plot area",plots:"Plot register",plot:"Plot",area:"Area",parent:"Parent plot",status:"Status",leaf:"Final plot",split:"Further subdivided",diagram:"Subdivision diagram",cuts:"Cut lines and inputs",start:"Start point",end:"End point",vertices:"Original plot coordinates",reconcile:"Area reconciliation",total:"Sum of final plots",difference:"Difference",methodTitle:"Method and data provenance",coordinateBasis:"Coordinate basis",coordinateBasisText:"User-supplied local Cartesian X/Y coordinates in metres; no geodetic CRS is asserted.",methodText:"Polygon area uses the shoelace formula; subdivision areas use the existing polygon-split calculation.",sourceText:"Coordinates and cut-line endpoints were supplied by the user and have not been independently verified.",uncertaintyText:"Displayed decimal places describe calculation output only; they do not establish source-measurement accuracy.",limitations:"Important limitations",disclaimer:"This is an approximate planning report based on supplied coordinates and geometric calculations. It is not a land survey, deed, khatian, proof of ownership, or legal boundary certification. For legal purposes, follow local land records and measurements by a licensed surveyor.",print:"Print / Save PDF",export:"Save this HTML report",back:"Report generated. Use the browser Print / Save PDF option."},
    hi:{title:"भूमि विभाजन की पूर्ण रिपोर्ट",generated:"रिपोर्ट तैयार",overview:"सारांश",original:"मूल भूखंड का क्षेत्रफल",plots:"भूखंड सूची",plot:"भूखंड",area:"क्षेत्रफल",parent:"मूल भाग",status:"स्थिति",leaf:"अंतिम भाग",split:"आगे विभाजित",diagram:"विभाजन का नक्शा",cuts:"कट रेखाएँ और इनपुट",start:"प्रारंभ बिंदु",end:"अंतिम बिंदु",vertices:"मूल भूखंड निर्देशांक",reconcile:"क्षेत्रफल मिलान",total:"अंतिम भूखंडों का योग",difference:"अंतर",methodTitle:"गणना पद्धति और डेटा स्रोत",coordinateBasis:"निर्देशांक आधार",coordinateBasisText:"उपयोगकर्ता द्वारा दिए गए स्थानीय Cartesian X/Y निर्देशांक मीटर में; किसी geodetic CRS का दावा नहीं किया गया है।",methodText:"बहुभुज क्षेत्रफल के लिए Shoelace सूत्र और विभाजन क्षेत्रफल के लिए मौजूदा polygon-split गणना उपयोग होती है।",sourceText:"निर्देशांक और कट रेखा के बिंदु उपयोगकर्ता ने दिए हैं; इनका स्वतंत्र सत्यापन नहीं हुआ है।",uncertaintyText:"दिखाए गए दशमलव केवल गणना परिणाम हैं; वे मूल माप की सटीकता प्रमाणित नहीं करते।",limitations:"महत्वपूर्ण सीमाएँ",disclaimer:"यह दिए गए निर्देशांकों और ज्यामितीय गणना पर आधारित एक अनुमानित योजना रिपोर्ट है। यह भूमि सर्वेक्षण, दस्तावेज़, खतियान, स्वामित्व या कानूनी सीमा का प्रमाण नहीं है। कानूनी उपयोग के लिए स्थानीय भूमि अभिलेख और लाइसेंस प्राप्त सर्वेक्षक के माप का पालन करें।",print:"प्रिंट / PDF सहेजें",export:"यह HTML रिपोर्ट सहेजें",back:"रिपोर्ट तैयार है। ब्राउज़र में प्रिंट / PDF सहेजें चुनें।"}
  }[language];
  const numberFormat=new Intl.NumberFormat(language==="bn"?"bn-BD":language==="hi"?"hi-IN-u-nu-deva":"en-IN",{maximumFractionDigits:4});
  const fmt=value=>numberFormat.format(value);
  const root=plan.plots.find(plot=>plot.id===plan.rootPlotId);
  if(!root)return setStatus("Subdivision root plot is missing.",true);
  const xs=root.vertices.map(point=>point.x),ys=root.vertices.map(point=>point.y);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const spanX=Math.max(maxX-minX,1e-6),spanY=Math.max(maxY-minY,1e-6);
  const scale=Math.min(700/spanX,390/spanY);
  const mapPoint=point=>({x:35+(point.x-minX)*scale,y:425-(point.y-minY)*scale});
  const polygonPoints=root.vertices.map(point=>{const p=mapPoint(point);return p.x.toFixed(2)+","+p.y.toFixed(2)}).join(" ");
  const cutLines=(plan.cuts||[]).map(cut=>{const a=mapPoint(cut.start),b=mapPoint(cut.end);return '<line x1="'+a.x.toFixed(2)+'" y1="'+a.y.toFixed(2)+'" x2="'+b.x.toFixed(2)+'" y2="'+b.y.toFixed(2)+'" stroke="#b45309" stroke-width="3" stroke-dasharray="8 5"/>';}).join("");
  const leaves=plan.plots.filter(plot=>plot.children.length===0);
  const leafArea=leaves.reduce((sum,plot)=>sum+plot.areaM2,0);
  const difference=leafArea-plan.rootAreaM2;
  const plotById=new Map(plan.plots.map(plot=>[plot.id,plot]));
  const plotRows=plan.plots.map(plot=>'<tr><td>'+escapeHtml(plot.label||labels.plot)+'</td><td>'+escapeHtml(plot.parentId?(plotById.get(plot.parentId)?.label||labels.plot):"—")+'</td><td>'+fmt(plot.areaM2)+' m²</td><td>'+escapeHtml(plot.children.length===2?labels.split:labels.leaf)+'</td></tr>').join("");
  const cutRows=(plan.cuts||[]).map((cut,index)=>'<tr><td>'+(index+1)+'</td><td>'+escapeHtml(plotById.get(cut.parentPlotId)?.label||labels.plot)+'</td><td>('+fmt(cut.start.x)+', '+fmt(cut.start.y)+')</td><td>('+fmt(cut.end.x)+', '+fmt(cut.end.y)+')</td></tr>').join("");
  const vertexRows=root.vertices.map((point,index)=>'<tr><td>'+(index+1)+'</td><td>'+fmt(point.x)+'</td><td>'+fmt(point.y)+'</td></tr>').join("");
  const html='<!doctype html><html lang="'+language+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escapeHtml(labels.title)+'</title><style>body{font:15px/1.6 system-ui,sans-serif;max-width:1000px;margin:28px auto;padding:0 18px;color:#18251d}h1,h2{color:#174b35}h2{font-size:1.15rem;border-bottom:1px solid #ccd8cf;padding-bottom:5px;margin-top:28px}table{width:100%;border-collapse:collapse;margin:12px 0}th,td{text-align:start;padding:8px;border:1px solid #d5ded8;overflow-wrap:anywhere}th{background:#f2f6f3}svg{display:block;width:100%;height:auto;max-height:520px;border:1px solid #d5ded8;border-radius:12px;background:#f8fbf9}.toolbar{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0}.toolbar button{padding:10px 14px;border:1px solid #285a3e;border-radius:8px;background:#174b35;color:white;font:inherit;cursor:pointer}.notice{padding:14px;border-left:4px solid #b45309;background:#fff8eb}footer{margin:28px 0;color:#526258;border-top:1px solid #ccd8cf;padding-top:12px}@media print{body{margin:0;max-width:none}.toolbar{display:none}h2{break-after:avoid}table,svg{break-inside:avoid}}</style></head><body><h1>'+escapeHtml(labels.title)+'</h1><p><strong>'+escapeHtml(plan.name)+'</strong></p><p>'+escapeHtml(labels.generated)+': '+escapeHtml(new Date().toLocaleString(language==="bn"?"bn-BD":language==="hi"?"hi-IN":"en-IN"))+'</p><div class="toolbar"><button type="button" onclick="window.print()">'+escapeHtml(labels.print)+'</button></div><h2>'+escapeHtml(labels.overview)+'</h2><p>'+escapeHtml(labels.original)+': <strong>'+fmt(plan.rootAreaM2)+' m²</strong></p><h2>'+escapeHtml(labels.methodTitle)+'</h2><ul><li><strong>'+escapeHtml(labels.coordinateBasis)+':</strong> '+escapeHtml(labels.coordinateBasisText)+'</li><li>'+escapeHtml(labels.methodText)+'</li><li>'+escapeHtml(labels.sourceText)+'</li><li>'+escapeHtml(labels.uncertaintyText)+'</li></ul><h2>'+escapeHtml(labels.diagram)+'</h2><svg viewBox="0 0 770 460" role="img" aria-label="'+escapeHtml(labels.diagram)+'"><defs><clipPath id="plot-boundary"><polygon points="'+polygonPoints+'"/></clipPath></defs><polygon points="'+polygonPoints+'" fill="#d9eadf" stroke="#24543a" stroke-width="3"/><g clip-path="url(#plot-boundary)">'+cutLines+'</g></svg><h2>'+escapeHtml(labels.plots)+'</h2><table><thead><tr><th>'+escapeHtml(labels.plot)+'</th><th>'+escapeHtml(labels.parent)+'</th><th>'+escapeHtml(labels.area)+'</th><th>'+escapeHtml(labels.status)+'</th></tr></thead><tbody>'+plotRows+'</tbody></table><h2>'+escapeHtml(labels.cuts)+'</h2><table><thead><tr><th>#</th><th>'+escapeHtml(labels.parent)+'</th><th>'+escapeHtml(labels.start)+'</th><th>'+escapeHtml(labels.end)+'</th></tr></thead><tbody>'+cutRows+'</tbody></table><h2>'+escapeHtml(labels.vertices)+'</h2><table><thead><tr><th>#</th><th>X (m)</th><th>Y (m)</th></tr></thead><tbody>'+vertexRows+'</tbody></table><h2>'+escapeHtml(labels.reconcile)+'</h2><p>'+escapeHtml(labels.original)+': '+fmt(plan.rootAreaM2)+' m²</p><p>'+escapeHtml(labels.total)+': '+fmt(leafArea)+' m²</p><p>'+escapeHtml(labels.difference)+': '+fmt(difference)+' m²</p><h2>'+escapeHtml(labels.limitations)+'</h2><p class="notice">'+escapeHtml(labels.disclaimer)+'</p><footer>'+escapeHtml(labels.back)+'</footer></body></html>';
  downloadFile("ban-ind-land-subdivision-report-"+new Date().toISOString().slice(0,10)+".html",html,"text/html;charset=utf-8");
  setStatus(tr("ভাগের পূর্ণাঙ্গ রিপোর্ট HTML তৈরি হয়েছে; খুলে Print / Save PDF করতে পারবেন।","Subdivision report HTML exported; open it to print or save as PDF."));
}



async function renderSubdivisions() {
  const container = byId("workspace-subdivision-list");
  if (!container) return;
  const plans = await getAll("subdivisions");
  plans.sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
  container.replaceChildren();
  if (!plans.length) {
    const empty=document.createElement("p");empty.className="workspace-empty";
    empty.textContent=tr("এখনো কোনো ভাগের পরিকল্পনা নেই। Polygon Designer-এ প্রথম বৈধ ভাগ তৈরি করুন।","No subdivision plans yet. Create a valid first split in the Polygon Designer.");
    container.append(empty);return;
  }
  for (const plan of plans) {
    const article=document.createElement("article");article.className="workspace-subdivision-plan";
    const title=document.createElement("h4");title.textContent=plan.name;
    const summary=document.createElement("p");summary.textContent=tr("মূল ক্ষেত্রফল: ","Original area: ")+formatArea(plan.rootAreaM2)+" m² · "+tr("অংশ: ","Plots: ")+plan.plots.length;
    article.append(title,summary);
    for (const plot of plan.plots) {
      const row=document.createElement("div");row.className="workspace-subdivision-plot";
      const textNode=document.createElement("span");
      const isSplit=plot.children.length===2;
      textNode.textContent=(plot.label||tr("প্লট","Plot"))+" · "+formatArea(plot.areaM2)+" m²"+(isSplit?" · "+tr("আর ভাগ করা হয়েছে","split"):"");
      row.append(textNode);
      if (!isSplit) row.append(makeButton(tr("নকশায় খুলুন","Load in designer"),()=>{
        activeSubdivisionPlanId=plan.id;activeSubdivisionPlotId=plot.id;
        const canEditBoundary = plan.plots.length === 1 && plot.id === plan.rootPlotId;
        if (subdivisionUpdateButton) subdivisionUpdateButton.disabled = !canEditBoundary;
        const inputs={};
        plot.vertices.forEach((point,index)=>{inputs["x"+(index+1)]=String(point.x);inputs["y"+(index+1)]=String(point.y);});
        window.dispatchEvent(new CustomEvent("landcalc:restore",{detail:{tool:"polygon",inputs}}));
        setStatus(tr("নির্বাচিত অংশ Polygon Designer-এ খোলা হয়েছে। আবার ভাগ করলে এই পরিকল্পনায় নতুন ধাপ যোগ হবে।","Plot loaded in Polygon Designer. The next split will be added as another stage to this plan."));
      }));
      article.append(row);
    }
    article.append(makeButton(tr("পূর্ণাঙ্গ রিপোর্ট Export","Export complete report"),()=>exportSubdivisionReport(plan)));
    article.append(makeButton(tr("নাম সম্পাদনা","Rename"),async()=>{const next=window.prompt(tr("পরিকল্পনার নতুন নাম লিখুন","Enter a new plan name"),plan.name);if(next===null)return;const name=safeText(next,120).trim();if(!name){setStatus(tr("নাম খালি রাখা যাবে না।","Plan name cannot be empty."),true);return;}plan.name=name;plan.updatedAt=Date.now();await put("subdivisions",plan);await renderSubdivisions();setStatus(tr("পরিকল্পনার নাম পরিবর্তন হয়েছে।","Subdivision plan renamed."));}));
    article.append(makeButton(tr("পরিকল্পনা মুছুন","Delete plan"),async()=>{
      if(!window.confirm(tr("এই ভাগের সম্পূর্ণ পরিকল্পনা মুছবেন?","Delete this entire subdivision plan?")))return;
      await remove("subdivisions",plan.id);
      if(activeSubdivisionPlanId===plan.id){activeSubdivisionPlanId=null;activeSubdivisionPlotId=null;if(subdivisionUpdateButton)subdivisionUpdateButton.disabled=true;}
      await renderSubdivisions();
      setStatus(tr("ভাগের পরিকল্পনা মুছে ফেলা হয়েছে।","Subdivision plan deleted."));
    }));
    container.append(article);
  }
}
async function createSubdivisionPlanFromCurrentPolygon() {
  if (!enabled) throw new Error(tr("আগে Local Workspace চালু করুন।","Enable Local Workspace first."));
  const geometry = await new Promise((resolve,reject)=>{
    window.dispatchEvent(new CustomEvent("landcalc:read-polygon-geometry",{detail:{resolve,reject}}));
  });
  if (!Array.isArray(geometry.vertices) || geometry.vertices.length < 3) throw new Error("A valid polygon needs at least three vertices.");
  const measuredArea = polygonArea(geometry.vertices);
  if (!areaMatches(measuredArea,geometry.area)) throw new Error("The current polygon area could not be verified.");
  const rootId = subdivisionId();
  const plan = validateSubdivisionPlan({
    id:subdivisionId(),
    name:safeText(byId("workspace-subdivision-name")?.value,120)||tr("নতুন জমি ভাগ","New subdivision"),
    rootAreaM2:measuredArea,
    rootPlotId:rootId,
    plots:[{id:rootId,label:tr("মূল জমি","Original plot"),parentId:"",children:[],
      vertices:geometry.vertices.map(point=>({x:point.x,y:point.y})),areaM2:measuredArea,createdAt:Date.now()}],
    cuts:[],createdAt:Date.now(),updatedAt:Date.now()
  });
  await put("subdivisions",plan);
  activeSubdivisionPlanId=plan.id;
  activeSubdivisionPlotId=rootId;
  await renderSubdivisions();
  if (subdivisionUpdateButton) subdivisionUpdateButton.disabled = false;
  setStatus(tr("অবিভক্ত জমির পরিকল্পনা তৈরি হয়েছে। এখন সীমানা সম্পাদনা বা ভাগ করতে পারবেন।","Standalone plot plan created. You can now edit its boundary or split it."));
}

async function updateLoadedSubdivisionGeometry() {
  if (!enabled || !activeSubdivisionPlanId || !activeSubdivisionPlotId) {
    throw new Error(tr("আগে একটি অবিভক্ত প্লট নকশায় খুলুন।","Load an unsplit plot in the designer first."));
  }
  const plan = await get("subdivisions",activeSubdivisionPlanId);
  const plot = plan?.plots.find(item=>item.id===activeSubdivisionPlotId);
  if (!plot || plot.children.length || plan.plots.length !== 1 || plot.id !== plan.rootPlotId) {
    throw new Error(tr(
      "ভাগ করা পরিকল্পনার একটি অংশ আলাদাভাবে সম্পাদনা করা নিরাপদ নয়। আগে নতুন অবিভক্ত পরিকল্পনা তৈরি করুন।",
      "A child plot in a subdivided plan cannot be edited independently without rebalancing adjacent geometry. Create a standalone unsplit plan to edit its boundary."
    ));
  }
  const geometry = await new Promise((resolve,reject)=>{
    window.dispatchEvent(new CustomEvent("landcalc:read-polygon-geometry",{detail:{resolve,reject}}));
  });
  const measuredArea = polygonArea(geometry.vertices);
  if (!areaMatches(measuredArea,geometry.area)) throw new Error("The edited polygon area could not be verified.");
  plot.vertices = geometry.vertices.map(point=>({x:point.x,y:point.y}));
  plot.areaM2 = measuredArea;
  plan.rootAreaM2 = measuredArea;
  plan.updatedAt = Date.now();
  const validated = validateSubdivisionPlan(plan);
  await put("subdivisions",validated);
  await renderSubdivisions();
  if (subdivisionUpdateButton) subdivisionUpdateButton.disabled = false;
  setStatus(tr("প্লটের সম্পাদিত সীমানা সংরক্ষিত হয়েছে।","Edited plot boundary saved."));
}

async function saveSubdivision(event) {
  if(!enabled)return;
  const detail=event.detail||{};
  if(!Array.isArray(detail.vertices)||detail.vertices.length<3||!Array.isArray(detail.parts)||detail.parts.length!==2||!detail.lineStart||!detail.lineEnd)return;
  const originalArea = polygonArea(detail.vertices);
  if(!areaMatches(originalArea,strictNumber(detail.originalArea))) throw new Error("The partition's original area does not match its polygon.");
  const partAreas = detail.parts.map(part=>{
    if(!part||!Array.isArray(part.vertices)) throw new Error("Invalid subdivision part geometry.");
    const area=polygonArea(part.vertices);
    if(!areaMatches(area,strictNumber(part.area))) throw new Error("A subdivision part area does not match its geometry.");
    return area;
  });
  if(!areaMatches(partAreas[0]+partAreas[1],originalArea)) throw new Error("The two subdivision parts do not reconcile to the original plot.");
  let plan=activeSubdivisionPlanId?await get("subdivisions",activeSubdivisionPlanId):null;
  if(!plan){
    const rootId=subdivisionId();
    plan={
      id:subdivisionId(),name:safeText(byId("workspace-subdivision-name")?.value,120)||tr("নতুন জমি ভাগ","New subdivision"),
      rootAreaM2:originalArea,rootPlotId:rootId,
      plots:[{id:rootId,label:tr("মূল জমি","Original plot"),parentId:"",children:[],vertices:detail.vertices,areaM2:originalArea,createdAt:Date.now()}],
      cuts:[],createdAt:Date.now(),updatedAt:Date.now()
    };
    activeSubdivisionPlanId=plan.id;activeSubdivisionPlotId=rootId;
  }
  const parent=plan.plots.find(plot=>plot.id===activeSubdivisionPlotId);
  if(!parent) throw new Error("The selected subdivision plot no longer exists. Reload the plan and try again.");
  if(parent.children.length) throw new Error("This plot has already been subdivided. Load one of its final child plots.");
  if(!sameVertexSet(detail.vertices,parent.vertices)) {
    throw new Error(tr(
      "সংরক্ষিত সীমানা বদলেছে। ভাগ করা পরিকল্পনার child plot পুনর্বিন্যাস ছাড়া আলাদাভাবে সীমানা বদলানো যাবে না।",
      "The loaded boundary differs from the saved plot. A child plot in a subdivided plan cannot be reshaped without rebalancing its parent and adjacent plot."
    ));
  }
  if(!areaMatches(originalArea,parent.areaM2)) {
    throw new Error(tr(
      "সংরক্ষিত অংশের ক্ষেত্রফল বদলেছে। আগে বৈধ standalone পরিকল্পনায় সীমানা সংরক্ষণ করুন।",
      "The edited area differs from the saved plot. Save the boundary in a valid standalone plan before splitting."
    ));
  }
  const childIds=detail.parts.map(()=>subdivisionId());
  parent.vertices=detail.vertices.map(point=>({x:point.x,y:point.y}));
  parent.areaM2=originalArea;
  parent.children=childIds;
  plan.cuts=Array.isArray(plan.cuts)?plan.cuts:[];
  plan.cuts.push({
    id:subdivisionId(),parentPlotId:parent.id,
    start:{x:strictNumber(detail.lineStart.x),y:strictNumber(detail.lineStart.y)},
    end:{x:strictNumber(detail.lineEnd.x),y:strictNumber(detail.lineEnd.y)},
    childIds,createdAt:Date.now()
  });
  detail.parts.forEach((part,index)=>plan.plots.push({
    id:childIds[index],label:tr("প্লট","Plot")+" "+(plan.plots.length+1),
    parentId:parent.id,children:[],vertices:part.vertices.map(point=>({x:point.x,y:point.y})),
    areaM2:partAreas[index],createdAt:Date.now()
  }));
  if(plan.plots.length>200) throw new Error("A subdivision plan cannot contain more than 200 plots.");
  plan.updatedAt=Date.now();
  plan=validateSubdivisionPlan(plan);
  await put("subdivisions",plan);
  activeSubdivisionPlotId=null;
  if(subdivisionUpdateButton)subdivisionUpdateButton.disabled=true;
  await renderSubdivisions();
  setStatus(tr("নতুন ভাগ এই পরিকল্পনায় সংরক্ষিত হয়েছে।","New subdivision stage saved to this plan."));
}

async function initWorkspace() {
  lastResult = window.__landcalcLastResult || lastResult;
  const root = byId("workspace");
  const cachedReportButton = byId("workspace-export-report");
  if (byId("workspace-panel")) subdivisionSection();
  if (lastResult && cachedReportButton) cachedReportButton.disabled = false;
  if (!root) return;
  window.addEventListener("landcalc:partition", event => saveSubdivision(event).catch(error=>setStatus(error.message,true)));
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
  const encryptedExportButton = byId("workspace-export-encrypted");
  if (encryptedExportButton) encryptedExportButton.addEventListener("click", () => exportEncryptedJson().catch(error => setStatus(error.message, true)));
  byId("workspace-import-json").addEventListener("change", async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      if (file.size > 7 * 1024 * 1024) throw new Error(tr("Encrypted Backup ৭ MB-এর বেশি হতে পারবে না।","Encrypted backup must be 7 MB or smaller."));
      const parsed = JSON.parse(await file.text());
      if (isEncryptedBackup(parsed)) {
        const method = window.prompt(tr("Unlock পদ্ধতি লিখুন: password অথবা recovery","Unlock method: type password or recovery"), "password");
        if (method === null) return;
        if (method !== "password" && method !== "recovery") throw new Error(tr("Unlock পদ্ধতি password অথবা recovery হতে হবে।","Unlock method must be password or recovery."));
        const credential = window.prompt(method === "password" ? tr("Backup password দিন।","Enter the backup password.") : tr("৩২-byte Recovery Key দিন।","Enter the 32-byte recovery key."));
        if (credential === null) return;
        const backup = await decryptBackup(parsed, credential, method);
        await restoreJson(file, backup);
      } else {
        if (file.size > 5 * 1024 * 1024) throw new Error(tr("সাধারণ JSON Backup ৫ MB-এর বেশি হতে পারবে না।","Plain JSON backup must be 5 MB or smaller."));
        await restoreJson(file, parsed);
      }
    } catch (error) { setStatus(error.message || "Could not restore this backup.", true); }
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
  const clearAllDialog = byId("workspace-clear-all-dialog");
  const clearAllInput = byId("workspace-clear-all-confirmation");
  const clearAllConfirm = byId("workspace-clear-all-confirm");
  const clearAllButton = byId("workspace-clear-all");
  const clearAllCancel = byId("workspace-clear-all-cancel");
  if (clearAllDialog && clearAllInput && clearAllConfirm && clearAllButton && clearAllCancel &&
      byId("workspace-portability-note") && byId("workspace-clear-all-title") && byId("workspace-clear-all-warning") && byId("workspace-clear-all-label")) {
  const setClearAllDialogText = () => {
    byId("workspace-clear-all-title").textContent = tr("সব স্থানীয় Workspace তথ্য মুছবেন?","Clear all local workspace data?");
    byId("workspace-clear-all-warning").textContent = tr(
      "এতে এই ব্রাউজারের Saved Projects, History, Favorites, Land Records এবং Subdivision Plans স্থায়ীভাবে মুছে যাবে। আগে Backup Export করুন। এই কাজ Undo করা যাবে না। App settings এবং Workspace চালু থাকার সেটিং থাকবে।",
      "This permanently removes saved projects, calculation history, favourites, land records and subdivision plans from this browser profile. Export a backup first. This cannot be undone. Your app settings and the workspace-enabled setting will remain."
    );
    byId("workspace-clear-all-label").textContent = tr("নিশ্চিত করতে DELETE লিখুন","Type DELETE to confirm");
    clearAllCancel.textContent = tr("বাতিল","Cancel");
    clearAllConfirm.textContent = tr("সব স্থানীয় তথ্য মুছুন","Delete all local data");
  };
  byId("workspace-portability-note").textContent = tr(
    "আপনার তথ্য এই Browser Profile-এই থাকে। অন্য Device-এ নিতে Backup Export করে ফাইলটি নিজে Transfer করুন, তারপর অন্য Device-এ Restore করুন। Automatic Cloud Sync নেই।",
    "Your data stays in this browser profile. To move devices, export a backup and transfer the file yourself, then restore it on the other device. There is no automatic cloud sync."
  );
  clearAllButton.textContent = tr("সব স্থানীয় তথ্য মুছুন","Clear all local data");
  clearAllButton.addEventListener("click", () => {
    setClearAllDialogText();
    clearAllInput.value = "";
    clearAllConfirm.disabled = true;
    if (typeof clearAllDialog.showModal === "function") {
      clearAllDialog.showModal();
      clearAllInput.focus();
    } else if (window.confirm(tr("এই ব্রাউজারের সব Workspace তথ্য স্থায়ীভাবে মুছে যাবে। আগে Backup Export করুন। চালিয়ে যাবেন?","All workspace data in this browser will be permanently deleted. Export a backup first. Continue?")) &&
      window.prompt(tr("নিশ্চিত করতে DELETE লিখুন","Type DELETE to confirm")) === "DELETE") {
      clearAllWorkspaceRecords().then(async () => {
        await renderDashboard();
        await renderSubdivisions();
        resetLandForm();
        setStatus(tr("এই ব্রাউজারের সব Workspace তথ্য মুছে ফেলা হয়েছে।","All workspace data in this browser has been cleared."));
      }).catch(error => setStatus(error.message, true));
    }
  });
  clearAllInput.addEventListener("input", () => { clearAllConfirm.disabled = clearAllInput.value !== "DELETE"; });
  clearAllCancel.addEventListener("click", () => clearAllDialog.close());
  clearAllConfirm.addEventListener("click", async () => {
    if (clearAllInput.value !== "DELETE") return;
    clearAllConfirm.disabled = true;
    clearAllButton.disabled = true;
    try {
      await clearAllWorkspaceRecords();
      clearAllDialog.close();
      await renderDashboard();
      await renderSubdivisions();
      resetLandForm();
      setStatus(tr("এই ব্রাউজারের সব Workspace তথ্য মুছে ফেলা হয়েছে।","All workspace data in this browser has been cleared."));
    } catch (error) {
      setStatus(error.message || "Could not clear local workspace data.", true);
    } finally {
      clearAllButton.disabled = false;
      clearAllInput.value = "";
    }
  });
  }

  try {
    await openDatabase();
    const setting = await get("settings", "enabled");
    enabled = setting?.value === true;
    if (enabled) {
      byId("workspace-enable").hidden = true;
      byId("workspace-panel").hidden = false;
      await renderDashboard();
      await renderSubdivisions();
    }
  } catch (error) {
    byId("workspace-enable").disabled = true;
    setStatus(error.message || "Local workspace is unavailable.", true);
  }


}

initWorkspace();
// The module is ready once its event handlers are registered; IndexedDB initialization continues asynchronously.
window.__landcalcWorkspaceReady = true;

const DB_NAME = "ban-ind-land-workspace";
const DB_VERSION = 1;
const ALLOWED_TOOLS = new Set(["converter","rectangle","triangle","quadrilateral","ownership","polygon","perimeter","rectPerimeter","plotPrice","mapScale"]);
let dbPromise;
let enabled = false;
let lastResult = null;

const byId = id => document.getElementById(id);
const tr = (bn, en) => document.documentElement.lang === "bn" ? bn : en;
const id = () => globalThis.crypto?.randomUUID?.() || `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const safeText = (value, max = 10000) => typeof value === "string" ? value.slice(0, max) : "";
const plainObject = value => value && typeof value === "object" && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;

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
    createdAt: Number.isFinite(detail.createdAt) ? detail.createdAt : Date.now(),
    updatedAt: Date.now(),
    favorite: false
  };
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
  const [projects, history] = await Promise.all([getAll("projects"), getAll("history")]);
  const rows = [["Type","Name","Calculator","Inputs","Result","Created"]];
  for (const item of projects) rows.push(["Project",item.name,item.tool,item.inputs,item.result,new Date(item.createdAt).toISOString()]);
  for (const item of history) rows.push(["History",item.title,item.tool,item.inputs,item.result,new Date(item.createdAt).toISOString()]);
  downloadFile("ban-ind-land-workspace.csv", rows.map(row => row.map(csvCell).join(",")).join("\r\n"), "text/csv;charset=utf-8");
  setStatus(tr("CSV ফাইল তৈরি হয়েছে।","CSV export prepared."));
}

async function exportJson() {
  const [projects, history, favorites] = await Promise.all([getAll("projects"), getAll("history"), getAll("favorites")]);
  const backup = { schemaVersion: 1, exportedAt: new Date().toISOString(), projects, history, favorites };
  downloadFile("ban-ind-land-workspace-backup.json", JSON.stringify(backup, null, 2), "application/json");
  setStatus(tr("JSON Backup ডাউনলোড হয়েছে। নিরাপদ স্থানে রাখুন।","JSON backup downloaded. Keep it somewhere safe."));
}

async function restoreJson(file) {
  if (file.size > 5 * 1024 * 1024) throw new Error(tr("Backup ফাইল ৫ MB-এর বেশি হতে পারবে না।","Backup file must be 5 MB or smaller."));
  const parsed = JSON.parse(await file.text());
  if (!parsed || parsed.schemaVersion !== 1 || !Array.isArray(parsed.projects) || !Array.isArray(parsed.history) || !Array.isArray(parsed.favorites)) {
    throw new Error(tr("এটি সমর্থিত Ban-Ind Land Calculator Backup নয়।","This is not a supported Ban-Ind Land Calculator backup."));
  }
  if (parsed.projects.length > 2000 || parsed.history.length > 5000 || parsed.favorites.length > 2000) {
    throw new Error(tr("Backup-এ অনুমোদিত সীমার চেয়ে বেশি রেকর্ড আছে।","The backup contains more records than this workspace accepts."));
  }
  const idMap = new Map();
  for (const source of parsed.projects) {
    if (!plainObject(source) || !ALLOWED_TOOLS.has(source.tool) || !plainObject(source.inputs)) continue;
    const record = makeRecord(source, safeText(source.name, 120));
    record.createdAt = Number.isFinite(source.createdAt) ? source.createdAt : Date.now();
    record.updatedAt = Date.now();
    idMap.set(source.id, record.id);
    await put("projects", record);
  }
  for (const source of parsed.history) {
    if (!plainObject(source) || !ALLOWED_TOOLS.has(source.tool) || !plainObject(source.inputs)) continue;
    const record = makeRecord(source, safeText(source.title, 120));
    record.createdAt = Number.isFinite(source.createdAt) ? source.createdAt : Date.now();
    await put("history", record);
  }
  for (const source of parsed.favorites) {
    const mapped = idMap.get(source?.projectId);
    if (mapped) await put("favorites", { id: mapped, projectId: mapped, createdAt: Date.now() });
  }
  await renderDashboard();
  setStatus(tr("Backup এই ব্রাউজারে Restore হয়েছে। আগের রেকর্ড রাখা হয়েছে।","Backup restored into this browser. Existing records were kept."));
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
  const root = byId("workspace");
  if (!root) return;
  window.addEventListener("landcalc:result", async event => {
    lastResult = event.detail;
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
  byId("workspace-print").addEventListener("click", () => window.print());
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

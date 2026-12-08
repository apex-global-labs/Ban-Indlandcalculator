import { projectWgs84Polygon, importGeoJSON, exportGeoJSON } from "./geo.js";
import { captureCurrentPosition } from "./geolocation.js";

const byId = id => document.getElementById(id);
const coordinateInput = byId("gis-coordinates");
const result = byId("gis-result");
const gpsResult = byId("gis-gps-result");
const fileResult = byId("gis-file-result");
const addGpsButton = byId("gis-add-gps");
const exportButton = byId("gis-export");
let lastGps = null;
let exportPolygons = [];

function parseCoordinateLines(value) {
  const lines = value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (lines.length < 3) throw new Error("কমপক্ষে ৩টি coordinate line দিন।");
  return lines.map((line, index) => {
    const parts = line.split(",").map(part => part.trim());
    if (parts.length !== 2 || parts.some(part => part === "")) {
      throw new Error(`Line ${index + 1}: longitude, latitude format ব্যবহার করুন।`);
    }
    const pair = parts.map(Number);
    if (pair.some(number => !Number.isFinite(number))) {
      throw new Error(`Line ${index + 1}: coordinate অবশ্যই decimal number হতে হবে।`);
    }
    return pair;
  });
}

function formatMetric(value) {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(value);
}

function renderPreview(vertices) {
  const svg = byId("gis-preview");
  if (!svg) return;
  const ns = "http://www.w3.org/2000/svg";
  svg.replaceChildren();
  const xs = vertices.map(point => point.x), ys = vertices.map(point => point.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const spanX = Math.max(maxX - minX, 0.01), spanY = Math.max(maxY - minY, 0.01);
  const scale = Math.min(520 / spanX, 280 / spanY);
  const offsetX = (600 - spanX * scale) / 2;
  const offsetY = (360 - spanY * scale) / 2;
  const mapped = vertices.map(point => ({
    x: offsetX + (point.x - minX) * scale,
    y: offsetY + (maxY - point.y - spanY / 2) * scale
  }));
  const polygon = document.createElementNS(ns, "polygon");
  polygon.setAttribute("points", mapped.map(point => point.x + "," + point.y).join(" "));
  polygon.setAttribute("fill", "#2c8b61");
  polygon.setAttribute("fill-opacity", "0.18");
  polygon.setAttribute("stroke", "#176443");
  polygon.setAttribute("stroke-width", "3");
  polygon.setAttribute("stroke-linejoin", "round");
  svg.append(polygon);
  mapped.forEach((point, index) => {
    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", String(point.x));
    circle.setAttribute("cy", String(point.y));
    circle.setAttribute("r", "5");
    circle.setAttribute("fill", "#c18b2c");
    const title = document.createElementNS(ns, "title");
    title.textContent = "Point " + (index + 1);
    circle.append(title);
    svg.append(circle);
  });
}

byId("gis-calculate")?.addEventListener("click", () => {
  try {
    const positions = parseCoordinateLines(coordinateInput.value);
    const plot = projectWgs84Polygon(positions);
    exportPolygons = [plot.coordinates];
    renderPreview(plot.vertices);
    exportButton.disabled = false;
    result.textContent = `আনুমানিক ক্ষেত্রফল: ${formatMetric(plot.areaSquareMetres)} m² • পরিসীমা: ${formatMetric(plot.perimeterMetres)} m • ${plot.vertices.length} points • Local AEQD / WGS84`;
  } catch (error) {
    result.textContent = error.message || "Coordinate হিসাব করা যায়নি।";
  }
});

byId("gis-capture-gps")?.addEventListener("click", async event => {
  const button = event.currentTarget;
  button.disabled = true;
  gpsResult.textContent = "ডিভাইসের location পাওয়া হচ্ছে…";
  try {
    lastGps = await captureCurrentPosition();
    gpsResult.textContent = `Latitude: ${lastGps.latitude.toFixed(7)} • Longitude: ${lastGps.longitude.toFixed(7)} • Accuracy: ±${formatMetric(lastGps.accuracyMetres)} m • ${lastGps.capturedAt}`;
    addGpsButton.disabled = false;
  } catch (error) {
    lastGps = null;
    gpsResult.textContent = error.message || "GPS পাওয়া যায়নি।";
    addGpsButton.disabled = true;
  } finally {
    button.disabled = false;
  }
});

addGpsButton?.addEventListener("click", () => {
  if (!lastGps) return;
  const existing = coordinateInput.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  // If the user already closed the ring, remove that duplicate before appending.
  if (existing.length > 1 && existing[0] === existing.at(-1)) existing.pop();
  existing.push(`${lastGps.longitude.toFixed(7)}, ${lastGps.latitude.toFixed(7)}`);
  coordinateInput.value = existing.join("\n");
  result.textContent = "GPS coordinate editor-এ যোগ হয়েছে। Boundary order ঠিক আছে কিনা দেখে Calculate চাপুন।";
});

byId("gis-file")?.addEventListener("change", async event => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    fileResult.textContent = "GeoJSON file সর্বোচ্চ 2 MB হতে পারবে।";
    event.target.value = "";
    return;
  }
  try {
    byId("gis-json").value = await file.text();
    fileResult.textContent = `${file.name} এই ব্রাউজারে পড়া হয়েছে; Import চাপুন। কোনো server-এ পাঠানো হয়নি।`;
  } catch {
    fileResult.textContent = "ফাইলটি পড়া যায়নি।";
  }
});

byId("gis-import")?.addEventListener("click", () => {
  try {
    const polygons = importGeoJSON(byId("gis-json").value);
    exportPolygons = polygons.map(plot => plot.coordinates);
    renderPreview(polygons[0].vertices);
    coordinateInput.value = polygons[0].coordinates.map(([lon, lat]) => `${lon}, ${lat}`).join("\n");
    exportButton.disabled = false;
    const summary = polygons.map((plot, index) =>
      `Plot ${index + 1}: ${formatMetric(plot.areaSquareMetres)} m² / ${formatMetric(plot.perimeterMetres)} m`
    ).join(" • ");
    fileResult.textContent = `Import PASS: ${polygons.length} polygon(s) • ${summary}`;
  } catch (error) {
    exportPolygons = [];
    exportButton.disabled = true;
    fileResult.textContent = error.message || "GeoJSON import ব্যর্থ হয়েছে।";
  }
});

exportButton?.addEventListener("click", () => {
  try {
    if (!exportPolygons.length) throw new Error("Export করার আগে coordinate হিসাব বা GeoJSON import করুন।");
    const content = exportGeoJSON(exportPolygons);
    const url = URL.createObjectURL(new Blob([content], { type: "application/geo+json;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "ban-ind-land-plots.geojson";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    fileResult.textContent = "GeoJSON export তৈরি হয়েছে এবং আপনার ডিভাইসে download শুরু হয়েছে।";
  } catch (error) {
    fileResult.textContent = error.message || "GeoJSON export ব্যর্থ হয়েছে।";
  }
});

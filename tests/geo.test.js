import test from "node:test";
import assert from "node:assert/strict";
import { WGS84, validateWgs84Position, projectWgs84Polygon, importGeoJSON, exportGeoJSON } from "../src/geo.js";
import { captureCurrentPosition } from "../src/geolocation.js";

const square = [
  [90.4125, 23.8103], [90.4135, 23.8103],
  [90.4135, 23.8113], [90.4125, 23.8113], [90.4125, 23.8103]
];

test("WGS84 positions enforce longitude-latitude order and geographic bounds", () => {
  assert.deepEqual(validateWgs84Position([90, 23]), [90, 23]);
  assert.throws(() => validateWgs84Position([23, 91]), /latitude/);
  assert.throws(() => validateWgs84Position([181, 23]), /longitude/);
  assert.throws(() => validateWgs84Position(["90", 23]), /finite decimal degrees/);
  assert.throws(() => validateWgs84Position([90, 23, 12]), /2D longitude-latitude/);
});

test("local metric projection calculates a small WGS84 plot with explicit CRS metadata", () => {
  const result = projectWgs84Polygon(square);
  assert.equal(result.crs, "EPSG:4326");
  assert.equal(result.datum, "WGS 84");
  assert.equal(result.coordinateOrder, "longitude, latitude");
  assert.ok(result.areaSquareMetres > 10000 && result.areaSquareMetres < 13000);
  assert.ok(result.perimeterMetres > 400 && result.perimeterMetres < 450);
  assert.match(result.accuracyNote, /not a cadastral survey/);
});

test("projection rejects duplicate, degenerate, and oversized plot boundaries", () => {
  assert.throws(() => projectWgs84Polygon([[90, 23], [90, 23], [91, 23]]), /distinct/);
  assert.throws(() => projectWgs84Polygon([[90, 23], [90, 23.001], [90, 23.002]]), /Self-intersecting|area/);
  assert.throws(() => projectWgs84Polygon([[0, 0], [1, 0], [1, 1]]), /20 km/);
});

test("GeoJSON Polygon and MultiPolygon import/export preserve WGS84 coordinate order", () => {
  const imported = importGeoJSON({ type: "Feature", geometry: { type: "Polygon", coordinates: [square] } });
  assert.equal(imported.length, 1);
  assert.equal(imported[0].coordinates[0][0], 90.4125);
  assert.ok(imported[0].areaSquareMetres > 0);
  const exported = JSON.parse(exportGeoJSON(imported.map(item => item.coordinates)));
  assert.equal(exported.geometry.type, "Polygon");
  assert.deepEqual(exported.geometry.coordinates[0][0], square[0]);

  const multi = importGeoJSON({ type: "MultiPolygon", coordinates: [[square], [[
    [90.5, 23.8], [90.501, 23.8], [90.501, 23.801], [90.5, 23.801], [90.5, 23.8]
  ]]] });
  assert.equal(multi.length, 2);
  assert.equal(JSON.parse(exportGeoJSON(multi.map(item => item.coordinates))).geometry.type, "MultiPolygon");
});

test("GeoJSON text import rejects oversized pasted payloads", () => {
  assert.throws(() => importGeoJSON(" ".repeat(2 * 1024 * 1024 + 1)), /must not exceed 2 MB/);
});

test("GeoJSON import rejects unsupported CRS, holes, and malformed JSON", () => {
  assert.throws(() => importGeoJSON("{bad"), /valid JSON/);
  assert.throws(() => importGeoJSON({ type: "Point", coordinates: [90, 23] }), /Polygon/);
  assert.throws(() => importGeoJSON({ type: "Polygon", crs: { properties: { name: "EPSG:3857" } }, coordinates: [square] }), /Only WGS84/);
  assert.throws(() => importGeoJSON({ type: "Polygon", coordinates: [square, square] }), /holes/);
});

test("one-shot GPS helper returns accuracy and timestamp without watch/storage/network APIs", async () => {
  let calls = 0;
  const result = await captureCurrentPosition({
    geolocation: {
      getCurrentPosition(success, failure, options) {
        calls += 1;
        assert.equal(options.maximumAge, 0);
        assert.equal(options.enableHighAccuracy, true);
        success({ timestamp: 1000, coords: { latitude: 23.8, longitude: 90.4, accuracy: 8.5, altitude: null } });
      }
    }
  });
  assert.equal(calls, 1);
  assert.equal(result.latitude, 23.8);
  assert.equal(result.accuracyMetres, 8.5);
  assert.equal(result.capturedAt, new Date(1000).toISOString());
  assert.equal(result.altitudeMetres, null);
  assert.equal(result.source, "device GPS/location; browser-reported accuracy");
});

test("one-shot GPS helper rejects permission denial, invalid fixes and unavailable APIs", async () => {
  await assert.rejects(captureCurrentPosition({ geolocation: { getCurrentPosition(ok, fail) { fail({ code: 1 }); } } }), /permission was denied/);
  await assert.rejects(captureCurrentPosition({ geolocation: { getCurrentPosition(ok) { ok({ coords: { latitude: 91, longitude: 0, accuracy: 4 } }); } } }), /invalid location/);
  await assert.rejects(captureCurrentPosition({ geolocation: null }), /unavailable/);
});

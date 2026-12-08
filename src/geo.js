import { polygonArea, polygonPerimeter } from "./calculations.js";

export const WGS84 = Object.freeze({
  id: "EPSG:4326",
  datum: "WGS 84",
  coordinateOrder: "longitude, latitude",
  earthRadiusMetres: 6371008.8
});

const MAX_VERTICES = 500;
const MAX_LOCAL_RADIUS_METRES = 20000;
const finite = value => typeof value === "number" && Number.isFinite(value);
const clamp = value => Math.max(-1, Math.min(1, value));

export function validateWgs84Position(position) {
  if (!Array.isArray(position) || position.length < 2 ||
      !finite(position[0]) || !finite(position[1])) {
    throw new Error("A WGS84 position must be [longitude, latitude] in finite decimal degrees.");
  }
  const [longitude, latitude] = position;
  if (longitude < -180 || longitude > 180 || latitude < -90 || latitude > 90) {
    throw new Error("WGS84 longitude must be between -180 and 180 and latitude between -90 and 90.");
  }
  if (position.length !== 2) {
    throw new Error("Only 2D longitude-latitude positions are supported; altitude dimensions are rejected to avoid data loss.");
  }
  return Object.freeze([longitude, latitude]);
}

function normalizeRing(positions) {
  if (!Array.isArray(positions)) throw new Error("A polygon ring must be an array of positions.");
  if (positions.length > MAX_VERTICES + 1) throw new Error(`A plot may contain at most ${MAX_VERTICES} vertices.`);
  const validated = positions.map(validateWgs84Position);
  if (validated.length > 1) {
    const first = validated[0], last = validated.at(-1);
    if (first[0] === last[0] && first[1] === last[1]) validated.pop();
  }
  if (validated.length < 3) throw new Error("A plot boundary needs at least three distinct positions.");
  for (let i = 0; i < validated.length; i += 1) {
    const current = validated[i], next = validated[(i + 1) % validated.length];
    if (current[0] === next[0] && current[1] === next[1]) {
      throw new Error("Consecutive plot positions must be distinct.");
    }
  }
  const unique = new Set(validated.map(([lon, lat]) => lon + "," + lat));
  if (unique.size !== validated.length) throw new Error("A plot boundary cannot repeat a vertex.");
  return validated;
}

function localAzimuthalEquidistant(positions) {
  // Average unit vectors avoids a longitude-wrap error near the antimeridian.
  const vectors = positions.map(([lon, lat]) => {
    const lambda = lon * Math.PI / 180, phi = lat * Math.PI / 180;
    return [Math.cos(phi) * Math.cos(lambda), Math.cos(phi) * Math.sin(lambda), Math.sin(phi)];
  });
  const mean = vectors.reduce((sum, v) => sum.map((n, i) => n + v[i]), [0, 0, 0]);
  const magnitude = Math.hypot(...mean);
  if (!Number.isFinite(magnitude) || magnitude < 1e-12) {
    throw new Error("The plot spans an unsupported global extent.");
  }
  const [cx, cy, cz] = mean.map(value => value / magnitude);
  const lon0 = Math.atan2(cy, cx), lat0 = Math.atan2(cz, Math.hypot(cx, cy));
  const sin0 = Math.sin(lat0), cos0 = Math.cos(lat0);
  const projected = positions.map(([lon, lat]) => {
    const lambda = lon * Math.PI / 180, phi = lat * Math.PI / 180;
    const delta = Math.atan2(Math.sin(lambda - lon0), Math.cos(lambda - lon0));
    const sinPhi = Math.sin(phi), cosPhi = Math.cos(phi);
    const cosC = clamp(sin0 * sinPhi + cos0 * cosPhi * Math.cos(delta));
    const c = Math.acos(cosC);
    const sinC = Math.sin(c);
    const k = c < 1e-12 ? 1 : c / sinC;
    const x = WGS84.earthRadiusMetres * k * cosPhi * Math.sin(delta);
    const y = WGS84.earthRadiusMetres * k *
      (cos0 * sinPhi - sin0 * cosPhi * Math.cos(delta));
    if (!finite(x) || !finite(y) || c * WGS84.earthRadiusMetres > MAX_LOCAL_RADIUS_METRES) {
      throw new Error("This plot exceeds the supported 20 km local calculation radius.");
    }
    return { x, y };
  });
  return {
    center: Object.freeze({ longitude: lon0 * 180 / Math.PI, latitude: lat0 * 180 / Math.PI }),
    vertices: Object.freeze(projected.map(point => Object.freeze(point)))
  };
}

export function projectWgs84Polygon(positions) {
  const ring = normalizeRing(positions);
  const local = localAzimuthalEquidistant(ring);
  const areaSquareMetres = polygonArea(local.vertices);
  const perimeterMetres = polygonPerimeter(local.vertices.map((point, index) => {
    const next = local.vertices[(index + 1) % local.vertices.length];
    return Math.hypot(next.x - point.x, next.y - point.y);
  }));
  return Object.freeze({
    crs: WGS84.id,
    datum: WGS84.datum,
    coordinateOrder: WGS84.coordinateOrder,
    projection: "Local azimuthal equidistant (spherical approximation)",
    center: local.center,
    coordinates: Object.freeze(ring.map(position => Object.freeze([...position]))),
    vertices: local.vertices,
    areaSquareMetres,
    perimeterMetres,
    accuracyNote: "Approximate local planning calculation; not a cadastral survey or legal boundary."
  });
}

function geometryFromGeoJSON(input) {
  let data = input;
  if (typeof data === "string") {
    if (data.length > 2 * 1024 * 1024) throw new Error("GeoJSON text must not exceed 2 MB.");
    try { data = JSON.parse(data); }
    catch { throw new Error("GeoJSON text is not valid JSON."); }
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("GeoJSON must be an object.");
  if (data.type === "Feature") data = data.geometry;
  if (data?.type === "FeatureCollection") {
    if (!Array.isArray(data.features) || data.features.length !== 1 ||
        data.features[0]?.type !== "Feature") {
      throw new Error("Import one GeoJSON Feature at a time.");
    }
    data = data.features[0].geometry;
  }
  if (!data || (data.type !== "Polygon" && data.type !== "MultiPolygon")) {
    throw new Error("Only GeoJSON Polygon and MultiPolygon geometries are supported.");
  }
  if (data.crs && data.crs.properties?.name !== "urn:ogc:def:crs:OGC:1.3:CRS84" &&
      data.crs.properties?.name !== "EPSG:4326") {
    throw new Error("Only WGS84 GeoJSON coordinates are supported; other CRS values are rejected.");
  }
  return data;
}

export function importGeoJSON(input) {
  const geometry = geometryFromGeoJSON(input);
  const rawPolygons = geometry.type === "Polygon"
    ? [geometry.coordinates]
    : geometry.coordinates;
  if (!Array.isArray(rawPolygons) || rawPolygons.length < 1 || rawPolygons.length > 100) {
    throw new Error("GeoJSON must contain between 1 and 100 plot polygons.");
  }
  return Object.freeze(rawPolygons.map(rings => {
    if (!Array.isArray(rings) || rings.length !== 1) {
      throw new Error("Polygon holes and multiple rings are not supported in this release.");
    }
    return projectWgs84Polygon(rings[0]);
  }));
}

export function exportGeoJSON(polygons) {
  if (!Array.isArray(polygons) || polygons.length < 1 || polygons.length > 100) {
    throw new Error("Export between 1 and 100 plot polygons.");
  }
  const rings = polygons.map((polygon, index) => {
    const positions = Array.isArray(polygon) ? polygon : polygon?.coordinates;
    const normalized = normalizeRing(positions);
    // Run the same geometry checks and metric conversion used on import.
    projectWgs84Polygon(normalized);
    return [...normalized.map(position => [...position]), [...normalized[0]]];
  });
  const geometry = rings.length === 1
    ? { type: "Polygon", coordinates: [rings[0]] }
    : { type: "MultiPolygon", coordinates: rings.map(ring => [ring]) };
  return JSON.stringify({
    type: "Feature",
    properties: { source: "Ban-Ind Land Calculator Pro", crs: WGS84.id },
    geometry
  });
}

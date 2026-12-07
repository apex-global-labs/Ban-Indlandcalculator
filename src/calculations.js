export const AREA_UNITS = Object.freeze({
  sqm: { label: "m²", squareMetres: 1 },
  sqft: { label: "ft²", squareMetres: 0.09290304 },
  acre: { label: "acre", squareMetres: 4046.8564224 },
  hectare: { label: "hectare", squareMetres: 10000 }
});

function numericInput(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  // Match ordinary decimal/scientific notation accepted by numeric form fields.
  // Number() alone also accepts hexadecimal/binary strings and other coercions.
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(normalized)) return null;
  const number = Number(normalized);
  return Number.isFinite(number) ? number : null;
}

function positiveFinite(value, label) {
  const number = numericInput(value);
  if (number === null || number <= 0) {
    throw new Error(`${label} must be a number greater than zero.`);
  }
  return number;
}

function positiveFiniteResult(value, label) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${label} result is outside the supported numeric range.`);
  }
  return value;
}

function multiplyDividePositive(value, multiplier, divisor, label) {
  const ratio = multiplier / divisor;
  if (Number.isFinite(ratio) && ratio > 0) {
    return positiveFiniteResult(value * ratio, label);
  }
  if (ratio === Infinity) {
    // When the unit ratio overflows, divide the amount first. If that
    // quotient underflows, multiply first instead; the latter ordering can
    // still preserve a representable final result.
    const quotient = value / divisor;
    const result = quotient > 0 && Number.isFinite(quotient)
      ? quotient * multiplier
      : (value * multiplier) / divisor;
    return positiveFiniteResult(result, label);
  }
  if (ratio === 0) {
    const product = value * multiplier;
    const result = product > 0 && Number.isFinite(product)
      ? product / divisor
      : (value / divisor) * multiplier;
    return positiveFiniteResult(result, label);
  }
  throw new Error(`${label} result is outside the supported numeric range.`);
}

export function convertArea(value, fromUnit, toUnit) {
  const amount = positiveFinite(value, "Area");
  const from = AREA_UNITS[fromUnit];
  const to = AREA_UNITS[toUnit];
  if (!from || !to) throw new Error("Unsupported area unit.");
  return multiplyDividePositive(amount, from.squareMetres, to.squareMetres, "Area conversion");
}

export function rectangleArea(length, width) {
  return positiveFiniteResult(
    positiveFinite(length, "Length") * positiveFinite(width, "Width"),
    "Rectangle area"
  );
}

export function triangleAreaFromBaseHeight(base, height) {
  const b = positiveFinite(base, "Base");
  const h = positiveFinite(height, "Height");
  // Divide the larger dimension first to avoid an unnecessary intermediate overflow.
  const area = b >= h ? (b / 2) * h : b * (h / 2);
  return positiveFiniteResult(area, "Triangle area");
}

export function heronArea(sideA, sideB, sideC, labels = ["Side A", "Side B", "Side C"]) {
  const a = positiveFinite(sideA, labels[0]);
  const b = positiveFinite(sideB, labels[1]);
  const c = positiveFinite(sideC, labels[2]);
  const sides = [a, b, c].sort((left, right) => right - left);
  const [largest, middle, smallest] = sides;
  const x = 1;
  const y = middle / largest;
  const z = smallest / largest;
  // Avoid y + z: when y is 1 and z is tiny, the addition can round
  // back to 1 and incorrectly reject a mathematically valid skinny triangle.
  // For a valid sorted triangle, middle >= largest / 2, so Sterbenz's lemma
  // makes largest - middle exact in binary floating-point.
  if (smallest <= largest - middle) {
    const invalidLabel = a >= b && a >= c ? labels[0] : b >= a && b >= c ? labels[1] : labels[2];
    throw new Error(`${invalidLabel} cannot form a triangle with the other two sides.`);
  }
  // Scaled Kahan/Heron form avoids avoidable overflow and cancellation
  // in the unscaled semiperimeter product for large or near-degenerate sides.
  const normalizedArea = 0.25 * Math.sqrt(
    (x + (y + z)) * (z - (x - y)) * (z + (x - y)) * (x + (y - z))
  );
  return positiveFiniteResult(largest * (largest * normalizedArea), "Triangle area");
}

/**
 * Quadrilateral vertices A-B-C-D in order:
 * AB=a, BC=b, CD=c, DA=d and diagonal AC=e.
 * The diagonal divides the shape into triangles ABC and ACD.
 */
export function quadrilateralAreaFromDiagonal(a, b, c, d, diagonal) {
  const ac = positiveFinite(diagonal, "Diagonal");
  const first = heronArea(a, b, ac, ["Side A", "Side B", "Diagonal"]);
  const second = heronArea(c, d, ac, ["Side C", "Side D", "Diagonal"]);
  return positiveFiniteResult(first + second, "Quadrilateral area");
}

export function ownershipArea(totalArea, numerator, denominator) {
  const area = positiveFinite(totalArea, "Total area");
  const n = positiveFinite(numerator, "Share numerator");
  const d = positiveFinite(denominator, "Share denominator");
  if (!Number.isSafeInteger(n)) {
    throw new Error("Share numerator must be a safe whole number.");
  }
  if (!Number.isSafeInteger(d)) {
    throw new Error("Share denominator must be a safe whole number.");
  }
  if (n > d) throw new Error("Share numerator cannot exceed denominator.");
  return {
    // Divide first: n <= d, so the ratio is in (0, 1] and cannot inflate area.
    area: positiveFiniteResult(area * (n / d), "Ownership area"),
    percentage: n / d * 100
  };
}

export function formatNumber(value, maximumFractionDigits = 12, locale = "en-IN") {
  if (!Number.isFinite(value)) throw new Error("Result is not finite.");
  // Limit binary floating-point noise while retaining enough decimal places
  // for the smallest values allowed by the calculator inputs.
  const displayValue = Number(value.toPrecision(12));
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits,
    useGrouping: true
  }).format(displayValue);
}

/**
 * Build a jurisdiction-scoped area-unit profile.
 * Factors are square metres per unit and must be supplied with a traceable source.
 * No regional profile is enabled by default: local conventions can conflict.
 */
export function createRegionalAreaUnitProfile({ id, jurisdiction, source, units }) {
  if (typeof id !== "string" || !/^[a-z0-9-]{2,40}$/.test(id)) {
    throw new Error("Profile id must be a lowercase identifier.");
  }
  if (typeof jurisdiction !== "string" || !jurisdiction.trim()) {
    throw new Error("Profile jurisdiction is required.");
  }
  if (typeof source !== "string" || !/^https:\/\//.test(source)) {
    throw new Error("A verifiable HTTPS source is required for a regional profile.");
  }
  if (!units || typeof units !== "object" || Array.isArray(units) || Object.keys(units).length === 0) {
    throw new Error("At least one regional unit definition is required.");
  }
  const normalized = {};
  for (const [key, definition] of Object.entries(units)) {
    if (!/^[a-z][a-z0-9_]{1,24}$/.test(key) || !definition ||
        typeof definition.label !== "string" || !definition.label.trim() ||
        !Number.isFinite(definition.squareMetres) || definition.squareMetres <= 0) {
      throw new Error("Each regional unit needs a key, label and positive square-metre factor.");
    }
    normalized[key] = Object.freeze({
      label: definition.label.trim(),
      squareMetres: definition.squareMetres
    });
  }
  return Object.freeze({
    id,
    jurisdiction: jurisdiction.trim(),
    source,
    units: Object.freeze(normalized)
  });
}

export function convertAreaWithProfile(value, fromUnit, toUnit, profile) {
  if (!profile || !profile.units) throw new Error("A regional unit profile is required.");
  const from = profile.units[fromUnit];
  const to = profile.units[toUnit];
  if (!from || !to) throw new Error("Unsupported regional area unit for this jurisdiction.");
  const amount = positiveFinite(value, "Area");
  return multiplyDividePositive(amount, from.squareMetres, to.squareMetres, "Area conversion");
}

/**
 * Source-backed profiles are deliberately locality-scoped. The Assam profile
 * follows the latest corroborated 14,400 ft² Bigha convention in the Assam
 * Government AIRBMP Resettlement Policy Framework (2022), cross-checked against
 * the 2025 Glossary of Revenue Terms for Assam:
 * 1 Lessa = 144 ft²; 1 Katha = 20 Lessa = 2,880 ft²;
 * 1 Assam Bigha = 5 Katha = 100 Lessa = 14,400 ft².
 *
 * A 2009 Assam metadata standard reports a conflicting 2,880 ft² Bigha.
 * This profile intentionally selects the newer corroborated convention;
 * users must still verify the B-K-L basis against their specific land record.
 * The exact international square-foot factor is 0.09290304 m².
 */
export const REGIONAL_AREA_UNIT_PROFILES = Object.freeze({
  "bangladesh-decimal": createRegionalAreaUnitProfile({
    id: "bangladesh-decimal",
    jurisdiction: "Bangladesh (published conventional units)",
    source: "https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717",
    units: {
      ...AREA_UNITS,
      decimal: { label: "Decimal (Bangladesh)", squareMetres: 435.6 * AREA_UNITS.sqft.squareMetres },
      shotok: { label: "Shotok (Bangladesh)", squareMetres: 435.6 * AREA_UNITS.sqft.squareMetres },
      katha: { label: "Katha (Bangladesh)", squareMetres: 720 * AREA_UNITS.sqft.squareMetres },
      chotak: { label: "Chotak (Bangladesh)", squareMetres: 45 * AREA_UNITS.sqft.squareMetres },
      bigha: { label: "Bigha (Bangladesh)", squareMetres: 14400 * AREA_UNITS.sqft.squareMetres }
    }
  }),
  "assam-india": createRegionalAreaUnitProfile({
    id: "assam-india",
    jurisdiction: "Assam, India",
    source: "https://igr.assam.gov.in/sites/default/files/swf_utility_folder/departments/asdma_revenue_uneecopscloud_com_oid_70/menu/document/airbmp_rpf_0.pdf",
    units: {
      ...AREA_UNITS,
      lessa: { label: "Lessa (Assam)", squareMetres: 144 * AREA_UNITS.sqft.squareMetres },
      katha: { label: "Katha (Assam)", squareMetres: 2880 * AREA_UNITS.sqft.squareMetres },
      bigha: { label: "Bigha (Assam)", squareMetres: 14400 * AREA_UNITS.sqft.squareMetres }
    }
  })
});

/** Perimeter of a polygon from its ordered side lengths. */
export function polygonPerimeter(sideLengths) {
  if (!Array.isArray(sideLengths) || sideLengths.length < 3) {
    throw new Error("A polygon needs at least three side lengths.");
  }
  const sides = sideLengths.map((side, index) => positiveFinite(side, `Side ${index + 1}`));
  // Neumaier compensated summation retains small positive sides that would
  // otherwise disappear when added after a much larger side.
  let sum = 0;
  let compensation = 0;
  for (const side of sides) {
    const next = sum + side;
    compensation += Math.abs(sum) >= Math.abs(side)
      ? (sum - next) + side
      : (side - next) + sum;
    sum = next;
  }
  return positiveFiniteResult(sum + compensation, "Polygon perimeter");
}

/**
 * Polygon area using the shoelace formula.
 * Vertices must be supplied in boundary order using one consistent linear unit.
 * Self-intersecting polygons are not supported.
 */
export function polygonArea(vertices) {
  if (!Array.isArray(vertices) || vertices.length < 3) {
    throw new Error("A polygon needs at least three vertices.");
  }
  const points = vertices.map((point, index) => {
    const x = point ? numericInput(point.x) : null;
    const y = point ? numericInput(point.y) : null;
    if (x === null || y === null) {
      throw new Error(`Vertex ${index + 1} must have finite x and y coordinates.`);
    }
    return { x, y };
  });
  for (let i = 0; i < points.length; i += 1) {
    const current = points[i];
    const next = points[(i + 1) % points.length];
    if (current.x === next.x && current.y === next.y) {
      throw new Error("Consecutive polygon vertices must be distinct.");
    }
  }
  // Exact orientation sign for IEEE-754 inputs. Ordinary determinant arithmetic
  // can overflow or round a tiny non-zero turn to zero at extreme coordinate scales.
  const floatParts = value => {
    const view = new DataView(new ArrayBuffer(8));
    view.setFloat64(0, value, false);
    const bits = view.getBigUint64(0, false);
    const negative = (bits >> 63n) !== 0n;
    const exponentBits = Number((bits >> 52n) & 0x7ffn);
    const fraction = bits & ((1n << 52n) - 1n);
    if (exponentBits === 0 && fraction === 0n) return { mantissa: 0n, exponent: 0 };
    const mantissa = exponentBits === 0 ? fraction : (1n << 52n) | fraction;
    return {
      mantissa: negative ? -mantissa : mantissa,
      exponent: exponentBits === 0 ? -1074 : exponentBits - 1023 - 52
    };
  };
  const exactOrientation = (a, b, point) => {
    const values = [a.x, a.y, b.x, b.y, point.x, point.y].map(floatParts);
    const minExponent = Math.min(...values.filter(part => part.mantissa !== 0n).map(part => part.exponent));
    const scaled = values.map(part => part.mantissa === 0n ? 0n :
      part.mantissa << BigInt(part.exponent - minExponent));
    const [ax, ay, bx, by, px, py] = scaled;
    const determinant = (bx - ax) * (py - ay) - (by - ay) * (px - ax);
    return determinant > 0n ? 1 : determinant < 0n ? -1 : 0;
  };
  const cross = exactOrientation;
  const onSegment = (a, b, p) =>
    Math.min(a.x, b.x) <= p.x && p.x <= Math.max(a.x, b.x) &&
    Math.min(a.y, b.y) <= p.y && p.y <= Math.max(a.y, b.y);
  const intersects = (a, b, c, d) => {
    const abC = cross(a, b, c), abD = cross(a, b, d);
    const cdA = cross(c, d, a), cdB = cross(c, d, b);
    if (((abC > 0 && abD < 0) || (abC < 0 && abD > 0)) &&
        ((cdA > 0 && cdB < 0) || (cdA < 0 && cdB > 0))) return true;
    return (abC === 0 && onSegment(a, b, c)) || (abD === 0 && onSegment(a, b, d)) ||
      (cdA === 0 && onSegment(c, d, a)) || (cdB === 0 && onSegment(c, d, b));
  };
  // Adjacent edges may share their common vertex, but must not retrace
  // part of one another. The non-adjacent intersection loop below skips
  // adjacent pairs, so explicitly reject collinear backtracking here.
  for (let i = 0; i < points.length; i += 1) {
    const previous = points[(i - 1 + points.length) % points.length];
    const current = points[i];
    const next = points[(i + 1) % points.length];
    if (cross(previous, current, next) === 0 &&
        (onSegment(previous, current, next) || onSegment(current, next, previous))) {
      throw new Error("Self-intersecting polygons are not supported.");
    }
  }
  for (let i = 0; i < points.length; i += 1) {
    const nextI = (i + 1) % points.length;
    for (let j = i + 1; j < points.length; j += 1) {
      const nextJ = (j + 1) % points.length;
      if (i === j || nextI === j || nextJ === i) continue;
      if (intersects(points[i], points[nextI], points[j], points[nextJ])) {
        throw new Error("Self-intersecting polygons are not supported.");
      }
    }
  }
  // Translate the polygon to its first vertex before applying shoelace.
  // Area is translation-invariant; this avoids subtracting huge nearly equal
  // products when a small plot is represented with large map/grid coordinates.
  const origin = points[0];
  const localPoints = points.map(point => ({
    x: point.x - origin.x,
    y: point.y - origin.y
  }));
  if (localPoints.some(point => !Number.isFinite(point.x) || !Number.isFinite(point.y))) {
    throw new Error("Polygon coordinates exceed the supported numeric range.");
  }
  // Preserve the original shoelace result for ordinary coordinate ranges;
  // this avoids adding normalization rounding to common exact integer plots.
  let twiceArea = 0;
  let directIsFinite = true;
  for (let i = 0; i < localPoints.length; i += 1) {
    const current = localPoints[i];
    const next = localPoints[(i + 1) % localPoints.length];
    const term = current.x * next.y - next.x * current.y;
    twiceArea += term;
    if (!Number.isFinite(term) || !Number.isFinite(twiceArea)) directIsFinite = false;
  }
  if (directIsFinite && twiceArea !== 0) {
    return positiveFiniteResult(Math.abs(twiceArea) / 2, "Polygon area");
  }

  const scale = Math.max(...localPoints.flatMap(point => [Math.abs(point.x), Math.abs(point.y)]));
  if (!Number.isFinite(scale) || scale === 0) {
    throw new Error("Polygon coordinates exceed the supported numeric range.");
  }
  // Normalize before products and accumulation. This avoids overflowing the
  // shoelace double-area when the final area itself is still representable.
  let normalizedTwiceArea = 0;
  let compensation = 0;
  for (let i = 0; i < localPoints.length; i += 1) {
    const current = localPoints[i];
    const next = localPoints[(i + 1) % localPoints.length];
    const term = (current.x / scale) * (next.y / scale) -
      (next.x / scale) * (current.y / scale);
    const adjusted = term - compensation;
    const sum = normalizedTwiceArea + adjusted;
    compensation = (sum - normalizedTwiceArea) - adjusted;
    normalizedTwiceArea = sum;
  }
  const normalizedArea = Math.abs(normalizedTwiceArea) / 2;
  const rootArea = scale * Math.sqrt(normalizedArea);
  const area = rootArea * rootArea;
  return positiveFiniteResult(area, "Polygon area");
}

/** Calculate the perimeter of a rectangle from two perpendicular side lengths. */
export function rectangularPerimeter(length, width) {
  const l = positiveFinite(length, "Length");
  const w = positiveFinite(width, "Width");
  return positiveFiniteResult(2 * (l + w), "Rectangle perimeter");
}

/**
 * Compare two plot offers using total price divided by measured area.
 * Prices are expressed in the same currency and areas in square metres.
 */
export function plotPriceComparison(areaA, priceA, areaB, priceB) {
  const aArea = positiveFinite(areaA, "Plot A area");
  const aPrice = positiveFinite(priceA, "Plot A price");
  const bArea = positiveFinite(areaB, "Plot B area");
  const bPrice = positiveFinite(priceB, "Plot B price");
  const rateA = positiveFiniteResult(aPrice / aArea, "Plot A unit price");
  const rateB = positiveFiniteResult(bPrice / bArea, "Plot B unit price");
  const difference = Math.abs(rateA - rateB);
  const averageUnitPrice = (rateA + rateB) / 2;
  const percentageDifference = (difference / averageUnitPrice) * 100;
  return Object.freeze({
    pricePerSquareMetreA: rateA,
    pricePerSquareMetreB: rateB,
    differencePerSquareMetre: difference,
    percentageDifference,
    lowerCostPlot: rateA < rateB ? "A" : rateB < rateA ? "B" : "equal"
  });
}

/** Convert a map measurement in centimetres to ground distance in metres. */
export function mapScaleGroundDistance(mapLengthCm, scaleDenominator) {
  const mapLength = positiveFinite(mapLengthCm, "Map length");
  const denominator = positiveFinite(scaleDenominator, "Scale denominator");
  if (!Number.isSafeInteger(denominator)) {
    throw new Error("Scale denominator must be a safe whole number.");
  }
  return multiplyDividePositive(mapLength, denominator, 100, "Map scale distance");
}


/** Area of a circle from its radius, in the same linear unit squared. */
export function circleArea(radius) {
  const r = positiveFinite(radius, "Radius");
  return positiveFiniteResult((r * Math.PI) * r, "Circle area");
}

/**
 * Area of a trapezoid from its two parallel sides and perpendicular height.
 * All three measurements must use the same linear unit.
 */
export function trapezoidArea(parallelSideA, parallelSideB, height) {
  const a = positiveFinite(parallelSideA, "Parallel side A");
  const b = positiveFinite(parallelSideB, "Parallel side B");
  const h = positiveFinite(height, "Height");
  const area = (a / 2 + b / 2) * h;
  return positiveFiniteResult(area, "Trapezoid area");
}

/**
 * Sum 2–5 separately measured plot areas. Inputs must all be square metres.
 * Compensated summation retains small plots beside much larger plots.
 */
export function aggregatePlotAreas(plotAreas) {
  if (!Array.isArray(plotAreas) || plotAreas.length < 2 || plotAreas.length > 5) {
    throw new Error("Enter between two and five plot areas.");
  }
  const areas = plotAreas.map((area, index) => positiveFinite(area, `Plot area ${index + 1}`));
  let sum = 0;
  let compensation = 0;
  for (const area of areas) {
    const next = sum + area;
    compensation += Math.abs(sum) >= Math.abs(area)
      ? (sum - next) + area
      : (area - next) + sum;
    sum = next;
  }
  return positiveFiniteResult(sum + compensation, "Combined plot area");
}


/**
 * Split a simple polygon into two pieces using an infinite cut line.
 * The line must cross the polygon boundary at exactly two non-vertex points.
 * This deliberately rejects tangencies, vertex hits, edge overlap and multi-crossing
 * cuts rather than returning ambiguous/disconnected pieces.
 */
export function splitPolygonByLine(vertices, lineStart, lineEnd) {
  const originalArea = polygonArea(vertices);
  const finiteCoordinate = value =>
    (typeof value === "number" || (typeof value === "string" && value.trim() !== "")) &&
    Number.isFinite(Number(value));
  const finitePoint = point => point && finiteCoordinate(point.x) && finiteCoordinate(point.y);
  if (!finitePoint(lineStart) || !finitePoint(lineEnd)) {
    throw new Error("Cut line needs two finite coordinate points.");
  }
  const start = { x: Number(lineStart.x), y: Number(lineStart.y) };
  const end = { x: Number(lineEnd.x), y: Number(lineEnd.y) };
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  if (!Number.isFinite(dx) || !Number.isFinite(dy) || (dx === 0 && dy === 0)) {
    throw new Error("Cut line points must be distinct and within the supported numeric range.");
  }

  const points = vertices.map(point => ({ x: Number(point.x), y: Number(point.y) }));
  const signed = points.map(point => dx * (point.y - start.y) - dy * (point.x - start.x));
  if (signed.some(value => !Number.isFinite(value))) {
    throw new Error("Cut line coordinates exceed the supported numeric range.");
  }
  const tolerance = Number.EPSILON * 64 * Math.max(1, ...signed.map(value => Math.abs(value)));
  if (signed.some(value => Math.abs(value) <= tolerance)) {
    throw new Error("Cut line must not pass through a polygon vertex or overlap an edge.");
  }

  const crossings = [];
  for (let i = 0; i < points.length; i += 1) {
    const next = (i + 1) % points.length;
    const firstSide = signed[i];
    const secondSide = signed[next];
    if ((firstSide < 0 && secondSide > 0) || (firstSide > 0 && secondSide < 0)) {
      const fraction = firstSide / (firstSide - secondSide);
      const point = {
        x: points[i].x + fraction * (points[next].x - points[i].x),
        y: points[i].y + fraction * (points[next].y - points[i].y)
      };
      if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) {
        throw new Error("Cut intersection exceeds the supported numeric range.");
      }
      crossings.push({ edgeIndex: i, point });
    }
  }
  if (crossings.length !== 2) {
    throw new Error("Cut line must cross the plot boundary at exactly two points.");
  }

  const [first, second] = crossings;
  const walkBoundary = (from, to) => {
    const ring = [from.point];
    let index = (from.edgeIndex + 1) % points.length;
    while (index !== (to.edgeIndex + 1) % points.length) {
      ring.push(points[index]);
      index = (index + 1) % points.length;
    }
    ring.push(to.point);
    return ring;
  };

  const firstPart = walkBoundary(first, second);
  const secondPart = walkBoundary(second, first);
  let firstArea;
  let secondArea;
  try {
    firstArea = polygonArea(firstPart);
    secondArea = polygonArea(secondPart);
  } catch {
    throw new Error("The cut does not create two valid, non-zero-area plots.");
  }
  const areaDifference = Math.abs((firstArea + secondArea) - originalArea);
  if (areaDifference > Math.max(1, originalArea) * 1e-9) {
    throw new Error("The split could not preserve the original plot area.");
  }
  return Object.freeze({
    originalArea,
    parts: Object.freeze([
      Object.freeze({ vertices: Object.freeze(firstPart), area: firstArea }),
      Object.freeze({ vertices: Object.freeze(secondPart), area: secondArea })
    ]),
    cutIntersections: Object.freeze(crossings.map(crossing => Object.freeze(crossing.point)))
  });
}

import test from "node:test";
import assert from "node:assert/strict";
import { polygonArea, polygonPerimeter, heronArea, quadrilateralAreaFromDiagonal, rectangleArea, triangleAreaFromBaseHeight, ownershipArea, convertArea } from "../src/calculations.js";

// Independent exact-integer oracle: unlike the production implementation,
// this test computes the shoelace sum with BigInt before converting the final
// area to Number. Test coordinates are intentionally small safe integers.
function exactIntegerPolygonArea(vertices) {
  let twiceArea = 0n;
  for (let i = 0; i < vertices.length; i += 1) {
    const current = vertices[i];
    const next = vertices[(i + 1) % vertices.length];
    twiceArea += BigInt(current.x) * BigInt(next.y) -
      BigInt(next.x) * BigInt(current.y);
  }
  return Number(twiceArea < 0n ? -twiceArea : twiceArea) / 2;
}

function translate(vertices, dx, dy) {
  return vertices.map(({ x, y }) => ({ x: x + dx, y: y + dy }));
}

function scale(vertices, factor) {
  return vertices.map(({ x, y }) => ({ x: x * factor, y: y * factor }));
}

function rotateStart(vertices, offset) {
  return [...vertices.slice(offset), ...vertices.slice(0, offset)];
}

const integerPolygons = [
  // Rectangle.
  [{x:0,y:0},{x:8,y:0},{x:8,y:5},{x:0,y:5}],
  // Concave L-shaped boundary.
  [{x:0,y:0},{x:6,y:0},{x:6,y:2},{x:2,y:2},{x:2,y:6},{x:0,y:6}],
  // Irregular simple concave boundary with negative coordinates.
  [{x:-4,y:-3},{x:3,y:-3},{x:4,y:1},{x:1,y:2},{x:0,y:6},{x:-3,y:3}],
  // Triangle.
  [{x:-2,y:1},{x:5,y:2},{x:1,y:7}]
];

test("polygon area matches an independent BigInt oracle and geometric invariants", () => {
  for (const [polygonIndex, vertices] of integerPolygons.entries()) {
    const expected = exactIntegerPolygonArea(vertices);
    assert.ok(expected > 0, "Fixture " + polygonIndex + " must have positive area");
    assert.equal(polygonArea(vertices), expected,
      "BigInt oracle mismatch for fixture " + polygonIndex);

    assert.equal(polygonArea([...vertices].reverse()), expected,
      "Reversing winding must preserve area for fixture " + polygonIndex);

    for (let offset = 0; offset < vertices.length; offset += 1) {
      assert.equal(polygonArea(rotateStart(vertices, offset)), expected,
        "Changing the first vertex must preserve area for fixture " + polygonIndex);
    }

    assert.equal(polygonArea(translate(vertices, 1_000_000, -2_000_000)), expected,
      "Translation must preserve area for fixture " + polygonIndex);

    const factor = 7;
    assert.equal(polygonArea(scale(vertices, factor)), expected * factor * factor,
      "Uniform scaling must multiply area by factor squared for fixture " + polygonIndex);
  }
});

test("Heron and diagonal-split quadrilateral areas are invariant under side permutation where geometry is unchanged", () => {
  assert.equal(heronArea(3, 4, 5), 6);
  assert.equal(heronArea(5, 3, 4), 6);
  assert.equal(heronArea(4, 5, 3), 6);

  const rectangleArea = quadrilateralAreaFromDiagonal(4, 3, 4, 3, 5);
  assert.equal(rectangleArea, 12);
  // Cyclically relabeling this rectangle preserves the two 3-4-5 triangles.
  assert.equal(quadrilateralAreaFromDiagonal(3, 4, 3, 4, 5), rectangleArea);
});

test("polygon perimeter sums three-or-more positive side lengths and rejects overflow", () => {
  assert.equal(polygonPerimeter([3, 4, 5, 6]), 18);
  assert.throws(() => polygonPerimeter([1e308, 1e308, 1]), /outside the supported numeric range/);
  assert.throws(() => polygonPerimeter("3,4,5"), /at least three side lengths/);
});


function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

test("deterministic property sweep: rectangles agree across rectangle, polygon, perimeter and quadrilateral engines", () => {
  const random = seededRandom(0x1a2b3c4d);
  for (let index = 0; index < 250; index += 1) {
    const width = 1 + Math.floor(random() * 10000);
    const height = 1 + Math.floor(random() * 10000);
    const x = Math.floor(random() * 200000) - 100000;
    const y = Math.floor(random() * 200000) - 100000;
    const diagonal = Math.hypot(width, height);
    const vertices = [{x,y},{x:x+width,y},{x:x+width,y:y+height},{x,y:y+height}];
    const expectedArea = width * height;
    const expectedPerimeter = 2 * (width + height);
    assert.equal(polygonArea(vertices), expectedArea, "rectangle area case " + index);
    assert.equal(polygonArea([...vertices].reverse()), expectedArea, "reverse winding case " + index);
    assert.equal(polygonArea([...vertices.slice(1), vertices[0]]), expectedArea, "cyclic rotation case " + index);
    assert.equal(polygonPerimeter([width,height,width,height]), expectedPerimeter, "perimeter case " + index);
    const splitArea = quadrilateralAreaFromDiagonal(width,height,width,height,diagonal);
    assert.ok(Math.abs(splitArea - expectedArea) <= Math.max(1, expectedArea) * 2e-12,
      "quadrilateral split case " + index);
  }
});

test("deterministic property sweep: Heron and quadrilateral areas scale by the square of the length factor", () => {
  const random = seededRandom(0x5eed1234);
  for (let index = 0; index < 150; index += 1) {
    const a = 3 + Math.floor(random() * 500);
    const b = 3 + Math.floor(random() * 500);
    const c = 3 + Math.floor(random() * 500);
    const largest = Math.max(a,b,c);
    const smallest = Math.min(a,b,c);
    const middle = a + b + c - largest - smallest;
    if (smallest <= largest - middle) continue;
    const factor = [0.125, 0.5, 2, 8, 16][index % 5];
    const base = heronArea(a,b,c);
    const scaled = heronArea(a*factor,b*factor,c*factor);
    assert.ok(Math.abs(scaled / (base * factor * factor) - 1) < 2e-12,
      "Heron scale invariance case " + index);
    const diagonal = Math.hypot(a,b);
    const quad = quadrilateralAreaFromDiagonal(a,b,a,b,diagonal);
    const scaledQuad = quadrilateralAreaFromDiagonal(a*factor,b*factor,a*factor,b*factor,diagonal*factor);
    assert.ok(Math.abs(scaledQuad / (quad * factor * factor) - 1) < 2e-12,
      "Quadrilateral scale invariance case " + index);
  }
});

test("near-degenerate triangle boundary stays consistent across scale factors", () => {
  for (const factor of [1e-100, 1e-20, 1, 1e20, 1e100]) {
    const valid = heronArea(1e8*factor, 1e8*factor, 1*factor);
    assert.ok(Number.isFinite(valid) && valid > 0, "valid skinny triangle factor " + factor);
    assert.throws(() => heronArea(1e8*factor, (1e8-2)*factor, 1*factor),
      /cannot form a triangle/, "invalid triangle factor " + factor);
  }
});

test("cross-calculator mathematical identities agree within floating-point tolerance", () => {
  const rect = rectangleArea(4,3);
  assert.equal(rect, 12);
  assert.equal(polygonArea([{x:0,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}]), rect);
  assert.equal(quadrilateralAreaFromDiagonal(4,3,4,3,5), rect);
  assert.equal(triangleAreaFromBaseHeight(3,4), heronArea(3,4,5));
  assert.equal(heronArea(3,4,5), 6);
  assert.equal(ownershipArea(rect, 1, 1).area, convertArea(rect, "sqm", "sqm"));
  assert.equal(quadrilateralAreaFromDiagonal(3,4,3,4,5), 12);
  assert.equal(polygonPerimeter([4,3,4,3]), 14);
  assert.equal(polygonPerimeter([5,5,5,5]), 20);
});


function convexHull(points) {
  const sorted = [...new Map(points.map(point => [point.x + "," + point.y, point])).values()]
    .sort((left, right) => left.x - right.x || left.y - right.y);
  const turn = (a, b, p) =>
    (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
  const lower = [];
  for (const point of sorted) {
    while (lower.length >= 2 && turn(lower.at(-2), lower.at(-1), point) <= 0) lower.pop();
    lower.push(point);
  }
  const upper = [];
  for (const point of [...sorted].reverse()) {
    while (upper.length >= 2 && turn(upper.at(-2), upper.at(-1), point) <= 0) upper.pop();
    upper.push(point);
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}

function distance(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function assertClose(actual, expected, label, tolerance = 5e-11) {
  const scale = Math.max(1, Math.abs(expected));
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= scale * tolerance,
    label + ": expected " + expected + ", got " + actual);
}

test("seeded convex polygon oracle sweep: area, winding, rotation, translation, scale and perimeter", () => {
  const random = seededRandom(0x71c0ffee);
  let accepted = 0;
  for (let attempt = 0; attempt < 400 && accepted < 300; attempt += 1) {
    const points = Array.from({ length: 36 }, () => ({
      x: Math.floor(random() * 40001) - 20000,
      y: Math.floor(random() * 40001) - 20000
    }));
    const hull = convexHull(points);
    if (hull.length < 3) continue;
    const expected = exactIntegerPolygonArea(hull);
    assertClose(polygonArea(hull), expected, "convex polygon area " + accepted, 1e-12);
    assertClose(polygonArea([...hull].reverse()), expected, "reverse winding " + accepted, 1e-12);
    const offset = Math.floor(random() * hull.length);
    assertClose(polygonArea(rotateStart(hull, offset)), expected, "rotated start " + accepted, 1e-12);
    assertClose(polygonArea(translate(hull, 1e8, -1e8)), expected, "translated polygon " + accepted, 1e-12);
    assertClose(polygonArea(scale(hull, 3)), expected * 9, "scaled polygon " + accepted, 1e-12);
    const sides = hull.map((point, index) => distance(point, hull[(index + 1) % hull.length]));
    const expectedPerimeter = sides.reduce((sum, side) => sum + side, 0);
    assertClose(polygonPerimeter(sides), expectedPerimeter, "perimeter " + accepted, 1e-14);
    accepted += 1;
  }
  assert.equal(accepted, 300, "the deterministic generator must produce 300 non-degenerate hulls");
});

test("seeded convex quadrilateral sweep: diagonal Heron split agrees with independent shoelace oracle", () => {
  const random = seededRandom(0x4a11ce55);
  let accepted = 0;
  for (let attempt = 0; attempt < 500 && accepted < 250; attempt += 1) {
    const points = Array.from({ length: 28 }, () => ({
      x: Math.floor(random() * 20001) - 10000,
      y: Math.floor(random() * 20001) - 10000
    }));
    const hull = convexHull(points);
    if (hull.length < 4) continue;
    const quad = [
      hull[0],
      hull[Math.floor(hull.length / 3)],
      hull[Math.floor((2 * hull.length) / 3)],
      hull[hull.length - 1]
    ];
    const [a, b, c, d] = quad;
    const expected = exactIntegerPolygonArea(quad);
    const sides = [
      distance(a, b), distance(b, c), distance(c, d), distance(d, a)
    ];
    const diagonal = distance(a, c);
    const calculated = quadrilateralAreaFromDiagonal(...sides, diagonal);
    assertClose(calculated, expected, "quadrilateral Heron/shoelace " + accepted, 2e-10);
    assertClose(
      quadrilateralAreaFromDiagonal(...sides.map(side => side * 0.25), diagonal * 0.25),
      expected * 0.25 * 0.25,
      "quadrilateral down-scale " + accepted,
      2e-10
    );
    assertClose(
      quadrilateralAreaFromDiagonal(...sides.map(side => side * 8), diagonal * 8),
      expected * 64,
      "quadrilateral up-scale " + accepted,
      2e-10
    );
    accepted += 1;
  }
  assert.equal(accepted, 250, "the deterministic generator must produce 250 convex quadrilaterals");
});

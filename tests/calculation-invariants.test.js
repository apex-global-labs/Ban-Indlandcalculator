import test from "node:test";
import assert from "node:assert/strict";
import { polygonArea, polygonPerimeter, heronArea, quadrilateralAreaFromDiagonal } from "../src/calculations.js";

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

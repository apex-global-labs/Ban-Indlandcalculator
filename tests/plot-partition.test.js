import test from "node:test";
import assert from "node:assert/strict";
import { splitPolygonByLine } from "../src/calculations.js";

const square = [
  { x: 0, y: 0 }, { x: 8, y: 0 },
  { x: 8, y: 6 }, { x: 0, y: 6 }
];

test("splits a rectangular plot into two equal areas and preserves total area", () => {
  const result = splitPolygonByLine(square, { x: 4, y: -2 }, { x: 4, y: 8 });
  assert.equal(result.originalArea, 48);
  assert.deepEqual(result.parts.map(part => part.area), [24, 24]);
  assert.equal(result.parts[0].area + result.parts[1].area, result.originalArea);
  assert.deepEqual(result.cutIntersections, [{ x: 4, y: 0 }, { x: 4, y: 6 }]);
});

test("supports an oblique cut and unequal resulting areas", () => {
  const result = splitPolygonByLine(square, { x: -2, y: 0 }, { x: 10, y: 2 });
  assert.ok(result.parts.every(part => part.area > 0));
  assert.ok(Math.abs(result.parts[0].area + result.parts[1].area - 48) < 1e-9);
  assert.notEqual(result.parts[0].area, result.parts[1].area);
});

test("supports a simple concave plot when the cut creates exactly two connected pieces", () => {
  const concave = [
    { x: 0, y: 0 }, { x: 6, y: 0 }, { x: 6, y: 2 },
    { x: 3, y: 2 }, { x: 3, y: 6 }, { x: 0, y: 6 }
  ];
  const result = splitPolygonByLine(concave, { x: 2, y: -1 }, { x: 2, y: 7 });
  assert.equal(result.parts.length, 2);
  assert.ok(Math.abs(result.parts[0].area + result.parts[1].area - result.originalArea) < 1e-9);
});

test("rejects cuts that miss, touch a vertex, overlap an edge or cross more than twice", () => {
  assert.throws(() => splitPolygonByLine(square, { x: 10, y: -1 }, { x: 10, y: 7 }), /exactly two points/);
  assert.throws(() => splitPolygonByLine(square, { x: 0, y: -1 }, { x: 0, y: 7 }), /vertex or overlap/);
  assert.throws(() => splitPolygonByLine(square, { x: -1, y: 0 }, { x: 9, y: 0 }), /vertex or overlap/);
  const concaveMultiCross = [
    { x: 0, y: 0 }, { x: 8, y: 0 }, { x: 8, y: 8 },
    { x: 6, y: 8 }, { x: 6, y: 2 }, { x: 2, y: 2 },
    { x: 2, y: 8 }, { x: 0, y: 8 }
  ];
  assert.throws(() => splitPolygonByLine(concaveMultiCross, { x: -1, y: 4 }, { x: 9, y: 4 }), /exactly two points/);
});

test("rejects malformed polygons and degenerate cut lines", () => {
  assert.throws(() => splitPolygonByLine([{ x: 0, y: 0 }, { x: 1, y: 1 }], { x: 0, y: 0 }, { x: 1, y: 1 }), /at least three/);
  assert.throws(() => splitPolygonByLine(square, { x: 2, y: 2 }, { x: 2, y: 2 }), /distinct/);
  assert.throws(() => splitPolygonByLine(square, { x: NaN, y: 0 }, { x: 1, y: 1 }), /finite/);
});

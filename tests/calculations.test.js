import test from "node:test";
import assert from "node:assert/strict";
import {
  convertArea, rectangleArea, rectangularPerimeter, plotPriceComparison, mapScaleGroundDistance, triangleAreaFromBaseHeight,
  heronArea, quadrilateralAreaFromDiagonal, ownershipArea, formatNumber,
  createRegionalAreaUnitProfile, convertAreaWithProfile, REGIONAL_AREA_UNIT_PROFILES, polygonPerimeter, polygonArea,
  circleArea, trapezoidArea, aggregatePlotAreas
} from "../src/calculations.js";

test("area conversion uses defined square-metre factors",()=>{
  assert.equal(convertArea(1,"acre","sqm"),4046.8564224);
  assert.equal(convertArea(1,"hectare","sqm"),10000);
  assert.equal(convertArea(1,"sqm","sqft"),1/0.09290304);
});
test("rejects unsupported area units and non-positive values",()=>{
  assert.throws(()=>convertArea(1,"katha","sqm"),/Unsupported/);
  assert.throws(()=>convertArea(0,"sqm","sqft"),/greater than zero/);
  assert.throws(()=>convertArea(-2,"sqm","sqft"),/greater than zero/);
});
test("rectangle area is length multiplied by width",()=>{
  assert.equal(rectangleArea(20,10),200);
  assert.throws(()=>rectangleArea(0,10),/greater than zero/);
});
test("triangle area uses perpendicular base and height",()=>{
  assert.equal(triangleAreaFromBaseHeight(10,6),30);
});
test("Heron formula calculates a 3-4-5 triangle",()=>{
  assert.equal(heronArea(3,4,5),6);
  assert.throws(()=>heronArea(1,2,3),/cannot form a triangle/);
});
test("quadrilateral area sums the two diagonal triangles",()=>{
  // A 4m x 3m rectangle split by a 5m diagonal: two 6m² triangles.
  assert.equal(quadrilateralAreaFromDiagonal(4,3,4,3,5),12);
  assert.throws(()=>quadrilateralAreaFromDiagonal(1,2,1,2,5),/cannot form a triangle/);
});
test("ownership share is calculated from a valid fraction",()=>{
  assert.deepEqual(ownershipArea(120,1,4),{area:30,percentage:25});
  assert.throws(()=>ownershipArea(120,5,4),/cannot exceed/);
  assert.throws(()=>ownershipArea(120,1.5,4),/whole number/);
});

test("area conversion round-trips between supported units",()=>{
  const acres=2.5;
  const squareMetres=convertArea(acres,"acre","sqm");
  const roundTrip=convertArea(squareMetres,"sqm","acre");
  assert.ok(Math.abs(roundTrip-acres)<1e-12);
  assert.ok(Math.abs(convertArea(acres,"acre","hectare")-1.0117141056)<1e-10);
});
test("all dimension functions reject non-finite values",()=>{
  assert.throws(()=>rectangleArea(Infinity,2),/greater than zero/);
  assert.throws(()=>triangleAreaFromBaseHeight(NaN,2),/greater than zero/);
  assert.throws(()=>heronArea(3,4,-5),/greater than zero/);
});
test("triangle area rejects zero and negative dimensions",()=>{
  assert.throws(()=>triangleAreaFromBaseHeight(0,5),/greater than zero/);
  assert.throws(()=>triangleAreaFromBaseHeight(5,-1),/greater than zero/);
});
test("quadrilateral calculation rejects invalid or degenerate diagonal triangles",()=>{
  assert.throws(()=>quadrilateralAreaFromDiagonal(4,3,4,3,0),/greater than zero/);
  assert.throws(()=>quadrilateralAreaFromDiagonal(2,2,2,2,10),/cannot form a triangle/);
});
test("ownership share accepts full ownership and rejects zero denominator",()=>{
  assert.deepEqual(ownershipArea(75,1,1),{area:75,percentage:100});
  assert.throws(()=>ownershipArea(75,1,0),/greater than zero/);
});
test("number formatting preserves small non-zero values and controls rounding",()=>{
  assert.equal(formatNumber(0.000001),"0.000001");
  assert.equal(formatNumber(1e-12),"0.000000000001");
  assert.equal(formatNumber(1234.56789,2),"1,234.57");
  assert.equal(formatNumber(1.23456789012345),"1.23456789012");
  assert.equal(formatNumber(43560.00000000001),"43,560");
  assert.equal(formatNumber(1234567.89,2,"en-IN"),"12,34,567.89");
  assert.equal(formatNumber(1234567.89,2,"bn-BD"),"১২,৩৪,৫৬৭.৮৯");
  assert.equal(formatNumber(0.000001,12,"bn-BD"),"০.০০০০০১");
});

test("number formatting rejects non-finite results",()=>{
  assert.equal(typeof formatNumber(1234.5),"string");
  assert.throws(()=>formatNumber(Infinity),/not finite/);
});


test("quadrilateral area scales with the square of linear dimensions",()=>{
  const base=quadrilateralAreaFromDiagonal(4,3,4,3,5);
  const doubled=quadrilateralAreaFromDiagonal(8,6,8,6,10);
  assert.equal(base,12);
  assert.equal(doubled,base*4);
});
test("quadrilateral rejects a diagonal that cannot fit either triangle",()=>{
  assert.throws(()=>quadrilateralAreaFromDiagonal(2,3,4,5,10),/cannot form a triangle/);
  assert.throws(()=>quadrilateralAreaFromDiagonal(2,3,4,5,1),/cannot form a triangle/);
});
test("Heron formula remains positive for a valid near-degenerate triangle",()=>{
  const area=heronArea(2,2,3.999);
  assert.ok(area>0);
  assert.ok(Number.isFinite(area));
});


test("Heron validation identifies the specific side that violates triangle inequality",()=>{
  assert.throws(()=>heronArea(2,3,6,["Side A","Side B","Diagonal"]),/Diagonal cannot form a triangle/);
  assert.throws(()=>heronArea(10,2,3,["Side A","Side B","Diagonal"]),/Side A cannot form a triangle/);
  assert.throws(()=>heronArea(2,10,3,["Side A","Side B","Diagonal"]),/Side B cannot form a triangle/);
});


test("Heron formula rejects every exact degenerate triangle boundary",()=>{
  assert.throws(()=>heronArea(2,3,5),/Side C cannot form a triangle/);
  assert.throws(()=>heronArea(2,5,3),/Side B cannot form a triangle/);
  assert.throws(()=>heronArea(5,2,3),/Side A cannot form a triangle/);
});

test("quadrilateral rejects exact diagonal boundaries for both split triangles",()=>{
  // For triangle ABC, diagonal AC must be strictly between |a-b| and a+b.
  assert.throws(()=>quadrilateralAreaFromDiagonal(2,3,4,3,5),/Diagonal cannot form a triangle/);
  assert.throws(()=>quadrilateralAreaFromDiagonal(2,3,4,3,1),/Side B cannot form a triangle/);
  // For triangle ACD, the same strict bounds apply to sides C and D.
  assert.throws(()=>quadrilateralAreaFromDiagonal(4,3,2,3,5),/Diagonal cannot form a triangle/);
  assert.throws(()=>quadrilateralAreaFromDiagonal(2,2,4,3,1),/Side C cannot form a triangle/);
});

test("quadrilateral valid geometry produces a finite positive area",()=>{
  for (const values of [
    [4,3,4,3,5],
    [7,8,6,5,9],
    [2,2,2,2,2]
  ]) {
    const area=quadrilateralAreaFromDiagonal(...values);
    assert.ok(Number.isFinite(area) && area>0, "Expected a finite positive area for " + values.join(","));
  }
});


test("ownership share rejects unsafe integer fractions that cannot be represented exactly",()=>{
  assert.throws(()=>ownershipArea(100,9007199254740992,9007199254740992),/Share numerator must be a safe whole number/);
  assert.throws(()=>ownershipArea(100,1,9007199254740992),/Share denominator must be a safe whole number/);
});

test("area calculations reject results outside the finite numeric range",()=>{
  assert.throws(()=>rectangleArea(1e308,2),/outside the supported numeric range/);
  assert.equal(triangleAreaFromBaseHeight(1e308,2),1e308);
  assert.throws(()=>convertArea(1e308,"acre","sqm"),/outside the supported numeric range/);
  assert.deepEqual(ownershipArea(1e308,1,1),{area:1e308,percentage:100});
});


test("scaled Heron calculation remains finite for large valid triangles",()=>{
  const area=heronArea(1e154,1e154,1e154);
  const expected=(Math.sqrt(3)/4)*1e308;
  assert.ok(Number.isFinite(area));
  assert.ok(Math.abs(area-expected)/expected<1e-12);
});

test("area calculations reject positive inputs whose results underflow or overflow",()=>{
  assert.throws(()=>heronArea(1e-200,1e-200,1e-200),/outside the supported numeric range/);
  assert.throws(()=>quadrilateralAreaFromDiagonal(1.5e154,1.5e154,1.5e154,1.5e154,1.5e154),/outside the supported numeric range/);
});


test("triangle and ownership calculations avoid avoidable intermediate overflow",()=>{
  assert.equal(triangleAreaFromBaseHeight(1e308,2),1e308);
  assert.equal(triangleAreaFromBaseHeight(2,1e308),1e308);
  assert.equal(ownershipArea(1e308,2,2).area,1e308);
  assert.equal(ownershipArea(1e308,1,2).area,5e307);
});


test("numeric input validation rejects blank, whitespace, negative and non-finite values",()=>{
  for (const invalid of ["", "   ", -1, "-2", Infinity, -Infinity, NaN, "Infinity", "1e309"]) {
    assert.throws(()=>rectangleArea(invalid,2),/greater than zero/,
      "Rectangle length should reject invalid value " + String(invalid));
    assert.throws(()=>convertArea(invalid,"sqm","sqft"),/greater than zero/,
      "Area conversion should reject invalid value " + String(invalid));
  }
});

test("ownership fractions require positive safe whole numbers for both fields",()=>{
  for (const [numerator,denominator] of [[1.5,4],[1,4.5],[0,4],[1,0],[-1,4],[1,-4]]) {
    assert.throws(()=>ownershipArea(100,numerator,denominator),
      /greater than zero|safe whole number/,
      "Ownership should reject fraction " + numerator + "/" + denominator);
  }
  assert.deepEqual(ownershipArea("100","2","5"),{area:40,percentage:40});
});


test("area conversion avoids intermediate overflow when the converted result is finite",()=>{
  const converted=convertArea(1e308,"acre","hectare");
  assert.ok(Number.isFinite(converted));
  assert.ok(Math.abs(converted/1e308-(4046.8564224/10000))<1e-12);
});


test("every supported area-unit pair converts and round-trips within floating-point tolerance",()=>{
  const units=["sqm","sqft","acre","hectare"];
  const amount=123.456789;
  for (const fromUnit of units) {
    assert.equal(convertArea(amount,fromUnit,fromUnit),amount,
      "Identity conversion should preserve " + fromUnit);
    for (const toUnit of units) {
      const converted=convertArea(amount,fromUnit,toUnit);
      assert.ok(Number.isFinite(converted) && converted>0,
        "Expected a finite positive conversion from " + fromUnit + " to " + toUnit);
      const roundTrip=convertArea(converted,toUnit,fromUnit);
      assert.ok(Math.abs(roundTrip-amount)<=Math.max(1,amount)*1e-12,
        "Round-trip precision exceeded tolerance for " + fromUnit + " -> " + toUnit);
    }
  }
});


test("number formatting handles rounding boundaries and locale-specific grouping",()=>{
  assert.equal(formatNumber(1.0049,2,"en-IN"),"1");
  assert.equal(formatNumber(1.005,2,"en-IN"),"1.01");
  assert.equal(formatNumber(999.994,2,"en-IN"),"999.99");
  assert.equal(formatNumber(999.995,2,"en-IN"),"1,000");
  assert.equal(formatNumber(1234567.895,2,"en-IN"),"12,34,567.9");
  assert.equal(formatNumber(1.005,2,"bn-BD"),"১.০১");
  assert.equal(formatNumber(999.995,2,"bn-BD"),"১,০০০");
});

test("Assam regional profile uses the latest corroborated 14,400-square-foot Bigha chain", () => {
  const profile = REGIONAL_AREA_UNIT_PROFILES["assam-india"];
  assert.equal(profile.jurisdiction, "Assam, India");
  assert.equal(profile.source, "https://igr.assam.gov.in/sites/default/files/swf_utility_folder/departments/asdma_revenue_uneecopscloud_com_oid_70/menu/document/airbmp_rpf_0.pdf");
  assert.equal(convertAreaWithProfile(1, "lessa", "sqft", profile), 144);
  assert.ok(Math.abs(convertAreaWithProfile(1, "katha", "lessa", profile) - 20) < 1e-12);
  assert.ok(Math.abs(convertAreaWithProfile(1, "bigha", "katha", profile) - 5) < 1e-12);
  assert.ok(Math.abs(convertAreaWithProfile(1, "katha", "sqft", profile) - 2880) < 1e-10);
  assert.ok(Math.abs(convertAreaWithProfile(1, "bigha", "sqft", profile) - 14400) < 1e-10);
  assert.ok(Math.abs(convertAreaWithProfile(1, "bigha", "lessa", profile) - 100) < 1e-12);
  assert.ok(Object.isFrozen(profile));
  assert.ok(Object.isFrozen(profile.units));
  assert.ok(Object.isFrozen(profile.units.katha));
  assert.throws(() => convertAreaWithProfile(1, "katha", "katha", null), /profile is required/);
});

test("Bangladesh regional profile uses corroborated conventional Shotok, Katha, Chotak and Bigha factors", () => {
  const profile = REGIONAL_AREA_UNIT_PROFILES["bangladesh-decimal"];
  assert.equal(profile.jurisdiction, "Bangladesh (published conventional units)");
  assert.equal(profile.source, "https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717");
  const expected = { decimal: 435.6, shotok: 435.6, katha: 720, chotak: 45, bigha: 14400 };
  for (const [unit, squareFeet] of Object.entries(expected)) {
    assert.ok(Math.abs(convertAreaWithProfile(1, unit, "sqft", profile) - squareFeet) < 1e-9,
      unit + " should use the documented square-foot factor");
    assert.ok(Math.abs(convertAreaWithProfile(squareFeet, "sqft", unit, profile) - 1) < 1e-10,
      unit + " should round-trip from square feet");
  }
  assert.equal(convertAreaWithProfile(1, "bigha", "katha", profile), 20);
  assert.equal(convertAreaWithProfile(1, "katha", "chotak", profile), 16);
  assert.ok(Math.abs(convertAreaWithProfile(1, "acre", "shotok", profile) - 100) < 1e-10);
  assert.ok(Object.isFrozen(profile) && Object.isFrozen(profile.units));
  for (const unit of ["kani", "gonda", "kora", "kranti", "til"]) {
    assert.throws(() => convertAreaWithProfile(1, unit, "sqft", profile), /Unsupported regional/);
  }
});

test("Assam profile does not expose Bangladesh or unsupported local units", () => {
  const assam = REGIONAL_AREA_UNIT_PROFILES["assam-india"];
  for (const unit of ["decimal", "shotok", "kani", "gonda", "kora", "kranti", "til"]) {
    assert.throws(() => convertAreaWithProfile(1, unit, "sqft", assam), /Unsupported regional/);
  }
  assert.deepEqual(Object.keys(REGIONAL_AREA_UNIT_PROFILES), ["bangladesh-decimal", "assam-india"]);
  for (const unit of ["decimal", "kani", "gonda", "kora", "kranti", "til"]) {
    assert.throws(() => convertAreaWithProfile(1, unit, "sqft", assam), /Unsupported regional/);
  }
});

test("regional unit profiles require jurisdiction and traceable factors", () => {
  const profile = createRegionalAreaUnitProfile({
    id: "test-district",
    jurisdiction: "Test District",
    source: "https://example.gov/land-units",
    units: { local_unit: { label: "Local unit", squareMetres: 100 } }
  });
  assert.equal(convertAreaWithProfile(2, "local_unit", "local_unit", profile), 2);
  assert.throws(() => createRegionalAreaUnitProfile({
    id: "missing-source", jurisdiction: "Test", source: "not-a-url",
    units: { local_unit: { label: "Local", squareMetres: 100 } }
  }), /HTTPS source/);
  assert.throws(() => createRegionalAreaUnitProfile({
    id: "bad-factor", jurisdiction: "Test", source: "https://example.gov/source",
    units: { local_unit: { label: "Local", squareMetres: 0 } }
  }), /positive square-metre factor/);
  assert.throws(() => convertAreaWithProfile(1, "local_unit", "other", profile), /Unsupported regional/);
});

test("polygon perimeter validates at least three positive sides", () => {
  assert.equal(polygonPerimeter([3, 4, 5]), 12);
  assert.throws(() => polygonPerimeter([2, 3]), /at least three/);
  assert.throws(() => polygonPerimeter([2, 0, 3]), /greater than zero/);
});

test("shoelace polygon area handles rectangles, concave shapes and reversed order", () => {
  const rectangle = [{x:0,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}];
  assert.equal(polygonArea(rectangle), 12);
  assert.equal(polygonArea([...rectangle].reverse()), 12);
  assert.equal(polygonArea([{x:0,y:0},{x:4,y:0},{x:2,y:1},{x:4,y:4},{x:0,y:4}]), 12);
  assert.throws(() => polygonArea([{x:0,y:0},{x:1,y:1}]), /at least three/);
  assert.throws(() => polygonArea([{x:0,y:0},{x:1,y:1},{x:NaN,y:2}]), /finite x and y/);
  assert.throws(() => polygonArea([{x:0,y:0},{x:1,y:0},{x:2,y:0}]), /(outside the supported numeric range|Self-intersecting)/);
});

test("polygon area rejects blank coordinates and self-intersecting boundaries", () => {
  assert.throws(() => polygonArea([{x:"",y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}]), /finite x and y/);
  assert.throws(() => polygonArea([{x:0,y:0},{x:4,y:3},{x:0,y:3},{x:4,y:0}]), /Self-intersecting/);
});

test("polygon area rejects adjacent collinear edges that retrace the boundary", () => {
  // The middle vertex reverses direction along the first edge, overlapping it.
  assert.throws(() => polygonArea([
    {x:0,y:0},{x:4,y:0},{x:2,y:0},{x:2,y:3}
  ]), /Self-intersecting/);

  // The same overlap can occur across the closing edge at the first vertex.
  assert.throws(() => polygonArea([
    {x:0,y:0},{x:3,y:0},{x:3,y:2},{x:1,y:2},{x:1,y:0}
  ]), /Self-intersecting/);
});

test("polygon area permits adjacent collinear edges that continue without overlap", () => {
  // A redundant midpoint on a straight boundary is valid and preserves area.
  assert.equal(polygonArea([
    {x:0,y:0},{x:2,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}
  ]), 12);
});

test("polygon backtracking rejection is invariant under cyclic vertex rotation", () => {
  const invalid = [
    {x:0,y:0},{x:4,y:0},{x:2,y:0},{x:2,y:3},{x:0,y:3}
  ];
  for (let offset = 0; offset < invalid.length; offset += 1) {
    const rotated = [...invalid.slice(offset), ...invalid.slice(0, offset)];
    assert.throws(() => polygonArea(rotated), /Self-intersecting/,
      "Backtracking must be rejected after cyclic rotation " + offset);
  }
});

test("polygon area preserves topology and area under winding, translation and scaling", () => {
  const shape = [
    {x:0,y:0},{x:2,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}
  ];
  const rotate = points => [...points.slice(2), ...points.slice(0, 2)];
  assert.equal(polygonArea(shape), 12);
  assert.equal(polygonArea([...shape].reverse()), 12);
  assert.equal(polygonArea(rotate(shape)), 12);
  assert.equal(polygonArea(shape.map(({x,y}) => ({x:x+1e9,y:y-1e9}))), 12);
  assert.equal(polygonArea(shape.map(({x,y}) => ({x:x*10,y:y*10}))), 1200);
});

test("polygon perimeter rejects finite side lengths whose sum overflows", () => {
  assert.throws(() => polygonPerimeter([1e308, 1e308, 1]), /outside the supported numeric range/);
});

test("polygon area remains accurate when coordinates have a large shared offset", () => {
  const offset = 1_000_000_000_000;
  const translatedRectangle = [
    {x:offset,y:offset},
    {x:offset+4,y:offset},
    {x:offset+4,y:offset+3},
    {x:offset,y:offset+3}
  ];
  assert.equal(polygonArea(translatedRectangle), 12);
  assert.equal(polygonArea([...translatedRectangle].reverse()), 12);
});

test("polygon area rejects consecutive duplicate vertices including a repeated closing point", () => {
  assert.throws(() => polygonArea([
    {x:0,y:0},{x:4,y:0},{x:4,y:0},{x:0,y:3}
  ]), /Consecutive polygon vertices must be distinct/);
  assert.throws(() => polygonArea([
    {x:0,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:0}
  ]), /Consecutive polygon vertices must be distinct/);
});


test("polygon area supports triangles and polygons with more than four ordered vertices", () => {
  const triangle = [{x:0,y:0},{x:4,y:0},{x:0,y:3}];
  const pentagon = [{x:0,y:0},{x:4,y:0},{x:5,y:2},{x:2,y:4},{x:0,y:3}];
  const hexagon = [{x:0,y:0},{x:4,y:0},{x:5,y:2},{x:4,y:4},{x:1,y:4},{x:0,y:2}];
  const twelveVertexRectangle = [
    {x:0,y:0},{x:2,y:0},{x:4,y:0},{x:4,y:1},
    {x:4,y:2},{x:4,y:3},{x:2,y:3},{x:0,y:3},
    {x:0,y:2},{x:0,y:1},{x:0,y:0.5},{x:0,y:0.25}
  ];
  assert.equal(polygonArea(triangle), 6);
  assert.equal(polygonArea(pentagon), 15);
  assert.equal(polygonArea(hexagon), 17);
  assert.equal(polygonArea(twelveVertexRectangle), 12);
  assert.equal(polygonArea([...pentagon].reverse()), 15);
});


test("numeric calculators reject booleans, arrays, objects and symbols as measurements", () => {
  const invalidValues = [true, false, [], [2], {}, Symbol("measurement")];
  for (const invalid of invalidValues) {
    assert.throws(() => rectangleArea(invalid, 2), /must be a number greater than zero/);
    assert.throws(() => convertArea(invalid, "sqm", "sqft"), /must be a number greater than zero/);
    assert.throws(() => polygonPerimeter([invalid, 2, 3]), /must be a number greater than zero/);
  }
  assert.equal(rectangleArea("2.5", "4"), 10);
  assert.equal(convertArea("1", "hectare", "sqm"), 10000);
});

test("polygon coordinates accept finite numeric strings but reject non-numeric data types", () => {
  assert.equal(polygonArea([
    {x: "0", y: "0"}, {x: "4", y: "0"},
    {x: "4", y: "3"}, {x: "0", y: "3"}
  ]), 12);
  for (const invalid of [true, false, [], [1], {}, Symbol("coordinate")]) {
    assert.throws(() => polygonArea([
      {x: invalid, y: 0}, {x: 4, y: 0}, {x: 4, y: 3}, {x: 0, y: 3}
    ]), /finite x and y coordinates/);
  }
});

test("all public measurement calculations reject non-decimal coercible values", () => {
  const profile = createRegionalAreaUnitProfile({
    id: "test-jurisdiction",
    jurisdiction: "Test jurisdiction",
    source: "https://example.gov/land-units",
    units: { local_unit: { label: "local", squareMetres: 2 } }
  });
  const invalidValues = [true, false, [], [2], {}, Symbol("measurement"), "0x10", "0b10"];
  for (const invalid of invalidValues) {
    assert.throws(() => rectangleArea(invalid, 2), /must be a number greater than zero/);
    assert.throws(() => triangleAreaFromBaseHeight(invalid, 2), /must be a number greater than zero/);
    assert.throws(() => heronArea(invalid, 3, 4), /must be a number greater than zero/);
    assert.throws(() => quadrilateralAreaFromDiagonal(invalid, 3, 4, 3, 4), /must be a number greater than zero/);
    assert.throws(() => ownershipArea(100, invalid, 2), /must be a number greater than zero/);
    assert.throws(() => convertAreaWithProfile(invalid, "local_unit", "local_unit", profile), /must be a number greater than zero/);
    assert.throws(() => polygonPerimeter([invalid, 2, 3]), /must be a number greater than zero/);
    assert.throws(() => convertArea(invalid, "sqm", "sqft"), /must be a number greater than zero/);
  }
  assert.equal(rectangleArea(" 2.5 ", "4e0"), 10);
  assert.equal(triangleAreaFromBaseHeight(".5", "4."), 1);
  assert.equal(heronArea("3", "4", "5"), 6);
  assert.equal(convertAreaWithProfile("2", "local_unit", "local_unit", profile), 2);
});


test("polygon topology uses exact orientation at extreme coordinate magnitudes", () => {
  const bowTie = [
    {x: -5e199, y: -5e199},
    {x: 5e199, y: 5e199},
    {x: -5e199, y: 5e199},
    {x: 5e199, y: -5e199}
  ];
  assert.throws(() => polygonArea(bowTie), /Self-intersecting/);
});

test("polygon shoelace normalization preserves finite area near the upper numeric range", () => {
  const side = 1e154;
  const square = [
    {x: 0, y: 0}, {x: side, y: 0},
    {x: side, y: side}, {x: 0, y: side}
  ];
  const area = polygonArea(square);
  assert.ok(Number.isFinite(area));
  assert.ok(Math.abs(area / 1e308 - 1) < 1e-12);
  assert.ok(Math.abs(polygonArea([...square].reverse()) / 1e308 - 1) < 1e-12);
});

test("polygon exact orientation distinguishes a non-zero turn from a collinear turn", () => {
  const nearlyCollinear = [
    {x: 0, y: 0},
    {x: 1e16, y: 1e16},
    {x: 2e16, y: 2e16 + 4},
    {x: 0, y: 2e16}
  ];
  const area = polygonArea(nearlyCollinear);
  assert.ok(Number.isFinite(area) && area > 0);
});


test("Heron accepts valid highly skinny triangles without ratio-sum cancellation", () => {
  const area = heronArea(1e16, 1e16, 1);
  assert.ok(Number.isFinite(area) && area > 0);
  assert.ok(Math.abs(area / 5e15 - 1) < 1e-12);
  assert.throws(() => heronArea(1e16, 1e16 - 2, 1), /cannot form a triangle/);
});

test("quadrilateral split accepts skinny valid triangles at large scale", () => {
  const area = quadrilateralAreaFromDiagonal(1e16, 1e16, 1e16, 1e16, 1);
  assert.ok(Number.isFinite(area) && area > 0);
  assert.ok(Math.abs(area / 1e16 - 1) < 1e-12);
});


test("regional conversion preserves representable results when the factor ratio overflows or underflows", () => {
  const largeRatio = createRegionalAreaUnitProfile({
    id: "large-ratio",
    jurisdiction: "Test",
    source: "https://example.gov/large-ratio",
    units: {
      tiny: { label: "Tiny", squareMetres: 1e-308 },
      huge: { label: "Huge", squareMetres: 1e308 }
    }
  });
  assert.equal(convertAreaWithProfile(1e-308, "huge", "tiny", largeRatio), 1e308);
  assert.equal(convertAreaWithProfile(1e308, "tiny", "huge", largeRatio), 1e-308);
});

test("polygon perimeter uses compensated summation for small sides after large sides", () => {
  assert.equal(polygonPerimeter([1e16, 1, 1]), 1e16 + 2);
  assert.equal(polygonPerimeter([1, 1e16, 1]), 1e16 + 2);
  assert.equal(polygonPerimeter([1, 1, 1e16]), 1e16 + 2);
});

test("seven calculator input matrix accepts valid decimals and rejects invalid types and boundaries", () => {
  const valid = [
    () => convertArea("1.25", "acre", "sqm"),
    () => rectangleArea("2.5", "4"),
    () => triangleAreaFromBaseHeight("10", "6"),
    () => quadrilateralAreaFromDiagonal("4", "3", "4", "3", "5"),
    () => ownershipArea("120", "1", "4"),
    () => polygonArea([{x:"0",y:"0"},{x:"4",y:"0"},{x:"4",y:"3"},{x:"0",y:"3"}]),
    () => polygonPerimeter(["3", "4", "5"])
  ];
  for (const calculate of valid) {
    const result = calculate();
    if (typeof result === "number") assert.ok(Number.isFinite(result) && result > 0);
    else assert.ok(Number.isFinite(result.area) && result.area > 0);
  }

  const invalidValues = ["", " ", 0, -1, Infinity, -Infinity, NaN, "1e309",
    true, false, [], [2], {}, Symbol("invalid")];
  for (const invalid of invalidValues) {
    assert.throws(() => convertArea(invalid, "sqm", "sqft"));
    assert.throws(() => rectangleArea(invalid, 2));
    assert.throws(() => triangleAreaFromBaseHeight(invalid, 2));
    assert.throws(() => quadrilateralAreaFromDiagonal(invalid, 3, 4, 3, 4));
    assert.throws(() => ownershipArea(100, invalid, 2));
    assert.throws(() => polygonPerimeter([invalid, 2, 3]));
  }
  const invalidCoordinates = ["", " ", Infinity, -Infinity, NaN, "1e309",
    true, false, [], [2], {}, Symbol("coordinate")];
  for (const invalid of invalidCoordinates) {
    assert.throws(() => polygonArea([
      {x:invalid,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}
    ]));
  }
  // Zero and negative Cartesian coordinates are valid; only dimensions and
  // side lengths are constrained to be strictly positive.
  assert.equal(polygonArea([
    {x:0,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}
  ]), 12);
});

test("ownership fraction precision remains bounded across safe-integer edges", () => {
  const full = ownershipArea(1e308, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
  assert.equal(full.area, 1e308);
  assert.equal(full.percentage, 100);
  const half = ownershipArea(1e308, Math.floor(Number.MAX_SAFE_INTEGER / 2), Number.MAX_SAFE_INTEGER);
  assert.ok(Number.isFinite(half.area) && half.area > 4.9e307 && half.area < 5.1e307);
  assert.ok(half.percentage > 49.9999999999999 && half.percentage < 50);
});


test("rectangular perimeter uses the standard 2 × (length + width) formula", () => {
  assert.equal(rectangularPerimeter(20, 30), 100);
  assert.equal(rectangularPerimeter("2.5", "4"), 13);
  assert.throws(() => rectangularPerimeter(0, 4), /Length must be a number greater than zero/);
  assert.throws(() => rectangularPerimeter(2, -4), /Width must be a number greater than zero/);
});

test("plot price comparison ranks offers by price per square metre, not total price", () => {
  const result = plotPriceComparison(100, 500000, 200, 800000);
  assert.equal(result.pricePerSquareMetreA, 5000);
  assert.equal(result.pricePerSquareMetreB, 4000);
  assert.equal(result.differencePerSquareMetre, 1000);
  assert.equal(result.percentageDifference, (1000 / 4500) * 100);
  assert.equal(result.lowerCostPlot, "B");
  assert.equal(plotPriceComparison(100, 500000, 200, 1000000).lowerCostPlot, "equal");
  for (const invalid of ["", 0, -1, Infinity, NaN, true, {}, []]) {
    assert.throws(() => plotPriceComparison(invalid, 10, 20, 30));
    assert.throws(() => plotPriceComparison(10, invalid, 20, 30));
  }
});


test("map scale converts map centimetres to representative ground metres", () => {
  assert.equal(mapScaleGroundDistance(2, 50000), 1000);
  assert.equal(mapScaleGroundDistance("1.5", "100000"), 1500);
  assert.throws(() => mapScaleGroundDistance(2, 0), /Scale denominator must be a number greater than zero/);
  assert.throws(() => mapScaleGroundDistance(2, 50000.5), /safe whole number/);
  assert.throws(() => mapScaleGroundDistance(0, 50000), /Map length must be a number greater than zero/);
});


test("circle area uses pi times radius squared and rejects invalid radii", () => {
  assert.ok(Math.abs(circleArea(2) - 4 * Math.PI) < 1e-14);
  assert.ok(Math.abs(circleArea("0.5") - Math.PI / 4) < 1e-14);
  assert.throws(() => circleArea(0), /Radius must be a number greater than zero/);
  assert.throws(() => circleArea(-1), /Radius must be a number greater than zero/);
  assert.throws(() => circleArea(""), /Radius must be a number greater than zero/);
  assert.throws(() => circleArea(Infinity), /Radius must be a number greater than zero/);
  assert.throws(() => circleArea(1e200), /outside the supported numeric range/);
});

test("trapezoid area uses the two parallel sides and perpendicular height", () => {
  assert.equal(trapezoidArea(10, 6, 4), 32);
  assert.equal(trapezoidArea("2.5", "1.5", "3"), 6);
  assert.throws(() => trapezoidArea(0, 6, 4), /Parallel side A must be a number greater than zero/);
  assert.throws(() => trapezoidArea(10, -1, 4), /Parallel side B must be a number greater than zero/);
  assert.throws(() => trapezoidArea(10, 6, 0), /Height must be a number greater than zero/);
  assert.throws(() => trapezoidArea(1e308, 1e308, 2), /outside the supported numeric range/);
  assert.ok(Math.abs(trapezoidArea(1e308, 1e308, 1e-308) - 1) < 1e-12);
});

test("multiple plot aggregation requires 2–5 positive areas and uses compensated summation", () => {
  assert.equal(aggregatePlotAreas([100, 250]), 350);
  assert.equal(aggregatePlotAreas(["100", "250", "50"]), 400);
  assert.equal(aggregatePlotAreas([1e16, 1, 1]), 1e16 + 2);
  assert.throws(() => aggregatePlotAreas([]), /between two and five/);
  assert.throws(() => aggregatePlotAreas([100]), /between two and five/);
  assert.throws(() => aggregatePlotAreas([1, 2, 3, 4, 5, 6]), /between two and five/);
  assert.throws(() => aggregatePlotAreas([100, 0]), /Plot area 2 must be a number greater than zero/);
  assert.throws(() => aggregatePlotAreas([100, -2]), /Plot area 2 must be a number greater than zero/);
  assert.throws(() => aggregatePlotAreas([1e308, 1e308]), /outside the supported numeric range/);
});

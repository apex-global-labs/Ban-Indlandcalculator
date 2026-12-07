import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { REGIONAL_AREA_UNIT_PROFILES } from "../src/calculations.js";

test("regional runtime profiles match the approved source-register inventory", async () => {
  const register = await readFile(new URL("../docs/REGIONAL_UNIT_SOURCE_REGISTER.md", import.meta.url), "utf8");
  assert.deepEqual(Object.keys(REGIONAL_AREA_UNIT_PROFILES), ["bangladesh-decimal", "assam-india"]);

  const bangladesh = REGIONAL_AREA_UNIT_PROFILES["bangladesh-decimal"];
  assert.equal(bangladesh.jurisdiction, "Bangladesh (published conventional units)");
  assert.equal(bangladesh.source, "https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717");
  assert.equal(bangladesh.units.decimal.squareMetres, 435.6 * 0.09290304);
  assert.equal(bangladesh.units.katha.squareMetres, 720 * 0.09290304);
  assert.equal(bangladesh.units.chotak.squareMetres, 45 * 0.09290304);
  assert.equal(bangladesh.units.bigha.squareMetres, 14400 * 0.09290304);
  assert.equal(bangladesh.units.shotok.squareMetres, 435.6 * 0.09290304);
  for (const excluded of ["kani", "gonda", "kora", "kranti", "til"]) {
    assert.equal(bangladesh.units[excluded], undefined, `Bangladesh profile must not expose ${excluded}`);
  }
  assert.match(register, /Bangladesh Decimal\/Shotok, Katha, Chotak and Bigha are enabled only through the opt-in BD-04\/BD-05 profile/);
  assert.match(register, /Kani, Gonda, Kora, Kranti and Til remain disabled/);
  assert.match(register, /### BD-05 — Bangladesh Katha \/ Chotak \/ Bigha conventional profile \(runtime enabled\)/);

  const assam = REGIONAL_AREA_UNIT_PROFILES["assam-india"];
  assert.equal(assam.jurisdiction, "Assam, India");
  assert.equal(assam.units.lessa.squareMetres, 144 * 0.09290304);
  assert.equal(assam.units.katha.squareMetres, 2880 * 0.09290304);
  assert.equal(assam.units.bigha.squareMetres, 14400 * 0.09290304);
  assert.match(register, /### AS-01 — Assam Government AIRBMP Resettlement Policy Framework/);
});

test("older Bangladesh Katha/Bigha proposal is clearly marked historical and superseded", async () => {
  const audit = await readFile(new URL("../docs/REGIONAL_UNIT_SOURCE_AUDIT_2026-12-06.md", import.meta.url), "utf8");
  assert.match(audit, /PR #66 supersedes the earlier implementation-decision wording/);
  assert.match(audit, /historical pre-PR #66 research proposal \(superseded; not runtime scope\)/);
  assert.match(audit, /That proposal was narrowed before runtime release: PR #66 enables only Decimal\/Shotok; Katha and Bigha remain excluded/);
});

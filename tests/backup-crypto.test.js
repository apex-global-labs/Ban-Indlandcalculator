import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import {
  encryptBackup, decryptBackup, isEncryptedBackup, ENCRYPTED_BACKUP_FORMAT
} from "../src/backup-crypto.js";

if (!globalThis.crypto) globalThis.crypto = webcrypto;

test("encrypted backup unlocks with password and independent recovery key", async () => {
  const source = {
    schemaVersion: 3,
    projects: [{ id: "project-1", tool: "rectangle", inputs: { length: "20", width: "10" } }],
    history: [], favorites: [], landRecords: [], subdivisions: []
  };
  const { envelope, recoveryKey } = await encryptBackup(source, "correct horse battery staple");
  assert.equal(isEncryptedBackup(envelope), true);
  assert.equal(envelope.format, ENCRYPTED_BACKUP_FORMAT);
  assert.notEqual(envelope.ciphertext, JSON.stringify(source));
  assert.deepEqual(await decryptBackup(envelope, "correct horse battery staple"), source);
  assert.deepEqual(await decryptBackup(envelope, recoveryKey, "recovery"), source);
  await assert.rejects(
    decryptBackup(envelope, "incorrect password value", "password"),
    /Could not unlock this backup/
  );
});

test("encrypted backup rejects tampered metadata and ciphertext", async () => {
  const { envelope } = await encryptBackup({ schemaVersion: 3, projects: [], history: [], favorites: [], landRecords: [], subdivisions: [] },
    "a sufficiently long test password");
  const changed = structuredClone(envelope);
  changed.ciphertext = (changed.ciphertext[0] === "A" ? "B" : "A") + changed.ciphertext.slice(1);
  await assert.rejects(decryptBackup(changed, "a sufficiently long test password"), /Could not unlock|invalid or unsupported/);
  const unsupported = structuredClone(envelope);
  unsupported.version = 99;
  await assert.rejects(decryptBackup(unsupported, "a sufficiently long test password"), /invalid or unsupported/);
});

test("encrypted backup enforces password and payload size limits", async () => {
  await assert.rejects(encryptBackup({ ok: true }, "short"), /12 and 1024/);
  await assert.rejects(encryptBackup({ data: "x".repeat(5 * 1024 * 1024) }, "a sufficiently long test password"), /5 MB or smaller/);
});

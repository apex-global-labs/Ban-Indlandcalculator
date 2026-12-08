const FORMAT = "ban-ind-land-encrypted-backup";
const VERSION = 1;
const PBKDF2_ITERATIONS = 600_000;
const MAX_PLAINTEXT_BYTES = 5 * 1024 * 1024;
const MAX_ENVELOPE_BYTES = 7 * 1024 * 1024;
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });

function webCrypto() {
  const api = globalThis.crypto;
  if (!api?.subtle || typeof api.getRandomValues !== "function") {
    throw new Error("Secure backup encryption is unavailable in this browser.");
  }
  return api;
}

function bytesToBase64(bytes) {
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

function base64ToBytes(value, maxBytes = MAX_ENVELOPE_BYTES) {
  if (typeof value !== "string" || value.length > Math.ceil(maxBytes * 4 / 3) + 8 ||
      !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) {
    throw new Error("Encrypted backup is invalid or unsupported.");
  }
  const binary = atob(value);
  if (binary.length > maxBytes) throw new Error("Encrypted backup is too large.");
  return Uint8Array.from(binary, character => character.charCodeAt(0));
}

function randomBytes(length) {
  return webCrypto().getRandomValues(new Uint8Array(length));
}

function additionalData(purpose) {
  return encoder.encode(`${FORMAT}:v${VERSION}:${purpose}`);
}

async function passwordWrappingKey(password, salt) {
  if (typeof password !== "string" || password.length < 12 || password.length > 1024) {
    throw new Error("Use a backup password between 12 and 1024 characters.");
  }
  const passwordBytes = encoder.encode(password);
  try {
    const material = await webCrypto().subtle.importKey("raw", passwordBytes, "PBKDF2", false, ["deriveKey"]);
    return await webCrypto().subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt, iterations: PBKDF2_ITERATIONS },
      material, { name: "AES-GCM", length: 256 }, false, ["wrapKey", "unwrapKey"]
    );
  } finally {
    passwordBytes.fill(0);
  }
}
async function recoveryWrappingKey(recoveryBytes, salt) {
  const material = await webCrypto().subtle.importKey("raw", recoveryBytes, "HKDF", false, ["deriveKey"]);
  return webCrypto().subtle.deriveKey(
    { name: "HKDF", hash: "SHA-256", salt, info: encoder.encode("Ban-Ind Land Calculator backup recovery key v1") },
    material, { name: "AES-GCM", length: 256 }, false, ["wrapKey", "unwrapKey"]
  );
}

function validateEnvelope(envelope) {
  let envelopeSize;
  try { envelopeSize = encoder.encode(JSON.stringify(envelope)).length; }
  catch { throw new Error("Encrypted backup is invalid or unsupported."); }
  if (envelopeSize > MAX_ENVELOPE_BYTES) throw new Error("Encrypted backup is too large.");
  if (!envelope || typeof envelope !== "object" || Array.isArray(envelope) ||
      envelope.format !== FORMAT || envelope.version !== VERSION ||
      envelope.cipher !== "AES-256-GCM" || envelope.kdf?.password !== "PBKDF2-SHA-256" ||
      envelope.kdf?.recovery !== "HKDF-SHA-256" || envelope.kdf?.iterations !== PBKDF2_ITERATIONS ||
      typeof envelope.ciphertext !== "string") {
    throw new Error("Encrypted backup is invalid or unsupported.");
  }
  const ciphertext = base64ToBytes(envelope.ciphertext, MAX_PLAINTEXT_BYTES + 32);
  if (ciphertext.length < 16 || ciphertext.length > MAX_PLAINTEXT_BYTES + 16) {
    throw new Error("Encrypted backup is invalid or unsupported.");
  }
  for (const slot of [envelope.passwordWrap, envelope.recoveryWrap]) {
    if (!slot || typeof slot !== "object") throw new Error("Encrypted backup is invalid or unsupported.");
    const salt = base64ToBytes(slot.salt, 16);
    const iv = base64ToBytes(slot.iv, 12);
    const wrapped = base64ToBytes(slot.wrappedKey, 64);
    if (salt.length !== 16 || iv.length !== 12 || wrapped.length !== 48) {
      throw new Error("Encrypted backup is invalid or unsupported.");
    }
  }
  const payloadIv = base64ToBytes(envelope.iv, 12);
  if (payloadIv.length !== 12) throw new Error("Encrypted backup is invalid or unsupported.");
  return { ciphertext, payloadIv };
}

export async function encryptBackup(backup, password) {
  const api = webCrypto();
  const plaintext = encoder.encode(JSON.stringify(backup));
  if (!plaintext.length || plaintext.length > MAX_PLAINTEXT_BYTES) {
    plaintext.fill(0);
    throw new Error("Backup data must be non-empty and 5 MB or smaller.");
  }
  if (typeof password !== "string" || password.length < 12 || password.length > 1024) {
    plaintext.fill(0);
    throw new Error("Use a backup password between 12 and 1024 characters.");
  }

  const dekBytes = randomBytes(32);
  let recoveryBytes;
  try {
    const dek = await api.subtle.importKey("raw", dekBytes, { name: "AES-GCM" }, true, ["encrypt", "decrypt"]);
    const payloadIv = randomBytes(12);
    const ciphertext = await api.subtle.encrypt(
      { name: "AES-GCM", iv: payloadIv, additionalData: additionalData("payload"), tagLength: 128 },
      dek, plaintext
    );

    const passwordSalt = randomBytes(16);
    const passwordIv = randomBytes(12);
    const passwordKey = await passwordWrappingKey(password, passwordSalt);
    const passwordWrapped = await api.subtle.wrapKey("raw", dek, passwordKey, {
      name: "AES-GCM", iv: passwordIv, additionalData: additionalData("password-wrap"), tagLength: 128
    });

    recoveryBytes = randomBytes(32);
    const recoverySalt = randomBytes(16);
    const recoveryIv = randomBytes(12);
    const recoveryKey = await recoveryWrappingKey(recoveryBytes, recoverySalt);
    const recoveryWrapped = await api.subtle.wrapKey("raw", dek, recoveryKey, {
      name: "AES-GCM", iv: recoveryIv, additionalData: additionalData("recovery-wrap"), tagLength: 128
    });

    return {
      recoveryKey: bytesToBase64(recoveryBytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, ""),
      envelope: {
        format: FORMAT,
        version: VERSION,
        cipher: "AES-256-GCM",
        kdf: { password: "PBKDF2-SHA-256", recovery: "HKDF-SHA-256", iterations: PBKDF2_ITERATIONS },
        iv: bytesToBase64(payloadIv),
        ciphertext: bytesToBase64(new Uint8Array(ciphertext)),
        passwordWrap: { salt: bytesToBase64(passwordSalt), iv: bytesToBase64(passwordIv), wrappedKey: bytesToBase64(new Uint8Array(passwordWrapped)) },
        recoveryWrap: { salt: bytesToBase64(recoverySalt), iv: bytesToBase64(recoveryIv), wrappedKey: bytesToBase64(new Uint8Array(recoveryWrapped)) }
      }
    };
  } finally {
    plaintext.fill(0);
    dekBytes.fill(0);
    recoveryBytes?.fill(0);
  }
}
export async function decryptBackup(envelope, credential, method = "password") {
  const api = webCrypto();
  const { ciphertext, payloadIv } = validateEnvelope(envelope);
  try {
    let wrappingKey, slot, purpose;
    if (method === "password") {
      slot = envelope.passwordWrap;
      purpose = "password-wrap";
      wrappingKey = await passwordWrappingKey(credential, base64ToBytes(slot.salt, 16));
    } else if (method === "recovery") {
      slot = envelope.recoveryWrap;
      purpose = "recovery-wrap";
      const recovery = typeof credential === "string" ?
        base64ToBytes(credential.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - credential.length % 4) % 4), 32) : new Uint8Array();
      try {
        if (recovery.length !== 32) throw new Error("invalid recovery key");
        wrappingKey = await recoveryWrappingKey(recovery, base64ToBytes(slot.salt, 16));
      } finally {
        recovery.fill(0);
      }
    } else {
      throw new Error("invalid credential method");
    }
    const dek = await api.subtle.unwrapKey(
      "raw", base64ToBytes(slot.wrappedKey, 64), wrappingKey,
      { name: "AES-GCM", iv: base64ToBytes(slot.iv, 12), additionalData: additionalData(purpose), tagLength: 128 },
      { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]
    );
    const plaintext = await api.subtle.decrypt(
      { name: "AES-GCM", iv: payloadIv, additionalData: additionalData("payload"), tagLength: 128 },
      dek, ciphertext
    );
    const plaintextBytes = new Uint8Array(plaintext);
    try {
      return JSON.parse(decoder.decode(plaintextBytes));
    } finally {
      plaintextBytes.fill(0);
    }
  } catch {
    throw new Error("Could not unlock this backup. Check the password or recovery key, or verify that the file is intact.");
  }
}
export function isEncryptedBackup(value) {
  return Boolean(value && typeof value === "object" && value.format === FORMAT);
}

export const ENCRYPTED_BACKUP_FORMAT = FORMAT;

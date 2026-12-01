import type { AppState } from "./types";

const PREFIX = "fitforge_vault_v1:";
const GUEST_KEY = "fitforge_state";
const ITER = 310000;
const enc = new TextEncoder();

const b64 = (u: Uint8Array) => btoa(Array.from(u, (c) => String.fromCharCode(c)).join(""));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function accountId(name: string) {
  const n = name.trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{2,39}$/.test(n)) throw new Error("Use 3–40 letters, numbers, underscores or hyphens for your account name.");
  const d = await crypto.subtle.digest("SHA-256", enc.encode(n));
  return Array.from(new Uint8Array(d), (x) => x.toString(16).padStart(2, "0")).join("");
}

async function deriveKey(password: string, salt: Uint8Array) {
  const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt as BufferSource, iterations: ITER, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

async function seal(id: string, salt: Uint8Array, key: CryptoKey, data: unknown) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode(PREFIX + id) }, key, enc.encode(JSON.stringify(data ?? null)));
  return { version: 1, salt: b64(salt), iv: b64(iv), ciphertext: b64(new Uint8Array(ct)) };
}

export interface Session {
  id: string;
  guest: boolean;
  initial: Partial<AppState> | null;
  save: (s: AppState) => Promise<void>;
  flush: () => Promise<void>;
  close: () => void;
}

export async function openAccount(name: string, password: string, create: boolean): Promise<Session> {
  if (!crypto.subtle) throw new Error("Local encryption requires HTTPS or localhost.");
  if (create && password.length < 12) throw new Error("Choose a password of at least 12 characters.");
  const id = await accountId(name);
  const storageKey = PREFIX + id;
  const stored = localStorage.getItem(storageKey);
  if (create && stored) throw new Error("That local account already exists. Unlock it instead.");
  if (!create && !stored) throw new Error("Account name or password is incorrect.");

  let initial: Partial<AppState> | null = null;
  let salt: Uint8Array;
  let key: CryptoKey;

  if (stored) {
    try {
      const rec = JSON.parse(stored);
      salt = unb64(rec.salt);
      key = await deriveKey(password, salt);
      const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(rec.iv) as BufferSource, additionalData: enc.encode(storageKey) }, key, unb64(rec.ciphertext) as BufferSource);
      initial = JSON.parse(new TextDecoder().decode(pt));
    } catch {
      throw new Error("Account name or password is incorrect, or the saved records are damaged.");
    }
  } else {
    salt = crypto.getRandomValues(new Uint8Array(16));
    key = await deriveKey(password, salt);
    localStorage.setItem(storageKey, JSON.stringify(await seal(id, salt, key, null)));
  }

  let closed = false;
  let chain: Promise<void> = Promise.resolve();
  return {
    id,
    guest: false,
    initial,
    save(s) {
      if (closed) return Promise.reject(new Error("Account is locked."));
      const snap = structuredClone(s);
      chain = chain.catch(() => {}).then(async () => {
        localStorage.setItem(storageKey, JSON.stringify(await seal(id, salt, key, snap)));
      });
      return chain;
    },
    flush: () => chain,
    close() {
      closed = true;
    },
  };
}

export function openGuest(): Session {
  let initial: Partial<AppState> | null = null;
  try {
    const raw = localStorage.getItem(GUEST_KEY);
    initial = raw ? JSON.parse(raw) : null;
  } catch {
    initial = null;
  }
  return {
    id: "guest",
    guest: true,
    initial,
    save(s) {
      try {
        localStorage.setItem(GUEST_KEY, JSON.stringify(s));
        return Promise.resolve();
      } catch (e) {
        return Promise.reject(e);
      }
    },
    flush: () => Promise.resolve(),
    close() {},
  };
}

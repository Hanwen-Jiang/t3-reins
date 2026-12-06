import * as NodeCrypto from "node:crypto";
import type { ReinsStore } from "../store.ts";
import type {
  AccessKeyConfigureInput,
  AccessKeyConfigureResult,
  AccessKeyStatus,
} from "../types.ts";

const ACCESS_KEY_HASH_SECRET = "access_key_hash";
const SESSION_HMAC_SECRET = "proxy_session_hmac_secret";
const ACCESS_KEY_META_KV = "access_key_meta";
const ACCESS_KEY_ENV_VAR = "T3_REINS_ACCESS_KEY";
export const REINS_SESSION_COOKIE_NAME = "t3_reins_session";
const SESSION_TTL_MS = 30 * 24 * 60 * 60_000;
const MAX_FAILED_ATTEMPTS = 10;
const RATE_LIMIT_WINDOW_MS = 5 * 60_000;

interface AccessKeyMeta {
  readonly enabled: boolean;
  readonly updatedAt: string | null;
}

interface FailureWindow {
  readonly count: number;
  readonly windowStart: number;
}

export class AccessKeyAuthError extends Error {
  readonly code: string;
  readonly statusCode: number;

  constructor(message: string, code: string, statusCode = 400) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
  }
}

export function sha256Digest(value: string): Uint8Array {
  return NodeCrypto.createHash("sha256").update(value, "utf8").digest();
}

export function sha256Hex(value: string): string {
  return NodeCrypto.createHash("sha256").update(value, "utf8").digest("hex");
}

export function generateAccessKey(): string {
  return `t3_ak_${NodeCrypto.randomBytes(24).toString("hex")}`;
}

export function constantTimeHexMatch(candidatePlain: string, expectedHex: string): boolean {
  if (!/^[0-9a-f]{64}$/i.test(expectedHex)) {
    return false;
  }
  const left = sha256Digest(candidatePlain);
  const right = Buffer.from(expectedHex, "hex");
  return left.length === right.length && NodeCrypto.timingSafeEqual(left, right);
}

export function parseCookieHeader(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const name = part.slice(0, idx).trim();
    const rawVal = part.slice(idx + 1).trim();
    if (!name) continue;
    try {
      out[name] = decodeURIComponent(rawVal);
    } catch {
      out[name] = rawVal;
    }
  }
  return out;
}

export class AccessKeyService {
  private readonly store: ReinsStore;
  private readonly failedAttempts = new Map<string, FailureWindow>();

  constructor(store: ReinsStore) {
    this.store = store;
  }

  private readMeta(): AccessKeyMeta {
    const saved = this.store.getKv<AccessKeyMeta>(ACCESS_KEY_META_KV);
    return {
      enabled: saved?.enabled ?? false,
      updatedAt: typeof saved?.updatedAt === "string" ? saved.updatedAt : null,
    };
  }

  private envKeyOverride(): string | null {
    const raw = process.env[ACCESS_KEY_ENV_VAR]?.trim();
    return raw && raw.length > 0 ? raw : null;
  }

  private ensureHmacSecret(): string {
    const existing = this.store.secrets.get(SESSION_HMAC_SECRET);
    if (existing) return existing;
    const created = NodeCrypto.randomBytes(32).toString("hex");
    this.store.secrets.set(SESSION_HMAC_SECRET, created);
    return created;
  }

  getStatus(): AccessKeyStatus {
    const meta = this.readMeta();
    const storedHash = this.store.secrets.get(ACCESS_KEY_HASH_SECRET);
    const envOverrideActive = this.envKeyOverride() !== null;
    const configured = envOverrideActive || storedHash !== null;
    return {
      enabled: (envOverrideActive || meta.enabled) && configured,
      configured,
      envOverrideActive,
      updatedAt: meta.updatedAt,
    };
  }

  isLoginEnabled(): boolean {
    return this.getStatus().enabled;
  }

  configure(input: AccessKeyConfigureInput): AccessKeyConfigureResult {
    const prevMeta = this.readMeta();
    let generatedKey: string | null = null;
    let updatedAt = prevMeta.updatedAt;
    let enabled = input.enabled ?? prevMeta.enabled;
    const nowIso = new Date().toISOString();

    if (input.clear) {
      this.store.secrets.remove(ACCESS_KEY_HASH_SECRET);
      enabled = false;
      updatedAt = nowIso;
    } else if (input.generate) {
      generatedKey = generateAccessKey();
      this.store.secrets.set(ACCESS_KEY_HASH_SECRET, sha256Hex(generatedKey));
      enabled = input.enabled ?? true;
      updatedAt = nowIso;
    } else if (typeof input.customKey === "string") {
      const trimmed = input.customKey.trim();
      if (trimmed.length < 8) {
        throw new AccessKeyAuthError("访问密钥长度至少需要 8 位字符。", "invalid_access_key", 400);
      }
      this.store.secrets.set(ACCESS_KEY_HASH_SECRET, sha256Hex(trimmed));
      enabled = input.enabled ?? true;
      updatedAt = nowIso;
    }

    this.store.setKv(ACCESS_KEY_META_KV, { enabled, updatedAt } satisfies AccessKeyMeta);
    return {
      status: this.getStatus(),
      generatedKey,
    };
  }

  issueSessionToken(ttlMs = SESSION_TTL_MS): { readonly token: string; readonly expiresAt: number } {
    const expiresAt = Date.now() + ttlMs;
    const nonce = NodeCrypto.randomBytes(12).toString("hex");
    const payload = `${expiresAt}.${nonce}`;
    const sig = NodeCrypto.createHmac("sha256", this.ensureHmacSecret())
      .update(payload, "utf8")
      .digest("hex");
    return { token: `${payload}.${sig}`, expiresAt };
  }

  verifySessionToken(token: string | undefined): boolean {
    if (!token || typeof token !== "string") return false;
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const [expStr, nonce, sigHex] = parts;
    if (!expStr || !nonce || !sigHex || !/^[0-9a-f]{64}$/i.test(sigHex)) return false;
    const expiresAt = Number(expStr);
    if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return false;
    const secret = this.store.secrets.get(SESSION_HMAC_SECRET);
    if (!secret) return false;
    const expected = NodeCrypto.createHmac("sha256", secret)
      .update(`${expStr}.${nonce}`, "utf8")
      .digest();
    const actual = Buffer.from(sigHex, "hex");
    return expected.length === actual.length && NodeCrypto.timingSafeEqual(expected, actual);
  }

  verifyAndIssueSession(
    candidateKey: string,
    clientIp = "unknown",
  ): { readonly cookieName: string; readonly token: string; readonly expiresAt: number } {
    const now = Date.now();
    const entry = this.failedAttempts.get(clientIp);
    if (
      entry &&
      now - entry.windowStart < RATE_LIMIT_WINDOW_MS &&
      entry.count >= MAX_FAILED_ATTEMPTS
    ) {
      throw new AccessKeyAuthError(
        "失败尝试次数过多，请 5 分钟后再试。",
        "rate_limited",
        429,
      );
    }

    const envKey = this.envKeyOverride();
    const meta = this.readMeta();
    const storedHash = this.store.secrets.get(ACCESS_KEY_HASH_SECRET);
    const enabled = envKey !== null || (meta.enabled && storedHash !== null);
    if (!enabled) {
      throw new AccessKeyAuthError("访问密钥尚未启用。", "disabled", 403);
    }

    const candidate = candidateKey.trim();
    const matched =
      candidate.length > 0 &&
      (envKey !== null
        ? constantTimeHexMatch(candidate, sha256Hex(envKey))
        : storedHash !== null && constantTimeHexMatch(candidate, storedHash));

    if (!matched) {
      const existing = this.failedAttempts.get(clientIp);
      if (!existing || now - existing.windowStart >= RATE_LIMIT_WINDOW_MS) {
        this.failedAttempts.set(clientIp, { count: 1, windowStart: now });
      } else {
        this.failedAttempts.set(clientIp, {
          count: existing.count + 1,
          windowStart: existing.windowStart,
        });
      }
      throw new AccessKeyAuthError("访问密钥无效，请检查后重试。", "invalid_credential", 401);
    }

    this.failedAttempts.delete(clientIp);
    const issued = this.issueSessionToken();
    return {
      cookieName: REINS_SESSION_COOKIE_NAME,
      token: issued.token,
      expiresAt: issued.expiresAt,
    };
  }
}

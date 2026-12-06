import * as NodeCrypto from "node:crypto";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import WebSocket from "ws";
import type { ReinsStore } from "./store.ts";
import type {
  RawAttachmentInput,
  StartOrContinueInput,
  StartOrContinueResult,
  T3Bridge,
  T3DiscoveryStatus,
  T3DomainEvent,
  T3ModelSelection,
  T3ProjectSummary,
  T3ProviderSummary,
  T3ThreadProjection,
  T3ThreadSummary,
} from "./types.ts";

const T3_ORIGIN_KV = "t3_origin";
const T3_ACCESS_TOKEN_SECRET = "t3_access_token";
const ORCHESTRATION_PROTOCOL_VERSION = "2";
const ACTIVE_RUN_STATUSES = new Set(["preparing", "starting", "running", "waiting"]);
const DEFAULT_RPC_TIMEOUT_MS = 25_000;

export interface PersistedT3Runtime {
  readonly version?: number;
  readonly pid?: number;
  readonly host?: string;
  readonly port?: number;
  readonly origin?: string;
  readonly devUrl?: string | null;
  readonly startedAt?: string;
  readonly serverVersion?: string;
}

export function normalizeHarnessAlias(raw: string | undefined | null): string {
  const val = (raw ?? "").trim().toLowerCase();
  if (!val) return "";
  if (val === "ag" || val === "agy" || val === "antigravity") return "antigravity";
  if (val === "claude" || val === "claude-code" || val === "cc" || val === "claudeagent") {
    return "claudeAgent";
  }
  if (val === "codex" || val === "cx") return "codex";
  if (val === "opencode" || val === "oc") return "opencode";
  if (val === "dsh" || val === "deepseek") return "dsh";
  if (val === "cb" || val === "codebuddy" || val === "workbuddy") return "codebuddy";
  if (val === "trae") return "trae";
  if (val === "qoder") return "qoder";
  return val;
}

function makeCommandId(): string {
  return `cmd_tr_${NodeCrypto.randomUUID().replace(/-/g, "")}`;
}

function makeMessageId(): string {
  return `msg_tr_${NodeCrypto.randomUUID().replace(/-/g, "")}`;
}

function makeThreadId(): string {
  return `thr_tr_${NodeCrypto.randomUUID().replace(/-/g, "").slice(0, 20)}`;
}

function makeProjectId(): string {
  return `prj_tr_${NodeCrypto.randomUUID().replace(/-/g, "").slice(0, 20)}`;
}

function defaultT3HomeDir(): string {
  const env = process.env.T3_HOME?.trim();
  if (env) return NodePath.resolve(env);
  return NodePath.join(NodeOS.homedir(), ".t3", "userdata");
}

function isPidAlive(pid: number | undefined): boolean {
  if (!pid || !Number.isFinite(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

export function extractPairingInput(rawInput: string): {
  readonly origin: string | null;
  readonly token: string;
} {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error("请提供 T3 Code 配对链接（Pairing URL）或配对 Token。");
  }
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    const parsed = new URL(trimmed);
    const hashParams = new URLSearchParams(parsed.hash.replace(/^#/, ""));
    const token =
      hashParams.get("token") ??
      parsed.searchParams.get("token") ??
      parsed.searchParams.get("pairingToken") ??
      "";
    if (!token.trim()) {
      throw new Error("配对链接中未找到 token 参数，请从官方 T3 Code 重新复制完整配对链接。");
    }
    return {
      origin: parsed.origin,
      token: token.trim(),
    };
  }
  return { origin: null, token: trimmed };
}

function extractRpcFailureMessage(exit: unknown): string {
  if (!exit || typeof exit !== "object") return "RPC request failed";
  const rec = exit as Record<string, unknown>;
  if (typeof rec.message === "string" && rec.message.trim()) return rec.message;
  const cause = rec.cause;
  if (Array.isArray(cause)) {
    for (const item of cause) {
      if (item && typeof item === "object") {
        const c = item as Record<string, unknown>;
        const err = (c.error ?? c.defect ?? c) as Record<string, unknown>;
        if (typeof err?.message === "string" && err.message.trim()) {
          return err.message;
        }
        if (typeof err?._tag === "string") {
          return `${err._tag}: ${JSON.stringify(err)}`;
        }
      }
    }
  }
  return `RPC failure: ${JSON.stringify(exit)}`;
}

interface PendingUnaryRequest {
  readonly resolve: (value: unknown) => void;
  readonly reject: (err: Error) => void;
  readonly timer: ReturnType<typeof setTimeout>;
}

interface ActiveStreamRequest {
  readonly tag: string;
  readonly payload: unknown;
  readonly onItem: (item: unknown) => void;
  readonly onClose?: () => void;
}

export interface T3ClientOptions {
  readonly store: ReinsStore;
  readonly explicitOrigin?: string | null;
  readonly t3HomeDir?: string | null;
}

export class T3RpcClient implements T3Bridge {
  private readonly store: ReinsStore;
  private readonly t3HomeDir: string;
  private explicitOrigin: string | null;

  private ws: WebSocket | null = null;
  private connected = false;
  private authenticated = false;
  private authPolicy: string | null = null;
  private lastError: string | null = null;
  private discoveredRuntime: PersistedT3Runtime | null = null;
  private stopped = false;

  private seq = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private reconnectAttempts = 0;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private connectingPromise: Promise<void> | null = null;

  private readonly pendingUnary = new Map<string, PendingUnaryRequest>();
  private readonly activeStreams = new Map<string, ActiveStreamRequest>();
  private readonly watchedThreads = new Set<string>();
  private readonly threadStreamIds = new Map<string, string>();
  private shellStreamId: string | null = null;
  private shellSnapshotLoaded = false;
  private shellReadyWaiters: Array<() => void> = [];

  private projectsMap = new Map<string, T3ProjectSummary>();
  private threadsMap = new Map<string, T3ThreadSummary>();
  private providersCache: T3ProviderSummary[] = [];

  private readonly domainListeners = new Set<(event: T3DomainEvent) => void>();

  constructor(options: T3ClientOptions) {
    this.store = options.store;
    this.t3HomeDir = options.t3HomeDir?.trim()
      ? NodePath.resolve(options.t3HomeDir.trim())
      : defaultT3HomeDir();
    this.explicitOrigin = options.explicitOrigin?.trim()
      ? options.explicitOrigin.trim().replace(/\/+$/, "")
      : null;
  }

  getConfiguredOrigin(): string | null {
    if (this.explicitOrigin) return this.explicitOrigin;
    const stored = this.store.getKv<string>(T3_ORIGIN_KV);
    return stored && stored.trim() ? stored.trim().replace(/\/+$/, "") : null;
  }

  setConfiguredOrigin(origin: string | null): void {
    const cleaned = origin?.trim() ? origin.trim().replace(/\/+$/, "") : null;
    this.explicitOrigin = cleaned;
    if (cleaned) {
      this.store.setKv(T3_ORIGIN_KV, cleaned);
    } else {
      this.store.deleteKv(T3_ORIGIN_KV);
    }
  }

  getStoredAccessToken(): string | null {
    return this.store.secrets.get(T3_ACCESS_TOKEN_SECRET);
  }

  readLocalRuntimeFile(): PersistedT3Runtime | null {
    const runtimeFile = NodePath.join(this.t3HomeDir, "server-runtime.json");
    if (!NodeFS.existsSync(runtimeFile)) {
      this.discoveredRuntime = null;
      return null;
    }
    try {
      const parsed = JSON.parse(NodeFS.readFileSync(runtimeFile, "utf8")) as PersistedT3Runtime;
      if (parsed.pid && !isPidAlive(parsed.pid)) {
        this.discoveredRuntime = null;
        return null;
      }
      this.discoveredRuntime = parsed;
      return parsed;
    } catch {
      this.discoveredRuntime = null;
      return null;
    }
  }

  getEffectiveOrigin(): string | null {
    const configured = this.getConfiguredOrigin();
    if (configured) return configured;
    const runtime = this.readLocalRuntimeFile();
    if (runtime?.origin) return runtime.origin.replace(/\/+$/, "");
    if (runtime?.host && runtime?.port) {
      const host = runtime.host === "0.0.0.0" ? "127.0.0.1" : runtime.host;
      return `http://${host}:${runtime.port}`;
    }
    return null;
  }

  async checkHttpSession(origin: string, token: string | null): Promise<{
    readonly reachable: boolean;
    readonly authenticated: boolean;
    readonly authPolicy: string | null;
    readonly error?: string;
  }> {
    try {
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch(`${origin}/api/auth/session`, {
        headers,
        signal: AbortSignal.timeout(3000),
      });
      if (!res.ok) {
        return {
          reachable: true,
          authenticated: false,
          authPolicy: null,
          error: `HTTP ${res.status}`,
        };
      }
      const data = (await res.json()) as {
        authenticated?: boolean;
        auth?: { policy?: string };
      };
      return {
        reachable: true,
        authenticated: Boolean(data.authenticated),
        authPolicy: data.auth?.policy ?? null,
      };
    } catch (err) {
      return {
        reachable: false,
        authenticated: false,
        authPolicy: null,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  async getDiscoveryStatus(): Promise<T3DiscoveryStatus> {
    const runtime = this.readLocalRuntimeFile();
    const configuredOrigin = this.getConfiguredOrigin();
    const discoveredOrigin = runtime?.origin
      ? runtime.origin.replace(/\/+$/, "")
      : runtime?.host && runtime?.port
        ? `http://${runtime.host === "0.0.0.0" ? "127.0.0.1" : runtime.host}:${runtime.port}`
        : null;
    const effectiveOrigin = configuredOrigin ?? discoveredOrigin;
    const token = this.getStoredAccessToken();
    let authenticated = this.authenticated;
    let authPolicy = this.authPolicy;
    if (effectiveOrigin && !this.connected) {
      const probe = await this.checkHttpSession(effectiveOrigin, token);
      authenticated = probe.authenticated;
      authPolicy = probe.authPolicy;
    }
    return {
      configuredOrigin,
      discoveredOrigin,
      effectiveOrigin,
      serverVersion: runtime?.serverVersion ?? null,
      pid: runtime?.pid ?? null,
      connected: this.connected,
      authenticated,
      paired: token !== null || authenticated,
      authPolicy,
      lastError: this.lastError,
      projectCount: this.projectsMap.size,
      providerCount: this.providersCache.length,
    };
  }

  async pair(rawInput: string, overrideOrigin?: string | null): Promise<T3DiscoveryStatus> {
    const { origin: parsedOrigin, token } = extractPairingInput(rawInput);
    const targetOrigin =
      overrideOrigin?.trim()?.replace(/\/+$/, "") ||
      parsedOrigin ||
      this.getEffectiveOrigin();
    if (!targetOrigin) {
      throw new Error(
        "未发现正在运行的官方 T3 Code 服务，且配对参数中不含服务地址。请先打开 T3 Code 桌面端或手动填写服务 Origin。",
      );
    }

    if (parsedOrigin && !this.explicitOrigin) {
      this.setConfiguredOrigin(targetOrigin);
    } else if (overrideOrigin?.trim()) {
      this.setConfiguredOrigin(targetOrigin);
    }

    // Try standard T3 Code OAuth bootstrap token exchange first.
    const body = new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
      subject_token: token,
      subject_token_type: "urn:t3:params:oauth:token-type:environment-bootstrap",
      requested_token_type: "urn:ietf:params:oauth:token-type:access_token",
      client_label: "t3-reins",
      client_device_type: "bot",
    });

    const tokenRes = await fetch(`${targetOrigin}/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Origin: targetOrigin,
      },
      body: body.toString(),
      signal: AbortSignal.timeout(8000),
    });

    if (tokenRes.ok) {
      const json = (await tokenRes.json()) as { access_token?: string };
      if (!json.access_token) {
        throw new Error("T3 Code 返回成功但缺少 access_token。");
      }
      this.store.secrets.set(T3_ACCESS_TOKEN_SECRET, json.access_token);
    } else {
      // Check if user pasted a raw bearer access token directly.
      const directCheck = await this.checkHttpSession(targetOrigin, token);
      if (directCheck.authenticated) {
        this.store.secrets.set(T3_ACCESS_TOKEN_SECRET, token);
      } else {
        const errBody = await tokenRes.text().catch(() => "");
        throw new Error(
          `配对失败 (HTTP ${tokenRes.status}): ${errBody || "配对链接已过期或已被使用，请在官方 T3 Code 重新生成。"}`,
        );
      }
    }

    this.lastError = null;
    await this.reconnectNow();
    return await this.getDiscoveryStatus();
  }

  async disconnect(): Promise<void> {
    this.store.secrets.remove(T3_ACCESS_TOKEN_SECRET);
    this.authenticated = false;
    this.closeSocket();
  }

  async createMobilePairingLink(
    publicBaseUrl: string,
    label?: string,
  ): Promise<{
    readonly pairingUrl: string;
    readonly deepLinkUrl: string;
    readonly expiresAt: string | null;
    readonly publicBaseUrl: string;
  }> {
    const origin = this.getEffectiveOrigin();
    if (!origin) {
      throw new Error("未连接到官方 T3 Code 服务，无法签发手机 App 配对链接。");
    }
    const token = this.getStoredAccessToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Origin: origin,
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const res = await fetch(`${origin}/api/auth/pairing-token`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        label: label?.trim() || "T3 Mobile App",
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`签发手机配对链接失败 (HTTP ${res.status}): ${errText || "请确认已先完成桌面端配对。"}`);
    }
    const data = (await res.json()) as { credential?: string; expiresAt?: string };
    if (!data.credential) {
      throw new Error("T3 Code 未返回 pairing credential。");
    }
    const cleanBase = publicBaseUrl.trim().replace(/\/+$/, "");
    const pairingUrl = `${cleanBase}/pair#token=${encodeURIComponent(data.credential)}`;
    const deepLinkUrl = `t3code://pair?pairingUrl=${encodeURIComponent(pairingUrl)}`;
    return {
      pairingUrl,
      deepLinkUrl,
      expiresAt: data.expiresAt ?? null,
      publicBaseUrl: cleanBase,
    };
  }

  async start(): Promise<void> {
    this.stopped = false;
    await this.connectOnce().catch((err) => {
      this.lastError = err instanceof Error ? err.message : String(err);
      this.scheduleReconnect();
    });
  }

  stop(): void {
    this.stopped = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.closeSocket();
  }

  async reconnectNow(): Promise<void> {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.closeSocket();
    await this.connectOnce();
  }

  private closeSocket(): void {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.removeAllListeners();
        this.ws.close();
      } catch {
        // Ignore close error.
      }
      this.ws = null;
    }
    this.connected = false;
    this.shellStreamId = null;
    this.shellSnapshotLoaded = false;
    this.threadStreamIds.clear();
    this.activeStreams.clear();
    for (const [id, pending] of this.pendingUnary.entries()) {
      clearTimeout(pending.timer);
      pending.reject(new Error("WebSocket connection closed"));
      this.pendingUnary.delete(id);
    }
  }

  private scheduleReconnect(): void {
    if (this.stopped || this.reconnectTimer) return;
    const delayMs = Math.min(1000 * Math.pow(1.6, this.reconnectAttempts), 15_000);
    this.reconnectAttempts += 1;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (this.stopped) return;
      void this.connectOnce().catch((err) => {
        this.lastError = err instanceof Error ? err.message : String(err);
        this.scheduleReconnect();
      });
    }, delayMs);
    this.reconnectTimer.unref();
  }

  private async connectOnce(): Promise<void> {
    if (this.connectingPromise) return this.connectingPromise;
    this.connectingPromise = this.doConnect().finally(() => {
      this.connectingPromise = null;
    });
    return this.connectingPromise;
  }

  private async doConnect(): Promise<void> {
    const origin = this.getEffectiveOrigin();
    if (!origin) {
      this.lastError = "未检测到本地官方 T3 Code 服务";
      return;
    }

    const token = this.getStoredAccessToken();
    const sessionCheck = await this.checkHttpSession(origin, token);
    this.authenticated = sessionCheck.authenticated;
    this.authPolicy = sessionCheck.authPolicy;

    if (!sessionCheck.reachable) {
      this.lastError = `无法连接到 T3 Code (${origin}): ${sessionCheck.error ?? "unreachable"}`;
      this.scheduleReconnect();
      return;
    }

    if (!sessionCheck.authenticated) {
      this.lastError = token
        ? "已保存的 T3 Code 凭据已失效或被撤销，请重新配对。"
        : "已发现官方 T3 Code 服务，等待输入配对链接 (Pairing URL)。";
      return;
    }

    const wsBase = origin.replace(/^http:/i, "ws:").replace(/^https:/i, "wss:");
    const wsUrl = `${wsBase}/ws?orchestrationProtocol=${ORCHESTRATION_PROTOCOL_VERSION}&clientSurface=web`;
    const headers: Record<string, string> = {
      Origin: origin,
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    await new Promise<void>((resolve, reject) => {
      const ws = new WebSocket(wsUrl, { headers });
      let settled = false;

      ws.once("open", () => {
        this.ws = ws;
        this.connected = true;
        this.reconnectAttempts = 0;
        this.lastError = null;
        settled = true;

        this.startShellSubscription();
        for (const threadId of this.watchedThreads) {
          this.ensureThreadSubscription(threadId);
        }
        void this.listProviders(false).catch(() => {});

        this.pingTimer = setInterval(() => {
          if (this.connected && this.ws?.readyState === WebSocket.OPEN) {
            void this.rpcCall("server.probe", {}).catch(() => {});
          }
        }, 25_000);
        this.pingTimer.unref();
        resolve();
      });

      ws.on("message", (data) => {
        this.handleIncomingFrame(typeof data === "string" ? data : data.toString("utf8"));
      });

      ws.on("close", (code, reason) => {
        const msg = `T3 WebSocket closed (${code}${reason ? `: ${reason.toString()}` : ""})`;
        if (!settled) {
          settled = true;
          this.lastError = msg;
          reject(new Error(msg));
        }
        if (this.ws === ws) {
          this.lastError = msg;
          this.closeSocket();
          this.scheduleReconnect();
        }
      });

      ws.on("error", (err) => {
        const msg = err instanceof Error ? err.message : String(err);
        this.lastError = msg;
        if (!settled) {
          settled = true;
          reject(err instanceof Error ? err : new Error(msg));
        }
      });
    });
  }

  private sendRaw(frame: unknown): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      throw new Error("未连接到 T3 Code WebSocket 服务。");
    }
    this.ws.send(JSON.stringify(frame));
  }

  private handleIncomingFrame(raw: string): void {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return;
    }
    const messages = Array.isArray(parsed) ? parsed : [parsed];
    for (const msg of messages) {
      if (!msg || typeof msg !== "object") continue;
      const env = msg as Record<string, unknown>;
      const tag = env._tag;
      if (tag === "Ping") {
        try {
          this.sendRaw({ _tag: "Pong" });
        } catch {
          // Ignore send failure on closing socket.
        }
        continue;
      }
      if (tag === "Chunk") {
        const requestId = String(env.requestId ?? "");
        const stream = this.activeStreams.get(requestId);
        if (stream && Array.isArray(env.values)) {
          for (const item of env.values) {
            try {
              stream.onItem(item);
            } catch {
              // Isolate listener exceptions.
            }
          }
          try {
            this.sendRaw({ _tag: "Ack", requestId });
          } catch {
            // Ignore Ack failure if socket closed.
          }
        }
        continue;
      }
      if (tag === "Exit") {
        const requestId = String(env.requestId ?? "");
        const exit = env.exit as Record<string, unknown> | undefined;
        const unary = this.pendingUnary.get(requestId);
        if (unary) {
          this.pendingUnary.delete(requestId);
          clearTimeout(unary.timer);
          if (exit?._tag === "Success") {
            unary.resolve(exit.value);
          } else {
            unary.reject(new Error(extractRpcFailureMessage(exit)));
          }
          continue;
        }
        const stream = this.activeStreams.get(requestId);
        if (stream) {
          this.activeStreams.delete(requestId);
          stream.onClose?.();
        }
        continue;
      }
    }
  }

  async rpcCall<T = unknown>(
    tag: string,
    payload: unknown,
    timeoutMs = DEFAULT_RPC_TIMEOUT_MS,
  ): Promise<T> {
    if (!this.connected || !this.ws || this.ws.readyState !== WebSocket.OPEN) {
      await this.connectOnce();
    }
    if (!this.connected || !this.ws || this.ws.readyState !== WebSocket.OPEN) {
      throw new Error(this.lastError ?? "尚未连接到官方 T3 Code，请先在控制面板完成配对。");
    }
    const id = String(++this.seq);
    return await new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pendingUnary.delete(id);
        reject(new Error(`RPC ${tag} timed out after ${timeoutMs}ms`));
      }, timeoutMs);
      this.pendingUnary.set(id, {
        resolve: resolve as (v: unknown) => void,
        reject,
        timer,
      });
      try {
        this.sendRaw({
          _tag: "Request",
          id,
          tag,
          payload,
          headers: [],
        });
      } catch (err) {
        clearTimeout(timer);
        this.pendingUnary.delete(id);
        reject(err instanceof Error ? err : new Error(String(err)));
      }
    });
  }

  private rpcStream(
    tag: string,
    payload: unknown,
    onItem: (item: unknown) => void,
    onClose?: () => void,
  ): string {
    const id = String(++this.seq);
    this.activeStreams.set(id, { tag, payload, onItem, onClose });
    this.sendRaw({
      _tag: "Request",
      id,
      tag,
      payload,
      headers: [],
    });
    return id;
  }

  private startShellSubscription(): void {
    if (!this.connected || this.shellStreamId) return;
    try {
      this.shellStreamId = this.rpcStream(
        "orchestration.subscribeShell",
        { omitIdleSubagents: true },
        (rawItem) => {
          const item = rawItem as Record<string, unknown>;
          const kind = item.kind;
          if (kind === "snapshot" && item.snapshot && typeof item.snapshot === "object") {
            const snap = item.snapshot as {
              projects?: Array<Record<string, unknown>>;
              threads?: Array<Record<string, unknown>>;
            };
            this.projectsMap.clear();
            for (const p of snap.projects ?? []) {
              const id = String(p.id ?? p.projectId ?? "");
              if (!id) continue;
              this.projectsMap.set(id, {
                projectId: id,
                title: String(p.title ?? id),
                workspaceRoot: String(p.workspaceRoot ?? ""),
                defaultModelSelection: (p.defaultModelSelection as T3ModelSelection | null) ?? null,
              });
            }
            this.threadsMap.clear();
            for (const t of snap.threads ?? []) {
              const id = String(t.id ?? "");
              if (!id) continue;
              this.threadsMap.set(id, {
                id,
                projectId: String(t.projectId ?? ""),
                title: String(t.title ?? ""),
                updatedAt: typeof t.updatedAt === "string" ? t.updatedAt : undefined,
              });
            }
            this.shellSnapshotLoaded = true;
            const waiters = this.shellReadyWaiters.splice(0, this.shellReadyWaiters.length);
            for (const resolve of waiters) resolve();
            return;
          }
          if (kind === "project.updated" && item.project && typeof item.project === "object") {
            const p = item.project as Record<string, unknown>;
            const id = String(p.id ?? p.projectId ?? "");
            if (id) {
              this.projectsMap.set(id, {
                projectId: id,
                title: String(p.title ?? id),
                workspaceRoot: String(p.workspaceRoot ?? ""),
                defaultModelSelection: (p.defaultModelSelection as T3ModelSelection | null) ?? null,
              });
            }
            return;
          }
          if (kind === "project.removed") {
            this.projectsMap.delete(String(item.projectId ?? ""));
            return;
          }
          if (kind === "thread.updated" && item.thread && typeof item.thread === "object") {
            const t = item.thread as Record<string, unknown>;
            const id = String(t.id ?? "");
            if (id) {
              if (item.location === "archive") {
                this.threadsMap.delete(id);
              } else {
                this.threadsMap.set(id, {
                  id,
                  projectId: String(t.projectId ?? ""),
                  title: String(t.title ?? ""),
                  updatedAt: typeof t.updatedAt === "string" ? t.updatedAt : undefined,
                });
              }
            }
            return;
          }
          if (kind === "thread.removed") {
            this.threadsMap.delete(String(item.threadId ?? ""));
          }
        },
        () => {
          this.shellStreamId = null;
        },
      );
    } catch {
      this.shellStreamId = null;
    }
  }

  private ensureThreadSubscription(threadId: string): void {
    this.watchedThreads.add(threadId);
    if (!this.connected || this.threadStreamIds.has(threadId)) return;
    try {
      const id = this.rpcStream(
        "orchestration.subscribeThread",
        { threadId },
        (rawItem) => {
          const item = rawItem as Record<string, unknown>;
          if (item.kind === "event" && item.event && typeof item.event === "object") {
            const ev = item.event as {
              type?: string;
              threadId?: string;
              payload?: Record<string, unknown>;
            };
            if (ev.type) {
              const domainEvent: T3DomainEvent = {
                type: ev.type,
                threadId: String(ev.threadId ?? threadId),
                payload: (ev.payload ?? {}) as Record<string, unknown>,
              };
              for (const listener of this.domainListeners) {
                try {
                  listener(domainEvent);
                } catch {
                  // Isolate listener errors.
                }
              }
            }
          }
        },
        () => {
          this.threadStreamIds.delete(threadId);
        },
      );
      this.threadStreamIds.set(threadId, id);
    } catch {
      // Will retry on reconnect.
    }
  }

  async watchThread(threadId: string): Promise<void> {
    this.ensureThreadSubscription(threadId);
  }

  onDomainEvent(listener: (event: T3DomainEvent) => void): () => void {
    this.domainListeners.add(listener);
    return () => {
      this.domainListeners.delete(listener);
    };
  }

  async waitForShellReady(timeoutMs = 8_000): Promise<void> {
    if (!this.connected) {
      await this.connectOnce().catch(() => {});
    }
    if (!this.connected) {
      throw new Error(this.lastError ?? "尚未连接到官方 T3 Code，请先启动 T3 Code 并完成配对。");
    }
    if (this.shellSnapshotLoaded) return;
    await new Promise<void>((resolve, reject) => {
      const onReady = () => {
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(() => {
        this.shellReadyWaiters = this.shellReadyWaiters.filter((w) => w !== onReady);
        if (this.shellSnapshotLoaded) {
          resolve();
        } else {
          reject(new Error(`等待官方 T3 Code 初始项目快照超时 (${timeoutMs}ms)`));
        }
      }, timeoutMs);
      this.shellReadyWaiters.push(onReady);
    });
  }

  async listProjects(): Promise<ReadonlyArray<T3ProjectSummary>> {
    if (!this.connected) {
      await this.connectOnce().catch(() => {});
    }
    if (!this.shellSnapshotLoaded && this.connected) {
      await this.waitForShellReady(3_000).catch(() => {});
    }
    return Array.from(this.projectsMap.values());
  }

  async createProject(input: {
    readonly title: string;
    readonly workspaceRoot: string;
  }): Promise<T3ProjectSummary> {
    const title = input.title.trim();
    const workspaceRoot = input.workspaceRoot.trim();
    if (!title || !workspaceRoot) {
      throw new Error("Project title and workspaceRoot are required.");
    }
    const projectId = makeProjectId();
    const res = await this.rpcCall<Record<string, unknown>>("projects.mutate", {
      type: "project.create",
      commandId: makeCommandId(),
      projectId,
      title,
      workspaceRoot,
    });
    const createdId = String(res?.id ?? res?.projectId ?? projectId);
    const summary: T3ProjectSummary = {
      projectId: createdId,
      title: String(res?.title ?? title),
      workspaceRoot: String(res?.workspaceRoot ?? workspaceRoot),
      defaultModelSelection: (res?.defaultModelSelection as T3ModelSelection | null) ?? null,
    };
    this.projectsMap.set(createdId, summary);
    return summary;
  }

  async resolveProject(projectIdOrName?: string | null): Promise<T3ProjectSummary> {
    const projects = await this.listProjects();
    if (projects.length === 0) {
      throw new Error("官方 T3 Code 中还没有项目，请先在 T3 Code 里打开或添加一个项目。");
    }
    const query = (projectIdOrName ?? "").trim();
    if (!query) return projects[0]!;
    const exact = projects.find((p) => p.projectId === query);
    if (exact) return exact;
    const lower = query.toLowerCase();
    const matched = projects.find(
      (p) =>
        p.title.toLowerCase() === lower ||
        p.workspaceRoot.toLowerCase() === lower ||
        NodePath.basename(p.workspaceRoot).toLowerCase() === lower ||
        p.title.toLowerCase().includes(lower),
    );
    if (matched) return matched;
    throw new Error(`未找到匹配项目 "${query}"。`);
  }

  async listProviders(refresh = false): Promise<ReadonlyArray<T3ProviderSummary>> {
    if (refresh) {
      const refreshed = await this.rpcCall<{ providers?: T3ProviderSummary[] }>(
        "server.refreshProviders",
        {},
      );
      if (Array.isArray(refreshed?.providers)) {
        this.providersCache = refreshed.providers;
        return this.providersCache;
      }
    }
    const cfg = await this.rpcCall<{ providers?: T3ProviderSummary[] }>("server.getConfig", {});
    this.providersCache = Array.isArray(cfg?.providers) ? cfg.providers : [];
    return this.providersCache;
  }

  async resolveModelSelection(input: {
    readonly requestedHarness?: string | null;
    readonly requestedModel?: string | null;
    readonly effort?: string | null;
  }): Promise<T3ModelSelection> {
    const providers =
      this.providersCache.length > 0 ? this.providersCache : await this.listProviders(false);
    const enabled = providers.filter((p) => p.enabled && p.installed);
    const pool = enabled.length > 0 ? enabled : providers.filter((p) => p.enabled);
    if (pool.length === 0) {
      throw new Error("官方 T3 Code 中没有可用的已启用 Provider（例如 Codex / Claude Code）。");
    }

    const rawTarget = (input.requestedHarness ?? "").trim();
    const normalizedTarget = normalizeHarnessAlias(rawTarget) || rawTarget.toLowerCase();
    const matchedProvider = normalizedTarget
      ? (pool.find(
          (p) =>
            p.instanceId.toLowerCase() === normalizedTarget ||
            p.driver.toLowerCase() === normalizedTarget ||
            p.driver.toLowerCase().includes(normalizedTarget) ||
            (p.displayName ?? "").toLowerCase().includes(normalizedTarget),
        ) ??
        pool.find((p) => p.status === "ready") ??
        pool[0]!)
      : (pool.find((p) => p.status === "ready") ?? pool[0]!);

    const requestedModel = (input.requestedModel ?? "").trim();
    const matchedModel =
      requestedModel.length > 0
        ? (matchedProvider.models.find(
            (m) =>
              m.slug.toLowerCase() === requestedModel.toLowerCase() ||
              m.name.toLowerCase() === requestedModel.toLowerCase(),
          )?.slug ?? requestedModel)
        : (matchedProvider.models.find((m) => m.isDefault)?.slug ??
          matchedProvider.models[0]?.slug ??
          "default");

    const options =
      input.effort && input.effort.trim().length > 0
        ? ([{ id: "reasoningEffort", value: input.effort.trim() }] as const)
        : undefined;

    return {
      instanceId: matchedProvider.instanceId,
      model: matchedModel,
      ...(options ? { options } : {}),
    };
  }

  async listThreads(projectId?: string | null): Promise<ReadonlyArray<T3ThreadSummary>> {
    await this.listProjects();
    const all = Array.from(this.threadsMap.values());
    return projectId ? all.filter((t) => t.projectId === projectId) : all;
  }

  async getThreadProjection(threadId: string): Promise<T3ThreadProjection> {
    return await this.rpcCall<T3ThreadProjection>("orchestration.getThreadProjection", {
      threadId,
    });
  }

  private async persistImageAttachments(
    threadId: string,
    messageId: string,
    rawAttachments: ReadonlyArray<RawAttachmentInput> | undefined,
  ): Promise<Array<Record<string, unknown>>> {
    if (!rawAttachments || rawAttachments.length === 0) return [];
    const imageItems = rawAttachments
      .filter((a) => a.isImage)
      .map((a) => {
        const mime = a.mimeType.startsWith("image/") ? a.mimeType.toLowerCase() : "image/png";
        const b64 = Buffer.from(a.bytes).toString("base64");
        return {
          type: "image" as const,
          name: a.name.slice(0, 255),
          mimeType: mime,
          sizeBytes: a.bytes.byteLength,
          dataUrl: `data:${mime};base64,${b64}`,
        };
      });
    if (imageItems.length === 0) return [];
    try {
      const persisted = await this.rpcCall<Array<Record<string, unknown>>>(
        "assets.persistChatAttachments",
        {
          threadId,
          messageId,
          attachments: imageItems,
        },
      );
      return Array.isArray(persisted) ? persisted : [];
    } catch {
      return [];
    }
  }

  async startOrContinueThread(input: StartOrContinueInput): Promise<StartOrContinueResult> {
    const project = await this.resolveProject(input.projectId);
    const modelSelection = await this.resolveModelSelection({
      requestedHarness: input.requestedHarness,
      requestedModel: input.requestedModel,
      effort: input.effort,
    });

    if (input.threadId) {
      const targetThreadId = input.threadId;
      const messageId = makeMessageId();
      const attachments = await this.persistImageAttachments(
        targetThreadId,
        messageId,
        input.rawAttachments,
      );
      this.ensureThreadSubscription(targetThreadId);

      const projection = await this.getThreadProjection(targetThreadId);
      const activeRun = projection.runs
        .filter((r) => ACTIVE_RUN_STATUSES.has(r.status))
        .sort((a, b) => b.ordinal - a.ordinal)[0];

      const mode = input.sendMode ?? "auto";
      const startsNewTurn = input.freshContext === true;
      let dispatchMode: Record<string, unknown>;
      if (!startsNewTurn && (mode === "steer" || mode === "restart" || mode === "auto") && activeRun) {
        dispatchMode = {
          type: mode === "restart" ? "restart_active" : "steer_active",
          targetRunId: activeRun.id,
        };
      } else {
        dispatchMode = {
          type:
            mode === "queue" || (startsNewTurn && activeRun)
              ? "queue_after_active"
              : "start_immediately",
        };
      }

      await this.rpcCall("orchestration.dispatchCommand", {
        type: "message.dispatch",
        commandId: makeCommandId(),
        threadId: targetThreadId,
        messageId,
        text: input.prompt,
        attachments,
        modelSelection,
        ...(input.freshContext ? { freshContext: true } : {}),
        ...(mode === "auto" ? { deliveryIntent: "auto" } : {}),
        ...(mode === "queue" ? { explicitQueue: true } : {}),
        dispatchMode,
        createdBy: "user",
        creationSource: "server",
      });

      const updated = await this.getThreadProjection(targetThreadId).catch(() => projection);
      const latestRun = updated.runs.slice().sort((a, b) => b.ordinal - a.ordinal)[0];
      return {
        threadId: targetThreadId,
        runId: latestRun?.id ?? null,
        projectId: project.projectId,
        workspaceRoot: project.workspaceRoot,
        providerInstanceId: modelSelection.instanceId,
        model: modelSelection.model,
      };
    }

    const threadId = makeThreadId();
    const messageId = makeMessageId();
    const attachments = await this.persistImageAttachments(
      threadId,
      messageId,
      input.rawAttachments,
    );
    this.ensureThreadSubscription(threadId);
    const title = input.title?.trim() || input.prompt.trim().slice(0, 60) || "OpenReins Task";

    const launchRes = await this.rpcCall<{
      threadId: string;
      projection?: T3ThreadProjection;
    }>("orchestration.launchThread", {
      commandId: makeCommandId(),
      threadId,
      projectId: project.projectId,
      title,
      generateTitle: !input.title,
      modelSelection,
      runtimeMode: input.runtimeMode ?? "full-access",
      interactionMode: input.interactionMode ?? "default",
      workspaceStrategy: { type: "root" },
      initialMessage: {
        messageId,
        text: input.prompt,
        attachments,
      },
    });

    const latestRun = launchRes.projection?.runs?.slice().sort((a, b) => b.ordinal - a.ordinal)[0];
    return {
      threadId: launchRes.threadId || threadId,
      runId: latestRun?.id ?? null,
      projectId: project.projectId,
      workspaceRoot: project.workspaceRoot,
      providerInstanceId: modelSelection.instanceId,
      model: modelSelection.model,
    };
  }

  async respondToRuntimeRequest(input: {
    readonly threadId: string;
    readonly requestId: string;
    readonly decision?: unknown;
    readonly feedback?: string;
    readonly answers?: Record<string, unknown>;
  }): Promise<void> {
    await this.rpcCall("orchestration.dispatchCommand", {
      type: "runtime-request.respond",
      commandId: makeCommandId(),
      threadId: input.threadId,
      requestId: input.requestId,
      ...(input.decision !== undefined ? { decision: input.decision } : {}),
      ...(input.feedback !== undefined ? { feedback: input.feedback } : {}),
      ...(input.answers !== undefined ? { answers: input.answers } : {}),
    });
  }

  async dismissUserInput(input: {
    readonly threadId: string;
    readonly requestId: string;
  }): Promise<void> {
    await this.rpcCall("orchestration.dispatchCommand", {
      type: "thread.user-input.dismiss",
      commandId: makeCommandId(),
      threadId: input.threadId,
      requestId: input.requestId,
    });
  }

  async interruptThread(threadId: string): Promise<void> {
    const projection = await this.getThreadProjection(threadId);
    const activeRun = projection.runs
      .filter((r) => ACTIVE_RUN_STATUSES.has(r.status))
      .sort((a, b) => b.ordinal - a.ordinal)[0];
    if (!activeRun) return;
    await this.rpcCall("orchestration.dispatchCommand", {
      type: "run.interrupt",
      commandId: makeCommandId(),
      threadId,
      runId: activeRun.id,
    });
  }

  async forceStopThread(threadId: string): Promise<void> {
    await this.rpcCall("orchestration.forceStopThread", { threadId });
  }
}

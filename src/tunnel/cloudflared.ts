import * as NodeChildProcess from "node:child_process";
import * as NodeCrypto from "node:crypto";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import { buildSuggestedHostname, deriveDeviceSlug } from "../guides/setupGuides.ts";
import type { ReinsStore } from "../store.ts";
import type {
  TunnelConfigInput,
  TunnelMode,
  TunnelProtocol,
  TunnelRuntimeState,
  TunnelStatus,
} from "../types.ts";

const CF_TUNNEL_CONFIG_KV = "cf_tunnel_config";
const CF_TUNNEL_TOKEN_SECRET = "cf_tunnel_token";
const SECRET_MASK = "••••••••";
const FORCE_KILL_AFTER_MS = 5_000;
const READINESS_INTERVAL_MS = 15_000;
const RESTART_BASE_MS = 1_500;
const RESTART_MAX_MS = 60_000;
const METRICS_LINE_RE = /\bStarting metrics server on (127\.0\.0\.1:\d+)\/metrics\b/u;
const QUICK_TUNNEL_URL_RE = /https:\/\/[a-z0-9-]+\.trycloudflare\.com/iu;
const PROTOCOL_RE = /\bprotocol=(\w+)/u;
const REGISTERED_RE = /\bRegistered tunnel connection\b/iu;
const QUIC_TIMEOUT_RE =
  /\b(?:timeout: no recent network activity|initial tunnel connection failed)\b/iu;

const CLOUDFLARED_VERSION = "2026.10.4";
const RELEASE_ASSETS: Record<
  string,
  { readonly url: string; readonly sha256: string; readonly archive: "tgz" | "binary" }
> = {
  "darwin-arm64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-darwin-arm64.tgz`,
    sha256: "68b6bc4080ac1330234db2a9002d07f98b000537a1bd531a687b660d4160fa7f",
    archive: "tgz",
  },
  "darwin-x64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-darwin-amd64.tgz`,
    sha256: "f11fbef4207d715892331917dafd437f032cf4b7137ed64dea3008338c1c613d",
    archive: "tgz",
  },
  "linux-arm64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-linux-arm64`,
    sha256: "2b7203b4fb0ba28a0c1e12f8855ce2c25f76d266a8d5edafac5540b6812acff6",
    archive: "binary",
  },
  "linux-x64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-linux-amd64`,
    sha256: "ae5e8add7884b0531d66bbca4570d1de491ff6da51e4ebe7eb160cdf241d9e42",
    archive: "binary",
  },
  "win32-x64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-windows-amd64.exe`,
    sha256: "411b16d40c8d872243efeb52c550053d00af0a8a97fbb32e730fb8aba429eaa8",
    archive: "binary",
  },
  "win32-arm64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-windows-amd64.exe`,
    sha256: "411b16d40c8d872243efeb52c550053d00af0a8a97fbb32e730fb8aba429eaa8",
    archive: "binary",
  },
};

interface StoredTunnelConfig {
  readonly mode: TunnelMode;
  readonly namedHostname: string | null;
  readonly externalUrl: string | null;
  readonly autoStart: boolean;
  readonly protocol: TunnelProtocol;
}

interface RuntimeTunnelState {
  status: TunnelRuntimeState;
  publicUrl: string | null;
  activeProtocol: string | null;
  pid: number | null;
  readyConnections: number | null;
  lastError: string | null;
  metricsAddress: string | null;
  http2Fallback: boolean;
}

const DEFAULT_CONFIG: StoredTunnelConfig = {
  mode: "off",
  namedHostname: null,
  externalUrl: null,
  autoStart: false,
  protocol: "auto",
};

function createInitialRuntime(): RuntimeTunnelState {
  return {
    status: "stopped",
    publicUrl: null,
    activeProtocol: null,
    pid: null,
    readyConnections: null,
    lastError: null,
    metricsAddress: null,
    http2Fallback: false,
  };
}

export function normalizeHostname(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const trimmed = raw
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "");
  return trimmed.length > 0 ? trimmed : null;
}

export function normalizeExternalUrl(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withScheme).origin;
  } catch {
    return null;
  }
}

function readCommandVersion(binPath: string): string | null {
  try {
    const out = NodeChildProcess.execFileSync(binPath, ["--version"], {
      encoding: "utf8",
      timeout: 3000,
    });
    const m = /cloudflared version ([^\s(]+)/i.exec(out);
    return m?.[1] ?? out.trim().split("\n")[0]?.slice(0, 64) ?? null;
  } catch {
    return null;
  }
}

function findInPath(exeName: string): string | null {
  const pathEnv = process.env.PATH ?? "";
  for (const dir of pathEnv.split(NodePath.delimiter)) {
    if (!dir) continue;
    const candidate = NodePath.join(dir, exeName);
    if (NodeFS.existsSync(candidate)) {
      try {
        NodeFS.accessSync(candidate, NodeFS.constants.X_OK);
        return candidate;
      } catch {
        // Not executable.
      }
    }
  }
  return null;
}

function findInT3UserdataReadonly(exeName: string): string | null {
  const base = NodePath.join(NodeOS.homedir(), ".t3", "userdata", "tools", "cloudflared");
  if (!NodeFS.existsSync(base)) return null;
  try {
    const versions = NodeFS.readdirSync(base);
    for (const ver of versions) {
      const candidate = NodePath.join(base, ver, `${process.platform}-${process.arch}`, exeName);
      if (NodeFS.existsSync(candidate)) {
        try {
          NodeFS.accessSync(candidate, NodeFS.constants.X_OK);
          return candidate;
        } catch {
          // Ignore non-executable.
        }
      }
    }
  } catch {
    // Ignore read error.
  }
  return null;
}

export class CloudflareTunnelManager {
  private readonly store: ReinsStore;
  private readonly dataDir: string;
  private localPort: number;
  private runtime: RuntimeTunnelState = createInitialRuntime();
  private child: NodeChildProcess.ChildProcess | null = null;
  private metricsTimer: ReturnType<typeof setInterval> | null = null;
  private restartTimer: ReturnType<typeof setTimeout> | null = null;
  private generation = 0;
  private desiredRunning = false;

  constructor(options: { readonly store: ReinsStore; readonly dataDir: string; readonly localPort: number }) {
    this.store = options.store;
    this.dataDir = options.dataDir;
    this.localPort = options.localPort;
  }

  setLocalPort(port: number): void {
    this.localPort = port;
  }

  private readConfig(): StoredTunnelConfig {
    const saved = this.store.getKv<StoredTunnelConfig>(CF_TUNNEL_CONFIG_KV);
    return {
      mode: saved?.mode ?? DEFAULT_CONFIG.mode,
      namedHostname: saved?.namedHostname ?? null,
      externalUrl: saved?.externalUrl ?? null,
      autoStart: saved?.autoStart ?? false,
      protocol: saved?.protocol ?? "auto",
    };
  }

  detectCloudflared(): {
    readonly available: boolean;
    readonly path: string | null;
    readonly version: string | null;
  } {
    const exeName = process.platform === "win32" ? "cloudflared.exe" : "cloudflared";
    const managed = NodePath.join(this.dataDir, "bin", exeName);
    const candidates = [
      managed,
      findInPath(exeName),
      findInT3UserdataReadonly(exeName),
    ].filter((v): v is string => Boolean(v));

    for (const candidate of candidates) {
      if (NodeFS.existsSync(candidate)) {
        const version = readCommandVersion(candidate);
        if (version) {
          return { available: true, path: candidate, version };
        }
      }
    }
    return { available: false, path: null, version: null };
  }

  async installCloudflared(): Promise<{ readonly path: string; readonly version: string | null }> {
    const existing = this.detectCloudflared();
    if (existing.available && existing.path) {
      return { path: existing.path, version: existing.version };
    }
    const key = `${process.platform}-${process.arch}`;
    const asset = RELEASE_ASSETS[key];
    if (!asset) {
      throw new Error(`暂不支持自动安装 ${key} 架构的 cloudflared，请手动安装。`);
    }

    const binDir = NodePath.join(this.dataDir, "bin");
    NodeFS.mkdirSync(binDir, { recursive: true, mode: 0o700 });
    const exeName = process.platform === "win32" ? "cloudflared.exe" : "cloudflared";
    const targetPath = NodePath.join(binDir, exeName);

    const res = await fetch(asset.url, { signal: AbortSignal.timeout(120_000) });
    if (!res.ok) {
      throw new Error(`下载 cloudflared 失败 (HTTP ${res.status})`);
    }
    const bytes = Buffer.from(await res.arrayBuffer());
    const digest = NodeCrypto.createHash("sha256").update(bytes).digest("hex");
    if (digest !== asset.sha256) {
      throw new Error(`cloudflared 校验失败 (SHA-256 mismatch: ${digest})`);
    }

    if (asset.archive === "tgz") {
      const tmpTgz = NodePath.join(binDir, `cloudflared-${Date.now()}.tgz`);
      NodeFS.writeFileSync(tmpTgz, bytes);
      try {
        NodeChildProcess.execFileSync("tar", ["-xzf", tmpTgz, "-C", binDir], { timeout: 15_000 });
      } finally {
        try {
          NodeFS.unlinkSync(tmpTgz);
        } catch {
          // Ignore cleanup error.
        }
      }
    } else {
      NodeFS.writeFileSync(targetPath, bytes);
    }
    if (process.platform !== "win32") {
      NodeFS.chmodSync(targetPath, 0o755);
    }
    const version = readCommandVersion(targetPath);
    if (!version) {
      throw new Error("cloudflared 下载完成但可执行验证失败。");
    }
    return { path: targetPath, version };
  }

  getStatus(): TunnelStatus {
    const cfg = this.readConfig();
    const detected = this.detectCloudflared();
    const hasNamedToken = Boolean(this.store.secrets.get(CF_TUNNEL_TOKEN_SECRET));
    const effectiveStatus: TunnelRuntimeState =
      cfg.mode === "external"
        ? cfg.externalUrl
          ? "running"
          : "error"
        : this.runtime.status;
    const effectivePublicUrl =
      cfg.mode === "external"
        ? cfg.externalUrl
        : cfg.mode === "named" && !this.runtime.publicUrl && cfg.namedHostname
          ? this.runtime.status === "running"
            ? `https://${cfg.namedHostname}`
            : null
          : this.runtime.publicUrl;

    const deviceSlug = deriveDeviceSlug();
    const suggestedHostname = buildSuggestedHostname(deviceSlug);

    return {
      mode: cfg.mode,
      status: effectiveStatus,
      publicUrl: effectivePublicUrl,
      namedHostname: cfg.namedHostname,
      externalUrl: cfg.externalUrl,
      hasNamedToken,
      autoStart: cfg.autoStart,
      protocol: cfg.protocol,
      activeProtocol: this.runtime.activeProtocol,
      pid: this.runtime.pid,
      readyConnections: this.runtime.readyConnections,
      lastError:
        cfg.mode === "external" && !cfg.externalUrl
          ? "外部隧道模式需要填写公网 HTTPS URL。"
          : this.runtime.lastError,
      cloudflaredAvailable: detected.available,
      cloudflaredVersion: detected.version,
      cloudflaredPath: detected.path,
      deviceSlug,
      suggestedHostname,
    };
  }

  private async stopActiveProcess(): Promise<void> {
    this.generation += 1;
    if (this.restartTimer) {
      clearTimeout(this.restartTimer);
      this.restartTimer = null;
    }
    if (this.metricsTimer) {
      clearInterval(this.metricsTimer);
      this.metricsTimer = null;
    }
    const active = this.child;
    this.child = null;
    if (active) {
      await new Promise<void>((resolve) => {
        let finished = false;
        const done = () => {
          if (finished) return;
          finished = true;
          resolve();
        };
        const forceTimer = setTimeout(() => {
          try {
            active.kill("SIGKILL");
          } catch {
            // Ignore kill error.
          }
          done();
        }, FORCE_KILL_AFTER_MS);
        active.once("exit", () => {
          clearTimeout(forceTimer);
          done();
        });
        try {
          active.kill("SIGTERM");
        } catch {
          clearTimeout(forceTimer);
          done();
        }
      });
    }
    this.runtime = {
      ...this.runtime,
      status: "stopped",
      publicUrl: null,
      activeProtocol: null,
      pid: null,
      readyConnections: null,
      metricsAddress: null,
    };
  }

  private async pollMetrics(metricsAddress: string, cfg: StoredTunnelConfig): Promise<void> {
    try {
      const readyRes = await fetch(`http://${metricsAddress}/ready`, {
        signal: AbortSignal.timeout(3000),
      });
      if (readyRes.ok) {
        const body = (await readyRes.json()) as { readyConnections?: number };
        if (typeof body.readyConnections === "number") {
          this.runtime.readyConnections = body.readyConnections;
        }
      }
    } catch {
      // Ignore transient metrics read errors.
    }

    if (cfg.mode === "named" && !cfg.namedHostname) {
      try {
        const cfgRes = await fetch(`http://${metricsAddress}/config`, {
          signal: AbortSignal.timeout(3000),
        });
        if (cfgRes.ok) {
          const data = (await cfgRes.json()) as {
            config?: { ingress?: Array<{ hostname?: string }> | null };
          };
          for (const rule of data.config?.ingress ?? []) {
            if (rule.hostname) {
              const normalized = normalizeHostname(rule.hostname);
              if (normalized) {
                this.runtime.publicUrl = `https://${normalized}`;
                break;
              }
            }
          }
        }
      } catch {
        // Ignore config metrics read failure.
      }
    }

    if (
      this.runtime.readyConnections !== null &&
      this.runtime.readyConnections > 0 &&
      (cfg.mode === "named" || this.runtime.publicUrl !== null)
    ) {
      this.runtime.status = "running";
    }
  }

  private async launchOnce(cfg: StoredTunnelConfig, gen: number): Promise<void> {
    if (cfg.mode === "off" || cfg.mode === "external") return;

    const token = cfg.mode === "named" ? this.store.secrets.get(CF_TUNNEL_TOKEN_SECRET) : null;
    if (cfg.mode === "named" && !token) {
      this.runtime.status = "error";
      this.runtime.lastError = "固定域名隧道模式需要填写 Cloudflare Tunnel Token。";
      throw new Error(this.runtime.lastError);
    }

    let detected = this.detectCloudflared();
    if (!detected.available || !detected.path) {
      const installed = await this.installCloudflared();
      detected = { available: true, path: installed.path, version: installed.version };
    }
    const exePath = detected.path!;

    const useHttp2 =
      cfg.protocol === "http2" || (cfg.protocol === "auto" && this.runtime.http2Fallback);
    const protocolArgs =
      cfg.protocol === "quic" ? ["--protocol", "quic"] : useHttp2 ? ["--protocol", "http2"] : [];

    const args =
      cfg.mode === "quick"
        ? [
            "tunnel",
            "--no-autoupdate",
            "--loglevel",
            "info",
            "--metrics",
            "127.0.0.1:0",
            ...protocolArgs,
            "--url",
            `http://127.0.0.1:${this.localPort}`,
          ]
        : [
            "tunnel",
            "--no-autoupdate",
            "--loglevel",
            "info",
            "--metrics",
            "127.0.0.1:0",
            ...protocolArgs,
            "run",
          ];

    const startedAt = Date.now();
    const child = NodeChildProcess.spawn(exePath, args, {
      stdio: ["ignore", "pipe", "pipe"],
      shell: false,
      env: {
        ...process.env,
        ...(cfg.mode === "named" && token ? { TUNNEL_TOKEN: token } : {}),
      },
    });

    this.child = child;
    this.runtime = {
      ...createInitialRuntime(),
      http2Fallback: this.runtime.http2Fallback,
      status: "starting",
      pid: child.pid ?? null,
      publicUrl: cfg.mode === "named" && cfg.namedHostname ? `https://${cfg.namedHostname}` : null,
    };

    const handleChunk = (chunk: Buffer | string) => {
      if (this.generation !== gen) return;
      const lines = chunk.toString("utf8").split(/\r?\n/);
      for (const line of lines) {
        if (!line) continue;
        const metricsMatch = METRICS_LINE_RE.exec(line);
        if (metricsMatch?.[1]) {
          this.runtime.metricsAddress = metricsMatch[1];
        }
        if (cfg.mode === "quick") {
          const urlMatch = QUICK_TUNNEL_URL_RE.exec(line);
          if (urlMatch?.[0]) {
            this.runtime.publicUrl = urlMatch[0];
            this.runtime.status = "running";
            this.runtime.lastError = null;
          }
        }
        const protoMatch = PROTOCOL_RE.exec(line);
        if (protoMatch?.[1]) {
          this.runtime.activeProtocol = protoMatch[1];
        }
        if (REGISTERED_RE.test(line) && (cfg.mode === "named" || this.runtime.publicUrl !== null)) {
          this.runtime.status = "running";
          this.runtime.lastError = null;
        }
        if (cfg.protocol === "auto" && QUIC_TIMEOUT_RE.test(line)) {
          this.runtime.http2Fallback = true;
        }
      }
    };

    child.stdout?.on("data", handleChunk);
    child.stderr?.on("data", handleChunk);

    this.metricsTimer = setInterval(() => {
      if (this.generation !== gen) return;
      if (this.runtime.metricsAddress) {
        void this.pollMetrics(this.runtime.metricsAddress, cfg);
      }
    }, READINESS_INTERVAL_MS);
    this.metricsTimer.unref();

    child.once("exit", (code) => {
      if (this.generation !== gen) return;
      if (this.metricsTimer) {
        clearInterval(this.metricsTimer);
        this.metricsTimer = null;
      }
      this.child = null;
      if (!this.desiredRunning) return;
      const latestCfg = this.readConfig();
      if (latestCfg.mode === "off" || latestCfg.mode === "external") return;

      const uptime = Date.now() - startedAt;
      const delayMs =
        uptime > 30_000 ? RESTART_BASE_MS : Math.min(RESTART_BASE_MS * 4, RESTART_MAX_MS);
      this.runtime.status = "error";
      this.runtime.pid = null;
      this.runtime.lastError = `cloudflared 异常退出 (code ${code ?? -1})，将在 ${Math.round(delayMs / 1000)}s 后自动重连...`;

      this.restartTimer = setTimeout(() => {
        this.restartTimer = null;
        if (this.generation !== gen || !this.desiredRunning) return;
        const nextGen = ++this.generation;
        void this.launchOnce(this.readConfig(), nextGen).catch((err) => {
          this.runtime.status = "error";
          this.runtime.lastError = err instanceof Error ? err.message : String(err);
        });
      }, delayMs);
      this.restartTimer.unref();
    });
  }

  async configure(input: TunnelConfigInput): Promise<TunnelStatus> {
    const prev = this.readConfig();
    const nextConfig: StoredTunnelConfig = {
      mode: input.mode,
      namedHostname:
        input.namedHostname !== undefined
          ? normalizeHostname(input.namedHostname)
          : prev.namedHostname,
      externalUrl:
        input.externalUrl !== undefined ? normalizeExternalUrl(input.externalUrl) : prev.externalUrl,
      autoStart: input.autoStart ?? prev.autoStart,
      protocol: input.protocol ?? prev.protocol,
    };
    this.store.setKv(CF_TUNNEL_CONFIG_KV, nextConfig);

    if (input.namedToken !== undefined && input.namedToken !== SECRET_MASK) {
      const trimmed = input.namedToken.trim();
      if (!trimmed) {
        this.store.secrets.remove(CF_TUNNEL_TOKEN_SECRET);
      } else {
        this.store.secrets.set(CF_TUNNEL_TOKEN_SECRET, trimmed);
      }
    }

    const wasRunning = this.child !== null;
    if (nextConfig.mode === "off" || nextConfig.mode === "external") {
      this.desiredRunning = false;
      await this.stopActiveProcess();
      this.runtime.lastError = null;
    } else if (wasRunning || nextConfig.autoStart) {
      this.desiredRunning = true;
      await this.stopActiveProcess();
      const gen = ++this.generation;
      await this.launchOnce(nextConfig, gen);
    }

    return this.getStatus();
  }

  async start(): Promise<TunnelStatus> {
    const cfg = this.readConfig();
    if (cfg.mode === "off") {
      this.desiredRunning = false;
      await this.stopActiveProcess();
      return this.getStatus();
    }
    if (cfg.mode === "external") {
      this.desiredRunning = false;
      await this.stopActiveProcess();
      return this.getStatus();
    }
    this.desiredRunning = true;
    await this.stopActiveProcess();
    const gen = ++this.generation;
    await this.launchOnce(cfg, gen);
    return this.getStatus();
  }

  async stop(): Promise<TunnelStatus> {
    this.desiredRunning = false;
    await this.stopActiveProcess();
    this.runtime.lastError = null;
    return this.getStatus();
  }

  async autoStartIfConfigured(): Promise<void> {
    const cfg = this.readConfig();
    if (!cfg.autoStart || cfg.mode === "off" || cfg.mode === "external") return;
    try {
      await this.start();
    } catch (err) {
      this.runtime.status = "error";
      this.runtime.lastError = err instanceof Error ? err.message : String(err);
    }
  }
}

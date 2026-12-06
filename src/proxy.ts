import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodeHttp from "node:http";
import * as NodeHttps from "node:https";
import * as NodePath from "node:path";
import type * as NodeStream from "node:stream";
import * as NodeUrl from "node:url";
import WebSocket, { WebSocketServer } from "ws";
import {
  AccessKeyAuthError,
  AccessKeyService,
  parseCookieHeader,
  REINS_SESSION_COOKIE_NAME,
} from "./auth/accessKey.ts";
import { EntryNotFoundError, EntryService, EntryValidationError } from "./entries/service.ts";
import { buildCloudflareAiPrompt, buildSetupGuides } from "./guides/setupGuides.ts";
import type { DaemonServiceManager } from "./service/daemon.ts";
import type { T3RpcClient } from "./t3Client.ts";
import type { CloudflareTunnelManager } from "./tunnel/cloudflared.ts";
import type { EntryCreateInput, EntryUpdateInput, TunnelConfigInput } from "./types.ts";
import { renderControlPanelHtml, renderLoginPageHtml } from "./ui/panelHtml.ts";

const MAX_BODY_BYTES = 4 * 1024 * 1024;
const DIST_UI_DIR = NodePath.resolve(
  NodePath.dirname(NodeUrl.fileURLToPath(import.meta.url)),
  "..",
  "dist",
  "ui",
);
const ASSET_MIME_TYPES: Record<string, string> = {
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".html": "text/html; charset=utf-8",
};
const VALID_CLOSE_CODE = (code: number) =>
  code === 1000 || (code >= 1001 && code <= 4999 && code !== 1004 && code !== 1005 && code !== 1006 && code !== 1015);

function isLoopbackIp(raw: string | undefined): boolean {
  if (!raw) return false;
  const addr = raw.trim().toLowerCase();
  return addr === "127.0.0.1" || addr === "::1" || addr === "::ffff:127.0.0.1";
}

function isLoopbackHost(hostHeader: string | undefined): boolean {
  if (!hostHeader) return true;
  const bare = hostHeader.split(":")[0]?.toLowerCase().replace(/^\[|\]$/g, "") ?? "";
  return bare === "127.0.0.1" || bare === "localhost" || bare === "::1";
}

export function isRemoteRequest(req: NodeHttp.IncomingMessage): boolean {
  const h = req.headers;
  if (h["cf-connecting-ip"] || h["x-forwarded-for"] || h["x-forwarded-host"]) {
    return true;
  }
  if (h["x-reins-simulate-remote"] === "1" || h["x-reins-simulate-remote"] === "true") {
    return true;
  }
  if (!isLoopbackIp(req.socket?.remoteAddress)) {
    return true;
  }
  if (!isLoopbackHost(h.host)) {
    return true;
  }
  return false;
}

function getClientIp(req: NodeHttp.IncomingMessage): string {
  const cf = req.headers["cf-connecting-ip"];
  if (typeof cf === "string" && cf.trim()) return cf.trim();
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) return xff.split(",")[0]!.trim();
  return req.socket?.remoteAddress ?? "unknown";
}

async function readRequestBody(req: NodeHttp.IncomingMessage, maxBytes = MAX_BODY_BYTES): Promise<string> {
  return await new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Request body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
    req.on("error", (err) => reject(err));
  });
}

async function readJsonBody<T = Record<string, unknown>>(req: NodeHttp.IncomingMessage): Promise<T> {
  const raw = await readRequestBody(req);
  if (!raw.trim()) return {} as T;
  return JSON.parse(raw) as T;
}

const TAURI_ORIGINS = new Set([
  "tauri://localhost",
  "http://tauri.localhost",
  "https://tauri.localhost",
]);

function isTauriOrigin(origin: string | undefined): origin is string {
  return typeof origin === "string" && TAURI_ORIGINS.has(origin);
}

function sendJson(res: NodeHttp.ServerResponse, status: number, body: unknown): void {
  const data = JSON.stringify(body);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(data);
}

function sendHtml(res: NodeHttp.ServerResponse, status: number, html: string): void {
  res.writeHead(status, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(html);
}

function acceptsHtml(req: NodeHttp.IncomingMessage): boolean {
  const accept = req.headers.accept ?? "";
  return accept.includes("text/html") || accept.includes("*/*");
}

function explicitlyRequestsHtml(req: NodeHttp.IncomingMessage): boolean {
  return (req.headers.accept ?? "").includes("text/html");
}

function isNativeT3ClientRequest(
  req: NodeHttp.IncomingMessage,
  pathname: string,
  url: URL,
): boolean {
  if (pathname.startsWith("/.well-known/")) return true;
  if (pathname === "/oauth/token") return true;
  if (pathname === "/api/auth/session" && !explicitlyRequestsHtml(req)) return true;
  if (req.headers.authorization || req.headers.dpop) return true;
  if (url.searchParams.has("wsTicket")) return true;
  return false;
}

function rewriteReferer(rawReferer: string | undefined, targetOrigin: string): string | undefined {
  if (!rawReferer) return undefined;
  try {
    const u = new URL(rawReferer);
    return `${targetOrigin}${u.pathname}${u.search}`;
  } catch {
    return targetOrigin;
  }
}

export interface ReinsProxyServerOptions {
  readonly port: number;
  readonly host?: string;
  readonly t3Client: T3RpcClient;
  readonly tunnel: CloudflareTunnelManager;
  readonly accessKey: AccessKeyService;
  readonly entries: EntryService;
  readonly daemon?: DaemonServiceManager;
}

export class ReinsProxyServer {
  private readonly host: string;
  private requestedPort: number;
  private actualPort: number;
  private readonly t3Client: T3RpcClient;
  private readonly tunnel: CloudflareTunnelManager;
  private readonly accessKey: AccessKeyService;
  private readonly entries: EntryService;
  private readonly daemon: DaemonServiceManager | null;
  private readonly server: NodeHttp.Server;
  private readonly wss: WebSocketServer;

  constructor(options: ReinsProxyServerOptions) {
    this.host = options.host ?? "127.0.0.1";
    this.requestedPort = options.port;
    this.actualPort = options.port;
    this.t3Client = options.t3Client;
    this.tunnel = options.tunnel;
    this.accessKey = options.accessKey;
    this.entries = options.entries;
    this.daemon = options.daemon ?? null;

    this.wss = new WebSocketServer({ noServer: true });
    this.server = NodeHttp.createServer((req, res) => {
      void this.handleHttpRequest(req, res);
    });
    this.server.on("upgrade", (req, socket, head) => {
      this.handleUpgrade(req, socket, head);
    });
  }

  getPort(): number {
    return this.actualPort;
  }

  getProxyOrigin(): string {
    return `http://${this.host}:${this.actualPort}`;
  }

  async listen(): Promise<number> {
    await new Promise<void>((resolve, reject) => {
      const onError = (err: Error) => {
        this.server.off("error", onError);
        reject(err);
      };
      this.server.once("error", onError);
      this.server.listen(this.requestedPort, this.host, () => {
        this.server.off("error", onError);
        const addr = this.server.address();
        if (addr && typeof addr !== "string") {
          this.actualPort = addr.port;
          this.tunnel.setLocalPort(this.actualPort);
        }
        resolve();
      });
    });
    return this.actualPort;
  }

  async close(): Promise<void> {
    for (const client of this.wss.clients) {
      try {
        client.terminate();
      } catch {
        // Ignore termination errors.
      }
    }
    this.wss.close();
    await new Promise<void>((resolve) => {
      this.server.close(() => resolve());
    });
  }

  private isSessionAuthorized(req: NodeHttp.IncomingMessage): boolean {
    if (!this.accessKey.isLoginEnabled()) return true;
    if (!isRemoteRequest(req)) return true;
    const cookies = parseCookieHeader(req.headers.cookie);
    return this.accessKey.verifySessionToken(cookies[REINS_SESSION_COOKIE_NAME]);
  }

  private async handleHttpRequest(
    req: NodeHttp.IncomingMessage,
    res: NodeHttp.ServerResponse,
  ): Promise<void> {
    const rawUrl = req.url || "/";
    let url: URL;
    try {
      url = new URL(rawUrl, this.getProxyOrigin());
    } catch {
      sendJson(res, 400, { error: "Invalid request URL" });
      return;
    }
    const pathname = url.pathname;
    const method = (req.method || "GET").toUpperCase();

    try {
      // 1. Public inbound webhooks (Entry-specific auth)
      const feishuHookMatch = /^\/api\/hooks\/(?:openreins\/)?feishu\/([^/]+)\/?$/.exec(pathname);
      if (feishuHookMatch && method === "POST") {
        const entryId = decodeURIComponent(feishuHookMatch[1]!);
        const rawBody = await readRequestBody(req);
        const result = await this.entries.handleFeishuWebhook(entryId, rawBody);
        sendJson(res, result.status, result.body);
        return;
      }

      const entryHookMatch = /^\/api\/hooks\/(?:openreins\/)?entry\/([^/]+)\/?$/.exec(pathname);
      if (entryHookMatch && method === "POST") {
        const entryId = decodeURIComponent(entryHookMatch[1]!);
        const rawBody = await readRequestBody(req);
        const result = await this.entries.handleGenericWebhook(
          entryId,
          rawBody,
          req.headers.authorization,
        );
        sendJson(res, result.status, result.body);
        return;
      }

      // 2. Public UI bundle assets (/reins/assets/*) for both /reins and /reins/login
      if (pathname.startsWith("/reins/assets/") && method === "GET") {
        const rel = pathname.slice("/reins/assets/".length);
        const safePath = NodePath.resolve(DIST_UI_DIR, decodeURIComponent(rel));
        if (
          safePath.startsWith(DIST_UI_DIR + NodePath.sep) &&
          NodeFS.existsSync(safePath) &&
          NodeFS.statSync(safePath).isFile()
        ) {
          const ext = NodePath.extname(safePath).toLowerCase();
          const cacheControl = ext === ".js" || ext === ".css" ? "no-store" : "no-cache";
          res.writeHead(200, {
            "Content-Type": ASSET_MIME_TYPES[ext] || "application/octet-stream",
            "Cache-Control": cacheControl,
          });
          NodeFS.createReadStream(safePath).pipe(res);
          return;
        }
        sendJson(res, 404, { error: "UI asset not found" });
        return;
      }

      // Allow loopback Tauri Desktop boot loader (tauri://localhost / tauri.localhost) to probe /api/reins/*
      if (pathname.startsWith("/api/reins/") && isTauriOrigin(req.headers.origin)) {
        res.setHeader("Access-Control-Allow-Origin", req.headers.origin);
        res.setHeader("Vary", "Origin");
        if (method === "OPTIONS") {
          res.statusCode = 204;
          res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
          res.setHeader("Access-Control-Allow-Headers", "Content-Type");
          res.end();
          return;
        }
      }

      // 3. Access Key Login / Logout routes
      if (pathname === "/reins/login" && method === "GET") {
        const nextPath = url.searchParams.get("next") || "/";
        sendHtml(
          res,
          200,
          renderLoginPageHtml({
            nextPath: nextPath.startsWith("/") ? nextPath : "/",
            publicUrl: this.tunnel.getStatus().publicUrl,
            accessKeyEnabled: this.accessKey.isLoginEnabled(),
          }),
        );
        return;
      }

      if (pathname === "/api/reins/auth/login" && method === "POST") {
        const body = await readJsonBody<{ key?: string }>(req);
        const issued = this.accessKey.verifyAndIssueSession(
          String(body.key ?? ""),
          getClientIp(req),
        );
        const isHttps =
          req.headers["x-forwarded-proto"] === "https" ||
          Boolean((req.socket as unknown as { encrypted?: boolean })?.encrypted);
        const secureAttr = isHttps ? "; Secure" : "";
        const cookieVal = `${issued.cookieName}=${encodeURIComponent(issued.token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000${secureAttr}`;
        res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8",
          "Set-Cookie": cookieVal,
          "Cache-Control": "no-store",
        });
        res.end(JSON.stringify({ ok: true }));
        return;
      }

      if (pathname === "/api/reins/auth/logout" && method === "POST") {
        res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8",
          "Set-Cookie": `${REINS_SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`,
          "Cache-Control": "no-store",
        });
        res.end(JSON.stringify({ ok: true }));
        return;
      }

      // 3. Enforce remote Access Key gate for Control Panel, API, and Proxied T3 Code Web UI
      // Native T3 Code iOS/Android/CLI clients authenticate directly via /.well-known, /oauth/token, DPoP/Bearer & ?wsTicket=.
      const cookies = parseCookieHeader(req.headers.cookie);
      const hasValidReinsCookie = this.accessKey.verifySessionToken(
        cookies[REINS_SESSION_COOKIE_NAME],
      );
      const nativeClient = isNativeT3ClientRequest(req, pathname, url);

      if (!this.isSessionAuthorized(req) && !nativeClient) {
        if (pathname.startsWith("/api/") || method !== "GET" || !acceptsHtml(req)) {
          sendJson(res, 401, { error: "Access Key required", code: "access_key_required" });
          return;
        }
        const nextParam = encodeURIComponent(`${pathname}${url.search}`);
        res.writeHead(302, { Location: `/reins/login?next=${nextParam}` });
        res.end();
        return;
      }

      // 4. Standalone Control Panel UI
      if (pathname === "/reins" || pathname === "/reins/") {
        sendHtml(res, 200, renderControlPanelHtml());
        return;
      }

      // 5. Reins REST API
      if (pathname.startsWith("/api/reins/")) {
        await this.handleReinsApi(req, res, url, method);
        return;
      }

      // 6. Reverse Proxy to Official Unmodified T3 Code
      const passthroughNative =
        Boolean(req.headers.authorization || req.headers.dpop || url.searchParams.has("wsTicket")) ||
        (nativeClient && !hasValidReinsCookie);
      await this.proxyHttpRequest(req, res, rawUrl, passthroughNative);
    } catch (err) {
      if (err instanceof AccessKeyAuthError) {
        sendJson(res, err.statusCode, { error: err.message, code: err.code });
        return;
      }
      if (err instanceof EntryNotFoundError) {
        sendJson(res, 404, { error: err.message, code: err.code });
        return;
      }
      if (err instanceof EntryValidationError) {
        sendJson(res, 400, { error: err.message, code: err.code });
        return;
      }
      sendJson(res, 500, { error: err instanceof Error ? err.message : String(err) });
    }
  }

  private async handleReinsApi(
    req: NodeHttp.IncomingMessage,
    res: NodeHttp.ServerResponse,
    url: URL,
    method: string,
  ): Promise<void> {
    const pathname = url.pathname;

    if (pathname === "/api/reins/status" && method === "GET") {
      const initialT3 = await this.t3Client.getDiscoveryStatus();
      const projects = initialT3.connected ? await this.t3Client.listProjects().catch(() => []) : [];
      const providers = initialT3.connected ? await this.t3Client.listProviders(false).catch(() => []) : [];
      const t3 = await this.t3Client.getDiscoveryStatus();
      sendJson(res, 200, {
        proxyOrigin: this.getProxyOrigin(),
        t3: {
          ...t3,
          projectCount: projects.length,
          providerCount: providers.length,
        },
        tunnel: this.tunnel.getStatus(),
        accessKey: this.accessKey.getStatus(),
        service: this.daemon ? this.daemon.getStatus() : null,
        projects,
        providers,
      });
      return;
    }

    if (pathname === "/api/reins/open-external" && method === "POST") {
      if (!isLoopbackIp(req.socket.remoteAddress)) {
        sendJson(res, 403, { error: "Loopback access only." });
        return;
      }
      const body = await readJsonBody<{ url?: string }>(req);
      const rawUrl = String(body.url ?? "").trim();
      let parsedUrl: URL;
      try {
        parsedUrl = new URL(rawUrl);
      } catch {
        sendJson(res, 400, { error: "Invalid external URL." });
        return;
      }
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        sendJson(res, 400, { error: "Only http and https URLs are supported." });
        return;
      }
      if (process.platform === "darwin") {
        NodeChildProcess.spawn("open", [parsedUrl.toString()], {
          stdio: "ignore",
          detached: true,
        }).unref();
      } else if (process.platform === "linux") {
        NodeChildProcess.spawn("xdg-open", [parsedUrl.toString()], {
          stdio: "ignore",
          detached: true,
        }).unref();
      } else if (process.platform === "win32") {
        NodeChildProcess.spawn("cmd", ["/c", "start", "", parsedUrl.toString()], {
          stdio: "ignore",
          detached: true,
        }).unref();
      }
      sendJson(res, 200, { opened: true });
      return;
    }

    if (pathname === "/api/reins/service/status" && method === "GET") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      sendJson(res, 200, this.daemon.getStatus());
      return;
    }

    if (pathname === "/api/reins/service/logs" && method === "GET") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      const lines = Number(url.searchParams.get("lines") || 80);
      sendJson(res, 200, this.daemon.readRecentLogs(Number.isFinite(lines) ? lines : 80));
      return;
    }

    if (pathname === "/api/reins/service/install" && method === "POST") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      const body = await readJsonBody<{ port?: number; t3Origin?: string | null }>(req);
      const status = await this.daemon.install({
        port: body.port ?? this.actualPort,
        host: this.host,
        t3Origin: body.t3Origin !== undefined ? body.t3Origin : this.t3Client.getConfiguredOrigin(),
      });
      sendJson(res, 200, status);
      return;
    }

    if (pathname === "/api/reins/service/uninstall" && method === "POST") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      const current = this.daemon.getStatus();
      const isSelf = current.pid === process.pid;
      if (isSelf) {
        sendJson(res, 200, { ...current, installed: false, running: false, uninstalling: true });
        setTimeout(() => {
          void this.daemon?.uninstall();
        }, 150);
      } else {
        sendJson(res, 200, await this.daemon.uninstall());
      }
      return;
    }

    if (pathname === "/api/reins/service/restart" && method === "POST") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      const current = this.daemon.getStatus();
      const isSelf = current.pid === process.pid;
      if (isSelf) {
        sendJson(res, 200, { ...current, restarting: true });
        setTimeout(() => {
          void this.daemon?.restart();
        }, 150);
      } else {
        sendJson(res, 200, await this.daemon.restart());
      }
      return;
    }

    if (pathname === "/api/reins/t3/pair" && method === "POST") {
      const body = await readJsonBody<{ pairingInput?: string; origin?: string | null }>(req);
      const t3 = await this.t3Client.pair(String(body.pairingInput ?? ""), body.origin ?? null);
      sendJson(res, 200, { t3 });
      return;
    }

    if (pathname === "/api/reins/t3/disconnect" && method === "POST") {
      await this.t3Client.disconnect();
      sendJson(res, 200, { t3: await this.t3Client.getDiscoveryStatus() });
      return;
    }

    if (pathname === "/api/reins/t3/mobile-pairing-link" && method === "POST") {
      const body = await readJsonBody<{ label?: string; publicBaseUrl?: string }>(req);
      const baseUrl = body.publicBaseUrl?.trim() || this.tunnel.getStatus().publicUrl;
      if (!baseUrl) {
        sendJson(res, 400, {
          error: "尚未检测到生效中的公网隧道域名，请先在下方配置并启动 Cloudflare 隧道。",
        });
        return;
      }
      sendJson(res, 200, await this.t3Client.createMobilePairingLink(baseUrl, body.label));
      return;
    }

    if (pathname === "/api/reins/tunnel" && method === "GET") {
      sendJson(res, 200, this.tunnel.getStatus());
      return;
    }

    if (pathname === "/api/reins/tunnel" && method === "PUT") {
      const body = await readJsonBody<TunnelConfigInput>(req);
      const status = await this.tunnel.configure(body);
      sendJson(res, 200, status);
      return;
    }

    if (pathname === "/api/reins/tunnel/start" && method === "POST") {
      sendJson(res, 200, await this.tunnel.start());
      return;
    }

    if (pathname === "/api/reins/tunnel/stop" && method === "POST") {
      sendJson(res, 200, await this.tunnel.stop());
      return;
    }

    if (pathname === "/api/reins/tunnel/install-cloudflared" && method === "POST") {
      sendJson(res, 200, await this.tunnel.installCloudflared());
      return;
    }

    if (pathname === "/api/reins/tunnel/prompt" && method === "GET") {
      const modeRaw = url.searchParams.get("mode");
      const mode = modeRaw === "quick" ? "quick" : "named";
      const lang = url.searchParams.get("lang") === "en" ? "en" : "zh";
      const tun = this.tunnel.getStatus();
      const hostname = url.searchParams.get("hostname") || tun.namedHostname;
      sendJson(res, 200, {
        prompt: buildCloudflareAiPrompt({
          proxyPort: this.actualPort,
          hostname,
          deviceSlug: tun.deviceSlug,
          mode,
          lang,
        }),
      });
      return;
    }

    if (pathname === "/api/reins/access-key/configure" && method === "POST") {
      const body = await readJsonBody<Record<string, unknown>>(req);
      sendJson(res, 200, this.accessKey.configure(body));
      return;
    }

    if (pathname === "/api/reins/guides" && method === "GET") {
      const tun = this.tunnel.getStatus();
      const lang = url.searchParams.get("lang") === "en" ? "en" : "zh";
      sendJson(
        res,
        200,
        buildSetupGuides({
          proxyPort: this.actualPort,
          hostname: tun.namedHostname,
          deviceSlug: tun.deviceSlug,
          publicUrl: tun.publicUrl,
          lang,
        }),
      );
      return;
    }

    if (pathname === "/api/reins/entries/schemas" && method === "GET") {
      const lang = url.searchParams.get("lang") === "en" ? "en" : "zh";
      sendJson(res, 200, { schemas: this.entries.listSchemas(lang) });
      return;
    }

    if (pathname === "/api/reins/entries" && method === "GET") {
      sendJson(res, 200, { entries: this.entries.list() });
      return;
    }

    if (pathname === "/api/reins/entries" && method === "POST") {
      const body = await readJsonBody<EntryCreateInput>(req);
      sendJson(res, 201, this.entries.create(body));
      return;
    }

    const entryActionMatch = /^\/api\/reins\/entries\/([^/]+)(?:\/([a-z-]+))?\/?$/.exec(pathname);
    if (entryActionMatch) {
      const id = decodeURIComponent(entryActionMatch[1]!);
      const sub = entryActionMatch[2];
      if (!sub && method === "PUT") {
        const body = await readJsonBody<Omit<EntryUpdateInput, "id">>(req);
        sendJson(res, 200, { entry: await this.entries.update({ ...body, id }) });
        return;
      }
      if (!sub && method === "DELETE") {
        sendJson(res, 200, { deleted: await this.entries.remove(id) });
        return;
      }
      if (sub === "start" && method === "POST") {
        sendJson(res, 200, { entry: await this.entries.update({ id, enabled: true }) });
        return;
      }
      if (sub === "stop" && method === "POST") {
        sendJson(res, 200, { entry: await this.entries.update({ id, enabled: false }) });
        return;
      }
      if (sub === "rotate-secret" && method === "POST") {
        sendJson(res, 200, { secret: this.entries.rotateSecret(id) });
        return;
      }
      if (sub === "inspect" && method === "GET") {
        sendJson(res, 200, this.entries.inspect(id));
        return;
      }
      if (sub === "simulate" && method === "POST") {
        const body = await readJsonBody<{ text?: string }>(req);
        sendJson(res, 200, this.entries.simulate(id, body.text));
        return;
      }
      if (sub === "replay" && method === "POST") {
        const body = await readJsonBody<{ deliveryId?: string }>(req);
        sendJson(res, 200, { delivery: this.entries.replayDelivery(id, String(body.deliveryId ?? "")) });
        return;
      }
    }

    sendJson(res, 404, { error: `Unknown API route: ${method} ${pathname}` });
  }

  private async proxyHttpRequest(
    req: NodeHttp.IncomingMessage,
    res: NodeHttp.ServerResponse,
    rawUrl: string,
    passthroughNative = false,
  ): Promise<void> {
    const targetOrigin = this.t3Client.getEffectiveOrigin();
    if (!targetOrigin) {
      if (acceptsHtml(req)) {
        res.writeHead(302, { Location: "/reins" });
        res.end();
      } else {
        sendJson(res, 503, { error: "Local T3 Code server is not discovered or paired yet." });
      }
      return;
    }

    const targetUrl = new URL(rawUrl, targetOrigin);
    const headers: Record<string, string | string[]> = {};
    for (const [k, v] of Object.entries(req.headers)) {
      if (v === undefined) continue;
      const lower = k.toLowerCase();
      if (lower === "connection" || lower === "keep-alive" || lower === "x-reins-simulate-remote") {
        continue;
      }
      headers[k] = v;
    }
    if (passthroughNative) {
      // Preserve public Host & X-Forwarded-Proto so T3 Code DPoP htu URL verification matches https://<tunnel>.
      if (!headers["x-forwarded-proto"]) {
        const encrypted = Boolean((req.socket as unknown as { encrypted?: boolean })?.encrypted);
        if (encrypted) headers["x-forwarded-proto"] = "https";
      }
    } else {
      headers.host = targetUrl.host;
      if (headers.origin) headers.origin = targetUrl.origin;
      if (headers.referer) headers.referer = rewriteReferer(String(headers.referer), targetUrl.origin) ?? targetUrl.origin;
      const token = this.t3Client.getStoredAccessToken();
      if (token && !headers.authorization) {
        headers.authorization = `Bearer ${token}`;
      }
    }

    const transport = targetUrl.protocol === "https:" ? NodeHttps : NodeHttp;
    await new Promise<void>((resolve) => {
      const upstreamReq = transport.request(
        targetUrl,
        {
          method: req.method,
          headers,
        },
        (upstreamRes) => {
          const outHeaders: Record<string, string | string[]> = {};
          for (const [k, v] of Object.entries(upstreamRes.headers)) {
            if (v !== undefined) {
              outHeaders[k] = v;
            }
          }
          res.writeHead(upstreamRes.statusCode ?? 502, outHeaders);
          upstreamRes.pipe(res);
          upstreamRes.on("end", () => resolve());
        },
      );
      upstreamReq.on("error", (err) => {
        if (!res.headersSent) {
          sendJson(res, 502, { error: `T3 Code upstream error: ${err.message}` });
        } else {
          res.end();
        }
        resolve();
      });
      req.pipe(upstreamReq);
    });
  }

  private handleUpgrade(
    req: NodeHttp.IncomingMessage,
    socket: NodeStream.Duplex,
    head: Buffer,
  ): void {
    const rawUrl = req.url || "/";
    let reqParsedUrl: URL;
    try {
      reqParsedUrl = new URL(rawUrl, this.getProxyOrigin());
    } catch {
      socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const nativeWs = isNativeT3ClientRequest(req, reqParsedUrl.pathname, reqParsedUrl);
    if (!this.isSessionAuthorized(req) && !nativeWs) {
      socket.write("HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }

    const targetOrigin = this.t3Client.getEffectiveOrigin();
    if (!targetOrigin) {
      socket.write("HTTP/1.1 503 Service Unavailable\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }

    const httpTarget = new URL(rawUrl, targetOrigin);
    const wsProtocol = httpTarget.protocol === "https:" ? "wss:" : "ws:";
    const wsTargetUrl = `${wsProtocol}//${httpTarget.host}${httpTarget.pathname}${httpTarget.search}`;

    const upstreamHeaders: Record<string, string> = {};
    if (nativeWs) {
      if (req.headers.host) upstreamHeaders.Host = req.headers.host;
      if (req.headers["x-forwarded-proto"]) {
        upstreamHeaders["X-Forwarded-Proto"] = String(req.headers["x-forwarded-proto"]);
      }
      if (req.headers.origin) upstreamHeaders.Origin = req.headers.origin;
      if (req.headers.dpop) upstreamHeaders.DPoP = String(req.headers.dpop);
      if (req.headers.authorization) upstreamHeaders.Authorization = req.headers.authorization;
    } else {
      upstreamHeaders.Host = httpTarget.host;
      upstreamHeaders.Origin = httpTarget.origin;
      if (req.headers.cookie) {
        upstreamHeaders.Cookie = req.headers.cookie;
      }
      const token = this.t3Client.getStoredAccessToken();
      if (token) {
        upstreamHeaders.Authorization = `Bearer ${token}`;
      } else if (req.headers.authorization) {
        upstreamHeaders.Authorization = req.headers.authorization;
      }
    }
    const subprotocols =
      typeof req.headers["sec-websocket-protocol"] === "string"
        ? req.headers["sec-websocket-protocol"]
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : undefined;

    this.wss.handleUpgrade(req, socket, head, (clientWs) => {
      const upstreamWs = new WebSocket(wsTargetUrl, subprotocols, { headers: upstreamHeaders });
      const pendingFromClient: Array<{ data: WebSocket.RawData; isBinary: boolean }> = [];
      let upstreamOpen = false;

      upstreamWs.on("open", () => {
        upstreamOpen = true;
        for (const msg of pendingFromClient) {
          upstreamWs.send(msg.data, { binary: msg.isBinary });
        }
        pendingFromClient.length = 0;
      });

      upstreamWs.on("message", (data, isBinary) => {
        if (clientWs.readyState === WebSocket.OPEN) {
          clientWs.send(data, { binary: isBinary });
        }
      });

      clientWs.on("message", (data, isBinary) => {
        if (upstreamOpen && upstreamWs.readyState === WebSocket.OPEN) {
          upstreamWs.send(data, { binary: isBinary });
        } else {
          pendingFromClient.push({ data, isBinary });
        }
      });

      upstreamWs.on("ping", (data) => {
        if (clientWs.readyState === WebSocket.OPEN) clientWs.ping(data);
      });
      clientWs.on("ping", (data) => {
        if (upstreamWs.readyState === WebSocket.OPEN) upstreamWs.ping(data);
      });

      upstreamWs.on("close", (code, reason) => {
        if (clientWs.readyState === WebSocket.OPEN) {
          clientWs.close(VALID_CLOSE_CODE(code) ? code : 1000, reason?.toString());
        }
      });
      clientWs.on("close", (code, reason) => {
        if (upstreamWs.readyState === WebSocket.OPEN || upstreamWs.readyState === WebSocket.CONNECTING) {
          upstreamWs.close(VALID_CLOSE_CODE(code) ? code : 1000, reason?.toString());
        }
      });

      upstreamWs.on("error", () => {
        if (clientWs.readyState === WebSocket.OPEN) clientWs.close(1011, "Upstream WS error");
      });
      clientWs.on("error", () => {
        if (upstreamWs.readyState === WebSocket.OPEN) upstreamWs.close(1011, "Client WS error");
      });
    });
  }
}

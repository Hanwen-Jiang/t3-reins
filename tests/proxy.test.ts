import * as NodeFS from "node:fs";
import * as NodeHttp from "node:http";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import WebSocket, { WebSocketServer } from "ws";
import { AccessKeyService } from "../src/auth/accessKey.ts";
import { EntryService } from "../src/entries/service.ts";
import { ReinsProxyServer } from "../src/proxy.ts";
import { ReinsStore } from "../src/store.ts";
import { T3RpcClient } from "../src/t3Client.ts";
import { CloudflareTunnelManager } from "../src/tunnel/cloudflared.ts";

describe("ReinsProxyServer HTTP & WebSocket reverse proxy + Access Key Gate", () => {
  const cleanups: Array<() => Promise<void> | void> = [];

  afterEach(async () => {
    for (const fn of cleanups.splice(0).reverse()) {
      await fn();
    }
  });

  it("gates simulated-remote requests behind Access Key, rewrites Origin/Host, injects T3 Bearer auth, and relays WS", async () => {
    const dir = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-reins-proxy-"));
    cleanups.push(() => NodeFS.rmSync(dir, { recursive: true, force: true }));

    let seenHttpHeaders: Record<string, string | string[] | undefined> = {};
    let seenWsHeaders: Record<string, string | string[] | undefined> = {};

    // Mock upstream official T3 Code HTTP + WS server
    const upstreamWss = new WebSocketServer({ noServer: true });
    upstreamWss.on("connection", (ws, req) => {
      seenWsHeaders = req.headers;
      ws.on("message", (data, isBinary) => {
        ws.send(`echo:${data.toString()}`, { binary: isBinary });
      });
    });

    const upstreamServer = NodeHttp.createServer((req, res) => {
      seenHttpHeaders = req.headers;
      if (req.url === "/api/auth/session") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ authenticated: true, auth: { policy: "token" } }));
        return;
      }
      if (req.url === "/oauth/token" && req.method === "POST") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ access_token: "t3_upstream_secret_bearer" }));
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end("<html><body>Official T3 Code Mock</body></html>");
    });
    upstreamServer.on("upgrade", (req, socket, head) => {
      upstreamWss.handleUpgrade(req, socket, head, (ws) => {
        upstreamWss.emit("connection", ws, req);
      });
    });

    await new Promise<void>((resolve) => upstreamServer.listen(0, "127.0.0.1", () => resolve()));
    cleanups.push(
      () =>
        new Promise<void>((resolve) => {
          upstreamWss.close();
          upstreamServer.close(() => resolve());
        }),
    );

    const upAddr = upstreamServer.address();
    if (!upAddr || typeof upAddr === "string") throw new Error("Expected numeric upstream port");
    const upstreamOrigin = `http://127.0.0.1:${upAddr.port}`;

    const store = new ReinsStore(NodePath.join(dir, "state.sqlite"), dir);
    cleanups.push(() => store.close());

    const t3Client = new T3RpcClient({ store, explicitOrigin: upstreamOrigin });
    cleanups.push(() => t3Client.stop());
    await t3Client.pair(`${upstreamOrigin}/#token=boot_tok_123`);

    const tunnel = new CloudflareTunnelManager({ store, dataDir: dir, localPort: 0 });
    const accessKey = new AccessKeyService(store);
    const { generatedKey } = accessKey.configure({ generate: true, enabled: true });
    const entries = new EntryService(store, t3Client);

    const proxy = new ReinsProxyServer({
      port: 0,
      host: "127.0.0.1",
      t3Client,
      tunnel,
      accessKey,
      entries,
    });
    const proxyPort = await proxy.listen();
    cleanups.push(() => proxy.close());
    const proxyOrigin = `http://127.0.0.1:${proxyPort}`;

    // 1. Loopback control panel is accessible without cookie, and allows Tauri desktop WebView origin CORS
    const panelRes = await fetch(`${proxyOrigin}/reins`);
    expect(panelRes.status).toBe(200);
    expect(await panelRes.text()).toContain("T3 Reins");

    const tauriPreflightRes = await fetch(`${proxyOrigin}/api/reins/status`, {
      method: "OPTIONS",
      headers: { Origin: "tauri://localhost" },
    });
    expect(tauriPreflightRes.status).toBe(204);
    expect(tauriPreflightRes.headers.get("access-control-allow-origin")).toBe("tauri://localhost");

    const tauriEntriesRes = await fetch(`${proxyOrigin}/api/reins/entries`, {
      headers: { Origin: "tauri://localhost" },
    });
    expect(tauriEntriesRes.status).toBe(200);
    expect(tauriEntriesRes.headers.get("access-control-allow-origin")).toBe("tauri://localhost");

    // 2. Simulated remote request is blocked without Access Key cookie
    const blockedRes = await fetch(`${proxyOrigin}/`, {
      redirect: "manual",
      headers: {
        Accept: "text/html",
        "x-reins-simulate-remote": "1",
      },
    });
    expect(blockedRes.status).toBe(302);
    expect(blockedRes.headers.get("location")).toContain("/reins/login");

    // 3. Login with Access Key -> receives session cookie
    const loginRes = await fetch(`${proxyOrigin}/api/reins/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-reins-simulate-remote": "1" },
      body: JSON.stringify({ key: generatedKey }),
    });
    expect(loginRes.status).toBe(200);
    const setCookie = loginRes.headers.get("set-cookie") || "";
    expect(setCookie).toContain("t3_reins_session=");
    const cookiePair = setCookie.split(";")[0]!;

    // 4. Authenticated remote request proxies to upstream T3 Code with rewritten Origin & injected Bearer
    const proxiedRes = await fetch(`${proxyOrigin}/`, {
      headers: {
        Cookie: cookiePair,
        Origin: "https://remote.trycloudflare.com",
        "x-reins-simulate-remote": "1",
      },
    });
    expect(proxiedRes.status).toBe(200);
    expect(await proxiedRes.text()).toContain("Official T3 Code Mock");
    expect(seenHttpHeaders.origin).toBe(upstreamOrigin);
    expect(seenHttpHeaders.authorization).toBe("Bearer t3_upstream_secret_bearer");

    // 5. WebSocket upgrade rejects unauthenticated remote, allows authenticated remote & pipes frames
    await expect(
      new Promise<void>((resolve, reject) => {
        const badWs = new WebSocket(`ws://127.0.0.1:${proxyPort}/ws?orchestrationProtocol=2`, {
          headers: { "x-reins-simulate-remote": "1" },
        });
        badWs.once("unexpected-response", (_req, res) => {
          expect(res.statusCode).toBe(401);
          resolve();
        });
        badWs.once("open", () => reject(new Error("Should not allow unauth remote WS")));
      }),
    ).resolves.toBeUndefined();

    const wsReply = await new Promise<string>((resolve, reject) => {
      const ws = new WebSocket(`ws://127.0.0.1:${proxyPort}/ws?orchestrationProtocol=2`, {
        headers: {
          Cookie: cookiePair,
          Origin: "https://remote.trycloudflare.com",
          "x-reins-simulate-remote": "1",
        },
      });
      ws.once("open", () => ws.send("ping-proxy"));
      ws.once("message", (data) => {
        ws.close();
        resolve(data.toString());
      });
      ws.once("error", reject);
    });
    expect(wsReply).toBe("echo:ping-proxy");
    expect(seenWsHeaders.origin).toBe(upstreamOrigin);
    expect(seenWsHeaders.authorization).toBe("Bearer t3_upstream_secret_bearer");

    // 6. Native mobile client endpoints pass through without Access Key cookie & preserve Host/X-Forwarded-Proto/DPoP
    const rawHttpGet = (path: string, headers: Record<string, string>) =>
      new Promise<{ status: number; body: string }>((resolve, reject) => {
        const r = NodeHttp.request(
          { host: "127.0.0.1", port: proxyPort, path, method: "GET", headers },
          (res) => {
            const chunks: Buffer[] = [];
            res.on("data", (c: Buffer) => chunks.push(c));
            res.on("end", () =>
              resolve({ status: res.statusCode ?? 0, body: Buffer.concat(chunks).toString("utf8") }),
            );
          },
        );
        r.on("error", reject);
        r.end();
      });

    const wellKnownRes = await rawHttpGet("/.well-known/t3/environment", {
      Host: "t3.example.com",
      "X-Forwarded-Proto": "https",
      "x-reins-simulate-remote": "1",
    });
    expect(wellKnownRes.status).toBe(200);
    expect(seenHttpHeaders.host).toBe("t3.example.com");
    expect(seenHttpHeaders["x-forwarded-proto"]).toBe("https");
    expect(seenHttpHeaders.authorization).toBeUndefined();

    const dpopSessionRes = await rawHttpGet("/api/auth/session", {
      Host: "t3.example.com",
      "X-Forwarded-Proto": "https",
      Authorization: "DPoP mobile_dpop_token",
      DPoP: "signed_jwt_proof",
      "x-reins-simulate-remote": "1",
    });
    expect(dpopSessionRes.status).toBe(200);
    expect(seenHttpHeaders.authorization).toBe("DPoP mobile_dpop_token");
    expect(seenHttpHeaders.dpop).toBe("signed_jwt_proof");
    expect(seenHttpHeaders.host).toBe("t3.example.com");

    const nativeWsReply = await new Promise<string>((resolve, reject) => {
      const ws = new WebSocket(
        `ws://127.0.0.1:${proxyPort}/ws?wsTicket=mobile_ticket_1&dpop=ws_proof_1&orchestrationProtocol=2`,
        {
          headers: {
            Host: "t3.example.com",
            "X-Forwarded-Proto": "https",
            "x-reins-simulate-remote": "1",
          },
        },
      );
      ws.once("open", () => ws.send("native-mobile-ping"));
      ws.once("message", (data) => {
        ws.close();
        resolve(data.toString());
      });
      ws.once("error", reject);
    });
    expect(nativeWsReply).toBe("echo:native-mobile-ping");
    expect(seenWsHeaders.host).toBe("t3.example.com");
    expect(seenWsHeaders["x-forwarded-proto"]).toBe("https");
    expect(seenWsHeaders.authorization).toBeUndefined();
  });
});

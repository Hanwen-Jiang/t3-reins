import { spawn } from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { AccessKeyService } from "../src/auth/accessKey.ts";
import { EntryService } from "../src/entries/service.ts";
import { ReinsProxyServer } from "../src/proxy.ts";
import { DaemonServiceManager } from "../src/service/daemon.ts";
import { ReinsStore } from "../src/store.ts";
import { T3RpcClient } from "../src/t3Client.ts";
import { displayWidth, stripAnsi } from "../src/tui/ansi.ts";
import { renderTuiScreen, type TuiScreenState } from "../src/tui/render.ts";
import { CloudflareTunnelManager } from "../src/tunnel/cloudflared.ts";
import type { T3DiscoveryStatus, TunnelStatus } from "../src/types.ts";

function runCliOnce(args: string[]): Promise<{ code: number; stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      ["--no-warnings", "--experimental-strip-types", "src/cli.ts", ...args],
      {
        cwd: process.cwd(),
        env: { ...process.env, NO_COLOR: "1" },
        stdio: ["ignore", "pipe", "pipe"],
      },
    );
    const out: Buffer[] = [];
    const err: Buffer[] = [];
    child.stdout.on("data", (c: Buffer) => out.push(c));
    child.stderr.on("data", (c: Buffer) => err.push(c));
    child.on("error", reject);
    child.on("close", (code) => {
      resolve({
        code: code ?? -1,
        stdout: Buffer.concat(out).toString("utf8"),
        stderr: Buffer.concat(err).toString("utf8"),
      });
    });
  });
}

function makeBaseState(locale: "en" | "zh", tab: 0 | 1 | 2 | 3): TuiScreenState {
  const t3: T3DiscoveryStatus = {
    configuredOrigin: "http://127.0.0.1:3773",
    discoveredOrigin: "http://127.0.0.1:3773",
    effectiveOrigin: "http://127.0.0.1:3773",
    serverVersion: "0.1.14",
    pid: 1234,
    connected: true,
    authenticated: true,
    paired: true,
    authPolicy: "remote-reachable",
    lastError: null,
    projectCount: 1,
    providerCount: 1,
  };
  const tunnel: TunnelStatus = {
    mode: "named",
    status: "running",
    publicUrl: "https://t3-demo.example.com",
    namedHostname: "t3-demo.example.com",
    externalUrl: null,
    hasNamedToken: true,
    autoStart: true,
    protocol: "auto",
    activeProtocol: "quic",
    pid: 4567,
    readyConnections: 2,
    lastError: null,
    cloudflaredAvailable: true,
    cloudflaredVersion: "2026.3.0",
    cloudflaredPath: "/usr/local/bin/cloudflared",
    deviceSlug: "demo",
    suggestedHostname: "t3-demo.your-domain.com",
  };
  return {
    locale,
    tab,
    cursor: 0,
    selectedEntryIndex: 0,
    connectionMode: "daemon",
    proxyOrigin: "http://127.0.0.1:18789",
    t3,
    tunnel,
    accessKey: { enabled: true, configured: true, envOverrideActive: false, updatedAt: null },
    service: {
      supported: true,
      platform: "linux",
      manager: "systemd",
      label: "t3-reins.service",
      unitPath: "/home/u/.config/systemd/user/t3-reins.service",
      installed: true,
      running: true,
      pid: 7890,
      port: 18789,
      host: "127.0.0.1",
      dataDir: "/home/u/.t3-reins",
      logOutPath: "/home/u/.t3-reins/logs/stdout.log",
      logErrPath: "/home/u/.t3-reins/logs/stderr.log",
      cliInstalled: true,
      cliPath: "/home/u/.local/bin/t3-reins",
    },
    projects: [{ projectId: "prj_1", title: "demo-repo", workspaceRoot: "/opt/demo-repo" }],
    providers: [
      {
        instanceId: "codex",
        driver: "codex",
        displayName: "Codex",
        enabled: true,
        installed: true,
        status: "ready",
        models: [],
      },
    ],
    entries: [
      {
        id: "ent_1",
        kind: "feishu",
        name: "team-bot",
        enabled: true,
        runtimeStatus: "ws_connected",
        webhookUrl: "/api/hooks/feishu/ent_1",
        projectId: null,
        providerInstanceId: null,
        model: null,
        config: {},
        hasSecret: true,
        runsPerHour: 20,
        createdAt: 1,
        updatedAt: 1,
      },
    ],
    logs: {
      logOutPath: "/home/u/.t3-reins/logs/stdout.log",
      logErrPath: "/home/u/.t3-reins/logs/stderr.log",
      stdout: "started cleanly",
      stderr: "",
    },
    latestGeneratedKey: null,
    latestMobileUrl: null,
    prompt: null,
    overlay: null,
    toast: null,
  };
}

describe("TUI rendering & snapshot CLI", () => {
  const dirs: string[] = [];
  const servers: ReinsProxyServer[] = [];
  const stores: ReinsStore[] = [];

  afterEach(async () => {
    for (const s of servers.splice(0)) await s.close();
    for (const st of stores.splice(0)) st.close();
    for (const d of dirs.splice(0)) NodeFS.rmSync(d, { recursive: true, force: true });
  });

  it("computes CJK display width accurately and renders all 4 tabs in en and zh", () => {
    expect(displayWidth("abc")).toBe(3);
    expect(displayWidth("中文")).toBe(4);
    expect(displayWidth("\x1b[32mOK\x1b[39m")).toBe(2);

    const expectedByTab = ["demo-repo", "t3-demo", "team-bot", "started cleanly"] as const;
    for (const locale of ["en", "zh"] as const) {
      for (const tab of [0, 1, 2, 3] as const) {
        const plain = stripAnsi(renderTuiScreen(makeBaseState(locale, tab), 100, 32));
        expect(plain).toContain("T3 Reins");
        expect(plain).toContain(expectedByTab[tab]);
      }
      const promptPlain = stripAnsi(
        renderTuiScreen(
          {
            ...makeBaseState(locale, 1),
            prompt: { label: "Token", value: "abc", secret: true },
          },
          100,
          32,
        ),
      );
      expect(promptPlain).toContain("•••");

      const overlayPlain = stripAnsi(
        renderTuiScreen(
          {
            ...makeBaseState(locale, 1),
            overlay: { title: "AI Prompt", lines: ["line 1", "line 2"], scroll: 0 },
          },
          100,
          32,
        ),
      );
      expect(overlayPlain).toContain("AI Prompt");
      expect(overlayPlain).toContain("line 1");
    }
  });

  it("renders live snapshot via `t3-reins tui --once` against an ephemeral server", async () => {
    const dir = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-reins-tui-test-"));
    dirs.push(dir);
    const store = new ReinsStore(NodePath.join(dir, "state.sqlite"), dir);
    stores.push(store);

    const t3Client = new T3RpcClient({
      store,
      t3HomeDir: NodePath.join(dir, "empty-t3-home"),
    });
    const tunnel = new CloudflareTunnelManager({
      store,
      dataDir: dir,
      localPort: 0,
    });

    const proxy = new ReinsProxyServer({
      host: "127.0.0.1",
      port: 0,
      t3Client,
      tunnel,
      accessKey: new AccessKeyService(store),
      entries: new EntryService(store, t3Client),
      daemon: new DaemonServiceManager({
        projectRoot: process.cwd(),
        dataDir: dir,
        defaultPort: 0,
        defaultHost: "127.0.0.1",
      }),
    });
    servers.push(proxy);
    const port = await proxy.listen();

    const enRes = await runCliOnce(["tui", "--once", "--lang", "en", "--port", String(port)]);
    expect(enRes.code).toBe(0);
    expect(stripAnsi(enRes.stdout)).toContain("T3 Reins");
    expect(stripAnsi(enRes.stdout)).toContain("Daemon");

    const zhRes = await runCliOnce(["tui", "--once", "--lang", "zh", "--port", String(port)]);
    expect(zhRes.code).toBe(0);
    expect(stripAnsi(zhRes.stdout)).toContain("后台常驻");

    const openRes = await runCliOnce(["open", "--no-open", "--port", String(port)]);
    expect(openRes.code).toBe(0);
    expect(openRes.stdout).toContain(`http://127.0.0.1:${port}/reins`);

    const bareRes = await runCliOnce(["--no-open", "--port", String(port)]);
    expect(bareRes.code).toBe(0);
    expect(bareRes.stdout).toContain(`http://127.0.0.1:${port}/reins`);
  });
});

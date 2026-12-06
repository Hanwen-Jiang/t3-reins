import * as NodeChildProcess from "node:child_process";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import * as NodeUrl from "node:url";
import { AccessKeyService } from "./auth/accessKey.ts";
import { EntryService } from "./entries/service.ts";
import { buildCloudflareAiPrompt } from "./guides/setupGuides.ts";
import { migrateAntigravity } from "./migrate/antigravity.ts";
import { ReinsProxyServer } from "./proxy.ts";
import { DaemonServiceManager } from "./service/daemon.ts";
import { ReinsStore } from "./store.ts";
import { T3RpcClient } from "./t3Client.ts";
import { runTui } from "./tui/app.ts";
import { CloudflareTunnelManager } from "./tunnel/cloudflared.ts";

const __dirname = NodePath.dirname(NodeUrl.fileURLToPath(import.meta.url));
const PROJECT_ROOT = NodePath.resolve(__dirname, "..");

interface CliOptions {
  readonly port: number;
  readonly host: string;
  readonly dataDir: string;
  readonly t3Origin: string | null;
  readonly t3Home: string | null;
  readonly noOpen: boolean;
  readonly mode: string | null;
  readonly hostname: string | null;
  readonly antigravityDir: string | null;
  readonly output: string | null;
  readonly projectsOnly: boolean;
  readonly archiveOnly: boolean;
  readonly dryRun: boolean;
  readonly once: boolean;
  readonly lang: "en" | "zh" | null;
  readonly positionals: string[];
}

function defaultDataDir(): string {
  const env = process.env.T3_REINS_DATA_DIR?.trim();
  if (env) return NodePath.resolve(env);
  return NodePath.join(NodeOS.homedir(), ".t3-reins");
}

function parseCliArgs(argv: string[]): CliOptions {
  let port = Number(process.env.T3_REINS_PORT || 18789);
  let host = process.env.T3_REINS_HOST || "127.0.0.1";
  let dataDir = defaultDataDir();
  let t3Origin: string | null = process.env.T3_ORIGIN?.trim() || null;
  let t3Home: string | null = process.env.T3_HOME?.trim() || null;
  let noOpen = false;
  let mode: string | null = null;
  let hostname: string | null = null;
  let antigravityDir: string | null = null;
  let output: string | null = null;
  let projectsOnly = false;
  let archiveOnly = false;
  let dryRun = false;
  let once = false;
  let lang: "en" | "zh" | null = null;
  const positionals: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg === "--port" && argv[i + 1]) {
      port = Number(argv[++i]);
    } else if (arg === "--host" && argv[i + 1]) {
      host = argv[++i]!;
    } else if (arg === "--data-dir" && argv[i + 1]) {
      dataDir = NodePath.resolve(argv[++i]!);
    } else if (arg === "--t3-origin" && argv[i + 1]) {
      t3Origin = argv[++i]!;
    } else if (arg === "--t3-home" && argv[i + 1]) {
      t3Home = argv[++i]!;
    } else if (arg === "--mode" && argv[i + 1]) {
      mode = argv[++i]!;
    } else if (arg === "--hostname" && argv[i + 1]) {
      hostname = argv[++i]!;
    } else if (arg === "--antigravity-dir" && argv[i + 1]) {
      antigravityDir = NodePath.resolve(argv[++i]!);
    } else if (arg === "--output" && argv[i + 1]) {
      output = NodePath.resolve(argv[++i]!);
    } else if (arg === "--projects-only") {
      projectsOnly = true;
    } else if (arg === "--archive-only") {
      archiveOnly = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--once") {
      once = true;
    } else if (arg === "--lang" && argv[i + 1]) {
      const next = argv[++i]!.trim().toLowerCase();
      if (next === "en" || next === "zh") lang = next;
    } else if (arg === "--no-open") {
      noOpen = true;
    } else {
      positionals.push(arg);
    }
  }

  return {
    port: Number.isFinite(port) && port >= 0 ? port : 18789,
    host,
    dataDir,
    t3Origin,
    t3Home,
    noOpen,
    mode,
    hostname,
    antigravityDir,
    output,
    projectsOnly,
    archiveOnly,
    dryRun,
    once,
    lang,
    positionals,
  };
}

function printHelp(): void {
  console.log(`
T3 Reins — SuperAgent Control Plane & Multi-Channel Gateway for T3 Code (Tunnel + Access Key + Feishu/Webhook/Telegram/Slack)

用法:
  t3-reins                       智能入口：后台已运行时直接打开配置界面；未运行时启动控制面
  t3-reins open                  在浏览器打开 Web 配置面板 (http://127.0.0.1:18789/reins)
  t3-reins tui [选项]            打开交互式终端 TUI 控制台 (SSH / 无浏览器环境适用，支持 --once / --lang)
  t3-reins start [选项]          前台启动 SuperAgent 控制面、代理网关与多渠道接入引擎 (默认端口 18789)
  t3-reins service install       安装系统级常驻后台服务 (launchd/systemd/schtasks) 并安装全局 CLI
  t3-reins service status        查看后台常驻服务运行状态与全局命令路径
  t3-reins service restart       重启后台常驻服务
  t3-reins service uninstall     停止并卸载后台常驻服务
  t3-reins service logs          查看常驻服务最近日志输出
  t3-reins pair <url-or-token>   使用本地 T3 Code 配对链接完成绑定
  t3-reins tunnel status         查看 Cloudflare 隧道状态
  t3-reins tunnel prompt         打印 Cloudflare Tunnel 一键 AI 配置指令
  t3-reins entry schemas|list    查看接入点 Schema 或已配置的接入点
  t3-reins entry simulate <id> [text]  演练飞书路由与 Card 2.0 输出
  t3-reins migrate-antigravity   迁移 Antigravity 项目到 T3 Code 并归档对话历史
  t3-reins doctor                检查 T3 Code 连接、cloudflared 与接入点健康度

选项:
  --port <port>             本地监听端口 (默认 18789，传 0 随机端口)
  --t3-origin <url>         手动指定本地 T3 Code 地址 (默认读取 ~/.t3/userdata/server-runtime.json)
  --t3-home <dir>           手动指定 T3 Code userdata 目录 (仅只读发现)
  --data-dir <dir>          T3 Reins 状态目录 (默认 ~/.t3-reins)
  --antigravity-dir <dir>   指定 Antigravity 数据目录 (默认 ~/.gemini/antigravity)
  --output <dir>            指定历史归档输出目录 (默认 ~/.t3-reins/antigravity-archive)
  --projects-only           仅迁移工作区项目到 T3 Code，不导出历史归档
  --archive-only            仅导出 Markdown 对话归档，不连接 T3 Code 创建项目
  --dry-run                 仅预演统计，不创建项目也不写归档文件
  --once                    仅打印一次 TUI 画面快照并退出
  --lang <en|zh>            指定 TUI 语言 (en 或 zh)
  --no-open                 启动时不自动打开浏览器
`);
}

function isGraphicalSession(): boolean {
  if (process.env.T3_REINS_NO_OPEN === "1") return false;
  if (process.env.SSH_CONNECTION || process.env.SSH_TTY) return false;
  if (process.platform === "darwin" || process.platform === "win32") return true;
  if (process.platform === "linux") {
    return Boolean(process.env.DISPLAY || process.env.WAYLAND_DISPLAY);
  }
  return false;
}

async function probeRunningReins(
  origin: string,
): Promise<{ readonly ok: boolean; readonly publicUrl: string | null }> {
  try {
    const res = await fetch(`${origin}/api/reins/status`, {
      signal: AbortSignal.timeout(800),
    });
    if (!res.ok) return { ok: false, publicUrl: null };
    const data = (await res.json()) as { tunnel?: { publicUrl?: string | null } };
    const pub = typeof data?.tunnel?.publicUrl === "string" ? data.tunnel.publicUrl : null;
    return { ok: true, publicUrl: pub };
  } catch {
    return { ok: false, publicUrl: null };
  }
}

async function launchTuiMode(opts: CliOptions): Promise<void> {
  const targetPort = opts.port || 18789;
  await runTui({
    host: opts.host,
    port: targetPort,
    once: opts.once,
    lang: opts.lang,
    startEmbedded: async () => {
      const dbPath = NodePath.join(opts.dataDir, "state.sqlite");
      const store = new ReinsStore(dbPath, opts.dataDir);
      const t3Client = new T3RpcClient({
        store,
        explicitOrigin: opts.t3Origin,
        t3HomeDir: opts.t3Home,
      });
      const tunnel = new CloudflareTunnelManager({
        store,
        dataDir: opts.dataDir,
        localPort: targetPort,
      });
      const accessKey = new AccessKeyService(store);
      const entries = new EntryService(store, t3Client);
      const daemon = new DaemonServiceManager({
        projectRoot: PROJECT_ROOT,
        dataDir: opts.dataDir,
        defaultPort: targetPort,
        defaultHost: opts.host,
      });
      const proxy = new ReinsProxyServer({
        host: opts.host,
        port: opts.port,
        t3Client,
        tunnel,
        accessKey,
        entries,
        daemon,
      });
      const actualPort = await proxy.listen();
      await t3Client.start();
      await entries.start();
      await tunnel.autoStartIfConfigured();
      return {
        origin: `http://${opts.host}:${actualPort}`,
        stop: async () => {
          await tunnel.stop().catch(() => {});
          entries.stop();
          t3Client.stop();
          await proxy.close().catch(() => {});
          store.close();
        },
      };
    },
  });
}

function tryOpenBrowser(url: string): void {
  if (process.platform === "darwin") {
    NodeChildProcess.spawn("open", [url], { stdio: "ignore", detached: true }).unref();
  } else if (process.platform === "linux") {
    NodeChildProcess.spawn("xdg-open", [url], { stdio: "ignore", detached: true }).unref();
  } else if (process.platform === "win32") {
    NodeChildProcess.spawn("cmd", ["/c", "start", "", url], {
      stdio: "ignore",
      detached: true,
    }).unref();
  }
}

async function main(): Promise<void> {
  const opts = parseCliArgs(process.argv.slice(2));
  const rawCmd = opts.positionals[0];
  const isBare = !rawCmd;
  const cmd = rawCmd ?? "start";
  const subCmd = opts.positionals[1];
  const rest = opts.positionals.slice(2);

  if (cmd === "--help" || cmd === "-h" || cmd === "help") {
    printHelp();
    return;
  }

  if (cmd === "tui" || cmd === "ui") {
    await launchTuiMode(opts);
    return;
  }

  if (cmd === "open" || cmd === "web" || cmd === "panel" || cmd === "config") {
    const targetPort = opts.port || 18789;
    const origin = `http://${opts.host}:${targetPort}`;
    const controlUrl = `${origin}/reins`;
    const probe = await probeRunningReins(origin);

    if (!probe.ok) {
      console.error(`尚未检测到运行中的 T3 Reins 服务 (${origin})。`);
      console.error("可运行 `t3-reins service install` 安装后台常驻，或运行 `t3-reins start` / `t3-reins tui`。");
      process.exitCode = 1;
      return;
    }

    console.log(`Web 配置面板: ${controlUrl}`);
    if (probe.publicUrl) {
      console.log(`公网远程入口: ${probe.publicUrl}/reins`);
    }
    console.log("终端配置面板: t3-reins tui");
    if (!opts.noOpen) {
      if (isGraphicalSession()) {
        tryOpenBrowser(controlUrl);
      } else if (process.stdin.isTTY && process.stdout.isTTY) {
        await launchTuiMode(opts);
      }
    }
    return;
  }

  if (cmd === "start") {
    const targetPort = opts.port || 18789;
    const origin = `http://${opts.host}:${targetPort}`;
    const controlUrl = `${origin}/reins`;
    const probe = await probeRunningReins(origin);
    if (probe.ok) {
      if (isBare && !opts.noOpen && !isGraphicalSession() && process.stdin.isTTY && process.stdout.isTTY) {
        await launchTuiMode(opts);
        return;
      }
      console.log("T3 Reins 已在后台运行：");
      console.log(`  Web 配置面板: ${controlUrl}`);
      if (probe.publicUrl) {
        console.log(`  公网远程入口: ${probe.publicUrl}/reins`);
      }
      console.log("  终端配置面板: t3-reins tui");
      if (!opts.noOpen && isGraphicalSession()) {
        tryOpenBrowser(controlUrl);
      }
      return;
    }
  }

  const dbPath = NodePath.join(opts.dataDir, "state.sqlite");
  const store = new ReinsStore(dbPath, opts.dataDir);
  const t3Client = new T3RpcClient({
    store,
    explicitOrigin: opts.t3Origin,
    t3HomeDir: opts.t3Home,
  });
  const tunnel = new CloudflareTunnelManager({
    store,
    dataDir: opts.dataDir,
    localPort: opts.port || 18789,
  });
  const accessKey = new AccessKeyService(store);
  const entries = new EntryService(store, t3Client);
  const daemon = new DaemonServiceManager({
    projectRoot: PROJECT_ROOT,
    dataDir: opts.dataDir,
    defaultPort: opts.port || 18789,
    defaultHost: opts.host,
  });

  if (cmd === "service" || cmd === "daemon") {
    try {
      const action = subCmd || "status";
      if (action === "install") {
        const status = await daemon.install({
          port: opts.port || 18789,
          host: opts.host,
          t3Origin: opts.t3Origin,
          t3Home: opts.t3Home,
        });
        console.log("✅ T3 Reins 后台常驻服务已安装并启动:");
        console.log(JSON.stringify(status, null, 2));
      } else if (action === "uninstall" || action === "remove") {
        const status = await daemon.uninstall();
        console.log("已卸载 T3 Reins 后台常驻服务:");
        console.log(JSON.stringify(status, null, 2));
      } else if (action === "restart") {
        const status = await daemon.restart();
        console.log("已重启 T3 Reins 后台常驻服务:");
        console.log(JSON.stringify(status, null, 2));
      } else if (action === "logs") {
        const logs = daemon.readRecentLogs(80);
        console.log(`=== stdout (${logs.logOutPath}) ===\n${logs.stdout || "(empty)"}`);
        console.log(`\n=== stderr (${logs.logErrPath}) ===\n${logs.stderr || "(empty)"}`);
      } else if (action === "status") {
        console.log(JSON.stringify(daemon.getStatus(), null, 2));
      } else {
        console.error("用法: t3-reins service status | install | restart | uninstall | logs");
        process.exitCode = 1;
      }
    } finally {
      store.close();
    }
    return;
  }

  if (cmd === "pair") {
    const rawInput = subCmd ?? "";
    if (!rawInput) {
      console.error("错误: 请提供本地 T3 Code 的配对链接或 Token。");
      process.exitCode = 1;
      store.close();
      return;
    }
    try {
      const status = await t3Client.pair(rawInput, opts.t3Origin);
      console.log("配对成功:", JSON.stringify(status, null, 2));
    } finally {
      t3Client.stop();
      store.close();
    }
    return;
  }

  if (cmd === "tunnel") {
    if (subCmd === "prompt") {
      const mode = opts.mode === "quick" ? "quick" : "named";
      console.log(
        buildCloudflareAiPrompt({
          proxyPort: opts.port || 18789,
          hostname: opts.hostname || tunnel.getStatus().namedHostname,
          mode,
        }),
      );
      store.close();
      return;
    }
    console.log(JSON.stringify(tunnel.getStatus(), null, 2));
    store.close();
    return;
  }

  if (cmd === "entry") {
    if (subCmd === "schemas") {
      console.log(JSON.stringify(entries.listSchemas(), null, 2));
    } else if (subCmd === "list") {
      console.log(JSON.stringify(entries.list(), null, 2));
    } else if (subCmd === "simulate" && rest[0]) {
      const text = rest.slice(1).join(" ") || "/reins help";
      console.log(JSON.stringify(entries.simulate(rest[0]!, text), null, 2));
    } else {
      console.error("用法: t3-reins entry schemas | list | simulate <id> [text]");
      process.exitCode = 1;
    }
    store.close();
    return;
  }

  if (cmd === "migrate-antigravity") {
    try {
      if (!opts.archiveOnly) {
        await t3Client.start();
        await t3Client.waitForShellReady(10_000);
        const discovery = await t3Client.getDiscoveryStatus();
        if (!discovery.connected || !discovery.authenticated) {
          throw new Error(
            discovery.lastError ||
              "无法连接或鉴权 T3 Code WS RPC，请确认本地 T3 Code 正在运行且已完成配对。",
          );
        }
      }
      const report = await migrateAntigravity({
        antigravityDir: opts.antigravityDir ?? undefined,
        outputDir: opts.output ?? undefined,
        dataDir: opts.dataDir,
        bridge: opts.archiveOnly ? null : t3Client,
        projectsOnly: opts.projectsOnly,
        archiveOnly: opts.archiveOnly,
        dryRun: opts.dryRun,
      });
      console.log(JSON.stringify(report, null, 2));
      if (report.errors.length > 0) {
        process.exitCode = 1;
      }
    } catch (err) {
      console.error("Antigravity 迁移失败:", err instanceof Error ? err.message : String(err));
      process.exitCode = 1;
    } finally {
      t3Client.stop();
      store.close();
    }
    return;
  }

  if (cmd === "doctor") {
    await t3Client.start();
    const discovery = await t3Client.getDiscoveryStatus();
    console.log(
      JSON.stringify(
        {
          dataDir: opts.dataDir,
          t3Code: discovery,
          tunnel: tunnel.getStatus(),
          accessKey: accessKey.getStatus(),
          entries: entries.list().map((e) => ({ id: e.id, kind: e.kind, name: e.name, enabled: e.enabled })),
        },
        null,
        2,
      ),
    );
    t3Client.stop();
    store.close();
    return;
  }

  if (cmd !== "start") {
    console.error(`未知子命令: ${cmd}`);
    printHelp();
    store.close();
    process.exitCode = 1;
    return;
  }

  const proxy = new ReinsProxyServer({
    host: opts.host,
    port: opts.port,
    t3Client,
    tunnel,
    accessKey,
    entries,
    daemon,
  });

  const actualPort = await proxy.listen();
  await t3Client.start();
  await entries.start();
  await tunnel.autoStartIfConfigured();

  const controlUrl = `http://${opts.host}:${actualPort}/reins`;
  const discovery = await t3Client.getDiscoveryStatus();

  console.log("");
  console.log("🧭 T3 Reins SuperAgent 控制面已启动");
  console.log(`   控制面板: ${controlUrl}`);
  console.log(`   代理入口: http://${opts.host}:${actualPort}/`);
  console.log(
    `   T3 Code:  ${
      discovery.effectiveOrigin
        ? `${discovery.effectiveOrigin} (${discovery.connected ? "已连接 WS RPC" : "等待配对"})`
        : "暂未检测到运行实例（可随时在控制面板绑定）"
    }`,
  );
  console.log(`   数据目录: ${opts.dataDir}`);
  console.log("");

  if (!opts.noOpen && process.stdout.isTTY) {
    tryOpenBrowser(controlUrl);
  }

  let shuttingDown = false;
  const shutdown = async () => {
    if (shuttingDown) return;
    shuttingDown = true;
    await tunnel.stop().catch(() => {});
    entries.stop();
    t3Client.stop();
    await proxy.close().catch(() => {});
    store.close();
    process.exit(0);
  };

  process.on("SIGINT", () => void shutdown());
  process.on("SIGTERM", () => void shutdown());
}

main().catch((err) => {
  console.error("t3-reins fatal error:", err);
  process.exit(1);
});

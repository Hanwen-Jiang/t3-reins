import { spawn } from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { AccessKeyService } from "../src/auth/accessKey.ts";
import { EntryService } from "../src/entries/service.ts";
import { ReinsProxyServer } from "../src/proxy.ts";
import {
  buildLaunchdPlist,
  buildSystemdUnit,
  buildWindowsCliCmd,
  buildWindowsHiddenVbs,
  buildWindowsRunnerPs1,
  DaemonServiceManager,
  LAUNCHD_LABEL,
} from "../src/service/daemon.ts";
import { ReinsStore } from "../src/store.ts";
import { T3RpcClient } from "../src/t3Client.ts";
import { CloudflareTunnelManager } from "../src/tunnel/cloudflared.ts";
import { renderControlPanelHtml, renderLoginPageHtml } from "../src/ui/panelHtml.ts";

describe("DaemonServiceManager & unit builders", () => {
  const dirs: string[] = [];

  afterEach(async () => {
    for (const s of servers.splice(0)) await s.close();
    for (const st of stores.splice(0)) st.close();
    for (const d of dirs.splice(0)) {
      NodeFS.rmSync(d, { recursive: true, force: true });
    }
  });
  const servers: ReinsProxyServer[] = [];
  const stores: ReinsStore[] = [];

  it("renders valid macOS launchd plist with XML escaping and KeepAlive/RunAtLoad", () => {
    const plist = buildLaunchdPlist({
      label: LAUNCHD_LABEL,
      nodePath: "/opt/node/bin/node",
      cliPath: "/Users/test/t3&reins/src/cli.ts",
      workingDirectory: "/Users/test/t3&reins",
      port: 18789,
      host: "127.0.0.1",
      dataDir: "/Users/test/.t3-reins",
      t3Origin: "http://127.0.0.1:3773?a=1&b=2",
      logOutPath: "/Users/test/.t3-reins/logs/stdout.log",
      logErrPath: "/Users/test/.t3-reins/logs/stderr.log",
      homeDir: "/Users/test",
      pathEnv: "/opt/node/bin:/opt/homebrew/bin:/usr/bin:/bin",
    });

    expect(plist).toContain(`<string>${LAUNCHD_LABEL}</string>`);
    expect(plist).toContain("<string>/Users/test/t3&amp;reins/src/cli.ts</string>");
    expect(plist).toContain("<string>http://127.0.0.1:3773?a=1&amp;b=2</string>");
    expect(plist).toContain("<key>RunAtLoad</key>\n  <true/>");
    expect(plist).toContain("<key>KeepAlive</key>\n  <true/>");
  });

  it("renders valid Linux systemd user service unit", () => {
    const unit = buildSystemdUnit({
      nodePath: "/usr/bin/node",
      cliPath: "/opt/t3-reins/src/cli.ts",
      workingDirectory: "/opt/t3-reins",
      port: 18789,
      host: "127.0.0.1",
      dataDir: "/home/u/.t3-reins",
      logOutPath: "/home/u/.t3-reins/logs/stdout.log",
      logErrPath: "/home/u/.t3-reins/logs/stderr.log",
      homeDir: "/home/u",
      pathEnv: "/usr/bin:/bin",
    });

    expect(unit).toContain("Type=simple");
    expect(unit).toContain("Restart=always");
    expect(unit).toContain("WantedBy=default.target");
    expect(unit).toContain("/usr/bin/node --no-warnings --experimental-strip-types /opt/t3-reins/src/cli.ts start --no-open");
  });

  it("reads recent stdout and stderr log tails cleanly", () => {
    const dir = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-reins-daemon-"));
    dirs.push(dir);
    const logsDir = NodePath.join(dir, "logs");
    NodeFS.mkdirSync(logsDir, { recursive: true });
    NodeFS.writeFileSync(NodePath.join(logsDir, "stdout.log"), "l1\nl2\nl3\nl4\n");
    NodeFS.writeFileSync(NodePath.join(logsDir, "stderr.log"), "err1\n");

    const mgr = new DaemonServiceManager({
      projectRoot: "/opt/t3-reins",
      dataDir: dir,
      defaultPort: 18789,
      defaultHost: "127.0.0.1",
    });

    const tail = mgr.readRecentLogs(3);
    expect(tail.stdout).toBe("l3\nl4");
    expect(tail.stderr).toBe("err1");
  });

  it("renders syntactically valid inline JavaScript in panel and login HTML", () => {
    for (const html of [
      renderControlPanelHtml(),
      renderLoginPageHtml({ nextPath: "/", publicUrl: null, accessKeyEnabled: true }),
    ]) {
      const match = /<script>([\s\S]*?)<\/script>/.exec(html);
      expect(match?.[1]).toBeTruthy();
      expect(() => new Function(match![1]!)).not.toThrow();
    }
  });

  it("renders valid Windows runner.ps1, launch-hidden.vbs, and t3-reins.cmd wrappers", () => {
    const ps1 = buildWindowsRunnerPs1(
      {
        nodePath: "C:\\Program Files\\nodejs\\node.exe",
        cliPath: "C:\\Users\\demo\\.t3-reins-app\\src\\cli.ts",
        workingDirectory: "C:\\Users\\demo\\.t3-reins-app",
        port: 18789,
        host: "127.0.0.1",
        dataDir: "C:\\Users\\demo\\.t3-reins",
        logOutPath: "C:\\Users\\demo\\.t3-reins\\logs\\stdout.log",
        logErrPath: "C:\\Users\\demo\\.t3-reins\\logs\\stderr.log",
        homeDir: "C:\\Users\\demo",
        pathEnv: "C:\\Program Files\\nodejs;C:\\Windows\\System32",
      },
      "C:\\Users\\demo\\.t3-reins\\service\\daemon.pid",
      "C:\\Users\\demo\\.t3-reins\\service\\stop.flag",
    );
    expect(ps1).toContain("Start-Process -FilePath $nodePath");
    expect(ps1).toContain("'--experimental-strip-types'");
    expect(ps1).toContain("Set-Content -LiteralPath $pidFile");

    const vbs = buildWindowsHiddenVbs("C:\\Users\\demo\\.t3-reins\\service\\runner.ps1");
    expect(vbs).toContain("WScript.Shell");
    expect(vbs).toContain("powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass");

    const cmd = buildWindowsCliCmd(
      "C:\\Program Files\\nodejs\\node.exe",
      "C:\\Users\\demo\\.t3-reins-app\\bin\\t3-reins.mjs",
    );
    expect(cmd).toContain("@echo off");
    expect(cmd).toContain("--no-warnings");
    expect(cmd).toContain("%*");

    const bundledSystemd = buildSystemdUnit({
      nodePath: "/usr/bin/node",
      cliPath: "/opt/t3-reins/dist/cli.mjs",
      workingDirectory: "/opt/t3-reins",
      port: 18789,
      host: "127.0.0.1",
      dataDir: "/home/u/.t3-reins",
      logOutPath: "/home/u/.t3-reins/logs/stdout.log",
      logErrPath: "/home/u/.t3-reins/logs/stderr.log",
      homeDir: "/home/u",
      pathEnv: "/usr/bin:/bin",
    });
    expect(bundledSystemd).not.toContain("--experimental-strip-types");
    expect(bundledSystemd).toContain("/opt/t3-reins/dist/cli.mjs start --no-open");
  });

  it("handles `t3-reins open --no-open` and bare invocation without EADDRINUSE when running", async () => {
    const dir = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-reins-open-"));
    dirs.push(dir);
    const store = new ReinsStore(NodePath.join(dir, "state.sqlite"), dir);
    stores.push(store);
    const t3Client = new T3RpcClient({ store, t3HomeDir: NodePath.join(dir, "missing-t3") });
    const tunnel = new CloudflareTunnelManager({ store, dataDir: dir, localPort: 0 });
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

    const runCli = (args: string[]) =>
      new Promise<{ code: number; stdout: string }>((resolve, reject) => {
        const child = spawn(
          process.execPath,
          ["--no-warnings", "--experimental-strip-types", "src/cli.ts", ...args],
          { cwd: process.cwd(), stdio: ["ignore", "pipe", "pipe"] },
        );
        const out: Buffer[] = [];
        child.stdout.on("data", (c: Buffer) => out.push(c));
        child.on("error", reject);
        child.on("close", (code) => resolve({ code: code ?? -1, stdout: Buffer.concat(out).toString("utf8") }));
      });

    const openRes = await runCli(["open", "--no-open", "--port", String(port)]);
    expect(openRes.code).toBe(0);
    expect(openRes.stdout).toContain(`http://127.0.0.1:${port}/reins`);

    const bareRes = await runCli(["--no-open", "--port", String(port)]);
    expect(bareRes.code).toBe(0);
    expect(bareRes.stdout).toContain(`http://127.0.0.1:${port}/reins`);
  });
});

import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";

export const LAUNCHD_LABEL = "io.t3reins.agent";
export const SYSTEMD_UNIT_NAME = "t3-reins.service";

export type DaemonPlatformManager = "launchd" | "systemd" | "unsupported";

export interface DaemonUnitBuildOptions {
  readonly label?: string;
  readonly nodePath: string;
  readonly cliPath: string;
  readonly workingDirectory: string;
  readonly port: number;
  readonly host: string;
  readonly dataDir: string;
  readonly t3Origin?: string | null;
  readonly t3Home?: string | null;
  readonly logOutPath: string;
  readonly logErrPath: string;
  readonly homeDir: string;
  readonly pathEnv: string;
}

export interface DaemonServiceStatus {
  readonly supported: boolean;
  readonly platform: string;
  readonly manager: DaemonPlatformManager;
  readonly label: string;
  readonly unitPath: string | null;
  readonly installed: boolean;
  readonly running: boolean;
  readonly pid: number | null;
  readonly port: number;
  readonly host: string;
  readonly dataDir: string;
  readonly logOutPath: string;
  readonly logErrPath: string;
  readonly cliInstalled: boolean;
  readonly cliPath: string;
}

export interface DaemonLogsResult {
  readonly logOutPath: string;
  readonly logErrPath: string;
  readonly stdout: string;
  readonly stderr: string;
}

function xmlEscape(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function systemdQuote(raw: string): string {
  if (/^[a-zA-Z0-9_./:=+-]+$/.test(raw)) return raw;
  return `"${raw.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

export function buildProgramArgs(options: DaemonUnitBuildOptions): string[] {
  const args = [
    options.nodePath,
    "--no-warnings",
    "--experimental-strip-types",
    options.cliPath,
    "start",
    "--no-open",
    "--port",
    String(options.port),
    "--host",
    options.host,
    "--data-dir",
    options.dataDir,
  ];
  if (options.t3Origin?.trim()) {
    args.push("--t3-origin", options.t3Origin.trim());
  }
  if (options.t3Home?.trim()) {
    args.push("--t3-home", options.t3Home.trim());
  }
  return args;
}

export function buildLaunchdPlist(options: DaemonUnitBuildOptions): string {
  const label = options.label ?? LAUNCHD_LABEL;
  const programArgs = buildProgramArgs(options)
    .map((a) => `    <string>${xmlEscape(a)}</string>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>${xmlEscape(label)}</string>
  <key>ProgramArguments</key>
  <array>
${programArgs}
  </array>
  <key>WorkingDirectory</key>
  <string>${xmlEscape(options.workingDirectory)}</string>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>${xmlEscape(options.logOutPath)}</string>
  <key>StandardErrorPath</key>
  <string>${xmlEscape(options.logErrPath)}</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>HOME</key>
    <string>${xmlEscape(options.homeDir)}</string>
    <key>PATH</key>
    <string>${xmlEscape(options.pathEnv)}</string>
  </dict>
</dict>
</plist>
`;
}

export function buildSystemdUnit(options: DaemonUnitBuildOptions): string {
  const execStart = buildProgramArgs(options).map(systemdQuote).join(" ");
  return `[Unit]
Description=T3 Reins Sidecar (Zero-Modification T3 Code Companion)
After=network-online.target

[Service]
Type=simple
WorkingDirectory=${options.workingDirectory}
ExecStart=${execStart}
Restart=always
RestartSec=3
StandardOutput=append:${options.logOutPath}
StandardError=append:${options.logErrPath}
Environment=HOME=${systemdQuote(options.homeDir)}
Environment=PATH=${systemdQuote(options.pathEnv)}

[Install]
WantedBy=default.target
`;
}

function readTailLines(filePath: string, maxLines: number): string {
  if (!NodeFS.existsSync(filePath)) return "";
  try {
    const text = NodeFS.readFileSync(filePath, "utf8");
    const lines = text.split(/\r?\n/);
    if (lines.length <= maxLines) return text.trim();
    return lines.slice(-maxLines).join("\n").trim();
  } catch {
    return "";
  }
}

function execSafe(
  cmd: string,
  args: string[],
): { readonly ok: boolean; readonly stdout: string; readonly stderr: string } {
  try {
    const res = NodeChildProcess.spawnSync(cmd, args, {
      encoding: "utf8",
      timeout: 10_000,
    });
    return {
      ok: res.status === 0,
      stdout: res.stdout ?? "",
      stderr: res.stderr ?? "",
    };
  } catch (err) {
    return {
      ok: false,
      stdout: "",
      stderr: err instanceof Error ? err.message : String(err),
    };
  }
}

function resolveRealNodeBinary(): string {
  try {
    return NodeFS.realpathSync(process.execPath);
  } catch {
    return process.execPath;
  }
}

function buildMergedPath(nodeBin: string): string {
  const parts = new Set<string>([
    NodePath.dirname(nodeBin),
    "/opt/homebrew/bin",
    "/opt/homebrew/sbin",
    "/usr/local/bin",
    "/usr/bin",
    "/bin",
    "/usr/sbin",
    "/sbin",
  ]);
  for (const p of (process.env.PATH ?? "").split(NodePath.delimiter)) {
    if (p.trim()) parts.add(p.trim());
  }
  return Array.from(parts).join(NodePath.delimiter);
}

export class DaemonServiceManager {
  private readonly projectRoot: string;
  private readonly dataDir: string;
  private readonly defaultPort: number;
  private readonly defaultHost: string;
  private readonly homeDir: string;

  constructor(options: {
    readonly projectRoot: string;
    readonly dataDir: string;
    readonly defaultPort: number;
    readonly defaultHost: string;
  }) {
    this.projectRoot = NodePath.resolve(options.projectRoot);
    this.dataDir = NodePath.resolve(options.dataDir);
    this.defaultPort = options.defaultPort;
    this.defaultHost = options.defaultHost;
    this.homeDir = NodeOS.homedir();
  }

  getManagerType(): DaemonPlatformManager {
    if (process.platform === "darwin") return "launchd";
    if (process.platform === "linux") return "systemd";
    return "unsupported";
  }

  getUnitPath(): string | null {
    const mgr = this.getManagerType();
    if (mgr === "launchd") {
      return NodePath.join(this.homeDir, "Library", "LaunchAgents", `${LAUNCHD_LABEL}.plist`);
    }
    if (mgr === "systemd") {
      return NodePath.join(this.homeDir, ".config", "systemd", "user", SYSTEMD_UNIT_NAME);
    }
    return null;
  }

  getGlobalCliPath(): string {
    return NodePath.join(this.homeDir, ".local", "bin", "t3-reins");
  }

  private getLogPaths(): { readonly out: string; readonly err: string } {
    const logsDir = NodePath.join(this.dataDir, "logs");
    return {
      out: NodePath.join(logsDir, "stdout.log"),
      err: NodePath.join(logsDir, "stderr.log"),
    };
  }

  private launchdDomain(): string {
    const uid = typeof process.getuid === "function" ? process.getuid() : 501;
    return `gui/${uid}`;
  }

  getStatus(): DaemonServiceStatus {
    const manager = this.getManagerType();
    const unitPath = this.getUnitPath();
    const logs = this.getLogPaths();
    const cliPath = this.getGlobalCliPath();
    const cliInstalled = NodeFS.existsSync(cliPath);
    const installed = Boolean(unitPath && NodeFS.existsSync(unitPath));

    let running = false;
    let pid: number | null = null;

    if (manager === "launchd") {
      const target = `${this.launchdDomain()}/${LAUNCHD_LABEL}`;
      const info = execSafe("launchctl", ["print", target]);
      if (info.ok) {
        const pidMatch = /\bpid\s*=\s*(\d+)/.exec(info.stdout);
        const stateMatch = /\bstate\s*=\s*(\w+)/.exec(info.stdout);
        if (pidMatch?.[1]) {
          pid = Number(pidMatch[1]);
          running = true;
        } else if (stateMatch?.[1] === "running") {
          running = true;
        }
      }
    } else if (manager === "systemd") {
      const info = execSafe("systemctl", [
        "--user",
        "show",
        SYSTEMD_UNIT_NAME,
        "--property=ActiveState,MainPID",
      ]);
      if (info.ok) {
        const activeMatch = /ActiveState=(\S+)/.exec(info.stdout);
        const pidMatch = /MainPID=(\d+)/.exec(info.stdout);
        const parsedPid = pidMatch?.[1] ? Number(pidMatch[1]) : 0;
        running = activeMatch?.[1] === "active" || parsedPid > 0;
        pid = parsedPid > 0 ? parsedPid : null;
      }
    }

    return {
      supported: manager !== "unsupported",
      platform: process.platform,
      manager,
      label: manager === "systemd" ? SYSTEMD_UNIT_NAME : LAUNCHD_LABEL,
      unitPath,
      installed,
      running,
      pid,
      port: this.defaultPort,
      host: this.defaultHost,
      dataDir: this.dataDir,
      logOutPath: logs.out,
      logErrPath: logs.err,
      cliInstalled,
      cliPath,
    };
  }

  installGlobalCli(): boolean {
    const binSource = NodePath.join(this.projectRoot, "bin", "t3-reins.mjs");
    if (!NodeFS.existsSync(binSource)) return false;
    try {
      NodeFS.chmodSync(binSource, 0o755);
      const target = this.getGlobalCliPath();
      NodeFS.mkdirSync(NodePath.dirname(target), { recursive: true });
      try {
        NodeFS.lstatSync(target);
        NodeFS.unlinkSync(target);
      } catch {
        // Does not exist yet.
      }
      NodeFS.symlinkSync(binSource, target);
      return true;
    } catch {
      return false;
    }
  }

  async install(options?: {
    readonly port?: number;
    readonly host?: string;
    readonly t3Origin?: string | null;
    readonly t3Home?: string | null;
  }): Promise<DaemonServiceStatus> {
    const manager = this.getManagerType();
    const unitPath = this.getUnitPath();
    if (manager === "unsupported" || !unitPath) {
      throw new Error(`当前平台 (${process.platform}) 暂不支持自动安装后台常驻服务。`);
    }

    const logs = this.getLogPaths();
    NodeFS.mkdirSync(NodePath.dirname(logs.out), { recursive: true, mode: 0o700 });
    NodeFS.mkdirSync(NodePath.dirname(unitPath), { recursive: true });
    this.installGlobalCli();

    const nodeBin = resolveRealNodeBinary();
    const cliEntry = NodePath.join(this.projectRoot, "src", "cli.ts");
    const buildOpts: DaemonUnitBuildOptions = {
      label: LAUNCHD_LABEL,
      nodePath: nodeBin,
      cliPath: cliEntry,
      workingDirectory: this.projectRoot,
      port: options?.port ?? this.defaultPort,
      host: options?.host ?? this.defaultHost,
      dataDir: this.dataDir,
      t3Origin: options?.t3Origin ?? null,
      t3Home: options?.t3Home ?? null,
      logOutPath: logs.out,
      logErrPath: logs.err,
      homeDir: this.homeDir,
      pathEnv: buildMergedPath(nodeBin),
    };

    if (manager === "launchd") {
      const plist = buildLaunchdPlist(buildOpts);
      NodeFS.writeFileSync(unitPath, plist, "utf8");
      const domain = this.launchdDomain();
      const target = `${domain}/${LAUNCHD_LABEL}`;

      execSafe("launchctl", ["bootout", target]);
      const boot = execSafe("launchctl", ["bootstrap", domain, unitPath]);
      if (!boot.ok) {
        const legacy = execSafe("launchctl", ["load", "-w", unitPath]);
        if (!legacy.ok) {
          throw new Error(`launchctl 注册失败: ${boot.stderr || legacy.stderr}`);
        }
      }
      execSafe("launchctl", ["kickstart", "-k", target]);
    } else {
      const unit = buildSystemdUnit(buildOpts);
      NodeFS.writeFileSync(unitPath, unit, "utf8");
      const reload = execSafe("systemctl", ["--user", "daemon-reload"]);
      if (!reload.ok) {
        throw new Error(`systemctl --user daemon-reload 失败: ${reload.stderr}`);
      }
      const en = execSafe("systemctl", ["--user", "enable", "--now", SYSTEMD_UNIT_NAME]);
      if (!en.ok) {
        throw new Error(`systemctl --user enable --now 失败: ${en.stderr}`);
      }
    }

    await new Promise((r) => setTimeout(r, 450));
    return this.getStatus();
  }

  async uninstall(): Promise<DaemonServiceStatus> {
    const manager = this.getManagerType();
    const unitPath = this.getUnitPath();
    if (manager === "launchd") {
      execSafe("launchctl", ["bootout", `${this.launchdDomain()}/${LAUNCHD_LABEL}`]);
      if (unitPath && NodeFS.existsSync(unitPath)) {
        execSafe("launchctl", ["unload", "-w", unitPath]);
      }
    } else if (manager === "systemd") {
      execSafe("systemctl", ["--user", "disable", "--now", SYSTEMD_UNIT_NAME]);
    }
    if (unitPath && NodeFS.existsSync(unitPath)) {
      NodeFS.unlinkSync(unitPath);
    }
    if (manager === "systemd") {
      execSafe("systemctl", ["--user", "daemon-reload"]);
    }
    await new Promise((r) => setTimeout(r, 200));
    return this.getStatus();
  }

  async restart(): Promise<DaemonServiceStatus> {
    const manager = this.getManagerType();
    if (manager === "launchd") {
      const target = `${this.launchdDomain()}/${LAUNCHD_LABEL}`;
      const res = execSafe("launchctl", ["kickstart", "-k", target]);
      if (!res.ok) {
        throw new Error(`launchctl kickstart 失败: ${res.stderr}`);
      }
    } else if (manager === "systemd") {
      const res = execSafe("systemctl", ["--user", "restart", SYSTEMD_UNIT_NAME]);
      if (!res.ok) {
        throw new Error(`systemctl restart 失败: ${res.stderr}`);
      }
    } else {
      throw new Error(`当前平台 (${process.platform}) 不支持服务重启。`);
    }
    await new Promise((r) => setTimeout(r, 450));
    return this.getStatus();
  }

  readRecentLogs(maxLines = 80): DaemonLogsResult {
    const logs = this.getLogPaths();
    return {
      logOutPath: logs.out,
      logErrPath: logs.err,
      stdout: readTailLines(logs.out, maxLines),
      stderr: readTailLines(logs.err, maxLines),
    };
  }
}

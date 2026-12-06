import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import * as NodeUrl from "node:url";

const __dirname = NodePath.dirname(NodeUrl.fileURLToPath(import.meta.url));
const ROOT = NodePath.resolve(__dirname, "..");
const CACHE_DIR = NodePath.join(ROOT, ".cache", "node-runtime");
const RESOURCES_DIR = NodePath.join(ROOT, "desktop", "src-tauri", "resources");
const RUNTIME_OUT = NodePath.join(RESOURCES_DIR, "runtime");
const REINS_OUT = NodePath.join(RESOURCES_DIR, "reins");
const NODE_VERSION = "v22.16.0";

function runNodeScript(scriptPath) {
  const res = NodeChildProcess.spawnSync(process.execPath, [scriptPath], {
    cwd: ROOT,
    stdio: "inherit",
  });
  if (res.status !== 0) {
    throw new Error(`Script failed (${res.status}): ${scriptPath}`);
  }
}

function copyRecursive(src, dst) {
  const stat = NodeFS.statSync(src);
  if (stat.isDirectory()) {
    NodeFS.mkdirSync(dst, { recursive: true });
    for (const entry of NodeFS.readdirSync(src)) {
      copyRecursive(NodePath.join(src, entry), NodePath.join(dst, entry));
    }
  } else {
    NodeFS.mkdirSync(NodePath.dirname(dst), { recursive: true });
    NodeFS.copyFileSync(src, dst);
    if (src.endsWith(".mjs") && process.platform !== "win32") {
      NodeFS.chmodSync(dst, 0o755);
    }
  }
}

function resolveTargetTuple() {
  const rawOs = (process.env.TAURI_ENV_PLATFORM || process.platform).toLowerCase();
  const rawArch = (process.env.TAURI_ENV_ARCH || process.arch).toLowerCase();

  let osName;
  if (rawOs === "darwin" || rawOs === "macos") osName = "darwin";
  else if (rawOs === "win32" || rawOs === "windows") osName = "win";
  else if (rawOs === "linux") osName = "linux";
  else throw new Error(`Unsupported target OS for Node runtime bundling: ${rawOs}`);

  let archName;
  if (rawArch === "arm64" || rawArch === "aarch64") archName = "arm64";
  else if (rawArch === "x64" || rawArch === "x86_64" || rawArch === "amd64") archName = "x64";
  else throw new Error(`Unsupported target arch for Node runtime bundling: ${rawArch}`);

  const ext = osName === "win" ? "zip" : "tar.gz";
  return {
    osName,
    archName,
    ext,
    archiveName: `node-${NODE_VERSION}-${osName}-${archName}.${ext}`,
    url: `https://nodejs.org/dist/${NODE_VERSION}/node-${NODE_VERSION}-${osName}-${archName}.${ext}`,
  };
}

async function downloadFile(url, destPath) {
  const tmpPath = `${destPath}.tmp`;
  const curlRes = NodeChildProcess.spawnSync("curl", ["-fsSL", url, "-o", tmpPath], {
    stdio: "inherit",
  });
  if (curlRes.status === 0 && NodeFS.existsSync(tmpPath)) {
    NodeFS.renameSync(tmpPath, destPath);
    return;
  }
  const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
  if (!res.ok) {
    throw new Error(`Failed to download ${url}: HTTP ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  NodeFS.writeFileSync(tmpPath, buf);
  NodeFS.renameSync(tmpPath, destPath);
}

function findFileRecursive(dir, filename) {
  for (const entry of NodeFS.readdirSync(dir, { withFileTypes: true })) {
    const full = NodePath.join(dir, entry.name);
    if (entry.isDirectory()) {
      const hit = findFileRecursive(full, filename);
      if (hit) return hit;
    } else if (entry.name === filename) {
      return full;
    }
  }
  return null;
}

function extractNodeBinary(archivePath, osName, outBinaryPath) {
  const tmpDir = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "reins-node-extract-"));
  try {
    if (osName === "win") {
      if (process.platform === "win32") {
        const ps = NodeChildProcess.spawnSync(
          "powershell.exe",
          [
            "-NoProfile",
            "-NonInteractive",
            "-Command",
            `Expand-Archive -LiteralPath '${archivePath.replace(/'/g, "''")}' -DestinationPath '${tmpDir.replace(/'/g, "''")}' -Force`,
          ],
          { stdio: "inherit" },
        );
        if (ps.status !== 0) throw new Error(`Expand-Archive failed (${ps.status})`);
      } else {
        const unzip = NodeChildProcess.spawnSync("unzip", ["-oq", archivePath, "-d", tmpDir], {
          stdio: "inherit",
        });
        if (unzip.status !== 0) throw new Error(`unzip failed (${unzip.status})`);
      }
      const exe = findFileRecursive(tmpDir, "node.exe");
      if (!exe) throw new Error(`node.exe not found inside ${archivePath}`);
      NodeFS.mkdirSync(NodePath.dirname(outBinaryPath), { recursive: true });
      NodeFS.copyFileSync(exe, outBinaryPath);
    } else {
      const tar = NodeChildProcess.spawnSync("tar", ["-xzf", archivePath, "-C", tmpDir], {
        stdio: "inherit",
      });
      if (tar.status !== 0) throw new Error(`tar extract failed (${tar.status})`);
      const bin = findFileRecursive(tmpDir, "node");
      if (!bin) throw new Error(`bin/node not found inside ${archivePath}`);
      NodeFS.mkdirSync(NodePath.dirname(outBinaryPath), { recursive: true });
      NodeFS.copyFileSync(bin, outBinaryPath);
      NodeFS.chmodSync(outBinaryPath, 0o755);
    }
  } finally {
    NodeFS.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function main() {
  runNodeScript(NodePath.join(ROOT, "scripts", "build-ui.mjs"));
  runNodeScript(NodePath.join(ROOT, "scripts", "build-cli.mjs"));

  const target = resolveTargetTuple();
  NodeFS.mkdirSync(CACHE_DIR, { recursive: true });
  const cachedArchive = NodePath.join(CACHE_DIR, target.archiveName);
  if (!NodeFS.existsSync(cachedArchive)) {
    console.log(`Downloading bundled Node.js runtime (${target.osName}-${target.archName})...`);
    await downloadFile(target.url, cachedArchive);
  }

  NodeFS.rmSync(RESOURCES_DIR, { recursive: true, force: true });
  NodeFS.mkdirSync(RUNTIME_OUT, { recursive: true });
  NodeFS.mkdirSync(REINS_OUT, { recursive: true });

  const outBinaryName = target.osName === "win" ? "node.exe" : "node";
  const outBinaryPath = NodePath.join(RUNTIME_OUT, outBinaryName);
  extractNodeBinary(cachedArchive, target.osName, outBinaryPath);

  for (const rel of ["bin/t3-reins.mjs", "dist", "package.json", "LICENSE"]) {
    copyRecursive(NodePath.join(ROOT, rel), NodePath.join(REINS_OUT, rel));
  }

  console.log(`Prepared Tauri desktop resources -> ${RESOURCES_DIR} (${outBinaryName} for ${target.osName}-${target.archName})`);
}

main().catch((err) => {
  console.error("Failed to prepare desktop resources:", err);
  process.exit(1);
});

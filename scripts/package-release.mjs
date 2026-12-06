import * as NodeChildProcess from "node:child_process";
import * as NodeCrypto from "node:crypto";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import * as NodeUrl from "node:url";

const __dirname = NodePath.dirname(NodeUrl.fileURLToPath(import.meta.url));
const ROOT = NodePath.resolve(__dirname, "..");
const RELEASE_DIR = NodePath.join(ROOT, "release");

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
    if (src.endsWith(".mjs") || src.endsWith(".sh")) {
      try {
        NodeFS.chmodSync(dst, 0o755);
      } catch {
        // ignore on win32
      }
    }
  }
}

function createZip(stagingParent, folderName, zipOutPath) {
  const zipRes = NodeChildProcess.spawnSync("zip", ["-rq", zipOutPath, folderName], {
    cwd: stagingParent,
    stdio: "pipe",
  });
  if (zipRes.status === 0) return;

  const pyScript = `
import os, sys, zipfile
parent, folder, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
root = os.path.join(parent, folder)
with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED) as zf:
    for dirpath, _, filenames in os.walk(root):
        for fn in filenames:
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, parent)
            zf.write(full, rel)
`;
  const pyRes = NodeChildProcess.spawnSync(
    "python3",
    ["-c", pyScript, stagingParent, folderName, zipOutPath],
    { stdio: "inherit" },
  );
  if (pyRes.status !== 0) {
    throw new Error(`Failed to create zip archive ${zipOutPath}`);
  }
}

function sha256File(filePath) {
  const bytes = NodeFS.readFileSync(filePath);
  return NodeCrypto.createHash("sha256").update(bytes).digest("hex");
}

function main() {
  runNodeScript(NodePath.join(ROOT, "scripts", "build-ui.mjs"));
  runNodeScript(NodePath.join(ROOT, "scripts", "build-cli.mjs"));

  const pkg = JSON.parse(NodeFS.readFileSync(NodePath.join(ROOT, "package.json"), "utf8"));
  const version = String(pkg.version || "0.1.0");
  const versionTag = `v${version}`;

  NodeFS.rmSync(RELEASE_DIR, { recursive: true, force: true });
  NodeFS.mkdirSync(RELEASE_DIR, { recursive: true });

  const stagingParent = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-reins-stage-"));
  const stageDir = NodePath.join(stagingParent, "t3-reins");
  NodeFS.mkdirSync(stageDir, { recursive: true });

  try {
    for (const rel of ["bin/t3-reins.mjs", "dist", "package.json", "LICENSE", "README.md", "README.zh-CN.md"]) {
      const src = NodePath.join(ROOT, rel);
      if (!NodeFS.existsSync(src)) {
        throw new Error(`Missing required release artifact: ${rel}`);
      }
      copyRecursive(src, NodePath.join(stageDir, rel));
    }

    const tarVersioned = NodePath.join(RELEASE_DIR, `t3-reins-${versionTag}.tar.gz`);
    const tarLatest = NodePath.join(RELEASE_DIR, "t3-reins-latest.tar.gz");
    const zipVersioned = NodePath.join(RELEASE_DIR, `t3-reins-${versionTag}.zip`);
    const zipLatest = NodePath.join(RELEASE_DIR, "t3-reins-latest.zip");

    const tarRes = NodeChildProcess.spawnSync(
      "tar",
      ["-czf", tarVersioned, "-C", stagingParent, "t3-reins"],
      { stdio: "inherit" },
    );
    if (tarRes.status !== 0) {
      throw new Error(`tar failed with status ${tarRes.status}`);
    }
    NodeFS.copyFileSync(tarVersioned, tarLatest);

    createZip(stagingParent, "t3-reins", zipVersioned);
    NodeFS.copyFileSync(zipVersioned, zipLatest);

    const files = [
      `t3-reins-${versionTag}.tar.gz`,
      "t3-reins-latest.tar.gz",
      `t3-reins-${versionTag}.zip`,
      "t3-reins-latest.zip",
    ];
    const sums = files
      .map((name) => `${sha256File(NodePath.join(RELEASE_DIR, name))}  ${name}`)
      .join("\n");
    NodeFS.writeFileSync(NodePath.join(RELEASE_DIR, "SHA256SUMS.txt"), `${sums}\n`, "utf8");

    console.log("Packaged release archives ->", RELEASE_DIR);
    console.log(sums);
  } finally {
    NodeFS.rmSync(stagingParent, { recursive: true, force: true });
  }
}

main();

import * as NodeFS from "node:fs";
import * as NodePath from "node:path";
import * as NodeUrl from "node:url";
import * as esbuild from "esbuild";

const __dirname = NodePath.dirname(NodeUrl.fileURLToPath(import.meta.url));
const ROOT = NodePath.resolve(__dirname, "..");
const DIST_UI = NodePath.join(ROOT, "dist", "ui");
const GUIDES_SRC = NodePath.join(ROOT, "src", "ui", "assets", "guides");
const GUIDES_DIST = NodePath.join(DIST_UI, "guides");

function copyDirContents(srcDir, dstDir) {
  if (!NodeFS.existsSync(srcDir)) return;
  NodeFS.mkdirSync(dstDir, { recursive: true });
  for (const entry of NodeFS.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = NodePath.join(srcDir, entry.name);
    const dstPath = NodePath.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyDirContents(srcPath, dstPath);
    } else if (entry.isFile()) {
      NodeFS.copyFileSync(srcPath, dstPath);
    }
  }
}

async function main() {
  NodeFS.mkdirSync(DIST_UI, { recursive: true });

  await esbuild.build({
    entryPoints: {
      "reins-app": NodePath.join(ROOT, "src", "ui", "client", "app.tsx"),
      "reins-login": NodePath.join(ROOT, "src", "ui", "client", "login.tsx"),
    },
    outdir: DIST_UI,
    bundle: true,
    format: "iife",
    platform: "browser",
    target: "es2022",
    jsx: "automatic",
    minify: true,
    tsconfig: NodePath.join(ROOT, "tsconfig.ui.json"),
    define: {
      "process.env.NODE_ENV": "\"production\"",
    },
  });

  NodeFS.copyFileSync(
    NodePath.join(ROOT, "src", "ui", "client", "theme.css"),
    NodePath.join(DIST_UI, "theme.css"),
  );
  copyDirContents(GUIDES_SRC, GUIDES_DIST);
  console.log("Built T3 Reins UI assets ->", DIST_UI);
}

main().catch((err) => {
  console.error("Failed to build T3 Reins UI:", err);
  process.exit(1);
});

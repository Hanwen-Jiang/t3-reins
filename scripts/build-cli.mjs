import * as NodeFS from "node:fs";
import * as NodePath from "node:path";
import * as NodeUrl from "node:url";
import * as esbuild from "esbuild";

const __dirname = NodePath.dirname(NodeUrl.fileURLToPath(import.meta.url));
const ROOT = NodePath.resolve(__dirname, "..");
const DIST_CLI = NodePath.join(ROOT, "dist", "cli.mjs");

async function main() {
  NodeFS.mkdirSync(NodePath.dirname(DIST_CLI), { recursive: true });

  await esbuild.build({
    entryPoints: [NodePath.join(ROOT, "src", "cli.ts")],
    outfile: DIST_CLI,
    bundle: true,
    platform: "node",
    format: "esm",
    target: "node22",
    minify: false,
    sourcemap: false,
    external: ["bufferutil", "utf-8-validate"],
    banner: {
      js: 'import { createRequire as __reinsCreateRequire } from "node:module"; const require = __reinsCreateRequire(import.meta.url);',
    },
  });

  console.log("Built T3 Reins CLI bundle ->", DIST_CLI);
}

main().catch((err) => {
  console.error("Failed to build T3 Reins CLI bundle:", err);
  process.exit(1);
});

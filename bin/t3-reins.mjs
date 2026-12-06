#!/usr/bin/env node
import * as NodeChildProcess from "node:child_process";
import * as NodePath from "node:path";
import * as NodeUrl from "node:url";

const __dirname = NodePath.dirname(NodeUrl.fileURLToPath(import.meta.url));
const rootDir = NodePath.resolve(__dirname, "..");
const entry = NodePath.join(rootDir, "src", "cli.ts");

const major = Number.parseInt(process.versions.node.split(".")[0] ?? "0", 10);
const args = major >= 22
  ? ["--no-warnings", "--experimental-strip-types", entry, ...process.argv.slice(2)]
  : [NodePath.join(rootDir, "node_modules", "tsx", "dist", "cli.mjs"), entry, ...process.argv.slice(2)];

const child = NodeChildProcess.spawn(process.execPath, args, {
  stdio: "inherit",
  env: process.env,
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});

#!/usr/bin/env bash
set -euo pipefail

REPO_URL="${T3_REINS_REPO_URL:-https://github.com/Hanwen-Jiang/t3-reins.git}"
INSTALL_DIR="${T3_REINS_INSTALL_DIR:-$HOME/.t3-reins-app}"
BRANCH="${T3_REINS_BRANCH:-main}"

need_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "Error: missing required tool '$1'." >&2
    exit 1
  fi
}

need_cmd git
need_cmd node

NODE_VER="$(node -p "process.versions.node")"
NODE_MAJOR="${NODE_VER%%.*}"
NODE_REST="${NODE_VER#*.}"
NODE_MINOR="${NODE_REST%%.*}"
if [ "$NODE_MAJOR" -lt 22 ] || { [ "$NODE_MAJOR" -eq 22 ] && [ "$NODE_MINOR" -lt 16 ]; }; then
  echo "Error: Node.js >= 22.16.0 is required (found v${NODE_VER})." >&2
  exit 1
fi

run_pnpm() {
  if command -v pnpm >/dev/null 2>&1; then
    pnpm "$@"
  elif command -v corepack >/dev/null 2>&1; then
    corepack pnpm "$@"
  else
    npx --yes pnpm@10 "$@"
  fi
}

if [ -d "${INSTALL_DIR}/.git" ]; then
  echo "Updating T3 Reins in ${INSTALL_DIR}..."
  git -C "$INSTALL_DIR" fetch origin "$BRANCH"
  git -C "$INSTALL_DIR" checkout "$BRANCH"
  git -C "$INSTALL_DIR" pull --ff-only origin "$BRANCH"
else
  echo "Cloning T3 Reins into ${INSTALL_DIR}..."
  git clone --branch "$BRANCH" --depth 1 "$REPO_URL" "$INSTALL_DIR"
fi

cd "$INSTALL_DIR"
run_pnpm install
run_pnpm run build
node --experimental-strip-types ./bin/t3-reins.mjs service install

echo ""
echo "T3 Reins installed!"
echo "  Web Console:  http://127.0.0.1:18789/reins"
echo "  Terminal TUI: t3-reins tui"
echo "  Ensure ~/.local/bin is in your PATH."

#!/usr/bin/env bash
set -euo pipefail

RELEASE_URL="${T3_REINS_RELEASE_URL:-https://github.com/Hanwen-Jiang/t3-reins/releases/latest/download/t3-reins-latest.tar.gz}"
INSTALL_DIR="${T3_REINS_INSTALL_DIR:-$HOME/.t3-reins-app}"
RUNTIME_DIR="${T3_REINS_RUNTIME_DIR:-$HOME/.t3-reins/runtime/node}"
NODE_VERSION="v22.16.0"

need_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "Error: missing required tool '$1'." >&2
    exit 1
  fi
}

need_cmd curl
need_cmd tar

node_meets_min() {
  local bin="$1"
  [ -x "$bin" ] || return 1
  local ver
  ver="$("$bin" -p "process.versions.node" 2>/dev/null || true)"
  [ -n "$ver" ] || return 1
  local major="${ver%%.*}"
  local rest="${ver#*.}"
  local minor="${rest%%.*}"
  [ "$major" -gt 22 ] && return 0
  [ "$major" -eq 22 ] && [ "$minor" -ge 16 ] && return 0
  return 1
}

resolve_or_install_node() {
  if command -v node >/dev/null 2>&1; then
    local sys_node
    sys_node="$(command -v node)"
    if node_meets_min "$sys_node"; then
      echo "$sys_node"
      return 0
    fi
  fi

  local portable_node="${RUNTIME_DIR}/bin/node"
  if node_meets_min "$portable_node"; then
    echo "$portable_node"
    return 0
  fi

  local os_raw arch_raw node_os node_arch
  os_raw="$(uname -s)"
  arch_raw="$(uname -m)"
  case "$os_raw" in
    Darwin) node_os="darwin" ;;
    Linux) node_os="linux" ;;
    *)
      echo "Error: unsupported OS '$os_raw' for portable Node.js bootstrap." >&2
      exit 1
      ;;
  esac
  case "$arch_raw" in
    arm64|aarch64) node_arch="arm64" ;;
    x86_64|amd64) node_arch="x64" ;;
    *)
      echo "Error: unsupported CPU architecture '$arch_raw' for portable Node.js bootstrap." >&2
      exit 1
      ;;
  esac

  local node_url="https://nodejs.org/dist/${NODE_VERSION}/node-${NODE_VERSION}-${node_os}-${node_arch}.tar.gz"
  local tmp_node_tgz
  tmp_node_tgz="$(mktemp "${TMPDIR:-/tmp}/t3-reins-node.XXXXXX")"

  echo "Bootstrapping portable Node.js ${NODE_VERSION} (${node_os}-${node_arch}) -> ${RUNTIME_DIR}..." >&2
  rm -rf "$RUNTIME_DIR"
  mkdir -p "$RUNTIME_DIR"
  if ! curl -fsSL "$node_url" -o "$tmp_node_tgz" || ! tar -xzf "$tmp_node_tgz" -C "$RUNTIME_DIR" --strip-components=1; then
    rm -f "$tmp_node_tgz"
    exit 1
  fi
  rm -f "$tmp_node_tgz"

  if ! node_meets_min "$portable_node"; then
    echo "Error: downloaded Node.js runtime failed verification at ${portable_node}." >&2
    exit 1
  fi
  echo "$portable_node"
}

ensure_local_bin_in_profile() {
  local local_bin="$HOME/.local/bin"
  case ":${PATH}:" in
    *":${local_bin}:"*) return 0 ;;
  esac
  local line='export PATH="$HOME/.local/bin:$PATH"'
  for rc in "$HOME/.zshrc" "$HOME/.bashrc"; do
    if [ -f "$rc" ] && ! grep -Fq '.local/bin' "$rc" 2>/dev/null; then
      printf '\n# T3 Reins CLI\n%s\n' "$line" >> "$rc"
    fi
  done
}

NODE_BIN="$(resolve_or_install_node)"
TMP_ARCHIVE="$(mktemp "${TMPDIR:-/tmp}/t3-reins-release.XXXXXX")"
TMP_EXTRACT="$(mktemp -d "${TMPDIR:-/tmp}/t3-reins-extract.XXXXXX")"
cleanup_tmp() {
  rm -f "${TMP_ARCHIVE:-}"
  rm -rf "${TMP_EXTRACT:-}"
}
trap cleanup_tmp EXIT

echo "Downloading prebuilt T3 Reins release from ${RELEASE_URL}..."
curl -fsSL "$RELEASE_URL" -o "$TMP_ARCHIVE"
tar -xzf "$TMP_ARCHIVE" -C "$TMP_EXTRACT" --strip-components=1

mkdir -p "$INSTALL_DIR"
rm -rf "${INSTALL_DIR}/bin" "${INSTALL_DIR}/dist"
cp -R "${TMP_EXTRACT}/." "$INSTALL_DIR/"
chmod +x "${INSTALL_DIR}/bin/t3-reins.mjs"

if [ "${T3_REINS_SKIP_SERVICE:-0}" != "1" ]; then
  "$NODE_BIN" --no-warnings "${INSTALL_DIR}/bin/t3-reins.mjs" service install
  ensure_local_bin_in_profile
  if [ "${T3_REINS_NO_OPEN:-0}" != "1" ]; then
    "$NODE_BIN" --no-warnings "${INSTALL_DIR}/bin/t3-reins.mjs" open || true
  fi
fi

echo ""
echo "T3 Reins installed cleanly -> ${INSTALL_DIR}"
echo "  Open Web UI:  t3-reins open   (http://127.0.0.1:18789/reins)"
echo "  Proxy Root:   http://127.0.0.1:18789/"
if [ "${T3_REINS_SKIP_SERVICE:-0}" != "1" ]; then
  echo "  CLI Path:     $HOME/.local/bin/t3-reins"
fi

# T3 Reins

[English](./README.md) | [简体中文](./README.zh-CN.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**Autonomous SuperAgent Control Plane & Multi-Channel Gateway for T3 Code.**

T3 Reins sits cleanly alongside an unmodified local **T3 Code** workstation (`orchestrationProtocol=2` WS RPC), turning it into a multi-channel, remote-accessible SuperAgent runtime. Trigger autonomous coding runs, code reviews, HITL approvals, and live docs from **Feishu / Lark**, **CI/CD & Alert Webhooks**, **Telegram**, **Slack**, or any remote browser/mobile device — without modifying T3 Code source code or opening router ports.

```text
Feishu / Lark · Telegram · Slack · CI/Alert Webhooks · Remote Web & Mobile
                                    │
                                    ▼
  ┌──────────────────────────────────────────────────────────────────────┐
  │                 T3 Reins SuperAgent Control Plane (:18789)           │
  │  • Schema-Driven Multi-Channel Entry Points & Dry-Run Simulator      │
  │  • Cross-Harness Auto-Review (Codex ⇄ Claude Code ⇄ Antigravity)     │
  │  • Cloudflare Quick / Named Tunnel + Access Key Gate + DPoP Mobile   │
  │  • Bilingual Visual Console (/reins, EN / 中文, Light / Dark)        │
  └─────────────────────────────────┬────────────────────────────────────┘
                                    │ Read-only Discovery + WS RPC
                                    ▼
                  Local T3 Code Desktop / Server (Unmodified)
```

---

## Core Capabilities

- **Multi-Channel SuperAgent Entry Points (`ENTRY_SCHEMAS`)**
  - **Feishu / Lark Bot**: WebSocket persistent connection (zero public IP required) + Webhook mode, Card JSON 2.0 streaming, interactive HITL approval/form buttons, project-dedicated groups, cross-harness Auto-Review, and Feishu Docx/Sheets export.
  - **Generic Webhook (CI / Alerts)**: Bearer-authenticated HTTPS triggers for GitHub Actions, Sentry, or cron jobs, with `<EXTERNAL_MATERIALS>` payload isolation, configurable autonomy (`analyze | hitl | auto`), deduplication, and hourly rate limits.
  - **Telegram & Slack Extension Slots**: Schema-driven entry points to route chats and channels directly to workspace projects and harnesses.
  - **Built-In Simulator & Inspector**: Preview routing plans, Card 2.0 output, triggers, and delivery logs in `/reins` or via CLI (`t3-reins entry simulate`).
- **Self-Hosted Remote Gateway & Auth Gate**
  - **Cloudflare Tunnel Manager**: Launch ephemeral `*.trycloudflare.com` Quick Tunnels in seconds, bind permanent Zero Trust Named Tunnels (recommended multi-device hostname pattern: `https://t3-<device>.<your-domain>`, compatible with free Cloudflare `*.<domain>` Universal SSL), or front existing Tailscale Funnel / Nginx / Caddy proxies.
  - **Access Key Gate**: SHA-256 hashed remote access lock (`/reins/login`) protecting public routes while keeping `127.0.0.1` passwordless and transparently passing through native mobile `DPoP`, `/.well-known/t3/environment`, `/oauth/token`, and `?wsTicket=`.
- **Visual Bilingual Console (`/reins`)**
  - **EN / 中文 & Light / Dark**: Instant language and theme switching across the console, schemas, AI setup prompts, and login gate.
  - **Concise Screenshot Guides**: Real UI captures paired with one-line cues instead of walls of documentation.
- **Self-Contained Cross-OS Desktop Client & Background Daemon**
  - Native **Tauri v2** Desktop & Menu Bar / System Tray app for **macOS** (`.dmg`), **Windows** (`.exe` / `.msi`), and **Linux** (`.deb` / `.AppImage`), with a bundled Node.js 22 runtime (zero prerequisites — double-click to launch).
  - Or run headless as a native user-level background service (`launchd` / `systemd --user` / `schtasks`) with `t3-reins open` and global CLI.

---

## Install Desktop Client (Recommended)

Download the prebuilt installer for your OS from [GitHub Releases](https://github.com/Hanwen-Jiang/t3-reins/releases) — **zero Node.js / Git / build tools required**:
- **macOS (Apple Silicon / Intel)**: `T3 Reins_<ver>_aarch64.dmg` / `T3 Reins_<ver>_x64.dmg`
- **Windows (x64)**: `T3 Reins_<ver>_x64-setup.exe` / `.msi`
- **Linux (x64)**: `T3 Reins_<ver>_amd64.AppImage` / `.deb`

Once open, T3 Reins lives in your Menu Bar / System Tray, automatically keeps the local SuperAgent gateway online at `http://127.0.0.1:18789/reins`, and closes to tray cleanly.

---

## One-Line Headless / Server Install (macOS / Linux / Windows)

**Zero prerequisites** — no Git, no pnpm, and no manual build needed (automatically downloads prebuilt release artifacts and bootstraps portable Node.js 22.16 if your system lacks Node >= 22.16):

**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/Hanwen-Jiang/t3-reins/main/scripts/install.sh | bash
```

**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/Hanwen-Jiang/t3-reins/main/scripts/install.ps1 | iex
```

**Or install globally via npm (Node.js >= 22.16, 0 runtime dependencies):**
```bash
npm install -g github:Hanwen-Jiang/t3-reins && t3-reins service install
```

Prebuilt `.tar.gz` and `.zip` bundles are also attached on [GitHub Releases](https://github.com/Hanwen-Jiang/t3-reins/releases).

---

## Quickstart (From Source)

### 1. Install Dependencies & Build Bundle (Node.js >= 22.16)

```bash
pnpm install
pnpm run build
```

### 2. Install Background Daemon & Global CLI

Make sure local **T3 Code** is running, then run:

```bash
./bin/t3-reins.mjs service install
```

This links `~/.local/bin/t3-reins` (or `t3-reins.cmd` on Windows) and registers a persistent background service:
- **macOS**: `~/Library/LaunchAgents/io.t3reins.agent.plist` (`launchd`)
- **Linux**: `~/.config/systemd/user/t3-reins.service` (`systemd --user`)
- **Windows**: `T3ReinsAgent` Scheduled Task (`schtasks` via `~/.t3-reins/service/launch-hidden.vbs`)

Useful CLI & daemon commands:

```bash
t3-reins open               # Open the Web Control Plane in your browser
t3-reins service status     # Inspect PID, ports & CLI path
t3-reins service restart    # Restart background service
t3-reins service logs       # Tail stdout/stderr logs
t3-reins service uninstall  # Stop & remove background service
```

To run once in the foreground instead: `./bin/t3-reins.mjs start --no-open`.

Default local endpoints (`http://127.0.0.1:18789`):
- **T3 Reins Control Plane**: `http://127.0.0.1:18789/reins`
- **Proxied T3 Code Entry**: `http://127.0.0.1:18789/`

### 3. Pair & Connect Entry Points

1. Open `http://127.0.0.1:18789/reins`, follow **1. Connect T3 Code** (copy a one-time pairing link from T3 Code **Settings → Sharing & access → + Create link**).
2. Configure **2. Tunnel & Auth** if you want remote web/mobile access.
3. Add **Feishu / Lark**, **Webhook (CI / Alerts)**, **Telegram**, or **Slack** channels under **3. Entry Points**.

---

## Development & Verification

```bash
pnpm run build:ui   # Bundle React + affectUI console into dist/ui
pnpm run typecheck  # Type-check both backend (NodeNext) and UI (Bundler)
pnpm test           # Run Vitest unit & integration suites
```

---

## License

[MIT](./LICENSE) © 2026 Hanwen Jiang

> *T3 Reins is an independent open-source project and is not affiliated with or endorsed by the T3 Code maintainers.*

# T3 Reins

[English](./README.md) | [简体中文](./README.zh-CN.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**面向 T3 Code 的 SuperAgent 远程控制面与多渠道接入引擎。**

T3 Reins 通过只读探测与标准 WebSocket RPC（`orchestrationProtocol=2`）连接本机运行的 **T3 Code**，将其扩展为支持多渠道调度、远程安全访问与自动化审查的 SuperAgent 运行时。你可以通过 **飞书 / Lark**、**CI/CD 与监控告警 Webhook**、**Telegram**、**Slack** 或远程浏览器/移动端来触发编程任务、HITL 交互审批、跨引擎 Code Review 与云文档输出，全程无需修改 T3 Code 源码，也无需公网 IP 或路由器端口转发。

```text
飞书 / Lark · Telegram · Slack · CI/告警 Webhook · 远程浏览器 & 移动端
                                    │
                                    ▼
  ┌──────────────────────────────────────────────────────────────────────┐
  │                 T3 Reins SuperAgent 控制面 (:18789)                  │
  │  • Schema 驱动多渠道接入引擎与 Dry-Run 路由模拟器                     │
  │  • 跨引擎自动审查 (Codex ⇄ Claude Code ⇄ Antigravity)                 │
  │  • Cloudflare Quick / Named 隧道 + Access Key 密钥锁 + 移动端 DPoP 透传 │
  │  • 中英文 / 浅深色可视化控制台 (/reins)                               │
  └─────────────────────────────────┬────────────────────────────────────┘
                                    │ 只读服务探测 + WS RPC
                                    ▼
                     本地 T3 Code Desktop / Server（零改动）
```

---

## 核心能力

- **Schema 驱动多渠道接入引擎 (`ENTRY_SCHEMAS`)**
  - **飞书 / Lark 机器人**：支持飞书 WebSocket 长连接（零公网 IP 即可双向交互）与 Webhook 回调模式，内置 Card JSON 2.0 流式输出、HITL 审批按钮与多题表单、项目专属工作群、跨引擎自动 Code Review 及飞书云文档/电子表格导出。
  - **通用 Webhook（CI / 告警自动化）**：为 GitHub Actions、Sentry 或定时脚本提供 Bearer 鉴权入口，自动将外部负载隔离在 `<EXTERNAL_MATERIALS>` 标签内，支持 `analyze | hitl | auto` 自治级别、请求去重与每小时频率限制。
  - **Telegram Bot / Slack App 扩展槽位**：开箱即用的渠道 Schema，可将任意群聊或频道直接绑定到本地项目工作区与执行引擎。
  - **内置检查器与模拟器**：可在 `/reins` 页面或命令行 (`t3-reins entry simulate`) 实时演练路由计划与 Card 2.0 结构。
- **自托管远程网关与鉴权锁**
  - **Cloudflare 隧道管理**：支持一键秒启临时 `*.trycloudflare.com`（Quick Tunnel）、绑定永久 Zero Trust 自定义域名（推荐多设备命名格式：`https://t3-<设备名>.你的域名`，防冲突且直接兼容 Cloudflare 免费 `*.域名` SSL 证书），或对接已有的 Tailscale Funnel / Nginx / Caddy 反代。
  - **Access Key 访问密钥锁**：使用 SHA-256 哈希与 HMAC 会话签名保护公网入口（`/reins/login`），本机 `127.0.0.1` 免密直连，同时完整保留原生移动端 DPoP 与 `wsTicket` 鉴权透传。
- **中英文双语控制台 (`/reins`)**
  - **EN / 中文 & 浅色 / 深色切换**：控制台界面、接入点 Schema、AI 配置指令与登录页支持无缝切换。
  - **真实界面截图引导**：所有配对、隧道与渠道引导均采用精简的一句话提示搭配真实界面截图。
- **三端独立桌面客户端（Tauri v2 + 状态栏托盘）& 后台常驻**
  - 提供 **macOS**（`.dmg`）、**Windows**（`.exe` / `.msi`）与 **Linux**（`.AppImage` / `.deb`）原生轻量桌面客户端，内置便携 Node.js 22 运行时，**零依赖双击即用**，支持状态栏/系统托盘一键打开控制台与关闭最小化到托盘。
  - 无桌面服务器环境也可通过 `launchd` / `systemd --user` / `schtasks` 注册开机常驻服务与全局 CLI（`t3-reins open`）。

---

## 下载桌面客户端（推荐，零依赖开箱即用）

前往 [GitHub Releases](https://github.com/Hanwen-Jiang/t3-reins/releases) 下载对应系统的安装包，无需预装 Node.js / Git / 编译环境：
- **macOS（Apple Silicon M 系列 / Intel）**：`T3 Reins_<ver>_aarch64.dmg` / `T3 Reins_<ver>_x64.dmg`
- **Windows (x64)**：`T3 Reins_<ver>_x64-setup.exe` / `.msi`
- **Linux (x64)**：`T3 Reins_<ver>_amd64.AppImage` / `.deb`

启动后会在系统状态栏 / 托盘驻留图标，自动拉起本地网关并展示完整控制面板（点击关闭按钮自动收起到托盘继续保活）。

---

## 服务器 / 命令行一键安装（macOS / Linux / Windows）

**零前置依赖开箱即用**：无需提前安装 Git 或 pnpm，也无需手动编译；若本机缺少 Node.js >= 22.16，脚本会自动下载隔离版便携 Node 22.16 并直接安装预打包成品与后台常驻服务：

**macOS / Linux：**
```bash
curl -fsSL https://raw.githubusercontent.com/Hanwen-Jiang/t3-reins/main/scripts/install.sh | bash
```

**Windows (PowerShell)：**
```powershell
irm https://raw.githubusercontent.com/Hanwen-Jiang/t3-reins/main/scripts/install.ps1 | iex
```

**已有 Node.js >= 22.16 也可直接通过 npm 零依赖全局安装：**
```bash
npm install -g github:Hanwen-Jiang/t3-reins && t3-reins service install
```

所有版本预构建 `.tar.gz` / `.zip` 离线包也同步发布在 [GitHub Releases](https://github.com/Hanwen-Jiang/t3-reins/releases)。

---

## 从源码三步启动

### 1. 安装依赖并构建成品包（Node.js >= 22.16）

```bash
pnpm install
pnpm run build
```

### 2. 安装后台常驻服务与全局 CLI

确保本机已运行 **T3 Code** 后执行：

```bash
./bin/t3-reins.mjs service install
```

该命令会自动安装全局命令行（`~/.local/bin/t3-reins` 或 Windows `.cmd`），并按当前系统注册后台守护服务：
- **macOS**：`~/Library/LaunchAgents/io.t3reins.agent.plist`（`launchd`）
- **Linux**：`~/.config/systemd/user/t3-reins.service`（`systemd --user`）
- **Windows**：`T3ReinsAgent` 计划任务（`schtasks` + `~/.t3-reins/service/launch-hidden.vbs`）

常用服务与配置面板命令：

```bash
t3-reins open               # 在浏览器一键打开 Web 配置界面 (http://127.0.0.1:18789/reins)
t3-reins service status     # 查看常驻运行状态与 PID
t3-reins service restart    # 重启后台常驻服务
t3-reins service logs       # 查看 stdout/stderr 运行日志
t3-reins service uninstall  # 停止并卸载开机常驻
```

若只需前台临时启动：`./bin/t3-reins.mjs start --no-open`。

默认本地地址（`http://127.0.0.1:18789`）：
- **T3 Reins 控制面板**：`http://127.0.0.1:18789/reins`
- **T3 Code 代理入口**：`http://127.0.0.1:18789/`

### 3. 完成配对与接入点配置

1. 打开 `http://127.0.0.1:18789/reins`，进入 **「1. 连接 T3 Code」**，按截图指引在 T3 Code **Settings → Sharing & access → + Create link** 复制一次性配对链接并连接；
2. 如需外网与移动端访问，进入 **「2. 远程隧道 & 密钥」** 开启 Access Key 密钥锁并启动隧道；
3. 进入 **「3. 多渠道接入点」** 挂载飞书、通用 Webhook、Telegram 或 Slack 渠道。

---

## 本地开发与校验

```bash
pnpm run build:ui   # 将 React + affectUI 控制面板打包至 dist/ui
pnpm run typecheck  # 执行服务端与前端双 TS 配置类型检查
pnpm test           # 运行 Vitest 单元测试与集成测试
```

---

## License

[MIT](./LICENSE) © 2026 Hanwen Jiang

> *T3 Reins 为独立开源项目，与 T3 Code 维护团队无从属或官方背书关系。*

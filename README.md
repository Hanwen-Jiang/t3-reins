# T3 Reins — 官方 T3 Code 无侵入外挂伴侣

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

> **Zero-modification standalone companion for T3 Code.**  
> 无需修改或重新打包官方 T3 Code 客户端，旁路挂载 **Cloudflare 自主公网隧道 + Access Key 访问密钥锁**、**可视化引导控制台 (`/reins`)** 以及 **OpenReins 飞书/Webhook 全功能接入点引擎**。你可以直接安装官方原版 T3 Code Desktop 并保持自动更新。

```text
手机 / 远程浏览器 ──▶ Cloudflare 隧道 (Quick 临时域名 / Named 固定域名)
                              │
                              ▼
                ┌─────────────────────────────┐
                │  独立旁路伴侣 t3-reins       │ ◀── 飞书 WebSocket 长连接 / Webhook
                │  1. Access Key 密钥锁 & 反代 │
                │  2. 图文可视化控制台 (/reins) │
                │  3. 飞书 Card 2.0 & HITL 审批 │
                └──────────────┬──────────────┘
                               │ 官方 HTTP / WebSocket RPC (orchestrationProtocol=2)
                               ▼
                   官方原版 T3 Code Desktop / Server（零改动）
```

---

## 核心特性

- **零侵入旁路架构**：只读发现 `~/.t3/userdata/server-runtime.json`，通过官方 WS RPC 调度项目与 Agent（Codex / Claude Code / Antigravity 等），不篡改官方源码与数据库。
- **简洁图文可视化控制台 (`/reins`)**：内置浅色 / 深色双主题 UI，所有配置（T3 配对、Cloudflare 隧道、飞书机器人）采用「一句话指引 + 对应标注截图（点击可放大）+ 行内一键按钮」，告别大段文字堆砌。
- **Cloudflare 隧道 + Access Key 密钥锁**：
  - **Quick Tunnel**：免 Cloudflare 账号，一键拉起 `https://*.trycloudflare.com` 临时地址；
  - **Named Tunnel**：粘贴 Zero Trust `eyJh...` Tunnel Token + 自定义域名，后台常驻稳定运行；
  - **External URL**：配合 FRP / Tailscale / Nginx / Caddy 反代使用；
  - **原生手机 App 透传**：保留 `/.well-known/t3/environment`、`/oauth/token`、DPoP 与 `?wsTicket=`，iOS/Android 原生端可直接配对。
- **飞书机器人 & Webhook 接入点**：
  - 支持飞书官方 **Protobuf WebSocket 长连接**（无需公网 IP 即可收发消息与交互卡片）；
  - 内置权限 JSON 一键复制、`im.message.receive_v1` 与 `card.action.trigger` 事件引导、Card 2.0 流式输出、HITL 审批按钮、多项目群绑定及 Dry-Run 模拟检查器。
- **系统级后台常驻**：支持 macOS `launchd` 与 Linux `systemd --user` 一键安装、开机自启与日志查看。

---

## 快速开始

### 1. 安装依赖并构建前端资源（Node.js >= 22.16）

```bash
pnpm install
pnpm run build:ui
```

### 2. 一键安装到本机并设为开机常驻（推荐）

确保本机已打开官方 **T3 Code Desktop**，执行：

```bash
./bin/t3-reins.mjs service install
```

该命令会自动完成：
1. 在 `~/.local/bin/t3-reins` 创建全局命令链接；
2. 注册系统级后台守护服务（macOS 写入 `~/Library/LaunchAgents/io.t3reins.agent.plist`，Linux 写入 `~/.config/systemd/user/t3-reins.service`），支持开机自启与崩溃自动拉起；
3. 运行状态与凭据独立保存在 `~/.t3-reins/`（日志位于 `~/.t3-reins/logs/{stdout,stderr}.log`）。

常用服务管理命令：

```bash
t3-reins service status     # 查看常驻运行状态 & PID
t3-reins service restart    # 重启后台服务
t3-reins service logs       # 查看后台输出日志
t3-reins service uninstall  # 停止并卸载开机常驻
```

若仅想临时在前台启动：`./bin/t3-reins.mjs start --no-open`。

默认监听 `http://127.0.0.1:18789`：
- **T3 Reins 控制面板**：`http://127.0.0.1:18789/reins`
- **官方 T3 Code 代理入口**：`http://127.0.0.1:18789/`

### 3. 在控制面板完成一次性配对与通道配置

1. 打开 `http://127.0.0.1:18789/reins`，在 **「1. 连接 T3 Code」** 按截图指引复制官方 T3 Code 的 `Create pairing link` 并粘贴连接；
2. 需要公网访问时，进入 **「2. 远程隧道 & 密钥」** 开启 Access Key 密钥锁并选择 Quick / Named 隧道；
3. 需要飞书机器人远程驱动时，进入 **「3. 飞书 & Webhook」** 按 4 步截图指引导入权限并启动长连接。

---

## 本地开发与校验

```bash
pnpm run build:ui   # 打包前端控制台静态资源至 dist/ui
pnpm run typecheck  # 前后端 TypeScript 全量类型检查
pnpm test           # 运行 Vitest 单元测试与代理/入口点集成测试
```

---

## License

[MIT](./LICENSE) © 2026 Hanwen Jiang

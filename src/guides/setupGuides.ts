import os from "node:os";

export const FEISHU_REQUIRED_SCOPES = [
  "im:message",
  "im:message.p2p_msg:readonly",
  "im:message.group_at_msg:readonly",
  "im:message:send_as_bot",
  "im:message:update",
  "im:resource",
  "im:chat",
  "im:chat:readonly",
  "docx:document",
  "sheets:spreadsheet",
  "drive:drive",
  "contact:user.base:readonly",
] as const;

export const FEISHU_PERMISSIONS_IMPORT_OBJECT = {
  scopes: {
    tenant: [...FEISHU_REQUIRED_SCOPES],
    user: [] as string[],
  },
};

export const FEISHU_PERMISSIONS_JSON = JSON.stringify(FEISHU_PERMISSIONS_IMPORT_OBJECT, null, 2);

export interface GuideStep {
  readonly title: string;
  readonly summary: string;
  readonly details: ReadonlyArray<string>;
}

export interface SetupGuidesPayload {
  readonly cloudflare: {
    readonly title: string;
    readonly subtitle: string;
    readonly modes: ReadonlyArray<{
      readonly id: "quick" | "named_dashboard" | "named_cli" | "external";
      readonly label: string;
      readonly badge: string;
      readonly description: string;
      readonly steps: ReadonlyArray<GuideStep>;
    }>;
    readonly defaultAiPrompt: string;
  };
  readonly feishu: {
    readonly title: string;
    readonly subtitle: string;
    readonly steps: ReadonlyArray<GuideStep>;
    readonly permissionsJson: string;
    readonly eventKeys: ReadonlyArray<{ readonly key: string; readonly note: string }>;
    readonly commandCheatsheet: ReadonlyArray<{ readonly cmd: string; readonly desc: string }>;
    readonly defaultAiPrompt: string;
  };
}

export function deriveDeviceSlug(rawHostname?: string): string {
  const base = (rawHostname ?? os.hostname())
    .trim()
    .replace(/\.(?:local|lan|home|internal)$/i, "")
    .replace(
      /^[a-z0-9-]+?(?:de|'?s-|-s-?)(macbook(?:-[a-z0-9]+)*|imac(?:-[a-z0-9]+)*|mac-(?:mini|studio|pro)(?:-[a-z0-9]+)*)$/i,
      "$1",
    );
  const normalized = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32)
    .replace(/-+$/g, "");
  return normalized || "host";
}

export function buildSuggestedHostname(deviceSlug?: string, baseDomain = "your-domain.com"): string {
  return `t3-${deriveDeviceSlug(deviceSlug)}.${baseDomain}`;
}

export function buildSuggestedTunnelName(deviceSlug?: string): string {
  return `t3-reins-${deriveDeviceSlug(deviceSlug)}`;
}

export function buildCloudflareAiPrompt(options?: {
  readonly proxyPort?: number;
  readonly hostname?: string | null;
  readonly deviceSlug?: string | null;
  readonly mode?: "named" | "quick" | "cli";
  readonly lang?: "zh" | "en";
}): string {
  const port = options?.proxyPort && options.proxyPort > 0 ? options.proxyPort : 18789;
  const slug = deriveDeviceSlug(options?.deviceSlug?.trim() || undefined);
  const tunnelName = buildSuggestedTunnelName(slug);
  const host = options?.hostname?.trim() || `t3-${slug}.example.com`;
  const targetUrl = `http://127.0.0.1:${port}`;
  const isEn = options?.lang === "en";

  if (options?.mode === "quick") {
    if (isEn) {
      return [
        `Please check cloudflared on this machine and launch a temporary Cloudflare Quick Tunnel for local T3 Reins at ${targetUrl}:`,
        `1. Verify \`cloudflared\` is installed (install via \`brew install cloudflared\` on macOS if missing).`,
        `2. Run Quick Tunnel using IPv4 loopback:`,
        `   cloudflared tunnel --no-autoupdate --url ${targetUrl}`,
        `3. Wait for the generated \`https://*.trycloudflare.com\` URL.`,
        `4. Verify \`/reins/login\` responds over HTTPS and remind me to enable an Access Key at ${targetUrl}/reins.`,
      ].join("\n");
    }
    return [
      `请帮我在当前电脑检查并启动一次 Cloudflare Quick Tunnel（临时公网 HTTPS 域名）来暴露本地的 T3 Reins 服务 ${targetUrl}：`,
      `1. 检查本机是否已安装 \`cloudflared\`（如未安装：macOS 用 \`brew install cloudflared\`，Linux 用官方二进制）。`,
      `2. 执行命令启动 Quick Tunnel（务必使用 IPv4 loopback）：`,
      `   cloudflared tunnel --no-autoupdate --url ${targetUrl}`,
      `3. 等待输出中的 \`https://*.trycloudflare.com\` 公网地址。`,
      `4. 验证公网地址可正常访问 \`/reins/login\`，并提醒我在 ${targetUrl}/reins 开启 Access Key 访问密钥锁。`,
    ].join("\n");
  }

  if (isEn) {
    return [
      `Please configure a persistent Cloudflare Named Tunnel for local T3 Reins (${targetUrl}) and output the Tunnel Token or run command:`,
      ``,
      `Target parameters:`,
      `- Local loopback URL: ${targetUrl} (use 127.0.0.1 instead of localhost or [::1])`,
      `- Target hostname: ${host} (ask me first if not decided; prefer single-level t3-<device>.<domain> so multi-device tunnels do not collide and free Cloudflare *.<domain> Universal SSL works without paid ACM)`,
      ``,
      `Steps:`,
      `1. Check \`cloudflared --version\`; install the latest stable release if missing.`,
      `2. Run \`cloudflared tunnel login\` if ~/.cloudflared/cert.pem does not exist, and pause for browser domain authorization.`,
      `3. Create named tunnel: \`cloudflared tunnel create ${tunnelName}\` and configure DNS: \`cloudflared tunnel route dns ${tunnelName} ${host}\`.`,
      `4. Retrieve the token (\`cloudflared tunnel token ${tunnelName}\`) or write ~/.cloudflared/config.yml routing \`${host}\` -> \`${targetUrl}\` (use \`--protocol http2\` if UDP QUIC is blocked).`,
      `5. Verify \`https://${host}/reins/login\` returns HTTP 200 and remind me to enable the Access Key gate.`,
    ].join("\n");
  }

  return [
    `请帮我为本地运行的 T3 Reins（监听地址 ${targetUrl}）自主配置一个可长期稳定使用的 Cloudflare Named Tunnel，并最终输出可填入控制面板的 Tunnel Token 或运行命令：`,
    ``,
    `目标参数：`,
    `- 本地回环服务地址：${targetUrl}（请务必使用 127.0.0.1 而非 localhost 或 [::1]）`,
    `- 期望绑定域名：${host}（如尚未决定，请先询问我；推荐用单层子域 \`t3-<设备名>.你的域名\`，多设备互不冲突且直接兼容 Cloudflare 免费 \`*.你的域名\` SSL 证书，无需加购 ACM）`,
    ``,
    `请按以下步骤逐步检查并执行（需要我在浏览器登录授权时请停下来提示我）：`,
    `1. 检查 \`cloudflared --version\` 是否可用；如未安装，请安装最新稳定版（macOS 优先 \`brew install cloudflared\`）。`,
    `2. 运行 \`cloudflared tunnel login\`（如 ~/.cloudflared/cert.pem 尚不存在），让我在浏览器中选中目标 Cloudflare 域名完成授权。`,
    `3. 创建命名隧道：\`cloudflared tunnel create ${tunnelName}\`，并自动配置 DNS CNAME：\`cloudflared tunnel route dns ${tunnelName} ${host}\`。`,
    `4. 获取该隧道的运行 Token（\`cloudflared tunnel token ${tunnelName}\`）或生成 ~/.cloudflared/config.yml，使 \`${host}\` 的入站流量转发到 \`${targetUrl}\`（如遇 UDP QUIC 受限网络，启用 \`--protocol http2\`）。`,
    `5. 验证 HTTPS 访问 \`https://${host}/reins/login\` 是否返回 200，并输出要粘贴进「T3 Reins 控制面板 → 远程隧道 & 密钥」的最终参数，同时提醒我启用 Access Key 防护。`,
  ].join("\n");
}

export function buildFeishuAiPrompt(options?: {
  readonly proxyPort?: number;
  readonly publicUrl?: string | null;
  readonly lang?: "zh" | "en";
}): string {
  const port = options?.proxyPort && options.proxyPort > 0 ? options.proxyPort : 18789;
  const baseUrl = options?.publicUrl?.trim() || `http://127.0.0.1:${port}`;

  if (options?.lang === "en") {
    return [
      `Please help configure and verify a Feishu/Lark Bot entry point connected to local T3 Reins (${baseUrl}/reins):`,
      ``,
      `Checklist:`,
      `1. Confirm an enterprise self-built app exists in Feishu/Lark Open Platform (https://open.feishu.cn/app or https://open.larksuite.com/app) with Bot capability enabled and App ID (cli_...) + App Secret copied.`,
      `2. Batch import these scopes under Permissions:\n${FEISHU_PERMISSIONS_JSON}`,
      `3. Under Events & Callbacks:`,
      `   - Event subscription mode: Receive events through persistent connection (WebSocket, no public IP needed);`,
      `   - Required event: \`im.message.receive_v1\`;`,
      `   - Card callback mode: Persistent connection with \`card.action.trigger\` (for interactive HITL approval cards).`,
      `   - Important order: Create & click Start in T3 Reins first so the bot connects online before clicking Save in the developer console!`,
      `4. Check \`http://127.0.0.1:${port}/api/reins/entries\` for \`ws_connected\` status and simulate \`/reins help\`.`,
    ].join("\n");
  }

  return [
    `请帮我协助配置并验证接入本地 T3 Reins（控制面板 ${baseUrl}/reins）的「飞书机器人」接入点：`,
    ``,
    `请完成以下核对与引导工作：`,
    `1. 确认我已经在飞书开放平台（https://open.feishu.cn/app ）创建「企业自建应用」，并开启「机器人」能力，拿到 App ID (cli_...) 和 App Secret。`,
    `2. 如果我还没有导入权限，请让我复制标准权限 JSON 到飞书「权限管理 → 批量导入/导出权限」：\n${FEISHU_PERMISSIONS_JSON}`,
    `3. 检查「事件与回调」配置：`,
    `   - 事件订阅方式：推荐选择「使用长连接接收事件」（WebSocket 模式，无需公网 IP）；`,
    `   - 必需事件：\`im.message.receive_v1\`（接收消息）；`,
    `   - 卡片回调订阅方式：选择「使用长连接接收回调」，添加 \`card.action.trigger\`（用于交互式审批卡片与问答表单）。`,
    `   - 注意顺序：必须先在 T3 Reins 中创建并点击「启动」飞书连接，使其与飞书建立在线长连接后，再在飞书后台点击事件页面的「保存」！`,
    `4. 调用本机 \`http://127.0.0.1:${port}/api/reins/entries\` 或在 UI 检查飞书接入点是否处于 \`ws_connected\` 在线状态，并使用 \`/reins help\` 模拟验证路由与 Card JSON 2.0 渲染是否正确。`,
  ].join("\n");
}

export function buildSetupGuides(options?: {
  readonly proxyPort?: number;
  readonly hostname?: string | null;
  readonly deviceSlug?: string | null;
  readonly publicUrl?: string | null;
  readonly lang?: "zh" | "en";
}): SetupGuidesPayload {
  const port = options?.proxyPort && options.proxyPort > 0 ? options.proxyPort : 18789;
  const slug = deriveDeviceSlug(options?.deviceSlug?.trim() || undefined);
  const host = options?.hostname?.trim() || `t3-${slug}.example.com`;
  const suggestedExampleHost = buildSuggestedHostname(slug);
  const isEn = options?.lang === "en";

  if (isEn) {
    return {
      cloudflare: {
        title: "Cloudflare Tunnel Remote Access Guide",
        subtitle:
          "Expose local T3 Code over HTTPS without touching its source or opening router ports.",
        modes: [
          {
            id: "quick",
            label: "Quick Tunnel (Zero Config)",
            badge: "No account needed",
            description: "Spin up a temporary *.trycloudflare.com HTTPS URL in seconds.",
            steps: [
              {
                title: "1. Enable Access Key",
                summary: "Protect remote access with a secret gate before opening a tunnel.",
                details: ["Generate a random key or set a custom password and enable the toggle."],
              },
              {
                title: "2. Start Quick Tunnel",
                summary: "Run cloudflared against local T3 Reins.",
                details: ["Pick Quick Tunnel, click Save, then click Start Tunnel."],
              },
            ],
          },
          {
            id: "named_dashboard",
            label: "Named Tunnel (Custom Domain)",
            badge: "Permanent Domain",
            description: "Bind your own Cloudflare domain to 127.0.0.1.",
            steps: [
              {
                title: "1. Create Tunnel in Zero Trust",
                summary: "Open Networks -> Tunnels and copy the Cloudflared token.",
                details: [
                  `Point Public Hostname HTTP to 127.0.0.1:${port} (recommended hostname: ${suggestedExampleHost}).`,
                ],
              },
              {
                title: "2. Save Token in T3 Reins",
                summary: "Paste token and hostname, then start the tunnel.",
                details: ["Enable auto-start to keep it online across restarts."],
              },
            ],
          },
          {
            id: "named_cli",
            label: "AI Auto-Setup / CLI",
            badge: "1-Click Prompt",
            description: "Hand the prompt to an AI agent to configure cloudflared automatically.",
            steps: [
              {
                title: "Copy Prompt to Agent",
                summary: "Run cloudflared login, tunnel create, and DNS route automatically.",
                details: [`Verify https://${host}/reins/login returns HTTP 200.`],
              },
            ],
          },
          {
            id: "external",
            label: "External Proxy (BYO URL)",
            badge: "Zero process",
            description: "Point Tailscale Funnel, Nginx, Caddy, or FRP to localhost.",
            steps: [
              {
                title: "Forward to local T3 Reins",
                summary: `Forward WebSocket + HTTP traffic to http://127.0.0.1:${port}.`,
                details: ["Select External URL mode in T3 Reins and enter your public origin."],
              },
            ],
          },
        ],
        defaultAiPrompt: buildCloudflareAiPrompt({
          proxyPort: port,
          hostname: host,
          deviceSlug: slug,
          lang: "en",
        }),
      },
      feishu: {
        title: "Feishu / Lark Entry Point Setup",
        subtitle:
          "Supports WebSocket persistent connection (no public IP needed) for streaming cards, HITL approvals, and docs export.",
        steps: [
          {
            title: "Step 1 · Create App & Enable Bot",
            summary: "Copy App ID and App Secret from Credentials & Basic Info.",
            details: ["Open Feishu/Lark Open Platform and add Bot capability."],
          },
          {
            title: "Step 2 · Batch Import Scopes",
            summary: "Paste the permissions JSON under Permissions -> Batch Import.",
            details: ["Includes IM messaging, chat, docs, and sheets scopes."],
          },
          {
            title: "Step 3 · Start Connection in T3 Reins",
            summary: "Create the feishu entry and click Start until status is ws_connected.",
            details: ["The persistent WebSocket client must be online before Step 4."],
          },
          {
            title: "Step 4 · Enable Persistent Connection Events",
            summary: "Select Persistent connection and subscribe to im.message.receive_v1 + card.action.trigger.",
            details: ["Save and publish a version in the developer console."],
          },
        ],
        permissionsJson: FEISHU_PERMISSIONS_JSON,
        eventKeys: [
          { key: "im.message.receive_v1", note: "Receive DM & group @mention messages (required)" },
          { key: "card.action.trigger", note: "Interactive HITL approval & form card callbacks" },
        ],
        commandCheatsheet: [
          { cmd: "/reins help", desc: "Show commands and live channel status" },
          { cmd: "/reins projects | /reins cd <project>", desc: "List or switch bound workspace" },
          { cmd: "/reins use codex|claude|ag", desc: "Switch default execution harness" },
          { cmd: "/reins project-group [name]", desc: "Create or bind a project-dedicated chat room" },
          { cmd: "/reins autoreview on|off", desc: "Toggle cross-harness Auto-Review" },
          { cmd: "/reins review-last | /reins doc", desc: "Trigger code review or export Docx summary" },
          { cmd: "/reins stop", desc: "Interrupt the active agent run" },
        ],
        defaultAiPrompt: buildFeishuAiPrompt({
          proxyPort: port,
          publicUrl: options?.publicUrl ?? null,
          lang: "en",
        }),
      },
    };
  }

  return {
    cloudflare: {
      title: "Cloudflare Tunnel 自主公网穿透配置指南",
      subtitle:
        "无需修改本地 T3 Code，也不需要公网 IP 或路由器端口转发。你可以零配置秒启临时域名，或绑定自己的 Cloudflare 永久域名。",
      modes: [
        {
          id: "quick",
          label: "方式一：Quick Tunnel 零配置秒启（适合随时体验）",
          badge: "免账号 · 10秒可用",
          description: "无需任何 Cloudflare 账号，自动拉取 cloudflared 并生成临时 *.trycloudflare.com HTTPS 网址。",
          steps: [
            {
              title: "1. 开启 Access Key 访问密钥",
              summary: "公网穿透前先设置访问密钥，避免未授权访问。",
              details: [
                "在「Access Key 远程密钥锁」点击「随机生成密钥」，或输入自定义密码并开启开关。",
              ],
            },
            {
              title: "2. 选择 Quick Tunnel 并启动",
              summary: "自动启动 cloudflared 指向本地代理端口。",
              details: [
                `模式选择「Quick Tunnel」，保存后点击「启动隧道」，复制上方生成的 \`https://*.trycloudflare.com\` 公网入口。`,
              ],
            },
          ],
        },
        {
          id: "named_dashboard",
          label: "方式二：Zero Trust 网页配置固定域名（推荐长期使用）",
          badge: "永久固定域名 · 免费",
          description: "域名永远固定不变，随时随地安全访问工作站上的 T3 Code。",
          steps: [
            {
              title: "1. 在 Cloudflare Zero Trust 创建 Tunnel",
              summary: "登录 Cloudflare Zero Trust 控制台创建连接器并拿到 Token。",
              details: [
                "打开 https://one.dash.cloudflare.com → `Networks` → `Tunnels` → `Create a tunnel`，复制 `eyJh...` 开头的 Tunnel Token。",
              ],
            },
            {
              title: "2. 绑定 Public Hostname 到本地代理端口",
              summary: "把自定义二级域名指向 127.0.0.1 回环端口。",
              details: [
                `在 Public Hostname 中选 HTTP，URL 填写 \`127.0.0.1:${port}\`（不要写 localhost 或 [::1]；推荐域名格式如 \`${suggestedExampleHost}\`）。`,
              ],
            },
            {
              title: "3. 填入 T3 Reins 并启用 Access Key",
              summary: "保存 Token 后即可长期稳定后台保活。",
              details: [
                "回到本页选「Named Tunnel」，粘贴 Token 与域名并启动隧道。",
              ],
            },
          ],
        },
        {
          id: "named_cli",
          label: "方式三：AI 一键自动化 / CLI 配置",
          badge: "一键 Prompt",
          description: "不想手动点网页？复制一键 AI 配置指令，交给 Coding Agent 自动完成隧道创建与域名解析。",
          steps: [
            {
              title: "复制 Prompt 交给任意 AI Agent 执行",
              summary: "Agent 会按顺序完成登录、创建隧道、DNS 解析与连通性检查。",
              details: [
                "粘贴到你的 Agent 会话中，仅在 `cloudflared tunnel login` 时在浏览器授权一次域名即可。",
              ],
            },
          ],
        },
        {
          id: "external",
          label: "方式四：已有外部反代 / 自建隧道（BYO URL）",
          badge: "零进程托管",
          description: "已有 Tailscale Funnel、FRP、Nginx 或 Caddy 时直接反代到本地端口。",
          steps: [
            {
              title: "将你的反代指向本地 T3 Reins 端口",
              summary: "由 T3 Reins 提供 Access Key 鉴权锁与 Web UI/WS 透传。",
              details: [
                `将外部反代目标指向 \`http://127.0.0.1:${port}\`（支持 WebSocket Upgrade）。`,
              ],
            },
          ],
        },
      ],
      defaultAiPrompt: buildCloudflareAiPrompt({
        proxyPort: port,
        hostname: host,
        deviceSlug: slug,
        lang: "zh",
      }),
    },
    feishu: {
      title: "飞书（Lark）机器人接入点配置引导",
      subtitle:
        "支持飞书 WebSocket 长连接（零公网 IP 也能收发消息与卡片交互），支持多项目群绑定、流式卡片输出、HITL 审批按钮、跨引擎自动 Code Review 与云文档导出。",
      steps: [
        {
          title: "Step 1 · 创建飞书应用并启用机器人",
          summary: "获取 App ID 与 App Secret。",
          details: [
            "打开飞书开放平台 https://open.feishu.cn/app 创建「企业自建应用」，在「添加应用能力」启用「机器人」，复制 App ID 与 App Secret。",
          ],
        },
        {
          title: "Step 2 · 一键批量导入所需权限（Scopes）",
          summary: "通过 JSON 批量导入 IM 与云文档权限。",
          details: [
            "在飞书「权限管理 → 批量导入/导出权限」粘贴一键复制的权限 JSON。",
          ],
        },
        {
          title: "Step 3 · 在 T3 Reins 先建连接并点「启动」",
          summary: "长连接模式需要机器人先在线，飞书后台才能校验通过。",
          details: [
            "在下方面板新建 `feishu` 接入点并点击「启动」，等待状态变为在线长连接 (`ws_connected`)。",
          ],
        },
        {
          title: "Step 4 · 配置飞书事件订阅与卡片回调",
          summary: "开启 WebSocket 长连接事件 + 卡片交互按钮回传。",
          details: [
            "进入飞书「事件与回调」选「使用长连接接收事件」保存，添加 `im.message.receive_v1` 与 `card.action.trigger` 后发布版本。",
          ],
        },
      ],
      permissionsJson: FEISHU_PERMISSIONS_JSON,
      eventKeys: [
        { key: "im.message.receive_v1", note: "接收私聊和群聊 @ 机器人消息（必需）" },
        { key: "card.action.trigger", note: "卡片按钮审批（批准/拒绝/多题表单/停止任务，强烈推荐）" },
      ],
      commandCheatsheet: [
        { cmd: "/reins help", desc: "查看所有飞书指令与当前连接状态" },
        { cmd: "/reins projects | /reins cd <项目>", desc: "查看或切换当前聊天绑定的项目" },
        { cmd: "/reins use codex|claude|ag", desc: "切换默认执行引擎（Harness）" },
        { cmd: "/reins project-group [项目名]", desc: "一键创建或绑定该项目专属飞书工作群" },
        { cmd: "/reins autoreview on|off", desc: "开启任务完成后的跨引擎自动审查（如 Claude 实现 -> Codex Review）" },
        { cmd: "/reins review-last | /reins doc", desc: "手工触发代码审查，或导出当前会话报告到飞书云文档" },
        { cmd: "/reins stop", desc: "立即中断当前正在运行的 Agent 任务" },
      ],
      defaultAiPrompt: buildFeishuAiPrompt({
        proxyPort: port,
        publicUrl: options?.publicUrl ?? null,
        lang: "zh",
      }),
    },
  };
}

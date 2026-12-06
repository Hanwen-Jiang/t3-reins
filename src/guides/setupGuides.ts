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

export function buildCloudflareAiPrompt(options?: {
  readonly proxyPort?: number;
  readonly hostname?: string | null;
  readonly mode?: "named" | "quick" | "cli";
}): string {
  const port = options?.proxyPort && options.proxyPort > 0 ? options.proxyPort : 18789;
  const host = options?.hostname?.trim() || "t3.your-domain.com";
  const targetUrl = `http://127.0.0.1:${port}`;

  if (options?.mode === "quick") {
    return [
      `请帮我在当前电脑检查并启动一次 Cloudflare Quick Tunnel（临时公网 HTTPS 域名）来暴露本地的 T3 Reins 代理服务 ${targetUrl}：`,
      `1. 检查本机是否已安装 \`cloudflared\`（如果没有，提示我或使用包管理器安装：macOS 用 \`brew install cloudflared\`，Linux 用官方二进制）。`,
      `2. 执行命令启动 Quick Tunnel（务必使用 IPv4 loopback）：`,
      `   cloudflared tunnel --no-autoupdate --url ${targetUrl}`,
      `3. 等待输出中的 \`https://*.trycloudflare.com\` 公网地址。`,
      `4. 验证公网地址可正常访问 \`/reins/login\`，并提醒我务必在 ${targetUrl}/reins 开启 Access Key 访问密钥！`,
    ].join("\n");
  }

  return [
    `请帮我为本地运行的 T3 Reins（监听地址 ${targetUrl}）自主配置一个可长期稳定使用的 Cloudflare Named Tunnel，并最终输出可填入控制面板的 Tunnel Token 或运行命令：`,
    ``,
    `目标参数：`,
    `- 本地回环服务地址：${targetUrl}（请务必使用 127.0.0.1 而非 localhost 或 [::1]）`,
    `- 期望绑定域名：${host}（如尚未决定，请先询问我）`,
    ``,
    `请按以下步骤逐步检查并执行（需要我在浏览器登录授权时请停下来提示我）：`,
    `1. 检查 \`cloudflared --version\` 是否可用；如未安装，请安装官方最新稳定版（macOS 优先 \`brew install cloudflared\` 或官方 release）。`,
    `2. 运行 \`cloudflared tunnel login\`（如 ~/.cloudflared/cert.pem 尚不存在），让我在浏览器中选中目标 Cloudflare 域名完成授权。`,
    `3. 创建命名隧道（如 \`t3-reins\`）：\`cloudflared tunnel create t3-reins\`，并自动配置 DNS CNAME：\`cloudflared tunnel route dns t3-reins ${host}\`。`,
    `4. 获取该隧道的运行 Token（\`cloudflared tunnel token t3-reins\`）或生成 ~/.cloudflared/config.yml，使 \`${host}\` 的入站流量转发到 \`${targetUrl}\`（如遇 UDP QUIC 受限网络，启用 \`--protocol http2\`）。`,
    `5. 验证 HTTPS 访问 \`https://${host}/reins/login\` 是否返回 200，并输出要粘贴进「T3 Reins 控制面板 → Cloudflare 隧道 → Named Token / 自定义域名」的最终参数，同时提醒我启用 Access Key 防护。`,
  ].join("\n");
}

export function buildFeishuAiPrompt(options?: {
  readonly proxyPort?: number;
  readonly publicUrl?: string | null;
}): string {
  const port = options?.proxyPort && options.proxyPort > 0 ? options.proxyPort : 18789;
  const baseUrl = options?.publicUrl?.trim() || `http://127.0.0.1:${port}`;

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
  readonly publicUrl?: string | null;
}): SetupGuidesPayload {
  const port = options?.proxyPort && options.proxyPort > 0 ? options.proxyPort : 18789;
  const host = options?.hostname?.trim() || "t3.example.com";

  return {
    cloudflare: {
      title: "Cloudflare Tunnel 自主公网穿透配置指南",
      subtitle:
        "无需修改官方 T3 Code 客户端，也不需要公网 IP 或路由器端口转发。你可以零配置秒启临时域名，或绑定自己的 Cloudflare 永久域名。",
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
                "在下方「Access Key 访问密钥」区域点击「随机生成新密钥」，或输入自定义密码并开启开关。",
                "生成后复制保存好密钥（本机只存 SHA-256 哈希）。",
              ],
            },
            {
              title: "2. 选择 Quick Tunnel 并启动",
              summary: "自动启动 cloudflared 指向本地代理端口。",
              details: [
                `在隧道模式中选择「Quick Tunnel (临时域名)」，点击「保存并启动」。`,
                `首次使用会自动下载官方 cloudflared 到 ~/.t3-reins/bin/（若电脑已有则直接复用）。`,
                "几秒后页面上方会出现 `https://xxxx.trycloudflare.com` 公网链接，手机或远程浏览器打开即可输入 Access Key 进入官方 T3 Code。",
              ],
            },
          ],
        },
        {
          id: "named_dashboard",
          label: "方式二：Zero Trust 网页配置固定域名（推荐长期使用）",
          badge: "永久固定域名 · 免费",
          description: "域名永远固定不变，收藏到手机桌面即可像原生 App 一样随时随地访问家里/办公室电脑上的 T3 Code。",
          steps: [
            {
              title: "1. 在 Cloudflare Zero Trust 创建 Tunnel",
              summary: "登录 Cloudflare Zero Trust 控制台创建连接器并拿到 Token。",
              details: [
                "打开 https://one.dash.cloudflare.com → 左侧菜单进入 `Networks` → `Tunnels`。",
                "点击 `Create a tunnel` → 选择 `Cloudflared` → 隧道名称填写例如 `my-t3-code` → 保存。",
                "在安装页面中复制 `eyJh...` 开头的 Tunnel Token（只需这一串 token 字符串，不用整句命令）。",
              ],
            },
            {
              title: "2. 绑定 Public Hostname 到本地代理端口",
              summary: "把自定义二级域名指向 127.0.0.1 回环端口。",
              details: [
                "在同一页面的 `Public Hostname` 页签点击 `Add a public hostname`。",
                `填写你的域名（例如 Subdomain: \`t3\`，Domain: 选你托管在 Cloudflare 的域名，如 \`${host}\`）。`,
                `Service Type 选择 \`HTTP\`，URL 务必填写：\`127.0.0.1:${port}\`（不要写 localhost 或 [::1]）。`,
              ],
            },
            {
              title: "3. 填入 T3 Reins 并启用 Access Key",
              summary: "保存 Token 后即可长期稳定后台保活。",
              details: [
                "在下方选择「Named Tunnel (固定自定义域名)」，粘贴 Token 与你的自定义域名，勾选「启动时自动拉起隧道」，点击「保存并启动」。",
                "建议务必开启 Access Key 访问密钥；远程打开域名后会先进入 T3 Reins 密钥锁屏页，验证后无缝进入官方 T3 Code。",
              ],
            },
          ],
        },
        {
          id: "named_cli",
          label: "方式三：AI 一键自动化 / CLI 配置",
          badge: "一键 Prompt",
          description: "不想手动点网页？点击下方「一键复制 AI 配置指令」，粘贴给 Claude Code / Codex / Antigravity / T3 Code 自动帮你创建并跑通。",
          steps: [
            {
              title: "复制 Prompt 交给任意 AI Agent 执行",
              summary: "Agent 会按顺序完成登录、创建隧道、DNS 解析与连通性检查。",
              details: [
                "点击页面下方的「复制 Cloudflare AI 一键配置指令」。",
                "粘贴到你的终端 Agent 或 T3 Code 新会话中，仅在 `cloudflared tunnel login` 时在浏览器点一下授权域名即可。",
              ],
            },
          ],
        },
        {
          id: "external",
          label: "方式四：已有外部反代 / 自建隧道（BYO URL）",
          badge: "零进程托管",
          description: "如果你已经在路由器/Docker/主机跑了 Tailscale Funnel、FRP、Nginx、Caddy 或系统级 cloudflared，直接把它们反代到本机端口即可。",
          steps: [
            {
              title: "将你的反代指向本地 T3 Reins 端口",
              summary: "由 T3 Reins 提供 Access Key 鉴权锁与官方 Web UI/WS 透传。",
              details: [
                `将外部反代目标指向 \`http://127.0.0.1:${port}\`（需支持 WebSocket Upgrade）。`,
                "在 T3 Reins 中选择「External URL」模式并填好你的公网域名即可生成访问入口和二维码。",
              ],
            },
          ],
        },
      ],
      defaultAiPrompt: buildCloudflareAiPrompt({ proxyPort: port, hostname: host }),
    },
    feishu: {
      title: "飞书（Lark）机器人引擎完整配置引导",
      subtitle:
        "支持飞书官方 WebSocket 长连接（零公网 IP 也能收发消息与卡片交互），支持多项目群绑定、流式卡片输出、HITL 审批按钮、跨引擎自动 Code Review 与一键生成飞书云文档/多维表格。",
      steps: [
        {
          title: "Step 1 · 创建飞书应用并启用机器人",
          summary: "获取 App ID 与 App Secret。",
          details: [
            "打开飞书开放平台 https://open.feishu.cn/app ，点击「创建企业自建应用」。",
            "进入应用详情 → 左侧「添加应用能力」→ 添加「机器人」。",
            "在「凭证与基础信息」复制 `App ID`（cli_xxxx）与 `App Secret`，稍后填入 T3 Reins。",
          ],
        },
        {
          title: "Step 2 · 一键批量导入所需权限（Scopes）",
          summary: "避免逐条勾选十几项权限，直接 JSON 批量导入。",
          details: [
            "在飞书开放平台左侧进入「权限管理」，点击右上角「批量导入/导出权限」。",
            "点击本页面提供的「一键复制权限 JSON」按钮，粘贴并导入所有必需权限。",
            "（如果不需要生成云文档/表格，只做对话和审批，核心必需权限为 `im:message` 系列与 `im:chat` 系列。）",
          ],
        },
        {
          title: "Step 3 · 在 T3 Reins 先建连接并点「启动」",
          summary: "重要：长连接模式需要机器人在线，飞书后台才能校验通过！",
          details: [
            "先在下方表单选择 `feishu`（飞书机器人），填入 App ID 和 App Secret，选好默认项目与 Agent（Codex / Claude Code），模式选 `websocket`。",
            "保存后在列表点击该接入点的「启动」按钮，等待状态变为在线长连接 (`ws_connected`)。",
          ],
        },
        {
          title: "Step 4 · 配置飞书事件订阅（im.message.receive_v1）与卡片回调",
          summary: "开启 WebSocket 长连接事件 + 卡片交互按钮回传。",
          details: [
            "回到飞书开放平台左侧「事件与回调」→「事件配置」→ 订阅方式选择「使用长连接接收事件」→ 保存（确保 Step 3 已启动在线）。",
            "在下方「已添加事件」点击「添加事件」，搜索并添加：`im.message.receive_v1`（接收消息 v2.0）。",
            "切换到顶部「回调配置」页签 → 订阅方式同样选「使用长连接接收回调」→ 添加回调：`card.action.trigger`（飞书卡片按钮与审批交互依赖此回调！）。",
            "最后进入「版本管理与发布」→ 创建版本并发布（企业内部应用一般可免审/管理员秒过）。回到飞书私聊或在群里 `@机器人 /reins help` 即可开始！",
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
      }),
    },
  };
}

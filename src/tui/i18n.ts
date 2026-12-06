export type TuiLocale = "en" | "zh";

export function detectDefaultTuiLocale(explicit?: string | null): TuiLocale {
  if (explicit === "en" || explicit === "zh") return explicit;
  const envLang = `${process.env.LC_ALL ?? ""} ${process.env.LC_MESSAGES ?? ""} ${process.env.LANG ?? ""}`;
  return /zh/i.test(envLang) ? "zh" : "en";
}

export interface TuiMessages {
  readonly appTitle: string;
  readonly modeDaemon: string;
  readonly modeEmbedded: string;
  readonly tabs: readonly [string, string, string, string];
  readonly pills: {
    readonly t3Connected: string;
    readonly t3Pending: string;
    readonly t3Missing: string;
    readonly tunnelOn: string;
    readonly tunnelOff: string;
    readonly akOn: string;
    readonly akOff: string;
    readonly svcOn: string;
    readonly svcOff: string;
  };
  readonly legendMain: string;
  readonly legendPrompt: string;
  readonly legendOverlay: string;
  readonly actionsHeading: string;
  readonly connect: {
    readonly heading: string;
    readonly origin: string;
    readonly version: string;
    readonly status: string;
    readonly connectedVal: string;
    readonly pendingVal: string;
    readonly missingVal: string;
    readonly projectsLabel: string;
    readonly providersLabel: string;
    readonly noProjects: string;
    readonly pairPromptTitle: string;
    readonly pairPromptPlaceholder: string;
    readonly originPromptTitle: string;
    readonly originPromptPlaceholder: string;
    readonly pairedToast: string;
    readonly disconnectedToast: string;
    readonly refreshedToast: string;
    readonly actions: {
      readonly pair: string;
      readonly setOrigin: string;
      readonly disconnect: string;
      readonly refresh: string;
    };
  };
  readonly tunnel: {
    readonly heading: string;
    readonly modeLabel: string;
    readonly statusLabel: string;
    readonly publicUrlLabel: string;
    readonly suggestedLabel: string;
    readonly cloudflaredLabel: string;
    readonly akLabel: string;
    readonly latestKeyLabel: string;
    readonly latestMobileLabel: string;
    readonly localOnly: string;
    readonly missingBin: string;
    readonly akOnDesc: string;
    readonly akOffDesc: string;
    readonly aiPromptTitle: string;
    readonly namedHostPrompt: string;
    readonly namedTokenPrompt: string;
    readonly customAkPrompt: string;
    readonly mobileLabelPrompt: string;
    readonly quickStartedToast: string;
    readonly namedStartedToast: string;
    readonly stoppedToast: string;
    readonly startedToast: string;
    readonly cfReadyToast: string;
    readonly akGeneratedToast: string;
    readonly akSavedToast: string;
    readonly akToggledToast: string;
    readonly mobileCreatedToast: string;
    readonly actions: {
      readonly quickStart: string;
      readonly namedSetup: string;
      readonly toggleRunStart: string;
      readonly toggleRunStop: string;
      readonly checkCloudflared: string;
      readonly genAk: string;
      readonly customAk: string;
      readonly toggleAk: string;
      readonly mobilePair: string;
      readonly aiPrompt: string;
    };
  };
  readonly entries: {
    readonly heading: string;
    readonly countPrefix: string;
    readonly emptyHint: string;
    readonly selectedMarker: string;
    readonly noSelectionToast: string;
    readonly simTitle: string;
    readonly inspectTitle: string;
    readonly createdSecretTitle: string;
    readonly rotatedSecretTitle: string;
    readonly newNamePrompt: string;
    readonly feishuAppIdPrompt: string;
    readonly feishuSecretPrompt: string;
    readonly tgTokenPrompt: string;
    readonly slackTokenPrompt: string;
    readonly slackSigningPrompt: string;
    readonly simTextPrompt: string;
    readonly createdToast: string;
    readonly toggledToast: string;
    readonly deletedToast: string;
    readonly rotatedToast: string;
    readonly actions: {
      readonly newFeishu: string;
      readonly newWebhook: string;
      readonly newTelegram: string;
      readonly newSlack: string;
      readonly toggleSelected: string;
      readonly simulateSelected: string;
      readonly inspectSelected: string;
      readonly rotateSelected: string;
      readonly deleteSelected: string;
    };
  };
  readonly doctor: {
    readonly heading: string;
    readonly gatewayLabel: string;
    readonly rpcLabel: string;
    readonly tunnelLabel: string;
    readonly serviceLabel: string;
    readonly cliLabel: string;
    readonly logsHeading: string;
    readonly logsEmpty: string;
    readonly installedToast: string;
    readonly restartedToast: string;
    readonly uninstalledToast: string;
    readonly logsRefreshedToast: string;
    readonly actions: {
      readonly install: string;
      readonly restart: string;
      readonly refreshLogs: string;
      readonly uninstall: string;
    };
  };
  readonly cancelledToast: string;
  readonly errorPrefix: string;
}

export const TUI_MESSAGES: Record<TuiLocale, TuiMessages> = {
  en: {
    appTitle: "T3 Reins · SuperAgent TUI",
    modeDaemon: "Daemon",
    modeEmbedded: "Embedded",
    tabs: ["1 Connect", "2 Tunnel & Auth", "3 Entry Points", "4 Daemon & Logs"],
    pills: {
      t3Connected: "T3: Connected",
      t3Pending: "T3: Unpaired",
      t3Missing: "T3: Missing",
      tunnelOn: "Tunnel: Live",
      tunnelOff: "Tunnel: Off",
      akOn: "Key: On",
      akOff: "Key: Off",
      svcOn: "Svc: Running",
      svcOff: "Svc: Stopped",
    },
    legendMain: "1-4 / Tab Switch · ↑↓ / j k Select · Enter Run · l EN/中文 · r Refresh · q Quit",
    legendPrompt: "Type value (Enter submit · Esc cancel · Backspace delete · Ctrl+U clear)",
    legendOverlay: "↑↓ / PgUp PgDn Scroll · Esc / Enter Close",
    actionsHeading: "Actions",
    connect: {
      heading: "Local T3 Code Bridge (WS RPC v2)",
      origin: "Origin",
      version: "Server",
      status: "Status",
      connectedVal: "Connected & Paired",
      pendingVal: "Discovered (Needs Pairing)",
      missingVal: "Not Discovered",
      projectsLabel: "Workspaces",
      providersLabel: "Harnesses",
      noProjects: "No synced workspaces yet.",
      pairPromptTitle: "Paste T3 Code Pairing URL or Token",
      pairPromptPlaceholder: "http://127.0.0.1:3773/#token=...",
      originPromptTitle: "Enter T3 Code Origin URL",
      originPromptPlaceholder: "http://127.0.0.1:3773",
      pairedToast: "Paired with T3 Code",
      disconnectedToast: "Cleared pairing credentials",
      refreshedToast: "Status refreshed",
      actions: {
        pair: "Pair with T3 Code URL / Token",
        setOrigin: "Bind Custom T3 Origin",
        disconnect: "Clear Pairing Credentials",
        refresh: "Refresh Discovery",
      },
    },
    tunnel: {
      heading: "Remote Gateway & Access Key Gate",
      modeLabel: "Mode",
      statusLabel: "State",
      publicUrlLabel: "Public URL",
      suggestedLabel: "Suggested",
      cloudflaredLabel: "cloudflared",
      akLabel: "Access Key",
      latestKeyLabel: "New Key",
      latestMobileLabel: "Mobile Link",
      localOnly: "Localhost only",
      missingBin: "Not installed",
      akOnDesc: "Enabled (required on remote origins)",
      akOffDesc: "Disabled (open if tunnel is live!)",
      aiPromptTitle: "Cloudflare Tunnel AI Setup Prompt",
      namedHostPrompt: "Custom Hostname (e.g. t3-macbook-air.your-domain.com)",
      namedTokenPrompt: "Cloudflare Tunnel Token (eyJh...)",
      customAkPrompt: "Custom Access Key (min 8 chars)",
      mobileLabelPrompt: "Mobile Device Label",
      quickStartedToast: "Quick Tunnel launching...",
      namedStartedToast: "Named Tunnel saved & starting",
      stoppedToast: "Tunnel stopped",
      startedToast: "Tunnel starting...",
      cfReadyToast: "cloudflared ready",
      akGeneratedToast: "Generated & enabled Access Key",
      akSavedToast: "Saved custom Access Key",
      akToggledToast: "Updated Access Key gate",
      mobileCreatedToast: "Generated mobile pairing link",
      actions: {
        quickStart: "Launch Quick Tunnel (*.trycloudflare.com)",
        namedSetup: "Configure & Start Named Tunnel",
        toggleRunStart: "Start Tunnel",
        toggleRunStop: "Stop Tunnel",
        checkCloudflared: "Check / Install cloudflared",
        genAk: "Generate Random Access Key",
        customAk: "Set Custom Access Key",
        toggleAk: "Toggle Access Key Gate",
        mobilePair: "Generate Mobile Pairing Link",
        aiPrompt: "View Cloudflare AI Setup Prompt",
      },
    },
    entries: {
      heading: "SuperAgent Multi-Channel Entry Points",
      countPrefix: "Configured",
      emptyHint: "No entry points yet. Use an action below to add Feishu, Webhook, Telegram, or Slack.",
      selectedMarker: "*",
      noSelectionToast: "Select or create an entry point first",
      simTitle: "Entry Simulation Output",
      inspectTitle: "Entry Triggers & Deliveries",
      createdSecretTitle: "Entry Point Created (Save Secret Once)",
      rotatedSecretTitle: "Rotated Entry Secret",
      newNamePrompt: "Entry Display Name",
      feishuAppIdPrompt: "Feishu App ID (cli_...)",
      feishuSecretPrompt: "Feishu App Secret",
      tgTokenPrompt: "Telegram Bot Token",
      slackTokenPrompt: "Slack Bot Token (xoxb-...)",
      slackSigningPrompt: "Slack Signing Secret",
      simTextPrompt: "Message to simulate",
      createdToast: "Created entry point",
      toggledToast: "Updated entry state",
      deletedToast: "Deleted entry point",
      rotatedToast: "Rotated entry secret",
      actions: {
        newFeishu: "+ New Feishu / Lark Bot",
        newWebhook: "+ New Generic Webhook (CI / Alerts)",
        newTelegram: "+ New Telegram Bot",
        newSlack: "+ New Slack App",
        toggleSelected: "Start / Stop Selected Entry",
        simulateSelected: "Simulate Routing (/reins help)",
        inspectSelected: "Inspect Triggers & Deliveries",
        rotateSelected: "Rotate Bearer Secret",
        deleteSelected: "Delete Selected Entry",
      },
    },
    doctor: {
      heading: "System Health & Cross-OS Service",
      gatewayLabel: "Gateway",
      rpcLabel: "T3 RPC",
      tunnelLabel: "Tunnel",
      serviceLabel: "Service",
      cliLabel: "Global CLI",
      logsHeading: "Recent Daemon Logs",
      logsEmpty: "(No daemon logs yet)",
      installedToast: "Installed & started background daemon",
      restartedToast: "Daemon restart requested",
      uninstalledToast: "Stopped & uninstalled daemon",
      logsRefreshedToast: "Logs refreshed",
      actions: {
        install: "Install & Enable Auto-Start Service",
        restart: "Restart Background Service",
        refreshLogs: "Refresh Logs",
        uninstall: "Uninstall Background Service",
      },
    },
    cancelledToast: "Cancelled",
    errorPrefix: "Error: ",
  },
  zh: {
    appTitle: "T3 Reins · SuperAgent 终端控制台",
    modeDaemon: "后台常驻",
    modeEmbedded: "内嵌模式",
    tabs: ["1 连接 T3", "2 隧道与密钥", "3 多渠道入口", "4 守护与日志"],
    pills: {
      t3Connected: "T3: 已连接",
      t3Pending: "T3: 待配对",
      t3Missing: "T3: 未发现",
      tunnelOn: "隧道: 在线",
      tunnelOff: "隧道: 关闭",
      akOn: "密钥: 已启",
      akOff: "密钥: 未启",
      svcOn: "常驻: 运行中",
      svcOff: "常驻: 未运行",
    },
    legendMain: "1-4 / Tab 切换页签 · ↑↓ / j k 选择 · Enter 执行 · l EN/中文 · r 刷新 · q 退出",
    legendPrompt: "请输入内容 (Enter 提交 · Esc 取消 · Backspace 退格 · Ctrl+U 清空)",
    legendOverlay: "↑↓ / PgUp PgDn 滚动 · Esc / Enter 关闭弹窗",
    actionsHeading: "可执行操作",
    connect: {
      heading: "本地 T3 Code 桥接状态 (WS RPC v2)",
      origin: "目标地址",
      version: "服务版本",
      status: "连接状态",
      connectedVal: "已连接并完成配对",
      pendingVal: "已探测到（等待配对）",
      missingVal: "暂未发现本地 T3 Code",
      projectsLabel: "工作区项目",
      providersLabel: "可用引擎",
      noProjects: "暂无同步项目。",
      pairPromptTitle: "粘贴 T3 Code 一次性配对链接或 Token",
      pairPromptPlaceholder: "http://127.0.0.1:3773/#token=...",
      originPromptTitle: "输入自定义 T3 Code 地址",
      originPromptPlaceholder: "http://127.0.0.1:3773",
      pairedToast: "已完成与 T3 Code 配对",
      disconnectedToast: "已清除配对凭据",
      refreshedToast: "状态已刷新",
      actions: {
        pair: "粘贴配对链接 / Token 完成绑定",
        setOrigin: "手动指定 T3 Code 地址",
        disconnect: "清除本地配对凭据",
        refresh: "重新探测状态",
      },
    },
    tunnel: {
      heading: "远程穿透隧道 & Access Key 密钥锁",
      modeLabel: "模式",
      statusLabel: "状态",
      publicUrlLabel: "公网入口",
      suggestedLabel: "推荐命名",
      cloudflaredLabel: "cloudflared",
      akLabel: "密钥锁",
      latestKeyLabel: "新密钥",
      latestMobileLabel: "手机配对",
      localOnly: "仅本机 127.0.0.1 访问",
      missingBin: "未安装",
      akOnDesc: "已开启（公网访问需校验）",
      akOffDesc: "未开启（开启公网隧道前请务必启用）",
      aiPromptTitle: "Cloudflare Tunnel 一键 AI 配置指令",
      namedHostPrompt: "自定义域名 (推荐 t3-设备名.你的域名)",
      namedTokenPrompt: "Cloudflare Tunnel Token (eyJh...)",
      customAkPrompt: "自定义访问密码 (至少 8 位)",
      mobileLabelPrompt: "手机设备备注名",
      quickStartedToast: "正在启动 Quick 临时隧道...",
      namedStartedToast: "固定域名隧道已保存并启动",
      stoppedToast: "隧道已停止",
      startedToast: "正在拉起隧道...",
      cfReadyToast: "cloudflared 已就绪",
      akGeneratedToast: "已随机生成并开启 Access Key",
      akSavedToast: "已启用自定义 Access Key",
      akToggledToast: "Access Key 状态已更新",
      mobileCreatedToast: "已生成手机直连配对链接",
      actions: {
        quickStart: "一键启动 Quick Tunnel (临时域名)",
        namedSetup: "配置并启动 Named Tunnel (固定域名)",
        toggleRunStart: "启动隧道",
        toggleRunStop: "停止隧道",
        checkCloudflared: "检测 / 自动安装 cloudflared",
        genAk: "随机生成并启用 Access Key",
        customAk: "设置自定义 Access Key 密码",
        toggleAk: "开关 Access Key 公网锁",
        mobilePair: "生成手机 App 直连配对码",
        aiPrompt: "查看 Cloudflare AI 配置指令",
      },
    },
    entries: {
      heading: "SuperAgent 多渠道接入点",
      countPrefix: "已配置",
      emptyHint: "暂无接入点，可直接在下方新增飞书、Webhook、Telegram 或 Slack 渠道。",
      selectedMarker: "*",
      noSelectionToast: "请先在上方列表选中或新建一个接入点",
      simTitle: "路由与 Card 2.0 模拟结果",
      inspectTitle: "触发记录与投递审计",
      createdSecretTitle: "接入点已创建（请妥善保存鉴权密钥）",
      rotatedSecretTitle: "已轮换接入点 Bearer 密钥",
      newNamePrompt: "接入点显示名称",
      feishuAppIdPrompt: "飞书 App ID (cli_...)",
      feishuSecretPrompt: "飞书 App Secret",
      tgTokenPrompt: "Telegram Bot Token",
      slackTokenPrompt: "Slack Bot Token (xoxb-...)",
      slackSigningPrompt: "Slack Signing Secret",
      simTextPrompt: "要演练的消息指令",
      createdToast: "接入点创建成功",
      toggledToast: "接入点状态已切换",
      deletedToast: "已删除接入点",
      rotatedToast: "密钥已轮换",
      actions: {
        newFeishu: "+ 新建飞书 / Lark 机器人",
        newWebhook: "+ 新建通用 Webhook (CI/告警)",
        newTelegram: "+ 新建 Telegram Bot",
        newSlack: "+ 新建 Slack App",
        toggleSelected: "启动 / 停止当前选中接入点",
        simulateSelected: "模拟路由演练 (/reins help)",
        inspectSelected: "查看触发日志与投递详情",
        rotateSelected: "轮换 Bearer 密钥",
        deleteSelected: "删除当前选中接入点",
      },
    },
    doctor: {
      heading: "系统健康诊断 & 三端常驻守护服务",
      gatewayLabel: "本地网关",
      rpcLabel: "T3 RPC",
      tunnelLabel: "公网隧道",
      serviceLabel: "守护服务",
      cliLabel: "全局 CLI",
      logsHeading: "最近后台运行日志",
      logsEmpty: "（暂无后台日志）",
      installedToast: "已注册并启动系统开机常驻服务",
      restartedToast: "已请求重启后台服务",
      uninstalledToast: "已停止并卸载后台服务",
      logsRefreshedToast: "日志已刷新",
      actions: {
        install: "安装并启用开机常驻服务",
        restart: "重启后台服务",
        refreshLogs: "刷新日志",
        uninstall: "卸载常驻服务",
      },
    },
    cancelledToast: "已取消",
    errorPrefix: "失败: ",
  },
};

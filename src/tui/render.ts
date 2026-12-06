import type { DaemonLogsResult, DaemonServiceStatus } from "../service/daemon.ts";
import type {
  AccessKeyStatus,
  EntryConnection,
  T3DiscoveryStatus,
  T3ProjectSummary,
  T3ProviderSummary,
  TunnelStatus,
} from "../types.ts";
import { displayWidth, drawBox, padEndDisplay, style, truncateDisplay } from "./ansi.ts";
import { TUI_MESSAGES, type TuiLocale } from "./i18n.ts";

export interface TuiMenuItem {
  readonly id: string;
  readonly label: string;
  readonly entryIndex?: number;
}

export interface TuiPromptState {
  readonly label: string;
  readonly value: string;
  readonly placeholder?: string;
  readonly secret?: boolean;
}

export interface TuiOverlayState {
  readonly title: string;
  readonly lines: readonly string[];
  readonly scroll: number;
}

export interface TuiToastState {
  readonly text: string;
  readonly tone: "info" | "success" | "error";
}

export interface TuiScreenState {
  readonly locale: TuiLocale;
  readonly tab: 0 | 1 | 2 | 3;
  readonly cursor: number;
  readonly selectedEntryIndex: number;
  readonly connectionMode: "daemon" | "embedded";
  readonly proxyOrigin: string;
  readonly t3: T3DiscoveryStatus | null;
  readonly tunnel: TunnelStatus | null;
  readonly accessKey: AccessKeyStatus | null;
  readonly service: DaemonServiceStatus | null;
  readonly projects: readonly T3ProjectSummary[];
  readonly providers: readonly T3ProviderSummary[];
  readonly entries: readonly EntryConnection[];
  readonly logs: DaemonLogsResult | null;
  readonly latestGeneratedKey: string | null;
  readonly latestMobileUrl: string | null;
  readonly prompt: TuiPromptState | null;
  readonly overlay: TuiOverlayState | null;
  readonly toast: TuiToastState | null;
}

export function getTabMenuItems(state: TuiScreenState): TuiMenuItem[] {
  const m = TUI_MESSAGES[state.locale];
  if (state.tab === 0) {
    return [
      { id: "pair", label: m.connect.actions.pair },
      { id: "setOrigin", label: m.connect.actions.setOrigin },
      { id: "disconnect", label: m.connect.actions.disconnect },
      { id: "refresh", label: m.connect.actions.refresh },
    ];
  }
  if (state.tab === 1) {
    const isRunning = state.tunnel?.status === "running";
    return [
      { id: "quickStart", label: m.tunnel.actions.quickStart },
      { id: "namedSetup", label: m.tunnel.actions.namedSetup },
      {
        id: "toggleTunnel",
        label: isRunning ? m.tunnel.actions.toggleRunStop : m.tunnel.actions.toggleRunStart,
      },
      { id: "checkCloudflared", label: m.tunnel.actions.checkCloudflared },
      { id: "genAk", label: m.tunnel.actions.genAk },
      { id: "customAk", label: m.tunnel.actions.customAk },
      { id: "toggleAk", label: m.tunnel.actions.toggleAk },
      { id: "mobilePair", label: m.tunnel.actions.mobilePair },
      { id: "aiPrompt", label: m.tunnel.actions.aiPrompt },
    ];
  }
  if (state.tab === 2) {
    const entryRows: TuiMenuItem[] = state.entries.map((entry, idx) => ({
      id: `selectEntry:${idx}`,
      entryIndex: idx,
      label: `${entry.enabled ? "●" : "○"} ${entry.name} [${entry.kind}] · ${
        entry.runtimeStatus || (entry.enabled ? "active" : "stopped")
      }`,
    }));
    return [
      ...entryRows,
      { id: "newFeishu", label: m.entries.actions.newFeishu },
      { id: "newWebhook", label: m.entries.actions.newWebhook },
      { id: "newTelegram", label: m.entries.actions.newTelegram },
      { id: "newSlack", label: m.entries.actions.newSlack },
      { id: "toggleEntry", label: m.entries.actions.toggleSelected },
      { id: "simulateEntry", label: m.entries.actions.simulateSelected },
      { id: "inspectEntry", label: m.entries.actions.inspectSelected },
      { id: "rotateEntry", label: m.entries.actions.rotateSelected },
      { id: "deleteEntry", label: m.entries.actions.deleteSelected },
    ];
  }
  return [
    { id: "installService", label: m.doctor.actions.install },
    { id: "restartService", label: m.doctor.actions.restart },
    { id: "refreshLogs", label: m.doctor.actions.refreshLogs },
    { id: "uninstallService", label: m.doctor.actions.uninstall },
  ];
}

function kvLine(label: string, value: string, valueTone?: (s: string) => string): string {
  const formattedVal = valueTone ? valueTone(value) : value;
  return `${style.gray(padEndDisplay(label, 14))} ${formattedVal}`;
}

function renderStatusHeader(state: TuiScreenState, width: number): string[] {
  const m = TUI_MESSAGES[state.locale];
  const modeTag =
    state.connectionMode === "daemon"
      ? style.green(`● ${m.modeDaemon}`)
      : style.yellow(`● ${m.modeEmbedded}`);
  const langTag =
    state.locale === "zh"
      ? `${style.bold(style.cyan("中文"))}/${style.dim("EN")}`
      : `${style.bold(style.cyan("EN"))}/${style.dim("中文")}`;

  const titleLeft = `${style.bold(style.cyan("T3 Reins"))} · ${style.bold(m.appTitle.replace(/^T3 Reins · /, ""))}`;
  const rightMeta = `${modeTag}  ${style.gray(state.proxyOrigin)}  [${langTag}]`;
  const gap = Math.max(2, width - displayWidth(titleLeft) - displayWidth(rightMeta));
  const topBar = `${titleLeft}${" ".repeat(gap)}${rightMeta}`;

  const t3Ok = Boolean(state.t3?.connected);
  const t3Badge = t3Ok
    ? style.green(`● ${m.pills.t3Connected}`)
    : state.t3?.effectiveOrigin
      ? style.yellow(`● ${m.pills.t3Pending}`)
      : style.red(`○ ${m.pills.t3Missing}`);

  const tunOk = state.tunnel?.status === "running" && Boolean(state.tunnel.publicUrl);
  const tunBadge = tunOk
    ? style.green(`● ${m.pills.tunnelOn}`)
    : style.gray(`○ ${m.pills.tunnelOff}`);

  const akBadge = state.accessKey?.enabled
    ? style.green(`● ${m.pills.akOn}`)
    : style.yellow(`○ ${m.pills.akOff}`);

  const svcBadge = state.service?.running
    ? style.green(`● ${m.pills.svcOn}`)
    : style.gray(`○ ${m.pills.svcOff}`);

  const pillsLine = `${t3Badge}   ${tunBadge}   ${akBadge}   ${svcBadge}`;

  const tabsLine = m.tabs
    .map((label, idx) =>
      idx === state.tab
        ? style.inverse(style.bold(` ${label} `))
        : style.dim(` ${label} `),
    )
    .join("  ");

  return [topBar, pillsLine, style.gray("─".repeat(Math.max(20, width))), tabsLine];
}

function renderTabOverviewLines(state: TuiScreenState, innerWidth: number): {
  readonly title: string;
  readonly lines: string[];
} {
  const m = TUI_MESSAGES[state.locale];
  const w = Math.max(30, innerWidth - 4);

  if (state.tab === 0) {
    const t3 = state.t3;
    const statusText = t3?.connected
      ? m.connect.connectedVal
      : t3?.effectiveOrigin
        ? m.connect.pendingVal
        : m.connect.missingVal;
    const statusColor = t3?.connected ? style.green : t3?.effectiveOrigin ? style.yellow : style.red;
    const projects =
      state.projects.length > 0
        ? state.projects.map((p) => `${p.title} (${p.workspaceRoot})`).slice(0, 3).join(", ")
        : m.connect.noProjects;
    const providers =
      state.providers.length > 0
        ? state.providers
            .slice(0, 6)
            .map((p) => `${p.displayName || p.instanceId}:${p.status}`)
            .join(", ")
        : "—";
    return {
      title: m.connect.heading,
      lines: [
        kvLine(m.connect.origin, t3?.effectiveOrigin || "—"),
        kvLine(
          m.connect.version,
          t3?.serverVersion ? `v${t3.serverVersion} (PID ${t3.pid ?? "—"})` : "—",
        ),
        kvLine(m.connect.status, statusText, statusColor),
        kvLine(m.connect.projectsLabel, truncateDisplay(projects, w)),
        kvLine(m.connect.providersLabel, truncateDisplay(providers, w)),
      ],
    };
  }

  if (state.tab === 1) {
    const tun = state.tunnel;
    const ak = state.accessKey;
    const lines = [
      kvLine(
        m.tunnel.modeLabel,
        `${tun?.mode || "off"} · ${tun?.protocol || "auto"}${tun?.activeProtocol ? ` (${tun.activeProtocol})` : ""}`,
      ),
      kvLine(
        m.tunnel.statusLabel,
        tun?.status || "stopped",
        tun?.status === "running" ? style.green : tun?.status === "error" ? style.red : style.gray,
      ),
      kvLine(
        m.tunnel.publicUrlLabel,
        tun?.publicUrl || m.tunnel.localOnly,
        tun?.publicUrl ? style.cyan : style.gray,
      ),
      kvLine(m.tunnel.suggestedLabel, tun?.suggestedHostname || "t3-host.your-domain.com"),
      kvLine(
        m.tunnel.cloudflaredLabel,
        tun?.cloudflaredAvailable ? tun.cloudflaredVersion || "ready" : m.tunnel.missingBin,
        tun?.cloudflaredAvailable ? style.green : style.yellow,
      ),
      kvLine(
        m.tunnel.akLabel,
        ak?.enabled ? m.tunnel.akOnDesc : m.tunnel.akOffDesc,
        ak?.enabled ? style.green : style.yellow,
      ),
    ];
    if (state.latestGeneratedKey) {
      lines.push(kvLine(m.tunnel.latestKeyLabel, state.latestGeneratedKey, style.bold));
    }
    if (state.latestMobileUrl) {
      lines.push(kvLine(m.tunnel.latestMobileLabel, truncateDisplay(state.latestMobileUrl, w), style.cyan));
    }
    return { title: m.tunnel.heading, lines };
  }

  if (state.tab === 2) {
    const lines: string[] = [
      kvLine(
        m.entries.countPrefix,
        `${state.entries.filter((e) => e.enabled).length} / ${state.entries.length}`,
      ),
    ];
    if (state.entries.length === 0) {
      lines.push(style.dim(m.entries.emptyHint));
    } else {
      const selected = state.entries[state.selectedEntryIndex];
      if (selected) {
        lines.push(
          kvLine(
            "Selected",
            `${selected.name} (${selected.kind}) -> ${selected.webhookUrl}`,
            style.cyan,
          ),
        );
      }
    }
    return { title: m.entries.heading, lines };
  }

  const svc = state.service;
  const logLines = state.logs
    ? [...(state.logs.stderr ? state.logs.stderr.split(/\r?\n/).slice(-3) : []), ...(state.logs.stdout ? state.logs.stdout.split(/\r?\n/).slice(-4) : [])]
        .filter((l) => l.trim().length > 0)
        .slice(-5)
    : [];
  const lines = [
    kvLine(m.doctor.gatewayLabel, state.proxyOrigin, style.green),
    kvLine(
      m.doctor.rpcLabel,
      state.t3?.connected ? state.t3.effectiveOrigin || "connected" : m.connect.missingVal,
      state.t3?.connected ? style.green : style.yellow,
    ),
    kvLine(
      m.doctor.tunnelLabel,
      state.tunnel?.publicUrl || m.tunnel.localOnly,
      state.tunnel?.status === "running" ? style.green : style.gray,
    ),
    kvLine(
      m.doctor.serviceLabel,
      svc
        ? `${svc.manager} · ${svc.running ? `running (PID ${svc.pid ?? "—"})` : svc.installed ? "installed (stopped)" : "not installed"}`
        : "—",
      svc?.running ? style.green : style.gray,
    ),
    kvLine(m.doctor.cliLabel, svc?.cliInstalled ? svc.cliPath : "not linked"),
    style.dim(`── ${m.doctor.logsHeading} ──`),
    ...(logLines.length > 0
      ? logLines.map((l) => style.dim(truncateDisplay(l, w + 10)))
      : [style.dim(m.doctor.logsEmpty)]),
  ];
  return { title: m.doctor.heading, lines };
}

export function renderTuiScreen(state: TuiScreenState, cols = 100, rows = 30): string {
  const m = TUI_MESSAGES[state.locale];
  const width = Math.max(64, Math.min(120, cols - 2));
  const out: string[] = [];

  out.push(...renderStatusHeader(state, width));

  if (state.overlay) {
    const maxBodyRows = Math.max(6, rows - 9);
    const maxScroll = Math.max(0, state.overlay.lines.length - maxBodyRows);
    const scroll = Math.max(0, Math.min(state.overlay.scroll, maxScroll));
    const visible = state.overlay.lines.slice(scroll, scroll + maxBodyRows);
    const wrappedNotice =
      state.overlay.lines.length > maxBodyRows
        ? [
            ...visible,
            style.dim(
              `[${scroll + 1}-${Math.min(state.overlay.lines.length, scroll + maxBodyRows)} / ${state.overlay.lines.length}]`,
            ),
          ]
        : visible;
    out.push(...drawBox(state.overlay.title, wrappedNotice, width - 2));
  } else {
    const overview = renderTabOverviewLines(state, width - 2);
    out.push(...drawBox(overview.title, overview.lines, width - 2));

    const items = getTabMenuItems(state);
    const activeIdx = Math.max(0, Math.min(state.cursor, Math.max(0, items.length - 1)));
    const menuLines = items.map((item, idx) => {
      const isCursor = idx === activeIdx;
      const isSelectedEntry =
        state.tab === 2 &&
        item.entryIndex !== undefined &&
        item.entryIndex === state.selectedEntryIndex;
      const prefix = isCursor ? style.bold(style.cyan("▸ ")) : "  ";
      const suffix = isSelectedEntry ? style.bold(style.green(` ${m.entries.selectedMarker}`)) : "";
      const text = isCursor ? style.bold(item.label) : item.label;
      return `${prefix}${text}${suffix}`;
    });
    out.push(...drawBox(m.actionsHeading, menuLines, width - 2));
  }

  if (state.prompt) {
    const shownVal = state.prompt.secret
      ? "•".repeat(state.prompt.value.length)
      : state.prompt.value;
    const displayVal = shownVal || style.dim(state.prompt.placeholder || "");
    out.push(
      ...drawBox(
        state.prompt.label,
        [`> ${displayVal}${style.inverse(" ")}`],
        width - 2,
      ),
    );
  }

  if (state.toast) {
    const color =
      state.toast.tone === "error"
        ? style.red
        : state.toast.tone === "success"
          ? style.green
          : style.cyan;
    out.push(color(`  • ${truncateDisplay(state.toast.text, width - 6)}`));
  }

  const legend = state.prompt
    ? m.legendPrompt
    : state.overlay
      ? m.legendOverlay
      : m.legendMain;
  out.push(style.dim(truncateDisplay(legend, width)));

  return out.join("\n");
}

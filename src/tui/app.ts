import * as NodeReadline from "node:readline";
import type { DaemonLogsResult, DaemonServiceStatus } from "../service/daemon.ts";
import type {
  AccessKeyStatus,
  EntryConnection,
  T3DiscoveryStatus,
  T3ProjectSummary,
  T3ProviderSummary,
  TunnelStatus,
} from "../types.ts";
import { detectDefaultTuiLocale, TUI_MESSAGES, type TuiLocale } from "./i18n.ts";
import { getTabMenuItems, renderTuiScreen, type TuiScreenState } from "./render.ts";

export interface EmbeddedServerHandle {
  readonly origin: string;
  readonly stop: () => Promise<void>;
}

export interface RunTuiOptions {
  readonly host: string;
  readonly port: number;
  readonly once?: boolean;
  readonly lang?: TuiLocale | null;
  readonly startEmbedded: () => Promise<EmbeddedServerHandle>;
}

interface StatusApiResponse {
  readonly proxyOrigin: string;
  readonly t3: T3DiscoveryStatus;
  readonly tunnel: TunnelStatus;
  readonly accessKey: AccessKeyStatus;
  readonly service: DaemonServiceStatus | null;
  readonly projects: T3ProjectSummary[];
  readonly providers: T3ProviderSummary[];
}

interface PromptRequest {
  readonly label: string;
  readonly initialValue?: string;
  readonly placeholder?: string;
  readonly secret?: boolean;
  readonly resolve: (value: string | null) => void;
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    signal: init?.signal ?? AbortSignal.timeout(10_000),
  });
  const text = await res.text();
  const data = text ? (JSON.parse(text) as Record<string, unknown>) : {};
  if (!res.ok) {
    throw new Error(typeof data.error === "string" ? data.error : `HTTP ${res.status}`);
  }
  return data as T;
}

async function isReachable(origin: string): Promise<boolean> {
  try {
    const res = await fetch(`${origin}/api/reins/status`, {
      signal: AbortSignal.timeout(800),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function runTui(options: RunTuiOptions): Promise<void> {
  const preferredOrigin = `http://${options.host}:${options.port}`;
  let baseOrigin = preferredOrigin;
  let embedded: EmbeddedServerHandle | null = null;
  let connectionMode: "daemon" | "embedded" = "daemon";

  if (!(await isReachable(preferredOrigin))) {
    embedded = await options.startEmbedded();
    baseOrigin = embedded.origin;
    connectionMode = "embedded";
  }

  let state: TuiScreenState = {
    locale: detectDefaultTuiLocale(options.lang),
    tab: 0,
    cursor: 0,
    selectedEntryIndex: 0,
    connectionMode,
    proxyOrigin: baseOrigin,
    t3: null,
    tunnel: null,
    accessKey: null,
    service: null,
    projects: [],
    providers: [],
    entries: [],
    logs: null,
    latestGeneratedKey: null,
    latestMobileUrl: null,
    prompt: null,
    overlay: null,
    toast: null,
  };

  let activePrompt: PromptRequest | null = null;
  let busy = false;
  let cleanedUp = false;

  const setToast = (text: string, tone: "info" | "success" | "error" = "info") => {
    state = { ...state, toast: { text, tone } };
  };

  const refreshAll = async (includeLogs = state.tab === 3): Promise<void> => {
    const [statusData, entriesData, logsData] = await Promise.all([
      fetchJson<StatusApiResponse>(`${baseOrigin}/api/reins/status`),
      fetchJson<{ entries: EntryConnection[] }>(`${baseOrigin}/api/reins/entries`),
      includeLogs
        ? fetchJson<DaemonLogsResult>(`${baseOrigin}/api/reins/service/logs?lines=30`).catch(() => null)
        : Promise.resolve(state.logs),
    ]);

    const nextEntries = entriesData.entries ?? [];
    const boundedEntryIdx =
      nextEntries.length > 0 ? Math.min(state.selectedEntryIndex, nextEntries.length - 1) : 0;
    const tempState: TuiScreenState = {
      ...state,
      proxyOrigin: statusData.proxyOrigin || baseOrigin,
      t3: statusData.t3,
      tunnel: statusData.tunnel,
      accessKey: statusData.accessKey,
      service: statusData.service,
      projects: statusData.projects ?? [],
      providers: statusData.providers ?? [],
      entries: nextEntries,
      selectedEntryIndex: boundedEntryIdx,
      logs: logsData,
    };
    const menuLen = getTabMenuItems(tempState).length;
    state = {
      ...tempState,
      cursor: menuLen > 0 ? Math.min(tempState.cursor, menuLen - 1) : 0,
    };
  };

  await refreshAll(true);

  if (options.once || !process.stdin.isTTY || !process.stdout.isTTY) {
    process.stdout.write(`${renderTuiScreen(state, process.stdout.columns || 100, process.stdout.rows || 32)}\n`);
    if (embedded) await embedded.stop();
    return;
  }

  const draw = () => {
    const cols = process.stdout.columns || 100;
    const rows = process.stdout.rows || 30;
    const frame = renderTuiScreen(state, cols, rows);
    process.stdout.write(`\x1b[2J\x1b[H${frame}`);
  };

  const askPrompt = (cfg: {
    label: string;
    initialValue?: string;
    placeholder?: string;
    secret?: boolean;
  }): Promise<string | null> =>
    new Promise((resolve) => {
      activePrompt = { ...cfg, resolve };
      state = {
        ...state,
        prompt: {
          label: cfg.label,
          value: cfg.initialValue ?? "",
          placeholder: cfg.placeholder,
          secret: cfg.secret,
        },
      };
      draw();
    });

  const openOverlay = (title: string, content: string) => {
    const lines = content.split(/\r?\n/);
    state = {
      ...state,
      overlay: { title, lines, scroll: 0 },
    };
    draw();
  };

  const getSelectedEntry = (): EntryConnection | null => {
    if (state.entries.length === 0) return null;
    return state.entries[state.selectedEntryIndex] ?? state.entries[0] ?? null;
  };

  const runSelectedAction = async (): Promise<void> => {
    const m = TUI_MESSAGES[state.locale];
    const items = getTabMenuItems(state);
    const chosen = items[state.cursor];
    if (!chosen) return;

    if (chosen.entryIndex !== undefined) {
      state = { ...state, selectedEntryIndex: chosen.entryIndex };
      draw();
      return;
    }

    busy = true;
    try {
      switch (chosen.id) {
        case "pair": {
          const val = await askPrompt({
            label: m.connect.pairPromptTitle,
            placeholder: m.connect.pairPromptPlaceholder,
          });
          if (val === null || !val.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/t3/pair`, {
            method: "POST",
            body: JSON.stringify({ pairingInput: val.trim() }),
          });
          await refreshAll();
          setToast(m.connect.pairedToast, "success");
          break;
        }
        case "setOrigin": {
          const val = await askPrompt({
            label: m.connect.originPromptTitle,
            initialValue: state.t3?.effectiveOrigin || "http://127.0.0.1:3773",
            placeholder: m.connect.originPromptPlaceholder,
          });
          if (val === null || !val.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/t3/pair`, {
            method: "POST",
            body: JSON.stringify({ pairingInput: "", origin: val.trim() }),
          });
          await refreshAll();
          setToast(m.connect.pairedToast, "success");
          break;
        }
        case "disconnect": {
          await fetchJson(`${baseOrigin}/api/reins/t3/disconnect`, { method: "POST", body: "{}" });
          await refreshAll();
          setToast(m.connect.disconnectedToast);
          break;
        }
        case "refresh": {
          await refreshAll(true);
          setToast(m.connect.refreshedToast, "success");
          break;
        }
        case "quickStart": {
          await fetchJson(`${baseOrigin}/api/reins/tunnel`, {
            method: "PUT",
            body: JSON.stringify({
              mode: "quick",
              protocol: state.tunnel?.protocol || "auto",
              autoStart: state.tunnel?.autoStart ?? false,
            }),
          });
          await fetchJson(`${baseOrigin}/api/reins/tunnel/start`, { method: "POST", body: "{}" });
          await refreshAll();
          setToast(m.tunnel.quickStartedToast, "success");
          break;
        }
        case "namedSetup": {
          const host = await askPrompt({
            label: m.tunnel.namedHostPrompt,
            initialValue:
              state.tunnel?.namedHostname ||
              state.tunnel?.suggestedHostname ||
              "t3-host.your-domain.com",
          });
          if (host === null || !host.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const token = await askPrompt({
            label: m.tunnel.namedTokenPrompt,
            secret: true,
          });
          if (token === null) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/tunnel`, {
            method: "PUT",
            body: JSON.stringify({
              mode: "named",
              namedHostname: host.trim(),
              ...(token.trim() ? { namedToken: token.trim() } : {}),
              protocol: state.tunnel?.protocol || "auto",
              autoStart: true,
            }),
          });
          await fetchJson(`${baseOrigin}/api/reins/tunnel/start`, { method: "POST", body: "{}" });
          await refreshAll();
          setToast(m.tunnel.namedStartedToast, "success");
          break;
        }
        case "toggleTunnel": {
          if (state.tunnel?.status === "running") {
            await fetchJson(`${baseOrigin}/api/reins/tunnel/stop`, { method: "POST", body: "{}" });
            await refreshAll();
            setToast(m.tunnel.stoppedToast);
          } else {
            await fetchJson(`${baseOrigin}/api/reins/tunnel/start`, { method: "POST", body: "{}" });
            await refreshAll();
            setToast(m.tunnel.startedToast, "success");
          }
          break;
        }
        case "checkCloudflared": {
          const res = await fetchJson<{ path: string; version: string | null }>(
            `${baseOrigin}/api/reins/tunnel/install-cloudflared`,
            { method: "POST", body: "{}" },
          );
          await refreshAll();
          setToast(`${m.tunnel.cfReadyToast}: ${res.version || res.path}`, "success");
          break;
        }
        case "genAk": {
          const res = await fetchJson<{ generatedKey?: string }>(
            `${baseOrigin}/api/reins/access-key/configure`,
            { method: "POST", body: JSON.stringify({ generate: true, enabled: true }) },
          );
          state = { ...state, latestGeneratedKey: res.generatedKey ?? null };
          await refreshAll();
          setToast(m.tunnel.akGeneratedToast, "success");
          break;
        }
        case "customAk": {
          const key = await askPrompt({
            label: m.tunnel.customAkPrompt,
            secret: true,
          });
          if (key === null || !key.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/access-key/configure`, {
            method: "POST",
            body: JSON.stringify({ customKey: key.trim(), enabled: true }),
          });
          await refreshAll();
          setToast(m.tunnel.akSavedToast, "success");
          break;
        }
        case "toggleAk": {
          await fetchJson(`${baseOrigin}/api/reins/access-key/configure`, {
            method: "POST",
            body: JSON.stringify({ enabled: !state.accessKey?.enabled }),
          });
          await refreshAll();
          setToast(m.tunnel.akToggledToast, "success");
          break;
        }
        case "mobilePair": {
          const label = await askPrompt({
            label: m.tunnel.mobileLabelPrompt,
            initialValue: "Mobile App",
          });
          if (label === null) {
            setToast(m.cancelledToast);
            break;
          }
          const linkRes = await fetchJson<{ pairingUrl: string }>(
            `${baseOrigin}/api/reins/t3/mobile-pairing-link`,
            { method: "POST", body: JSON.stringify({ label: label.trim() || "Mobile App" }) },
          );
          state = { ...state, latestMobileUrl: linkRes.pairingUrl };
          await refreshAll();
          setToast(m.tunnel.mobileCreatedToast, "success");
          break;
        }
        case "aiPrompt": {
          const res = await fetchJson<{ prompt: string }>(
            `${baseOrigin}/api/reins/tunnel/prompt?mode=named&lang=${state.locale}`,
          );
          openOverlay(m.tunnel.aiPromptTitle, res.prompt);
          break;
        }
        case "newFeishu": {
          const name = await askPrompt({
            label: m.entries.newNamePrompt,
            initialValue: "feishu-entry",
          });
          if (name === null || !name.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const appId = await askPrompt({ label: m.entries.feishuAppIdPrompt });
          if (appId === null || !appId.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const appSecret = await askPrompt({
            label: m.entries.feishuSecretPrompt,
            secret: true,
          });
          if (appSecret === null || !appSecret.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const created = await fetchJson<{ secret?: string | null }>(
            `${baseOrigin}/api/reins/entries`,
            {
              method: "POST",
              body: JSON.stringify({
                kind: "feishu",
                name: name.trim(),
                config: {
                  appId: appId.trim(),
                  appSecret: appSecret.trim(),
                  connectionMode: "websocket",
                },
                runsPerHour: 20,
              }),
            },
          );
          await refreshAll();
          setToast(m.entries.createdToast, "success");
          if (created.secret) {
            openOverlay(m.entries.createdSecretTitle, created.secret);
          }
          break;
        }
        case "newWebhook": {
          const name = await askPrompt({
            label: m.entries.newNamePrompt,
            initialValue: "ci-webhook",
          });
          if (name === null || !name.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const created = await fetchJson<{ entry: EntryConnection; secret?: string | null }>(
            `${baseOrigin}/api/reins/entries`,
            {
              method: "POST",
              body: JSON.stringify({
                kind: "webhook",
                name: name.trim(),
                config: { title: name.trim(), autonomy: "hitl", dedupeWindowSec: 60 },
                runsPerHour: 20,
              }),
            },
          );
          await refreshAll();
          setToast(m.entries.createdToast, "success");
          openOverlay(
            m.entries.createdSecretTitle,
            `Webhook URL: ${created.entry.webhookUrl}\nBearer Secret: ${created.secret || "(none)"}`,
          );
          break;
        }
        case "newTelegram": {
          const name = await askPrompt({
            label: m.entries.newNamePrompt,
            initialValue: "telegram-bot",
          });
          if (name === null || !name.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const botToken = await askPrompt({ label: m.entries.tgTokenPrompt, secret: true });
          if (botToken === null || !botToken.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/entries`, {
            method: "POST",
            body: JSON.stringify({
              kind: "telegram",
              name: name.trim(),
              config: { botToken: botToken.trim() },
              runsPerHour: 20,
            }),
          });
          await refreshAll();
          setToast(m.entries.createdToast, "success");
          break;
        }
        case "newSlack": {
          const name = await askPrompt({
            label: m.entries.newNamePrompt,
            initialValue: "slack-app",
          });
          if (name === null || !name.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const botToken = await askPrompt({ label: m.entries.slackTokenPrompt, secret: true });
          if (botToken === null || !botToken.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const signingSecret = await askPrompt({
            label: m.entries.slackSigningPrompt,
            secret: true,
          });
          if (signingSecret === null || !signingSecret.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/entries`, {
            method: "POST",
            body: JSON.stringify({
              kind: "slack",
              name: name.trim(),
              config: { botToken: botToken.trim(), signingSecret: signingSecret.trim() },
              runsPerHour: 20,
            }),
          });
          await refreshAll();
          setToast(m.entries.createdToast, "success");
          break;
        }
        case "toggleEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          const op = entry.enabled ? "stop" : "start";
          await fetchJson(`${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}/${op}`, {
            method: "POST",
            body: "{}",
          });
          await refreshAll();
          setToast(m.entries.toggledToast, "success");
          break;
        }
        case "simulateEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          const text = await askPrompt({
            label: m.entries.simTextPrompt,
            initialValue: "/reins help",
          });
          if (text === null) {
            setToast(m.cancelledToast);
            break;
          }
          const sim = await fetchJson<Record<string, unknown>>(
            `${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}/simulate`,
            { method: "POST", body: JSON.stringify({ text: text.trim() || "/reins help" }) },
          );
          openOverlay(m.entries.simTitle, JSON.stringify(sim, null, 2));
          break;
        }
        case "inspectEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          const ins = await fetchJson<Record<string, unknown>>(
            `${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}/inspect`,
          );
          openOverlay(m.entries.inspectTitle, JSON.stringify(ins, null, 2));
          break;
        }
        case "rotateEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          const rot = await fetchJson<{ secret?: string }>(
            `${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}/rotate-secret`,
            { method: "POST", body: "{}" },
          );
          await refreshAll();
          setToast(m.entries.rotatedToast, "success");
          if (rot.secret) {
            openOverlay(m.entries.rotatedSecretTitle, rot.secret);
          }
          break;
        }
        case "deleteEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}`, {
            method: "DELETE",
          });
          await refreshAll();
          setToast(m.entries.deletedToast);
          break;
        }
        case "installService": {
          await fetchJson(`${baseOrigin}/api/reins/service/install`, { method: "POST", body: "{}" });
          await refreshAll(true);
          setToast(m.doctor.installedToast, "success");
          break;
        }
        case "restartService": {
          await fetchJson(`${baseOrigin}/api/reins/service/restart`, { method: "POST", body: "{}" });
          setToast(m.doctor.restartedToast, "success");
          setTimeout(() => {
            void refreshAll(true).then(draw).catch(() => {});
          }, 900);
          break;
        }
        case "refreshLogs": {
          await refreshAll(true);
          setToast(m.doctor.logsRefreshedToast, "success");
          break;
        }
        case "uninstallService": {
          await fetchJson(`${baseOrigin}/api/reins/service/uninstall`, { method: "POST", body: "{}" });
          await refreshAll(true);
          setToast(m.doctor.uninstalledToast);
          break;
        }
      }
    } catch (err) {
      setToast(`${m.errorPrefix}${err instanceof Error ? err.message : String(err)}`, "error");
    } finally {
      busy = false;
      draw();
    }
  };

  await new Promise<void>((resolveExit) => {
    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      clearInterval(pollTimer);
      process.stdout.off("resize", draw);
      process.off("SIGINT", requestExit);
      process.off("SIGTERM", requestExit);
      process.stdin.off("keypress", onKeypress);
      if (process.stdin.isTTY) {
        try {
          process.stdin.setRawMode(false);
        } catch {
          // ignore
        }
        process.stdin.pause();
      }
      process.stdout.write("\x1b[?25h\x1b[?1049l");
    };

    const requestExit = () => {
      cleanup();
      resolveExit();
    };

    const pollTimer = setInterval(() => {
      if (busy || activePrompt || state.overlay) return;
      void refreshAll(state.tab === 3).then(draw).catch(() => {});
    }, 3_000);

    const onKeypress = (str: string, key: NodeReadline.Key) => {
      if (key.ctrl && key.name === "c") {
        if (activePrompt) {
          const p = activePrompt;
          activePrompt = null;
          state = { ...state, prompt: null };
          p.resolve(null);
          draw();
          return;
        }
        requestExit();
        return;
      }

      if (activePrompt) {
        if (key.name === "escape") {
          const p = activePrompt;
          activePrompt = null;
          state = { ...state, prompt: null };
          p.resolve(null);
          draw();
          return;
        }
        if (key.name === "return" || key.name === "enter") {
          const p = activePrompt;
          const submitted = state.prompt?.value ?? "";
          activePrompt = null;
          state = { ...state, prompt: null };
          p.resolve(submitted);
          draw();
          return;
        }
        if (key.name === "backspace") {
          const cur = state.prompt?.value ?? "";
          if (state.prompt && cur.length > 0) {
            state = { ...state, prompt: { ...state.prompt, value: cur.slice(0, -1) } };
            draw();
          }
          return;
        }
        if (key.ctrl && key.name === "u") {
          if (state.prompt) {
            state = { ...state, prompt: { ...state.prompt, value: "" } };
            draw();
          }
          return;
        }
        if (str && !key.ctrl && !key.meta) {
          const cleaned = str.replace(/[\r\n]/g, "");
          if (cleaned && state.prompt) {
            state = {
              ...state,
              prompt: { ...state.prompt, value: state.prompt.value + cleaned },
            };
            draw();
          }
        }
        return;
      }

      if (state.overlay) {
        const maxScroll = Math.max(
          0,
          state.overlay.lines.length - Math.max(6, (process.stdout.rows || 30) - 9),
        );
        if (key.name === "escape" || key.name === "return" || key.name === "enter" || str === "q") {
          state = { ...state, overlay: null };
          draw();
          return;
        }
        if (key.name === "up" || str === "k") {
          state = {
            ...state,
            overlay: { ...state.overlay, scroll: Math.max(0, state.overlay.scroll - 1) },
          };
          draw();
          return;
        }
        if (key.name === "down" || str === "j") {
          state = {
            ...state,
            overlay: { ...state.overlay, scroll: Math.min(maxScroll, state.overlay.scroll + 1) },
          };
          draw();
          return;
        }
        if (key.name === "pageup") {
          state = {
            ...state,
            overlay: { ...state.overlay, scroll: Math.max(0, state.overlay.scroll - 10) },
          };
          draw();
          return;
        }
        if (key.name === "pagedown") {
          state = {
            ...state,
            overlay: { ...state.overlay, scroll: Math.min(maxScroll, state.overlay.scroll + 10) },
          };
          draw();
          return;
        }
        return;
      }

      if (str === "q") {
        requestExit();
        return;
      }

      if (str === "l") {
        state = { ...state, locale: state.locale === "zh" ? "en" : "zh" };
        draw();
        return;
      }

      if (str === "r") {
        void refreshAll(true)
          .then(() => {
            setToast(TUI_MESSAGES[state.locale].connect.refreshedToast, "success");
            draw();
          })
          .catch((err) => {
            setToast(
              `${TUI_MESSAGES[state.locale].errorPrefix}${err instanceof Error ? err.message : String(err)}`,
              "error",
            );
            draw();
          });
        return;
      }

      if (str === "1" || str === "2" || str === "3" || str === "4") {
        const nextTab = (Number(str) - 1) as 0 | 1 | 2 | 3;
        state = { ...state, tab: nextTab, cursor: 0, toast: null };
        if (nextTab === 3) {
          void refreshAll(true).then(draw).catch(draw);
        } else {
          draw();
        }
        return;
      }

      if (key.name === "tab" || key.name === "right") {
        const delta = key.shift ? 3 : 1;
        const nextTab = ((state.tab + delta) % 4) as 0 | 1 | 2 | 3;
        state = { ...state, tab: nextTab, cursor: 0, toast: null };
        if (nextTab === 3) {
          void refreshAll(true).then(draw).catch(draw);
        } else {
          draw();
        }
        return;
      }

      if (key.name === "left") {
        const nextTab = ((state.tab + 3) % 4) as 0 | 1 | 2 | 3;
        state = { ...state, tab: nextTab, cursor: 0, toast: null };
        if (nextTab === 3) {
          void refreshAll(true).then(draw).catch(draw);
        } else {
          draw();
        }
        return;
      }

      const items = getTabMenuItems(state);
      if (key.name === "up" || str === "k") {
        if (items.length > 0) {
          state = {
            ...state,
            cursor: (state.cursor - 1 + items.length) % items.length,
          };
          draw();
        }
        return;
      }

      if (key.name === "down" || str === "j") {
        if (items.length > 0) {
          state = {
            ...state,
            cursor: (state.cursor + 1) % items.length,
          };
          draw();
        }
        return;
      }

      if (key.name === "return" || key.name === "enter") {
        if (!busy) {
          void runSelectedAction();
        }
      }
    };

    NodeReadline.emitKeypressEvents(process.stdin);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on("keypress", onKeypress);
    process.stdout.on("resize", draw);
    process.on("SIGINT", requestExit);
    process.on("SIGTERM", requestExit);

    process.stdout.write("\x1b[?1049h\x1b[?25l");
    draw();
  });

  if (embedded) {
    await embedded.stop();
  }
}

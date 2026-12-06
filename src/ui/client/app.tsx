import { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Badge } from "@/components/ui/badge-clean";
import { Card, CardContent } from "@/components/ui/card-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import { Toaster, toast } from "./components/ToastHost";
import { apiJson, applyThemeMode, initThemeMode } from "./api";
import { ConnectTab } from "./tabs/ConnectTab";
import { DoctorTab } from "./tabs/DoctorTab";
import { EntriesTab } from "./tabs/EntriesTab";
import { TunnelTab } from "./tabs/TunnelTab";
import type { EntryItem, EntrySchema, ReinsStatusResponse, SetupGuidesResponse } from "./types";

type MainTab = "bind" | "tunnel" | "entries" | "doctor";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => initThemeMode());
  const [tab, setTab] = useState<MainTab>("bind");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [status, setStatus] = useState<ReinsStatusResponse | null>(null);
  const [guides, setGuides] = useState<SetupGuidesResponse | null>(null);
  const [schemas, setSchemas] = useState<EntrySchema[]>([]);
  const [entries, setEntries] = useState<EntryItem[]>([]);

  useEffect(() => {
    applyThemeMode(theme);
  }, [theme]);

  const reloadAll = useCallback(async () => {
    try {
      const [st, gd, sc, en] = await Promise.all([
        apiJson<ReinsStatusResponse>("/api/reins/status"),
        apiJson<SetupGuidesResponse>("/api/reins/guides"),
        apiJson<{ schemas: EntrySchema[] }>("/api/reins/entries/schemas"),
        apiJson<{ entries: EntryItem[] }>("/api/reins/entries"),
      ]);
      setStatus(st);
      setGuides(gd);
      setSchemas(sc.schemas || []);
      setEntries(en.entries || []);
      setLoadError(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setLoadError(msg);
      toast.error("同步状态失败", { description: msg });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reloadAll();
  }, [reloadAll]);

  const t3Ok = Boolean(status?.t3.connected);
  const tunOk = status?.tunnel.status === "running" && Boolean(status?.tunnel.publicUrl);
  const akOk = Boolean(status?.accessKey.enabled);
  const svcOk = Boolean(status?.service?.running);

  return (
    <div className="reins-shell">
      <header className="reins-topbar">
        <div className="reins-topbar-inner">
          <div className="reins-brand">
            <span className="reins-brand-mark">T3</span>
            <span className="reins-brand-title">T3 Reins</span>
            <Badge tone="purple">Sidecar</Badge>
          </div>

          <div className="reins-status-bar">
            <Badge tone={t3Ok ? "success" : status?.t3.effectiveOrigin ? "warning" : "danger"} live={t3Ok} dot={!t3Ok}>
              {t3Ok ? "T3 Code: 已连接" : status?.t3.effectiveOrigin ? "T3 Code: 待配对" : "T3 Code: 未发现"}
            </Badge>
            <Badge tone={tunOk ? "info" : "neutral"} dot>
              {tunOk ? "隧道: 在线" : `隧道: ${status?.tunnel.mode || "关闭"}`}
            </Badge>
            <Badge tone={akOk ? "success" : "warning"} dot>
              {akOk ? "密钥锁: 已启用" : "密钥锁: 未启用"}
            </Badge>
            <Badge tone={svcOk ? "success" : "neutral"} dot>
              {svcOk ? "常驻: 运行中" : "常驻: 未运行"}
            </Badge>
            <SegmentedControl
              aria-label="外观模式"
              size="sm"
              value={theme}
              onChange={(v) => setTheme(v as "light" | "dark")}
              options={[
                { value: "light", label: "浅色" },
                { value: "dark", label: "深色" },
              ]}
            />
            <a className="reins-link-btn" href="/" target="_blank" rel="noopener">
              打开 T3 Code ↗
            </a>
          </div>
        </div>
      </header>

      <main className="reins-main">
        <div className="reins-nav-row">
          <SegmentedControl
            aria-label="主功能区"
            kind="tabs"
            variant="underline"
            value={tab}
            onChange={(v) => setTab(v as MainTab)}
            options={[
              { value: "bind", label: "1. 连接 T3 Code" },
              { value: "tunnel", label: "2. 远程隧道 & 密钥" },
              { value: "entries", label: "3. 飞书 & Webhook", count: entries.length || undefined },
              { value: "doctor", label: "4. 守护进程 & 诊断" },
            ]}
          />
        </div>

        {loadError && !status && (
          <Card>
            <CardContent>
              <div className="reins-muted">加载状态遇到问题：{loadError}</div>
            </CardContent>
          </Card>
        )}

        {tab === "bind" && <ConnectTab status={status} loading={loading} onReload={reloadAll} />}
        {tab === "tunnel" && <TunnelTab status={status} guides={guides} onReload={reloadAll} />}
        {tab === "entries" && (
          <EntriesTab
            schemas={schemas}
            projects={status?.projects || []}
            providers={status?.providers || []}
            entries={entries}
            guides={guides}
            onReload={reloadAll}
          />
        )}
        {tab === "doctor" && <DoctorTab status={status} entries={entries} onReload={reloadAll} />}
      </main>

      <Toaster position="bottom-right" />
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<App />);
}

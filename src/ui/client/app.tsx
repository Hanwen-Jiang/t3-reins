import { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Badge } from "@/components/ui/badge-clean";
import { Card, CardContent } from "@/components/ui/card-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import { apiJson, applyThemeMode, initThemeMode } from "./api";
import { Toaster, toast } from "./components/ToastHost";
import { UI_TEXT, applyLocale, initLocale, type Locale } from "./i18n";
import { ConnectTab } from "./tabs/ConnectTab";
import { DoctorTab } from "./tabs/DoctorTab";
import { EntriesTab } from "./tabs/EntriesTab";
import { TunnelTab } from "./tabs/TunnelTab";
import type { EntryItem, EntrySchema, ReinsStatusResponse, SetupGuidesResponse } from "./types";

type MainTab = "bind" | "tunnel" | "entries" | "doctor";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => initThemeMode());
  const [locale, setLocale] = useState<Locale>(() => initLocale());
  const [tab, setTab] = useState<MainTab>("bind");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [status, setStatus] = useState<ReinsStatusResponse | null>(null);
  const [guides, setGuides] = useState<SetupGuidesResponse | null>(null);
  const [schemas, setSchemas] = useState<EntrySchema[]>([]);
  const [entries, setEntries] = useState<EntryItem[]>([]);

  const t = UI_TEXT[locale];

  useEffect(() => {
    applyThemeMode(theme);
  }, [theme]);

  useEffect(() => {
    applyLocale(locale);
  }, [locale]);

  const reloadAll = useCallback(async () => {
    try {
      const [st, gd, sc, en] = await Promise.all([
        apiJson<ReinsStatusResponse>("/api/reins/status"),
        apiJson<SetupGuidesResponse>(`/api/reins/guides?lang=${locale}`),
        apiJson<{ schemas: EntrySchema[] }>(`/api/reins/entries/schemas?lang=${locale}`),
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
      toast.error(t.syncError, { description: msg });
    } finally {
      setLoading(false);
    }
  }, [locale, t.syncError]);

  useEffect(() => {
    void reloadAll();
  }, [reloadAll]);

  useEffect(() => {
    if (typeof window === "undefined" || !("__TAURI_INTERNALS__" in window)) return;
    const onDocClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.target !== "_blank") return;
      const href = anchor.href;
      if (!/^https?:\/\//i.test(href)) return;
      event.preventDefault();
      void fetch("/api/reins/open-external", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: href }),
      });
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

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
            <Badge tone="purple">{t.brandRole}</Badge>
          </div>

          <div className="reins-status-bar">
            <Badge tone={t3Ok ? "success" : status?.t3.effectiveOrigin ? "warning" : "danger"} live={t3Ok} dot={!t3Ok}>
              {t3Ok ? t.pills.t3Connected : status?.t3.effectiveOrigin ? t.pills.t3Pending : t.pills.t3Missing}
            </Badge>
            <Badge tone={tunOk ? "info" : "neutral"} dot>
              {tunOk ? t.pills.tunnelOnline : `${t.pills.tunnelPrefix}${status?.tunnel.mode || t.pills.tunnelOff}`}
            </Badge>
            <Badge tone={akOk ? "success" : "warning"} dot>
              {akOk ? t.pills.akOn : t.pills.akOff}
            </Badge>
            <Badge tone={svcOk ? "success" : "neutral"} dot>
              {svcOk ? t.pills.svcRunning : t.pills.svcStopped}
            </Badge>
            <SegmentedControl
              aria-label="Language"
              size="sm"
              value={locale}
              onChange={(v) => setLocale(v as Locale)}
              options={[
                { value: "en", label: "EN" },
                { value: "zh", label: "中文" },
              ]}
            />
            <SegmentedControl
              aria-label="Theme"
              size="sm"
              value={theme}
              onChange={(v) => setTheme(v as "light" | "dark")}
              options={[
                { value: "light", label: t.light },
                { value: "dark", label: t.dark },
              ]}
            />
            <a className="reins-link-btn" href="/" target="_blank" rel="noopener">
              {t.openT3}
            </a>
          </div>
        </div>
      </header>

      <main className="reins-main">
        <div className="reins-nav-row">
          <SegmentedControl
            aria-label="Main sections"
            kind="tabs"
            variant="underline"
            value={tab}
            onChange={(v) => setTab(v as MainTab)}
            options={[
              { value: "bind", label: t.tabs.bind },
              { value: "tunnel", label: t.tabs.tunnel },
              { value: "entries", label: t.tabs.entries, count: entries.length || undefined },
              { value: "doctor", label: t.tabs.doctor },
            ]}
          />
        </div>

        {loadError && !status && (
          <Card>
            <CardContent>
              <div className="reins-muted">
                {t.loadProblem}
                {loadError}
              </div>
            </CardContent>
          </Card>
        )}

        {tab === "bind" && <ConnectTab locale={locale} status={status} loading={loading} onReload={reloadAll} />}
        {tab === "tunnel" && <TunnelTab locale={locale} status={status} guides={guides} onReload={reloadAll} />}
        {tab === "entries" && (
          <EntriesTab
            locale={locale}
            schemas={schemas}
            projects={status?.projects || []}
            providers={status?.providers || []}
            entries={entries}
            guides={guides}
            onReload={reloadAll}
          />
        )}
        {tab === "doctor" && <DoctorTab locale={locale} status={status} entries={entries} onReload={reloadAll} />}
      </main>

      <Toaster position="bottom-right" />
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<App />);
}

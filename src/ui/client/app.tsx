import { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "@/components/ui/button-clean";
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
type GuideTab = "bind" | "tunnel" | "entries";

function NavIcon({ tab }: { readonly tab: MainTab }) {
  switch (tab) {
    case "bind":
      return (
        <svg className="reins-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
          <rect x="9" y="9" width="6" height="6" rx="1" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
        </svg>
      );
    case "tunnel":
      return (
        <svg className="reins-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19" />
          <path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z" />
        </svg>
      );
    case "entries":
      return (
        <svg className="reins-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" />
          <path d="M3 12l9 4.5 9-4.5" />
          <path d="M3 16.5 12 21l9-4.5" />
        </svg>
      );
    case "doctor":
      return (
        <svg className="reins-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
        </svg>
      );
  }
}

function GuideButtonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function RefreshButtonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </svg>
  );
}

function isMacPlatform(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Mac/i.test(navigator.platform || navigator.userAgent);
}

function isTauriMacEnvironment(): boolean {
  if (typeof window === "undefined" || !("__TAURI_INTERNALS__" in window)) return false;
  return isMacPlatform();
}

function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => initThemeMode());
  const [locale, setLocale] = useState<Locale>(() => initLocale());
  const [tab, setTab] = useState<MainTab>("bind");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [status, setStatus] = useState<ReinsStatusResponse | null>(null);
  const [guides, setGuides] = useState<SetupGuidesResponse | null>(null);
  const [schemas, setSchemas] = useState<EntrySchema[]>([]);
  const [entries, setEntries] = useState<EntryItem[]>([]);

  const [guideOpenByTab, setGuideOpenByTab] = useState<Record<GuideTab, boolean>>({
    bind: false,
    tunnel: false,
    entries: false,
  });
  const [createChannelOpen, setCreateChannelOpen] = useState(false);

  const isMac = isMacPlatform();
  const isTauriMac = isTauriMacEnvironment();
  const modSymbol = isMac ? "⌘" : "⌃";
  const t = UI_TEXT[locale];

  useEffect(() => {
    applyThemeMode(theme);
  }, [theme]);

  useEffect(() => {
    applyLocale(locale);
  }, [locale]);

  const reloadAll = useCallback(
    async (notifySuccess = false) => {
      setRefreshing(true);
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
        if (notifySuccess) {
          toast.success(t.toolbar.refreshedToast);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setLoadError(msg);
        toast.error(t.syncError, { description: msg });
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [locale, t.syncError, t.toolbar.refreshedToast],
  );

  useEffect(() => {
    void reloadAll(false);
  }, [reloadAll]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
      if (event.key === "1") {
        event.preventDefault();
        setTab("bind");
      } else if (event.key === "2") {
        event.preventDefault();
        setTab("tunnel");
      } else if (event.key === "3") {
        event.preventDefault();
        setTab("entries");
      } else if (event.key === "4") {
        event.preventDefault();
        setTab("doctor");
      } else if (event.key.toLowerCase() === "r") {
        event.preventDefault();
        void reloadAll(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
  const t3Led = t3Ok ? "ok" : status?.t3.effectiveOrigin ? "warn" : "err";
  const tunOk = status?.tunnel.status === "running" && Boolean(status?.tunnel.publicUrl);
  const tunLed = tunOk ? "ok" : status?.tunnel.status === "error" ? "err" : "off";
  const svcOk = Boolean(status?.service?.running);

  const navItems: Array<{
    id: MainTab;
    shortcut: string;
    label: string;
    led?: "ok" | "warn" | "err" | "off";
    count?: number;
  }> = [
    { id: "bind", shortcut: `${modSymbol}1`, label: t.nav.bind, led: t3Led },
    { id: "tunnel", shortcut: `${modSymbol}2`, label: t.nav.tunnel, led: tunLed },
    { id: "entries", shortcut: `${modSymbol}3`, label: t.nav.entries, count: entries.length || undefined },
    { id: "doctor", shortcut: `${modSymbol}4`, label: t.nav.doctor, led: svcOk ? "ok" : "warn" },
  ];

  const activeNav = navItems.find((item) => item.id === tab) ?? navItems[0]!;
  const isGuideTab = tab !== "doctor";

  return (
    <div className="reins-shell" data-tauri-mac={isTauriMac ? "true" : undefined}>
      <aside className="reins-sidebar">
        <div className="reins-sidebar-brand" data-tauri-drag-region>
          <div className="reins-brand-left" data-tauri-drag-region>
            <span className="reins-brand-mark" data-tauri-drag-region>
              T3
            </span>
            <span className="reins-brand-title" data-tauri-drag-region>
              T3 Reins
            </span>
          </div>
          <span className="reins-version-pill">v0.3.1</span>
        </div>

        <nav className="reins-nav-list" aria-label={t.nav.sectionLabel}>
          {navItems.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="reins-nav-item"
                data-active={active ? "true" : "false"}
                aria-current={active ? "page" : undefined}
                onClick={() => setTab(item.id)}
              >
                <NavIcon tab={item.id} />
                <span className="reins-nav-label">{item.label}</span>
                <kbd className="reins-kbd">{item.shortcut}</kbd>
                {item.count !== undefined && <span className="reins-nav-count">{item.count}</span>}
                {item.led && <span className="reins-led" data-state={item.led} />}
              </button>
            );
          })}
        </nav>

        <div className="reins-sidebar-spacer" data-tauri-drag-region />

        <div className="reins-sidebar-footer">
          <a className="reins-sidebar-t3btn" href="/" target="_blank" rel="noopener">
            <span className="reins-led" data-state={t3Led} />
            <span>{t.openT3}</span>
          </a>
          <div className="reins-sidebar-switches">
            <SegmentedControl
              aria-label="Language"
              variant="tray"
              fullWidth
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
              variant="tray"
              fullWidth
              size="sm"
              value={theme}
              onChange={(v) => setTheme(v as "light" | "dark")}
              options={[
                { value: "light", label: t.light },
                { value: "dark", label: t.dark },
              ]}
            />
          </div>
        </div>
      </aside>

      <main className="reins-workspace">
        <header className="reins-pane-header" data-tauri-drag-region>
          <h1 className="reins-pane-title" data-tauri-drag-region>
            {activeNav.label}
          </h1>

          <div className="reins-pane-actions">
            {tab === "entries" && (
              <Button
                variant="primary"
                size="sm"
                icon={<PlusIcon />}
                onClick={() => setCreateChannelOpen(true)}
              >
                {t.toolbar.addChannel}
              </Button>
            )}
            {isGuideTab && (
              <Button
                variant="secondary"
                size="sm"
                icon={<GuideButtonIcon />}
                onClick={() =>
                  setGuideOpenByTab((prev) => ({ ...prev, [tab]: !prev[tab as GuideTab] }))
                }
              >
                {t.toolbar.guideBtn}
              </Button>
            )}
            <Button
              variant="secondary"
              size="sm"
              icon={<RefreshButtonIcon />}
              title={`${t.toolbar.refresh} (${modSymbol}R)`}
              loading={refreshing}
              onClick={() => void reloadAll(true)}
            >
              {t.toolbar.refresh}
            </Button>
          </div>
        </header>

        <div className="reins-canvas-scroll">
          <div className="reins-canvas-inner">
            {loadError && !status && (
              <div className="reins-group">
                <div className="reins-setting-row">
                  <span className="reins-muted">
                    {t.loadProblem}
                    {loadError}
                  </span>
                </div>
              </div>
            )}

            {tab === "bind" && (
              <ConnectTab
                locale={locale}
                status={status}
                loading={loading}
                entries={entries}
                guideOpen={guideOpenByTab.bind}
                onGuideOpenChange={(open) => setGuideOpenByTab((prev) => ({ ...prev, bind: open }))}
                onNavigate={setTab}
                onReload={() => reloadAll(false)}
              />
            )}
            {tab === "tunnel" && (
              <TunnelTab
                locale={locale}
                status={status}
                guides={guides}
                guideOpen={guideOpenByTab.tunnel}
                onGuideOpenChange={(open) =>
                  setGuideOpenByTab((prev) => ({ ...prev, tunnel: open }))
                }
                onReload={() => reloadAll(false)}
              />
            )}
            {tab === "entries" && (
              <EntriesTab
                locale={locale}
                schemas={schemas}
                projects={status?.projects || []}
                providers={status?.providers || []}
                entries={entries}
                guides={guides}
                guideOpen={guideOpenByTab.entries}
                onGuideOpenChange={(open) =>
                  setGuideOpenByTab((prev) => ({ ...prev, entries: open }))
                }
                createOpen={createChannelOpen}
                onCreateOpenChange={setCreateChannelOpen}
                onReload={() => reloadAll(false)}
              />
            )}
            {tab === "doctor" && (
              <DoctorTab
                locale={locale}
                status={status}
                onReload={() => reloadAll(false)}
              />
            )}
          </div>
        </div>
      </main>

      <Toaster position="bottom-right" />
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<App />);
}

import { useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { AlertDialog, Dialog } from "@/components/ui/dialog-clean";
import { EmptyState } from "@/components/ui/empty-state-clean";
import { Switch } from "@/components/ui/switch-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { ThinkingLoader } from "@/components/ui/thinking-loader-clean";
import { apiJson } from "../api";
import { toast } from "../components/ToastHost";
import { VisualStepGuide } from "../components/VisualStepGuide";
import { UI_TEXT, guideImagePath, type Locale } from "../i18n";
import type { EntryItem, ReinsStatusResponse } from "../types";

export interface ConnectTabProps {
  readonly locale: Locale;
  readonly status: ReinsStatusResponse | null;
  readonly loading: boolean;
  readonly entries: EntryItem[];
  readonly guideOpen: boolean;
  readonly onGuideOpenChange: (open: boolean) => void;
  readonly onNavigate: (tab: "tunnel" | "entries" | "doctor") => void;
  readonly onReload: () => Promise<void>;
}

function FolderRowIcon() {
  return (
    <svg className="reins-native-row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" />
    </svg>
  );
}

function HarnessRowIcon() {
  return (
    <svg className="reins-native-row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

function formatHostOnly(url: string | null | undefined, fallback: string): string {
  if (!url) return fallback;
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export function ConnectTab({
  locale,
  status,
  loading,
  entries,
  guideOpen,
  onGuideOpenChange,
  onNavigate,
  onReload,
}: ConnectTabProps) {
  const [pairingInput, setPairingInput] = useState("");
  const [customOriginEnabled, setCustomOriginEnabled] = useState(false);
  const [customOrigin, setCustomOrigin] = useState("");
  const [pairingBusy, setPairingBusy] = useState(false);
  const [pairModalOpen, setPairModalOpen] = useState(false);
  const [disconnectOpen, setDisconnectOpen] = useState(false);
  const [showInactiveHarnesses, setShowInactiveHarnesses] = useState(false);

  const tc = UI_TEXT[locale].connect;
  const t3 = status?.t3;
  const tun = status?.tunnel;
  const ak = status?.accessKey;
  const projects = status?.projects ?? [];
  const allProviders = [...(status?.providers ?? [])].sort(
    (a, b) => Number(b.status === "ready") - Number(a.status === "ready"),
  );
  const readyProviders = allProviders.filter((p) => p.status === "ready");
  const inactiveCount = allProviders.length - readyProviders.length;
  const visibleProviders = showInactiveHarnesses || readyProviders.length === 0 ? allProviders : readyProviders;

  const t3Led = t3?.connected ? "ok" : t3?.effectiveOrigin ? "warn" : "err";
  const tunOk = tun?.status === "running" && Boolean(tun?.publicUrl);
  const activeEntries = entries.filter((e) => e.enabled).length;

  async function handlePair() {
    const val = pairingInput.trim();
    if (!val) {
      toast.error(tc.pairEmptyToast);
      return;
    }
    setPairingBusy(true);
    try {
      await apiJson("/api/reins/t3/pair", {
        method: "POST",
        body: JSON.stringify({
          pairingInput: val,
          origin: customOriginEnabled && customOrigin.trim() ? customOrigin.trim() : null,
        }),
      });
      setPairingInput("");
      setPairModalOpen(false);
      toast.success(tc.pairOkToast);
      await onReload();
    } catch (err) {
      toast.error(tc.pairFailToast, {
        description: err instanceof Error ? err.message : String(err),
      });
    } finally {
      setPairingBusy(false);
    }
  }

  async function handleDisconnect() {
    await apiJson("/api/reins/t3/disconnect", { method: "POST", body: "{}" });
    toast(tc.clearedToast);
    await onReload();
  }

  const pairFormBody = (
    <div className="reins-stack">
      <TextField
        label={tc.pairLabel}
        value={pairingInput}
        onChange={(e) => setPairingInput(e.target.value)}
        placeholder="http://127.0.0.1:3773/#token=..."
        clearable
        autoFocus={pairModalOpen}
      />
      <Switch
        placement="end"
        label={tc.manualOriginLabel}
        checked={customOriginEnabled}
        onChange={(e) => setCustomOriginEnabled(e.target.checked)}
      />
      {customOriginEnabled && (
        <TextField
          label={tc.originLabel}
          value={customOrigin}
          onChange={(e) => setCustomOrigin(e.target.value)}
          placeholder="http://127.0.0.1:3773"
        />
      )}
      <div className="reins-row" style={{ justifyContent: "flex-end" }}>
        {!t3?.connected && (
          <Button variant="secondary" size="sm" onClick={() => onGuideOpenChange(true)}>
            {tc.guideBtn}
          </Button>
        )}
        <Button size="sm" loading={pairingBusy} onClick={() => void handlePair()}>
          {tc.pairSubmit}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="reins-stack">
      <div className="reins-group">
        <div className="reins-setting-row" style={{ minHeight: 54 }}>
          <div className="reins-setting-meta">
            <div className="reins-setting-title">
              <span className="reins-led" data-state={t3Led} />
              <span>{tc.statusTitle}</span>
              {loading ? (
                <ThinkingLoader size="sm" phases={[...tc.probingPhases]} done={Boolean(t3)} />
              ) : t3?.connected ? (
                <Badge size="sm" tone="success">
                  {tc.connected}
                </Badge>
              ) : t3?.effectiveOrigin ? (
                <Badge size="sm" tone="warning">
                  {tc.pendingPair}
                </Badge>
              ) : (
                <Badge size="sm" tone="danger">
                  {tc.notFound}
                </Badge>
              )}
            </div>
            <div className="reins-setting-sub reins-mono">
              {t3?.effectiveOrigin || tc.noInstance}
              {t3?.serverVersion ? ` · v${t3.serverVersion}` : ""}
              {t3?.pid ? ` · PID ${t3.pid}` : ""}
              {t3?.lastError ? ` · ${t3.lastError}` : ""}
            </div>
          </div>

          <div className="reins-setting-ctrl">
            {t3?.connected && (
              <Button variant="secondary" size="sm" onClick={() => setPairModalOpen(true)}>
                {tc.rePairBtn}
              </Button>
            )}
            {t3?.paired && (
              <AlertDialog
                open={disconnectOpen}
                onOpenChange={setDisconnectOpen}
                trigger={
                  <Button variant="destructive" size="sm">
                    {tc.disconnectBtn}
                  </Button>
                }
                title={tc.clearTitle}
                description={tc.clearDesc}
                confirmLabel={tc.confirmClear}
                cancelLabel={tc.cancel}
                onConfirm={handleDisconnect}
              />
            )}
          </div>
        </div>

        {!t3?.connected && (
          <div style={{ padding: "12px 14px", borderTop: "1px solid var(--reins-border-soft)" }}>
            {pairFormBody}
          </div>
        )}
      </div>

      <div className="reins-stat-strip">
        <button type="button" className="reins-stat-tile" onClick={() => onNavigate("tunnel")}>
          <span className="reins-stat-tile-left">
            <span className="reins-stat-tile-k">
              <span className="reins-led" data-state={tunOk ? "ok" : "off"} />
              {tc.tileTunnel}
            </span>
            <span className="reins-stat-tile-v">
              {tunOk ? formatHostOnly(tun?.publicUrl, "Live") : tc.tileTunnelLocal}
            </span>
          </span>
          <span className="reins-stat-chevron" aria-hidden="true">
            ›
          </span>
        </button>

        <button type="button" className="reins-stat-tile" onClick={() => onNavigate("tunnel")}>
          <span className="reins-stat-tile-left">
            <span className="reins-stat-tile-k">
              <span className="reins-led" data-state={ak?.enabled ? "ok" : "warn"} />
              {tc.tileGate}
            </span>
            <span className="reins-stat-tile-v">
              {ak?.enabled ? tc.tileGateOn : tc.tileGateOff}
            </span>
          </span>
          <span className="reins-stat-chevron" aria-hidden="true">
            ›
          </span>
        </button>

        <button type="button" className="reins-stat-tile" onClick={() => onNavigate("entries")}>
          <span className="reins-stat-tile-left">
            <span className="reins-stat-tile-k">
              <span className="reins-led" data-state={activeEntries > 0 ? "ok" : "off"} />
              {tc.tileChannels}
            </span>
            <span className="reins-stat-tile-v">
              {activeEntries} / {entries.length}
              {tc.activeCountSuffix}
            </span>
          </span>
          <span className="reins-stat-chevron" aria-hidden="true">
            ›
          </span>
        </button>
      </div>

      {projects.length === 0 && allProviders.length === 0 ? (
        <div className="reins-group" style={{ padding: "18px 14px" }}>
          <EmptyState bare title={tc.emptyTitle} text={tc.emptyText} />
        </div>
      ) : (
        <div className="reins-grid-2">
          <div className="reins-stack" style={{ gap: 7 }}>
            <div className="reins-section-label">
              <span>
                {tc.workspacesHeading} ({projects.length})
              </span>
            </div>
            <div className="reins-group">
              <div className="reins-native-list">
                {projects.map((p) => (
                  <div key={p.projectId} className="reins-native-row">
                    <div className="reins-native-row-main">
                      <span className="reins-led" data-state="ok" />
                      <FolderRowIcon />
                      <span className="reins-native-row-title">{p.title}</span>
                    </div>
                    <span className="reins-native-row-path" title={p.workspaceRoot}>
                      {p.workspaceRoot}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="reins-stack" style={{ gap: 7 }}>
            <div className="reins-section-label">
              <span>
                {tc.harnessesHeading} ({readyProviders.length}
                {tc.readySuffix})
              </span>
              {inactiveCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowInactiveHarnesses((prev) => !prev)}
                >
                  {showInactiveHarnesses
                    ? tc.hideInactive
                    : `${tc.showInactive} (${inactiveCount})`}
                </Button>
              )}
            </div>
            <div className="reins-group">
              <div className="reins-native-list">
                {visibleProviders.map((p) => {
                  const ready = p.status === "ready";
                  return (
                    <div key={p.instanceId} className="reins-native-row">
                      <div className="reins-native-row-main">
                        <span className="reins-led" data-state={ready ? "ok" : "off"} />
                        <HarnessRowIcon />
                        <span className="reins-native-row-title">
                          {p.displayName || p.instanceId}
                        </span>
                      </div>
                      <Badge tone={ready ? "success" : "neutral"} size="sm">
                        {p.status}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      <Dialog
        open={pairModalOpen}
        onOpenChange={setPairModalOpen}
        width="min(92vw, 480px)"
        title={tc.pairTitle}
        description={tc.pairDesc}
      >
        {pairFormBody}
      </Dialog>

      <VisualStepGuide
        locale={locale}
        asModal
        open={guideOpen}
        onOpenChange={onGuideOpenChange}
        title={tc.guideTitle}
        description={tc.guideDesc}
        steps={[
          {
            id: "step1",
            label: tc.guideStep1,
            cue: tc.guideStep1Cue,
            imageSrc: guideImagePath("t3-step1-settings", locale),
            imageAlt: tc.guideStep1Alt,
            action: (
              <a className="reins-link-btn" href="/" target="_blank" rel="noopener">
                {tc.guideStep1Action}
              </a>
            ),
          },
          {
            id: "step2",
            label: tc.guideStep2,
            cue: tc.guideStep2Cue,
            imageSrc: guideImagePath("t3-step2-paste", locale),
            imageAlt: tc.guideStep2Alt,
          },
        ]}
      />
    </div>
  );
}

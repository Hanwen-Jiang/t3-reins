import { useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card-clean";
import { AlertDialog } from "@/components/ui/dialog-clean";
import { EmptyState } from "@/components/ui/empty-state-clean";
import { Switch } from "@/components/ui/switch-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { ThinkingLoader } from "@/components/ui/thinking-loader-clean";
import { apiJson } from "../api";
import { toast } from "../components/ToastHost";
import { VisualStepGuide } from "../components/VisualStepGuide";
import { UI_TEXT, guideImagePath, type Locale } from "../i18n";
import type { ReinsStatusResponse } from "../types";

export interface ConnectTabProps {
  readonly locale: Locale;
  readonly status: ReinsStatusResponse | null;
  readonly loading: boolean;
  readonly guideOpen: boolean;
  readonly onGuideOpenChange: (open: boolean) => void;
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

export function ConnectTab({
  locale,
  status,
  loading,
  guideOpen,
  onGuideOpenChange,
  onReload,
}: ConnectTabProps) {
  const [pairingInput, setPairingInput] = useState("");
  const [customOriginEnabled, setCustomOriginEnabled] = useState(false);
  const [customOrigin, setCustomOrigin] = useState("");
  const [pairingBusy, setPairingBusy] = useState(false);
  const [disconnectOpen, setDisconnectOpen] = useState(false);

  const tc = UI_TEXT[locale].connect;
  const t3 = status?.t3;
  const projects = status?.projects ?? [];
  const providers = [...(status?.providers ?? [])].sort(
    (a, b) => Number(b.status === "ready") - Number(a.status === "ready"),
  );
  const readyProvidersCount = providers.filter((p) => p.status === "ready").length;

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

  return (
    <div className="reins-stack">
      <div className="reins-grid-2">
        <Card>
          <CardHeader
            title={tc.statusTitle}
            titleAs="h2"
            description={tc.statusDesc}
            action={
              loading ? (
                <ThinkingLoader size="sm" phases={[...tc.probingPhases]} done={Boolean(t3)} />
              ) : t3?.connected ? (
                <Badge tone="success" dot>
                  {tc.connected}
                </Badge>
              ) : t3?.effectiveOrigin ? (
                <Badge tone="warning" dot>
                  {tc.pendingPair}
                </Badge>
              ) : (
                <Badge tone="danger" dot>
                  {tc.notFound}
                </Badge>
              )
            }
          />
          <CardContent>
            <div className="reins-stack">
              <TextField
                label={tc.endpointLabel}
                readOnly
                copyable
                value={t3?.effectiveOrigin || tc.noInstance}
              />
              <div className="reins-kv-grid">
                <div className="reins-kv-box">
                  <span className="reins-kv-label">{tc.versionPid}</span>
                  <span className="reins-kv-val reins-mono">
                    {t3?.serverVersion ? `v${t3.serverVersion}` : "—"} · PID {t3?.pid ?? "—"}
                  </span>
                </div>
                <div className="reins-kv-box">
                  <span className="reins-kv-label">{tc.authState}</span>
                  <span className="reins-kv-val">
                    {t3?.paired ? tc.paired : t3?.authPolicy || tc.unpaired}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <span>{t3?.lastError ? `${tc.hintPrefix}${t3.lastError}` : tc.wsSynced}</span>
            <div className="reins-row" style={{ marginInlineStart: "auto" }}>
              <Button variant="secondary" size="sm" onClick={() => void onReload()}>
                {tc.refresh}
              </Button>
              <AlertDialog
                open={disconnectOpen}
                onOpenChange={setDisconnectOpen}
                trigger={
                  <Button variant="destructive" size="sm">
                    {tc.clearCreds}
                  </Button>
                }
                title={tc.clearTitle}
                description={tc.clearDesc}
                confirmLabel={tc.confirmClear}
                cancelLabel={tc.cancel}
                onConfirm={handleDisconnect}
              />
            </div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader title={tc.pairTitle} titleAs="h2" description={tc.pairDesc} />
          <CardContent>
            <div className="reins-stack">
              <TextField
                label={tc.pairLabel}
                value={pairingInput}
                onChange={(e) => setPairingInput(e.target.value)}
                placeholder="http://127.0.0.1:3773/#token=..."
                clearable
              />
              <Switch
                placement="end"
                label={tc.manualOriginLabel}
                description={tc.manualOriginDesc}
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
            </div>
          </CardContent>
          <CardFooter>
            <span>{tc.credsNote}</span>
            <Button
              loading={pairingBusy}
              style={{ marginInlineStart: "auto" }}
              onClick={() => void handlePair()}
            >
              {tc.pairSubmit}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <VisualStepGuide
        locale={locale}
        title={tc.guideTitle}
        description={tc.guideDesc}
        open={guideOpen}
        onOpenChange={onGuideOpenChange}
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

      <Card>
        <CardHeader title={tc.syncedTitle} titleAs="h2" description={tc.syncedDesc} />
        <CardContent>
          {projects.length === 0 && providers.length === 0 ? (
            <EmptyState bare title={tc.emptyTitle} text={tc.emptyText} />
          ) : (
            <div className="reins-grid-2">
              <div className="reins-stack" style={{ gap: 7 }}>
                <div className="reins-kv-label">
                  {tc.workspacesHeading} ({projects.length})
                </div>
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

              <div className="reins-stack" style={{ gap: 7 }}>
                <div className="reins-kv-label">
                  {tc.harnessesHeading} ({readyProvidersCount} / {providers.length})
                </div>
                <div className="reins-native-list">
                  {providers.map((p) => {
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
          )}
        </CardContent>
      </Card>
    </div>
  );
}

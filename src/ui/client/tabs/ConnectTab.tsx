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
  readonly onReload: () => Promise<void>;
}

export function ConnectTab({ locale, status, loading, onReload }: ConnectTabProps) {
  const [pairingInput, setPairingInput] = useState("");
  const [customOriginEnabled, setCustomOriginEnabled] = useState(false);
  const [customOrigin, setCustomOrigin] = useState("");
  const [pairingBusy, setPairingBusy] = useState(false);
  const [disconnectOpen, setDisconnectOpen] = useState(false);

  const tc = UI_TEXT[locale].connect;
  const t3 = status?.t3;
  const projects = status?.projects ?? [];
  const providers = status?.providers ?? [];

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
                <Badge tone="success" live>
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
                  <span className="reins-kv-val">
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
            <div className="reins-stack">
              <div>
                <div className="reins-kv-label" style={{ marginBottom: 8 }}>
                  Projects ({projects.length})
                </div>
                <div className="reins-chip-row">
                  {projects.map((p) => (
                    <Badge key={p.projectId} size="md" dot>
                      {p.title} · {p.workspaceRoot}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <div className="reins-kv-label" style={{ marginBottom: 8 }}>
                  Harnesses / Providers ({providers.length})
                </div>
                <div className="reins-chip-row">
                  {providers.map((p) => (
                    <Badge
                      key={p.instanceId}
                      size="md"
                      tone={p.status === "ready" ? "success" : "neutral"}
                      dot
                    >
                      {p.displayName || p.instanceId} ({p.status})
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

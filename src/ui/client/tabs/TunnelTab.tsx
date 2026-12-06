import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card-clean";
import { CodeBlock } from "@/components/ui/code-block-clean";
import { AlertDialog, Dialog } from "@/components/ui/dialog-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import { Select, type SelectOption } from "@/components/ui/select-clean";
import { Switch } from "@/components/ui/switch-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { apiJson, copyText } from "../api";
import { toast } from "../components/ToastHost";
import { VisualStepGuide, type GuideStepItem } from "../components/VisualStepGuide";
import { UI_TEXT, guideImagePath, type Locale } from "../i18n";
import type { ReinsStatusResponse, SetupGuidesResponse } from "../types";

export interface TunnelTabProps {
  readonly locale: Locale;
  readonly status: ReinsStatusResponse | null;
  readonly guides: SetupGuidesResponse | null;
  readonly guideOpen: boolean;
  readonly onGuideOpenChange: (open: boolean) => void;
  readonly onReload: () => Promise<void>;
}

export function TunnelTab({
  locale,
  status,
  guides,
  guideOpen,
  onGuideOpenChange,
  onReload,
}: TunnelTabProps) {
  const tun = status?.tunnel;
  const ak = status?.accessKey;
  const tt = UI_TEXT[locale].tunnel;
  const tb = UI_TEXT[locale].toolbar;
  const cancelLabel = UI_TEXT[locale].connect.cancel;
  const suggestedHost = tun?.suggestedHostname || "t3-macbook-air.your-domain.com";

  const [mode, setMode] = useState<string>("off");
  const [namedToken, setNamedToken] = useState("");
  const [namedHostname, setNamedHostname] = useState("");
  const [externalUrl, setExternalUrl] = useState("");
  const [protocol, setProtocol] = useState<string>("auto");
  const [autoStart, setAutoStart] = useState(false);

  const [savingTunnel, setSavingTunnel] = useState(false);
  const [startingTunnel, setStartingTunnel] = useState(false);
  const [installingCf, setInstallingCf] = useState(false);

  const [generatedAk, setGeneratedAk] = useState<string | null>(null);
  const [customAk, setCustomAk] = useState("");
  const [clearAkOpen, setClearAkOpen] = useState(false);

  const [mobileLabel, setMobileLabel] = useState("iPhone / Android App");
  const [mobilePair, setMobilePair] = useState<{ pairingUrl: string; deepLinkUrl: string } | null>(null);
  const [mobileBusy, setMobileBusy] = useState(false);

  const [guideMode, setGuideMode] = useState<"quick" | "named" | "ai">("quick");
  const [promptModalOpen, setPromptModalOpen] = useState(false);

  useEffect(() => {
    if (!tun) return;
    setMode(tun.mode);
    setNamedHostname(tun.namedHostname || "");
    setExternalUrl(tun.externalUrl || "");
    setProtocol(tun.protocol || "auto");
    setAutoStart(Boolean(tun.autoStart));
    if (tun.hasNamedToken && !namedToken) {
      setNamedToken("••••••••");
    }
  }, [tun?.mode, tun?.namedHostname, tun?.externalUrl, tun?.protocol, tun?.autoStart, tun?.hasNamedToken]);

  async function saveTunnel() {
    setSavingTunnel(true);
    try {
      await apiJson("/api/reins/tunnel", {
        method: "PUT",
        body: JSON.stringify({ mode, namedToken, namedHostname, externalUrl, protocol, autoStart }),
      });
      toast.success(tt.savedToast);
      await onReload();
    } catch (err) {
      toast.error(tt.saveFailToast, { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setSavingTunnel(false);
    }
  }

  async function startTunnel() {
    setStartingTunnel(true);
    try {
      await apiJson("/api/reins/tunnel/start", { method: "POST", body: "{}" });
      toast.success(tt.startedToast);
      setTimeout(() => void onReload(), 1500);
      await onReload();
    } catch (err) {
      toast.error(tt.startFailToast, { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setStartingTunnel(false);
    }
  }

  async function stopTunnel() {
    await apiJson("/api/reins/tunnel/stop", { method: "POST", body: "{}" });
    toast(tt.stoppedToast);
    await onReload();
  }

  async function installCloudflared() {
    setInstallingCf(true);
    try {
      const res = await apiJson<{ version?: string; path?: string }>("/api/reins/tunnel/install-cloudflared", {
        method: "POST",
        body: "{}",
      });
      toast.success(tt.cfReadyToast, { description: res.version || res.path });
      await onReload();
    } catch (err) {
      toast.error(tt.installFailToast, { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setInstallingCf(false);
    }
  }

  async function generateAccessKey() {
    const res = await apiJson<{ generatedKey?: string }>("/api/reins/access-key/configure", {
      method: "POST",
      body: JSON.stringify({ generate: true, enabled: true }),
    });
    if (res.generatedKey) setGeneratedAk(res.generatedKey);
    toast.success(tt.akGenToast);
    await onReload();
  }

  async function saveCustomAccessKey() {
    try {
      await apiJson("/api/reins/access-key/configure", {
        method: "POST",
        body: JSON.stringify({ customKey: customAk, enabled: true }),
      });
      setCustomAk("");
      toast.success(tt.akCustomToast);
      await onReload();
    } catch (err) {
      toast.error(tt.saveFailToast, { description: err instanceof Error ? err.message : String(err) });
    }
  }

  async function toggleAccessKey(next: boolean) {
    await apiJson("/api/reins/access-key/configure", {
      method: "POST",
      body: JSON.stringify({ enabled: next }),
    });
    toast(next ? tt.akToggleOn : tt.akToggleOff);
    await onReload();
  }

  async function clearAccessKey() {
    await apiJson("/api/reins/access-key/configure", {
      method: "POST",
      body: JSON.stringify({ clear: true }),
    });
    setGeneratedAk(null);
    toast(tt.akClearedToast);
    await onReload();
  }

  async function createMobilePair() {
    setMobileBusy(true);
    try {
      const res = await apiJson<{ pairingUrl: string; deepLinkUrl: string }>(
        "/api/reins/t3/mobile-pairing-link",
        {
          method: "POST",
          body: JSON.stringify({ label: mobileLabel.trim() || "T3 Mobile App" }),
        },
      );
      setMobilePair(res);
      toast.success(tt.mobileGenToast);
    } catch (err) {
      toast.error(tt.mobileFailToast, { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setMobileBusy(false);
    }
  }

  const modeOptions: SelectOption[] = [
    { value: "off", label: tt.modes.offLabel, description: tt.modes.offDesc },
    { value: "quick", label: tt.modes.quickLabel, description: tt.modes.quickDesc },
    { value: "named", label: tt.modes.namedLabel, description: tt.modes.namedDesc },
    { value: "external", label: tt.modes.externalLabel, description: tt.modes.externalDesc },
  ];

  const protocolOptions: SelectOption[] = [
    { value: "auto", label: tt.protocols.autoLabel, description: tt.protocols.autoDesc },
    { value: "http2", label: tt.protocols.http2Label, description: tt.protocols.http2Desc },
    { value: "quic", label: tt.protocols.quicLabel, description: tt.protocols.quicDesc },
  ];

  const guideSteps: Record<"quick" | "named" | "ai", GuideStepItem[]> = {
    quick: [
      {
        id: "q1",
        label: tt.qStep1,
        cue: tt.qStep1Cue,
        imageSrc: guideImagePath("cf-quick-step1", locale),
        imageAlt: tt.qStep1,
      },
      {
        id: "q2",
        label: tt.qStep2,
        cue: tt.qStep2Cue,
        imageSrc: guideImagePath("cf-quick-step2", locale),
        imageAlt: tt.qStep2,
      },
    ],
    named: [
      {
        id: "n1",
        label: tt.nStep1,
        cue: tt.nStep1Cue,
        action: (
          <a className="reins-link-btn" href="https://one.dash.cloudflare.com" target="_blank" rel="noopener">
            {tt.nStep1Btn}
          </a>
        ),
      },
      {
        id: "n2",
        label: tt.nStep2,
        cue: tt.nStep2Cue,
        imageSrc: guideImagePath("cf-named-step3", locale),
        imageAlt: tt.nStep2,
      },
    ],
    ai: [
      {
        id: "a1",
        label: tt.aStep1,
        cue: tt.aStep1Cue,
        imageSrc: guideImagePath("cf-ai-step1", locale),
        imageAlt: tt.aStep1,
        action: (
          <Button size="sm" onClick={() => setPromptModalOpen(true)}>
            {tt.aStep1Btn}
          </Button>
        ),
      },
    ],
  };

  return (
    <div className="reins-stack">
      {tun?.status === "running" && tun.publicUrl && (
        <div className="reins-live-banner">
          <div className="reins-live-banner-left">
            <span className="reins-led" data-state="ok" />
            <Badge tone="success" size="sm">
              {tt.liveBannerBadge}
            </Badge>
            <span className="reins-live-url reins-selectable">{tun.publicUrl}</span>
          </div>
          <div className="reins-row">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void copyText(tun.publicUrl || "").then(() => toast.success(tb.copiedUrl))}
            >
              {tb.copyUrl}
            </Button>
            <a className="reins-secondary-link" href={tun.publicUrl} target="_blank" rel="noopener">
              {tb.openPublic}
            </a>
          </div>
        </div>
      )}

      <div className="reins-grid-2">
        <Card>
          <CardHeader
            title={tt.title}
            titleAs="h2"
            description={tt.desc}
            action={
              tun?.status === "running" && tun.publicUrl ? (
                <Badge tone="success" dot>
                  {tt.running}
                </Badge>
              ) : tun?.status === "error" ? (
                <Badge tone="danger" dot>
                  {tt.error}
                </Badge>
              ) : (
                <Badge tone="neutral" dot>
                  {tun?.mode === "off" ? tt.closed : tun?.status || tt.ready}
                </Badge>
              )
            }
          />
          <CardContent>
            <div className="reins-stack">
              <Select label={tt.modeLabel} options={modeOptions} value={mode} onChange={setMode} />
              {mode === "named" && (
                <>
                  <TextField
                    label={tt.tokenLabel}
                    type="password"
                    value={namedToken}
                    onChange={(e) => setNamedToken(e.target.value)}
                    placeholder="eyJh..."
                  />
                  <TextField
                    label={tt.hostnameLabel}
                    hint={tt.hostnameHint}
                    value={namedHostname}
                    onChange={(e) => setNamedHostname(e.target.value)}
                    placeholder={suggestedHost}
                  />
                </>
              )}
              {mode === "external" && (
                <TextField
                  label={tt.externalLabel}
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder={`https://${suggestedHost}`}
                />
              )}
              <Select label={tt.protocolLabel} options={protocolOptions} value={protocol} onChange={setProtocol} />
              <Switch
                placement="end"
                label={tt.autoStartLabel}
                checked={autoStart}
                onChange={(e) => setAutoStart(e.target.checked)}
              />
              {tun?.publicUrl && tun.status !== "running" && (
                <TextField label={tt.publicUrlLabel} readOnly copyable value={tun.publicUrl} />
              )}
            </div>
          </CardContent>
          <CardFooter>
            <span>
              {tun?.cloudflaredAvailable
                ? `cloudflared ${tun.cloudflaredVersion || tt.ready}`
                : tt.cfMissing}
            </span>
            <div className="reins-row" style={{ marginInlineStart: "auto" }}>
              <Button variant="secondary" size="sm" loading={savingTunnel} onClick={() => void saveTunnel()}>
                {tt.save}
              </Button>
              {tun?.status === "running" ? (
                <Button variant="destructive" size="sm" onClick={() => void stopTunnel()}>
                  {tt.stop}
                </Button>
              ) : (
                <Button size="sm" loading={startingTunnel} onClick={() => void startTunnel()}>
                  {tt.start}
                </Button>
              )}
              <Button variant="ghost" size="sm" loading={installingCf} onClick={() => void installCloudflared()}>
                {tt.checkBin}
              </Button>
            </div>
          </CardFooter>
        </Card>

        <div className="reins-stack">
          <Card>
            <CardHeader
              title={tt.akTitle}
              titleAs="h2"
              description={tt.akDesc}
              action={
                <Badge tone={ak?.enabled ? "success" : "warning"} dot>
                  {ak?.enabled ? tt.akProtected : tt.akDisabled}
                </Badge>
              }
            />
            <CardContent>
              <div className="reins-stack">
                <Switch
                  placement="end"
                  label={tt.akEnableLabel}
                  description={ak?.envOverrideActive ? tt.akEnvDesc : undefined}
                  checked={Boolean(ak?.enabled)}
                  onChange={(e) => void toggleAccessKey(e.target.checked)}
                />
                {generatedAk && <TextField label={tt.akGeneratedLabel} readOnly copyable value={generatedAk} />}
                <TextField
                  label={tt.akCustomLabel}
                  type="password"
                  value={customAk}
                  onChange={(e) => setCustomAk(e.target.value)}
                  placeholder={tt.akCustomPlaceholder}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button size="sm" onClick={() => void generateAccessKey()}>
                {tt.akGenBtn}
              </Button>
              <Button variant="secondary" size="sm" onClick={() => void saveCustomAccessKey()}>
                {tt.akSaveBtn}
              </Button>
              <AlertDialog
                open={clearAkOpen}
                onOpenChange={setClearAkOpen}
                trigger={
                  <Button variant="destructive" size="sm" style={{ marginInlineStart: "auto" }}>
                    {tt.akClearBtn}
                  </Button>
                }
                title={tt.akClearTitle}
                description={tt.akClearDesc}
                confirmLabel={tt.akClearBtn}
                cancelLabel={cancelLabel}
                onConfirm={clearAccessKey}
              />
            </CardFooter>
          </Card>

          <Card>
            <CardHeader title={tt.mobileTitle} titleAs="h2" description={tt.mobileDesc} />
            <CardContent>
              <div className="reins-stack">
                <TextField
                  label={tt.mobileLabel}
                  value={mobileLabel}
                  onChange={(e) => setMobileLabel(e.target.value)}
                  placeholder="iPhone / Android App"
                />
                {mobilePair && (
                  <>
                    <TextField label={tt.mobilePairUrl} readOnly copyable value={mobilePair.pairingUrl} />
                    <TextField label="Deep Link" readOnly copyable value={mobilePair.deepLinkUrl} />
                  </>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <span>{tt.mobileNeedTunnel}</span>
              <Button
                variant="secondary"
                size="sm"
                loading={mobileBusy}
                style={{ marginInlineStart: "auto" }}
                onClick={() => void createMobilePair()}
              >
                {tt.mobileGenBtn}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      <VisualStepGuide
        locale={locale}
        title={tt.guideTitle}
        description={tt.guideDesc}
        open={guideOpen}
        onOpenChange={onGuideOpenChange}
        topControls={
          <div style={{ marginTop: 10 }}>
            <SegmentedControl
              aria-label={tt.guideModesAria}
              size="sm"
              value={guideMode}
              onChange={(v) => setGuideMode(v as "quick" | "named" | "ai")}
              options={[
                { value: "quick", label: tt.guideQuick },
                { value: "named", label: tt.guideNamed },
                { value: "ai", label: tt.guideAi },
              ]}
            />
          </div>
        }
        steps={guideSteps[guideMode]}
      />

      <Dialog
        open={promptModalOpen}
        onOpenChange={setPromptModalOpen}
        size="lg"
        title={tt.promptModalTitle}
        description={tt.promptModalDesc}
      >
        <CodeBlock
          language="bash"
          filename="cloudflare-setup-prompt.txt"
          wrap
          maxHeight={340}
          code={guides?.cloudflare.defaultAiPrompt || "..."}
          onCopy={() => toast.success(tt.promptCopied)}
        />
      </Dialog>
    </div>
  );
}

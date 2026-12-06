import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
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
  const [customAkOpen, setCustomAkOpen] = useState(false);
  const [clearAkOpen, setClearAkOpen] = useState(false);

  const [mobileModalOpen, setMobileModalOpen] = useState(false);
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
      setCustomAkOpen(false);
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
    { value: "off", label: tt.modes.offLabel },
    { value: "quick", label: tt.modes.quickLabel },
    { value: "named", label: tt.modes.namedLabel },
    { value: "external", label: tt.modes.externalLabel },
  ];

  const protocolOptions: SelectOption[] = [
    { value: "auto", label: tt.protocols.autoLabel },
    { value: "http2", label: tt.protocols.http2Label },
    { value: "quic", label: tt.protocols.quicLabel },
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

  const isRunning = tun?.status === "running" && Boolean(tun?.publicUrl);

  return (
    <div className="reins-stack">
      {isRunning ? (
        <div className="reins-live-banner">
          <div className="reins-live-banner-left">
            <span className="reins-led" data-state="ok" />
            <Badge tone="success" size="sm">
              {tt.running}
            </Badge>
            <span className="reins-live-url reins-selectable">{tun!.publicUrl}</span>
          </div>
          <div className="reins-row">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void copyText(tun!.publicUrl || "").then(() => toast.success(tb.copiedUrl))}
            >
              {tb.copyUrl}
            </Button>
            <a className="reins-secondary-link" href={tun!.publicUrl!} target="_blank" rel="noopener">
              {tb.openPublic}
            </a>
            <Button variant="secondary" size="sm" onClick={() => setMobileModalOpen(true)}>
              {tt.mobileBtn}
            </Button>
          </div>
        </div>
      ) : (
        <div className="reins-group">
          <div className="reins-setting-row">
            <div className="reins-setting-meta">
              <span className="reins-setting-title">
                <span className="reins-led" data-state={tun?.status === "error" ? "err" : "off"} />
                <span>{tt.offlineBanner}</span>
              </span>
            </div>
            <div className="reins-setting-ctrl">
              <Button variant="secondary" size="sm" onClick={() => setMobileModalOpen(true)}>
                {tt.mobileBtn}
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="reins-section-label">
        <span>{tt.sectionTunnel}</span>
      </div>
      <div className="reins-group">
        <div className="reins-setting-row">
          <div className="reins-setting-meta">
            <span className="reins-setting-title">{tt.modeLabel}</span>
          </div>
          <div className="reins-ctrl-w">
            <Select aria-label={tt.modeLabel} options={modeOptions} value={mode} onChange={setMode} />
          </div>
        </div>

        {mode === "named" && (
          <>
            <div className="reins-setting-row">
              <div className="reins-setting-meta">
                <span className="reins-setting-title">{tt.hostnameLabel}</span>
              </div>
              <div className="reins-ctrl-w">
                <TextField
                  aria-label={tt.hostnameLabel}
                  value={namedHostname}
                  onChange={(e) => setNamedHostname(e.target.value)}
                  placeholder={suggestedHost}
                />
              </div>
            </div>
            <div className="reins-setting-row">
              <div className="reins-setting-meta">
                <span className="reins-setting-title">{tt.tokenLabel}</span>
              </div>
              <div className="reins-ctrl-w">
                <TextField
                  aria-label={tt.tokenLabel}
                  type="password"
                  value={namedToken}
                  onChange={(e) => setNamedToken(e.target.value)}
                  placeholder="eyJh..."
                />
              </div>
            </div>
          </>
        )}

        {mode === "external" && (
          <div className="reins-setting-row">
            <div className="reins-setting-meta">
              <span className="reins-setting-title">{tt.externalLabel}</span>
            </div>
            <div className="reins-ctrl-w">
              <TextField
                aria-label={tt.externalLabel}
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
                placeholder={`https://${suggestedHost}`}
              />
            </div>
          </div>
        )}

        <div className="reins-setting-row">
          <div className="reins-setting-meta">
            <span className="reins-setting-title">{tt.protocolLabel}</span>
          </div>
          <div className="reins-ctrl-w">
            <Select aria-label={tt.protocolLabel} options={protocolOptions} value={protocol} onChange={setProtocol} />
          </div>
        </div>

        <div className="reins-setting-row">
          <div className="reins-setting-meta">
            <span className="reins-setting-title">{tt.autoStartLabel}</span>
          </div>
          <div className="reins-setting-ctrl">
            <Switch aria-label={tt.autoStartLabel} checked={autoStart} onChange={(e) => setAutoStart(e.target.checked)} />
          </div>
        </div>

        <div className="reins-group-foot">
          <div className="reins-row">
            <span className="reins-mono">
              {tun?.cloudflaredAvailable
                ? `cloudflared ${tun.cloudflaredVersion || tt.ready}`
                : tt.cfMissing}
            </span>
            <Button variant="ghost" size="sm" loading={installingCf} onClick={() => void installCloudflared()}>
              {tt.checkBin}
            </Button>
          </div>
          <div className="reins-row">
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
          </div>
        </div>
      </div>

      <div className="reins-section-label">
        <span>{tt.sectionGate}</span>
      </div>
      <div className="reins-group">
        <div className="reins-setting-row">
          <div className="reins-setting-meta">
            <span className="reins-setting-title">{tt.akEnableLabel}</span>
            <span className="reins-setting-sub">
              {ak?.envOverrideActive
                ? tt.akEnvDesc
                : ak?.enabled
                  ? tt.akKeyConfigured
                  : tt.akKeyDisabled}
            </span>
          </div>
          <div className="reins-setting-ctrl">
            <Switch
              aria-label={tt.akEnableLabel}
              checked={Boolean(ak?.enabled)}
              onChange={(e) => void toggleAccessKey(e.target.checked)}
            />
          </div>
        </div>

        {generatedAk && (
          <div className="reins-setting-row">
            <div style={{ width: "100%" }}>
              <TextField label={tt.akGeneratedLabel} readOnly copyable value={generatedAk} />
            </div>
          </div>
        )}

        <div className="reins-setting-row">
          <div className="reins-setting-meta">
            <span className="reins-setting-title">{tt.akManageLabel}</span>
          </div>
          <div className="reins-setting-ctrl">
            <Button variant="secondary" size="sm" onClick={() => void generateAccessKey()}>
              {tt.akGenBtn}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setCustomAkOpen(true)}>
              {tt.akCustomBtn}
            </Button>
            <AlertDialog
              open={clearAkOpen}
              onOpenChange={setClearAkOpen}
              trigger={
                <Button variant="destructive" size="sm">
                  {tt.akClearBtn}
                </Button>
              }
              title={tt.akClearTitle}
              description={tt.akClearDesc}
              confirmLabel={tt.akClearBtn}
              cancelLabel={cancelLabel}
              onConfirm={clearAccessKey}
            />
          </div>
        </div>
      </div>

      <Dialog
        open={customAkOpen}
        onOpenChange={setCustomAkOpen}
        width="min(92vw, 420px)"
        title={tt.akCustomTitle}
        description={tt.akCustomDesc}
      >
        <div className="reins-stack">
          <TextField
            label={tt.akCustomLabel}
            type="password"
            value={customAk}
            onChange={(e) => setCustomAk(e.target.value)}
            placeholder={tt.akCustomPlaceholder}
            autoFocus
          />
          <div className="reins-row" style={{ justifyContent: "flex-end" }}>
            <Button variant="secondary" size="sm" onClick={() => setCustomAkOpen(false)}>
              {cancelLabel}
            </Button>
            <Button size="sm" onClick={() => void saveCustomAccessKey()}>
              {tt.akSaveBtn}
            </Button>
          </div>
        </div>
      </Dialog>

      <Dialog
        open={mobileModalOpen}
        onOpenChange={setMobileModalOpen}
        width="min(92vw, 480px)"
        title={tt.mobileTitle}
        description={tt.mobileDesc}
      >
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
          <div className="reins-row" style={{ justifyContent: "flex-end" }}>
            <Button size="sm" loading={mobileBusy} onClick={() => void createMobilePair()}>
              {tt.mobileGenBtn}
            </Button>
          </div>
        </div>
      </Dialog>

      <VisualStepGuide
        locale={locale}
        asModal
        open={guideOpen}
        onOpenChange={onGuideOpenChange}
        title={tt.guideTitle}
        description={tt.guideDesc}
        topControls={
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

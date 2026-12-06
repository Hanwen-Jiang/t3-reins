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
import { toast } from "../components/ToastHost";
import { apiJson } from "../api";
import { VisualStepGuide, type GuideStepItem } from "../components/VisualStepGuide";
import type { ReinsStatusResponse, SetupGuidesResponse } from "../types";

export interface TunnelTabProps {
  readonly status: ReinsStatusResponse | null;
  readonly guides: SetupGuidesResponse | null;
  readonly onReload: () => Promise<void>;
}

const MODE_OPTIONS: SelectOption[] = [
  { value: "off", label: "关闭 · 仅本机访问", description: "不暴露任何公网端口" },
  { value: "quick", label: "Quick Tunnel · 免账号秒启", description: "生成临时 *.trycloudflare.com 地址" },
  { value: "named", label: "Named Tunnel · 固定自定义域名", description: "绑定你自己的 Cloudflare 域名" },
  { value: "external", label: "External URL · 已有自建反代", description: "配合 Tailscale / Nginx / Caddy 使用" },
];

const PROTOCOL_OPTIONS: SelectOption[] = [
  { value: "auto", label: "Auto（推荐）", description: "优先 QUIC，受阻自动切 HTTP/2" },
  { value: "http2", label: "HTTP/2", description: "UDP 受限时直接走 HTTP/2" },
  { value: "quic", label: "QUIC", description: "强制使用 QUIC" },
];

export function TunnelTab({ status, guides, onReload }: TunnelTabProps) {
  const tun = status?.tunnel;
  const ak = status?.accessKey;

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
      toast.success("隧道配置已保存");
      await onReload();
    } catch (err) {
      toast.error("保存失败", { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setSavingTunnel(false);
    }
  }

  async function startTunnel() {
    setStartingTunnel(true);
    try {
      await apiJson("/api/reins/tunnel/start", { method: "POST", body: "{}" });
      toast.success("正在拉起 Cloudflare 隧道");
      setTimeout(() => void onReload(), 1500);
      await onReload();
    } catch (err) {
      toast.error("启动失败", { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setStartingTunnel(false);
    }
  }

  async function stopTunnel() {
    await apiJson("/api/reins/tunnel/stop", { method: "POST", body: "{}" });
    toast("隧道已停止");
    await onReload();
  }

  async function installCloudflared() {
    setInstallingCf(true);
    try {
      const res = await apiJson<{ version?: string; path?: string }>("/api/reins/tunnel/install-cloudflared", {
        method: "POST",
        body: "{}",
      });
      toast.success("cloudflared 已就绪", { description: res.version || res.path });
      await onReload();
    } catch (err) {
      toast.error("安装失败", { description: err instanceof Error ? err.message : String(err) });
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
    toast.success("已生成并启用 Access Key");
    await onReload();
  }

  async function saveCustomAccessKey() {
    try {
      await apiJson("/api/reins/access-key/configure", {
        method: "POST",
        body: JSON.stringify({ customKey: customAk, enabled: true }),
      });
      setCustomAk("");
      toast.success("自定义密钥已启用");
      await onReload();
    } catch (err) {
      toast.error("保存失败", { description: err instanceof Error ? err.message : String(err) });
    }
  }

  async function toggleAccessKey(next: boolean) {
    await apiJson("/api/reins/access-key/configure", {
      method: "POST",
      body: JSON.stringify({ enabled: next }),
    });
    toast(next ? "Access Key 锁已开启" : "Access Key 锁已关闭");
    await onReload();
  }

  async function clearAccessKey() {
    await apiJson("/api/reins/access-key/configure", {
      method: "POST",
      body: JSON.stringify({ clear: true }),
    });
    setGeneratedAk(null);
    toast("Access Key 已清除");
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
      toast.success("已生成手机 App 配对链接");
    } catch (err) {
      toast.error("生成失败", { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setMobileBusy(false);
    }
  }

  const guideSteps: Record<"quick" | "named" | "ai", GuideStepItem[]> = {
    quick: [
      {
        id: "q1",
        label: "开启访问密钥",
        cue: "公网穿透前先点击右侧「随机生成新密钥」并开启锁屏保护",
        imageSrc: "/reins/assets/guides/cf-quick-step1.png",
        imageAlt: "T3 Reins Access Key 开启截图",
      },
      {
        id: "q2",
        label: "选择 Quick 启动",
        cue: "模式选 Quick Tunnel → 保存并点击「启动隧道」，复制上方公网链接",
        imageSrc: "/reins/assets/guides/cf-quick-step2.png",
        imageAlt: "T3 Reins Quick Tunnel 启动与公网链接截图",
      },
    ],
    named: [
      {
        id: "n1",
        label: "Zero Trust 建隧道",
        cue: "在 Cloudflare Zero Trust → Networks → Tunnels 创建并复制 Token",
        imageSrc: "/reins/assets/guides/cf-named-step1.png",
        imageAlt: "Cloudflare Zero Trust 创建 Tunnel 复制 Token 截图",
        action: (
          <a className="reins-link-btn" href="https://one.dash.cloudflare.com" target="_blank" rel="noopener">
            打开 Cloudflare ↗
          </a>
        ),
      },
      {
        id: "n2",
        label: "指向本地端口",
        cue: "在 Public Hostname 中选 HTTP，目标填写 127.0.0.1:18789",
        imageSrc: "/reins/assets/guides/cf-named-step2.png",
        imageAlt: "Cloudflare Public Hostname 指向 127.0.0.1:18789 截图",
      },
      {
        id: "n3",
        label: "填入并后台保活",
        cue: "回到本页模式选 Named Tunnel，粘贴 Token 与域名后点击「启动隧道」",
        imageSrc: "/reins/assets/guides/cf-named-step3.png",
        imageAlt: "T3 Reins Named Tunnel 填入 Token 启动截图",
      },
    ],
    ai: [
      {
        id: "a1",
        label: "一键让 AI 配置",
        cue: "复制下方指令交给任意 AI Agent，只需在浏览器授权一次域名即可跑通",
        imageSrc: "/reins/assets/guides/cf-ai-step1.png",
        imageAlt: "一键复制 Cloudflare AI 自动配置指令截图",
        action: (
          <Button size="sm" onClick={() => setPromptModalOpen(true)}>
            查看并复制 AI 指令
          </Button>
        ),
      },
    ],
  };

  return (
    <div className="reins-stack">
      <div className="reins-grid-2">
        <Card>
          <CardHeader
            title="Cloudflare 隧道"
            titleAs="h2"
            description="无需公网 IP 或改动 T3 Code，将远程请求安全透传到本机。"
            action={
              tun?.status === "running" && tun.publicUrl ? (
                <Badge tone="success" live>
                  运行中
                </Badge>
              ) : tun?.status === "error" ? (
                <Badge tone="danger" dot>
                  异常
                </Badge>
              ) : (
                <Badge tone="neutral" dot>
                  {tun?.mode === "off" ? "已关闭" : tun?.status || "就绪"}
                </Badge>
              )
            }
          />
          <CardContent>
            <div className="reins-stack">
              <Select
                label="隧道模式"
                options={MODE_OPTIONS}
                value={mode}
                onChange={(v) => setMode(v)}
              />
              {mode === "named" && (
                <>
                  <TextField
                    label="Tunnel Token"
                    type="password"
                    value={namedToken}
                    onChange={(e) => setNamedToken(e.target.value)}
                    placeholder="eyJh..."
                  />
                  <TextField
                    label="绑定自定义域名"
                    value={namedHostname}
                    onChange={(e) => setNamedHostname(e.target.value)}
                    placeholder="t3.your-domain.com"
                  />
                </>
              )}
              {mode === "external" && (
                <TextField
                  label="外部反代 HTTPS 地址"
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder="https://t3.your-domain.com"
                />
              )}
              <Select
                label="传输协议"
                options={PROTOCOL_OPTIONS}
                value={protocol}
                onChange={(v) => setProtocol(v)}
              />
              <Switch
                placement="end"
                label="启动 T3 Reins 时自动拉起隧道"
                checked={autoStart}
                onChange={(e) => setAutoStart(e.target.checked)}
              />
              {tun?.publicUrl && (
                <TextField label="当前公网入口" readOnly copyable value={tun.publicUrl} />
              )}
            </div>
          </CardContent>
          <CardFooter>
            <span>
              {tun?.cloudflaredAvailable
                ? `cloudflared ${tun.cloudflaredVersion || "就绪"}`
                : "未检测到 cloudflared"}
            </span>
            <div className="reins-row" style={{ marginInlineStart: "auto" }}>
              <Button variant="secondary" size="sm" loading={savingTunnel} onClick={() => void saveTunnel()}>
                保存
              </Button>
              {tun?.status === "running" ? (
                <Button variant="destructive" size="sm" onClick={() => void stopTunnel()}>
                  停止隧道
                </Button>
              ) : (
                <Button size="sm" loading={startingTunnel} onClick={() => void startTunnel()}>
                  启动隧道
                </Button>
              )}
              <Button variant="ghost" size="sm" loading={installingCf} onClick={() => void installCloudflared()}>
                检查二进制
              </Button>
            </div>
          </CardFooter>
        </Card>

        <div className="reins-stack">
          <Card>
            <CardHeader
              title="Access Key 远程密钥锁"
              titleAs="h2"
              description="远程域名访客须验证密钥；本机 127.0.0.1 免密直连。"
              action={
                <Badge tone={ak?.enabled ? "success" : "warning"} dot>
                  {ak?.enabled ? "保护中" : "未开启"}
                </Badge>
              }
            />
            <CardContent>
              <div className="reins-stack">
                <Switch
                  placement="end"
                  label="启用公网访问密钥验证"
                  description={ak?.envOverrideActive ? "当前由环境变量 T3_REINS_ACCESS_KEY 接管" : undefined}
                  checked={Boolean(ak?.enabled)}
                  onChange={(e) => void toggleAccessKey(e.target.checked)}
                />
                {generatedAk && (
                  <TextField label="新生成的 Access Key（仅显示一次）" readOnly copyable value={generatedAk} />
                )}
                <TextField
                  label="设置自定义密码（至少 8 位）"
                  type="password"
                  value={customAk}
                  onChange={(e) => setCustomAk(e.target.value)}
                  placeholder="输入固定远程密码"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button size="sm" onClick={() => void generateAccessKey()}>
                随机生成密钥
              </Button>
              <Button variant="secondary" size="sm" onClick={() => void saveCustomAccessKey()}>
                保存自定义
              </Button>
              <AlertDialog
                open={clearAkOpen}
                onOpenChange={setClearAkOpen}
                trigger={
                  <Button variant="destructive" size="sm" style={{ marginInlineStart: "auto" }}>
                    清除
                  </Button>
                }
                title="确认清除 Access Key？"
                description="清除后若隧道仍开启，远程浏览器将无需密码即可打开面板。"
                confirmLabel="确认清除"
                cancelLabel="取消"
                onConfirm={clearAccessKey}
              />
            </CardFooter>
          </Card>

          <Card>
            <CardHeader
              title="手机 App 直连配对"
              titleAs="h2"
              description="为 iOS / Android 官方 App 生成一次性配对链接。"
            />
            <CardContent>
              <div className="reins-stack">
                <TextField
                  label="设备备注名"
                  value={mobileLabel}
                  onChange={(e) => setMobileLabel(e.target.value)}
                  placeholder="iPhone / Android App"
                />
                {mobilePair && (
                  <>
                    <TextField label="配对 URL" readOnly copyable value={mobilePair.pairingUrl} />
                    <TextField label="Deep Link" readOnly copyable value={mobilePair.deepLinkUrl} />
                  </>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <span>需先启动公网隧道</span>
              <Button
                size="sm"
                loading={mobileBusy}
                style={{ marginInlineStart: "auto" }}
                onClick={() => void createMobilePair()}
              >
                生成手机配对码
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      <VisualStepGuide
        title="隧道配置图文指引"
        description="选好模式后对照截图点击即可。"
        topControls={
          <div style={{ marginTop: 10 }}>
            <SegmentedControl
              aria-label="隧道教程模式"
              size="sm"
              value={guideMode}
              onChange={(v) => setGuideMode(v as "quick" | "named" | "ai")}
              options={[
                { value: "quick", label: "Quick 零配置" },
                { value: "named", label: "Named 固定域名" },
                { value: "ai", label: "AI 自动配置" },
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
        title="Cloudflare 一键 AI 配置指令"
        description="复制后发给 Antigravity / Claude Code / Codex 即可自动跑通。"
      >
        <CodeBlock
          language="bash"
          filename="cloudflare-setup-prompt.txt"
          wrap
          maxHeight={340}
          code={guides?.cloudflare.defaultAiPrompt || "加载中..."}
          onCopy={() => toast.success("已复制 AI 配置指令")}
        />
      </Dialog>
    </div>
  );
}

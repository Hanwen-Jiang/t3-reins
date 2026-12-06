import { useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card-clean";
import { AlertDialog } from "@/components/ui/dialog-clean";
import { EmptyState } from "@/components/ui/empty-state-clean";
import { Switch } from "@/components/ui/switch-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { ThinkingLoader } from "@/components/ui/thinking-loader-clean";
import { toast } from "../components/ToastHost";
import { apiJson } from "../api";
import { VisualStepGuide } from "../components/VisualStepGuide";
import type { ReinsStatusResponse } from "../types";

export interface ConnectTabProps {
  readonly status: ReinsStatusResponse | null;
  readonly loading: boolean;
  readonly onReload: () => Promise<void>;
}

export function ConnectTab({ status, loading, onReload }: ConnectTabProps) {
  const [pairingInput, setPairingInput] = useState("");
  const [customOriginEnabled, setCustomOriginEnabled] = useState(false);
  const [customOrigin, setCustomOrigin] = useState("");
  const [pairingBusy, setPairingBusy] = useState(false);
  const [disconnectOpen, setDisconnectOpen] = useState(false);

  const t3 = status?.t3;
  const projects = status?.projects ?? [];
  const providers = status?.providers ?? [];

  async function handlePair() {
    const val = pairingInput.trim();
    if (!val) {
      toast.error("请先粘贴配对链接或 Token");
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
      toast.success("已配对官方 T3 Code");
      await onReload();
    } catch (err) {
      toast.error("配对失败", {
        description: err instanceof Error ? err.message : String(err),
      });
    } finally {
      setPairingBusy(false);
    }
  }

  async function handleDisconnect() {
    await apiJson("/api/reins/t3/disconnect", { method: "POST", body: "{}" });
    toast("已清除 T3 Code 配对凭据");
    await onReload();
  }

  return (
    <div className="reins-stack">
      <div className="reins-grid-2">
        <Card>
          <CardHeader
            title="官方 T3 Code 连接状态"
            titleAs="h2"
            description="通过只读探测 ~/.t3/userdata 自动发现本地实例，不修改源码与数据库。"
            action={
              loading ? (
                <ThinkingLoader
                  size="sm"
                  phases={["探测本机服务", "连接 WS RPC"]}
                  done={Boolean(t3)}
                />
              ) : t3?.connected ? (
                <Badge tone="success" live>
                  已连接
                </Badge>
              ) : t3?.effectiveOrigin ? (
                <Badge tone="warning" dot>
                  待配对
                </Badge>
              ) : (
                <Badge tone="danger" dot>
                  未发现
                </Badge>
              )
            }
          />
          <CardContent>
            <div className="reins-stack">
              <TextField
                label="当前接入地址"
                readOnly
                copyable
                value={t3?.effectiveOrigin || "暂未发现运行中的 T3 Code 实例"}
              />
              <div className="reins-kv-grid">
                <div className="reins-kv-box">
                  <span className="reins-kv-label">版本 / PID</span>
                  <span className="reins-kv-val">
                    {t3?.serverVersion ? `v${t3.serverVersion}` : "—"} · PID {t3?.pid ?? "—"}
                  </span>
                </div>
                <div className="reins-kv-box">
                  <span className="reins-kv-label">鉴权状态</span>
                  <span className="reins-kv-val">
                    {t3?.paired ? "已配对授权" : t3?.authPolicy || "未配对"}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <span>{t3?.lastError ? `提示：${t3.lastError}` : "WS RPC 实时同步中"}</span>
            <div className="reins-row" style={{ marginInlineStart: "auto" }}>
              <Button variant="secondary" size="sm" onClick={() => void onReload()}>
                刷新状态
              </Button>
              <AlertDialog
                open={disconnectOpen}
                onOpenChange={setDisconnectOpen}
                trigger={
                  <Button variant="destructive" size="sm">
                    清除凭据
                  </Button>
                }
                title="清除已保存的配对凭据？"
                description="清除后需重新粘贴 T3 Code 配对链接才能恢复飞书/Webhook 调用。"
                confirmLabel="确认清除"
                cancelLabel="取消"
                onConfirm={handleDisconnect}
              />
            </div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader
            title="绑定 / 粘贴配对链接"
            titleAs="h2"
            description="在下面粘贴一次配对链接，即可启用隧道与飞书代理调度。"
          />
          <CardContent>
            <div className="reins-stack">
              <TextField
                label="配对链接或 Token"
                value={pairingInput}
                onChange={(e) => setPairingInput(e.target.value)}
                placeholder="http://127.0.0.1:3773/#token=..."
                clearable
              />
              <Switch
                placement="end"
                label="手动指定 T3 Code 地址"
                description="通常自动识别即可，仅多开或自定义端口时开启"
                checked={customOriginEnabled}
                onChange={(e) => setCustomOriginEnabled(e.target.checked)}
              />
              {customOriginEnabled && (
                <TextField
                  label="T3 Code Origin"
                  value={customOrigin}
                  onChange={(e) => setCustomOrigin(e.target.value)}
                  placeholder="http://127.0.0.1:3773"
                />
              )}
            </div>
          </CardContent>
          <CardFooter>
            <span>凭证仅保存在本机 ~/.t3-reins</span>
            <Button
              loading={pairingBusy}
              style={{ marginInlineStart: "auto" }}
              onClick={() => void handlePair()}
            >
              立即配对连接
            </Button>
          </CardFooter>
        </Card>
      </div>

      <VisualStepGuide
        title="2 步完成配对引导"
        description="按截图点击一次即可获取配对链接。"
        steps={[
          {
            id: "step1",
            label: "复制配对链接",
            cue: "打开 T3 Code → Settings → Sharing & access → 点击 Create pairing link",
            imageSrc: "/reins/assets/guides/t3-step1-settings.png",
            imageAlt: "T3 Code Settings 中点击 Create pairing link 截图",
            action: (
              <a className="reins-link-btn" href="/" target="_blank" rel="noopener">
                去 T3 Code 打开设置 ↗
              </a>
            ),
          },
          {
            id: "step2",
            label: "粘贴并连接",
            cue: "将复制的链接粘贴到上方「配对链接或 Token」框并点击连接",
            imageSrc: "/reins/assets/guides/t3-step2-paste.png",
            imageAlt: "T3 Reins 粘贴配对链接完成绑定截图",
          },
        ]}
      />

      <Card>
        <CardHeader
          title="已同步工作区与引擎"
          titleAs="h2"
          description="可直接通过飞书或 Webhook 调度以下项目与 Agent。"
        />
        <CardContent>
          {projects.length === 0 && providers.length === 0 ? (
            <EmptyState
              bare
              title="暂无已同步的工作区或引擎"
              text="先启动本机 T3 Code 并完成上方配对，项目与模型会自动同步到这里。"
            />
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

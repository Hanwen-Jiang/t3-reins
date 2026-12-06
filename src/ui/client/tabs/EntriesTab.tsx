import { Fragment, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card-clean";
import { CodeBlock } from "@/components/ui/code-block-clean";
import { AlertDialog, Dialog } from "@/components/ui/dialog-clean";
import { EmptyState } from "@/components/ui/empty-state-clean";
import { Select, type SelectOption } from "@/components/ui/select-clean";
import { Separator } from "@/components/ui/separator-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { toast } from "../components/ToastHost";
import { apiJson, copyText } from "../api";
import { VisualStepGuide, type GuideStepItem } from "../components/VisualStepGuide";
import type {
  EntryInspectResponse,
  EntryItem,
  EntrySchema,
  EntrySimulateResponse,
  ProjectSummary,
  ProviderSummary,
  SetupGuidesResponse,
} from "../types";

export interface EntriesTabProps {
  readonly schemas: EntrySchema[];
  readonly projects: ProjectSummary[];
  readonly providers: ProviderSummary[];
  readonly entries: EntryItem[];
  readonly guides: SetupGuidesResponse | null;
  readonly onReload: () => Promise<void>;
}

export function EntriesTab({
  schemas,
  projects,
  providers,
  entries,
  guides,
  onReload,
}: EntriesTabProps) {
  const [kind, setKind] = useState<string>("");
  const [name, setName] = useState("");
  const [projectId, setProjectId] = useState<string>("__auto__");
  const [providerId, setProviderId] = useState<string>("__auto__");
  const [model, setModel] = useState("");
  const [dynConfig, setDynConfig] = useState<Record<string, string | number>>({});
  const [creating, setCreating] = useState(false);
  const [createdSecret, setCreatedSecret] = useState<string | null>(null);

  const [inspectEntry, setInspectEntry] = useState<EntryItem | null>(null);
  const [inspectData, setInspectData] = useState<EntryInspectResponse | null>(null);
  const [simInput, setSimInput] = useState("/reins help");
  const [simResult, setSimResult] = useState<EntrySimulateResponse | null>(null);
  const [simBusy, setSimBusy] = useState(false);

  const [permsModalOpen, setPermsModalOpen] = useState(false);
  const [promptModalOpen, setPromptModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<EntryItem | null>(null);

  useEffect(() => {
    if (!kind && schemas.length > 0) {
      setKind(schemas[0]!.name);
    }
  }, [schemas, kind]);

  const activeSchema = schemas.find((s) => s.name === kind) ?? schemas[0];

  useEffect(() => {
    if (!activeSchema) return;
    const defaults: Record<string, string | number> = {};
    for (const f of activeSchema.fields) {
      if (f.default !== undefined) defaults[f.name] = f.default;
      else if (f.type === "select" && f.options?.[0]) defaults[f.name] = f.options[0];
      else defaults[f.name] = "";
    }
    setDynConfig(defaults);
  }, [activeSchema?.name]);

  async function copyAndToast(text: string, msg: string) {
    await copyText(text);
    toast.success(msg);
  }

  async function handleCreate() {
    if (!activeSchema) return;
    setCreating(true);
    try {
      const configPayload: Record<string, unknown> = {};
      for (const f of activeSchema.fields) {
        const raw = dynConfig[f.name];
        configPayload[f.name] = f.type === "number" ? Number(raw || 0) : String(raw ?? "");
      }
      const res = await apiJson<{ secret?: string }>("/api/reins/entries", {
        method: "POST",
        body: JSON.stringify({
          kind: activeSchema.name,
          name: name.trim() || `${activeSchema.name}-entry`,
          projectId: projectId === "__auto__" ? null : projectId,
          providerInstanceId: providerId === "__auto__" ? null : providerId,
          model: model.trim() || null,
          config: configPayload,
        }),
      });
      setCreatedSecret(res.secret || null);
      setName("");
      toast.success("接入点创建成功");
      await onReload();
    } catch (err) {
      toast.error("创建失败", { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setCreating(false);
    }
  }

  async function toggleEntry(entry: EntryItem) {
    try {
      const action = entry.enabled ? "stop" : "start";
      await apiJson(`/api/reins/entries/${encodeURIComponent(entry.id)}/${action}`, {
        method: "POST",
        body: "{}",
      });
      toast.success(entry.enabled ? "接入点已停止" : "接入点已启动");
      await onReload();
    } catch (err) {
      toast.error("操作失败", { description: err instanceof Error ? err.message : String(err) });
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    await apiJson(`/api/reins/entries/${encodeURIComponent(deleteTarget.id)}`, {
      method: "DELETE",
    });
    if (inspectEntry?.id === deleteTarget.id) setInspectEntry(null);
    toast("已删除接入点", { description: deleteTarget.name });
    setDeleteTarget(null);
    await onReload();
  }

  async function openInspect(entry: EntryItem) {
    setInspectEntry(entry);
    try {
      const [ins, sim] = await Promise.all([
        apiJson<EntryInspectResponse>(`/api/reins/entries/${encodeURIComponent(entry.id)}/inspect`),
        apiJson<EntrySimulateResponse>(`/api/reins/entries/${encodeURIComponent(entry.id)}/simulate`, {
          method: "POST",
          body: JSON.stringify({ text: simInput }),
        }),
      ]);
      setInspectData(ins);
      setSimResult(sim);
    } catch (err) {
      toast.error("读取检查信息失败", { description: err instanceof Error ? err.message : String(err) });
    }
  }

  async function runSimulate() {
    if (!inspectEntry) return;
    setSimBusy(true);
    try {
      const sim = await apiJson<EntrySimulateResponse>(
        `/api/reins/entries/${encodeURIComponent(inspectEntry.id)}/simulate`,
        {
          method: "POST",
          body: JSON.stringify({ text: simInput }),
        },
      );
      setSimResult(sim);
    } catch (err) {
      toast.error("模拟失败", { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setSimBusy(false);
    }
  }

  const feishuSteps: GuideStepItem[] = [
    {
      id: "f1",
      label: "创建机器人",
      cue: "飞书后台创建「企业自建应用」→ 添加「机器人」能力 → 复制 App ID 与 Secret",
      imageSrc: "/reins/assets/guides/feishu-step1-create.png",
      imageAlt: "飞书开放平台创建机器人并复制凭据截图",
      action: (
        <a className="reins-link-btn" href="https://open.feishu.cn/app" target="_blank" rel="noopener">
          打开飞书开放平台 ↗
        </a>
      ),
    },
    {
      id: "f2",
      label: "导入权限",
      cue: "权限管理 → 点击「批量导入/导出权限」→ 一键粘贴下方权限 JSON",
      imageSrc: "/reins/assets/guides/feishu-step2-perms.png",
      imageAlt: "飞书开放平台批量导入权限 JSON 截图",
      action: (
        <div className="reins-row">
          <Button
            size="sm"
            onClick={() =>
              void copyAndToast(guides?.feishu.permissionsJson || "", "已复制飞书权限 JSON")
            }
          >
            复制权限 JSON
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setPermsModalOpen(true)}>
            预览内容
          </Button>
        </div>
      ),
    },
    {
      id: "f3",
      label: "在本页启动",
      cue: "先在下方面板创建飞书接入点并点「启动」，等状态变为在线长连接",
      imageSrc: "/reins/assets/guides/feishu-step3-start.png",
      imageAlt: "T3 Reins 启动飞书 WebSocket 长连接截图",
    },
    {
      id: "f4",
      label: "订阅长连接",
      cue: "回到飞书「事件与回调」→ 选「使用长连接接收事件」→ 保存并添加以下事件",
      imageSrc: "/reins/assets/guides/feishu-step4-events.png",
      imageAlt: "飞书事件配置选择长连接并显示 Connected 截图",
      action: (
        <div className="reins-row">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void copyAndToast("im.message.receive_v1", "已复制 im.message.receive_v1")}
          >
            复制 im.message.receive_v1
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void copyAndToast("card.action.trigger", "已复制 card.action.trigger")}
          >
            复制 card.action.trigger
          </Button>
        </div>
      ),
    },
  ];

  const kindOptions: SelectOption[] = schemas.map((s) => ({
    value: s.name,
    label: s.label,
  }));

  const projectOptions: SelectOption[] = [
    { value: "__auto__", label: "自动匹配首个项目" },
    ...projects.map((p) => ({ value: p.projectId, label: p.title, description: p.workspaceRoot })),
  ];

  const providerOptions: SelectOption[] = [
    { value: "__auto__", label: "自动选择就绪引擎" },
    ...providers.map((p) => ({
      value: p.instanceId,
      label: p.displayName || p.instanceId,
      description: p.status,
    })),
  ];

  return (
    <div className="reins-stack">
      <VisualStepGuide
        title="飞书机器人 4 步接入引导"
        description="支持官方 WebSocket 长连接，无需公网 IP 即可双向交互与审批。"
        headerAction={
          <div className="reins-row">
            <Button variant="secondary" size="sm" onClick={() => setPromptModalOpen(true)}>
              AI 协助指令
            </Button>
            <Button
              size="sm"
              onClick={() =>
                void copyAndToast(guides?.feishu.permissionsJson || "", "已复制飞书权限 JSON")
              }
            >
              一键复制权限 JSON
            </Button>
          </div>
        }
        steps={feishuSteps}
      />

      <div className="reins-grid-2">
        <Card>
          <CardHeader title="新建接入点" titleAs="h2" description="添加飞书长连接机器人或通用 Webhook。" />
          <CardContent>
            <div className="reins-stack">
              <Select label="接入点类型" options={kindOptions} value={kind || null} onChange={setKind} />
              <TextField
                label="显示名称"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="团队飞书研发助手"
              />
              <Select
                label="默认绑定项目"
                options={projectOptions}
                value={projectId}
                onChange={setProjectId}
              />
              <Select
                label="默认 Agent Harness"
                options={providerOptions}
                value={providerId}
                onChange={setProviderId}
              />
              <TextField
                label="默认模型"
                optional
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="留空则使用引擎默认模型"
              />
              {activeSchema?.fields.map((f) => {
                const val = dynConfig[f.name] ?? "";
                if (f.type === "select") {
                  return (
                    <Select
                      key={f.name}
                      label={f.label}
                      hint={f.help}
                      options={(f.options || []).map((o) => ({ value: o, label: o }))}
                      value={String(val)}
                      onChange={(next) => setDynConfig((prev) => ({ ...prev, [f.name]: next }))}
                    />
                  );
                }
                return (
                  <TextField
                    key={f.name}
                    label={f.label}
                    hint={f.help}
                    type={f.type === "password" ? "password" : f.type === "number" ? "number" : "text"}
                    placeholder={f.placeholder}
                    value={String(val)}
                    onChange={(e) => setDynConfig((prev) => ({ ...prev, [f.name]: e.target.value }))}
                  />
                );
              })}
              {createdSecret && (
                <TextField label="Webhook Bearer Secret（仅显示一次）" readOnly copyable value={createdSecret} />
              )}
            </div>
          </CardContent>
          <CardFooter>
            <span>敏感 Secret 将自动脱敏保存</span>
            <Button
              loading={creating}
              style={{ marginInlineStart: "auto" }}
              onClick={() => void handleCreate()}
            >
              创建接入点
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader
            title="已配置接入点"
            titleAs="h2"
            description="点击启动即可保持官方 Protobuf WebSocket 长连接在线。"
          />
          <CardContent>
            {entries.length === 0 ? (
              <EmptyState
                bare
                title="还没有接入点"
                text="在左侧选择飞书机器人或 Webhook 创建后即可在线管理。"
              />
            ) : (
              <div>
                {entries.map((entry, idx) => {
                  const st = entry.runtimeStatus || (entry.enabled ? "enabled" : "stopped");
                  const isLive = st === "ws_connected" || st === "running" || entry.enabled;
                  return (
                    <Fragment key={entry.id}>
                      {idx > 0 && <Separator />}
                      <div className="reins-list-item">
                        <div className="reins-stack" style={{ gap: 6, flex: 1, minWidth: 200 }}>
                          <div className="reins-row">
                            <strong style={{ fontSize: 14 }}>{entry.name}</strong>
                            <Badge>{entry.kind}</Badge>
                            <Badge tone={isLive ? "success" : "neutral"} live={st === "ws_connected"} dot={!isLive}>
                              {st}
                            </Badge>
                          </div>
                          <TextField readOnly copyable size="sm" value={entry.webhookUrl} aria-label="Webhook URL" />
                        </div>
                        <div className="reins-row">
                          <Button
                            size="sm"
                            variant={entry.enabled ? "secondary" : "primary"}
                            onClick={() => void toggleEntry(entry)}
                          >
                            {entry.enabled ? "停止" : "启动"}
                          </Button>
                          <Button size="sm" variant="secondary" onClick={() => void openInspect(entry)}>
                            检查 / 模拟
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => setDeleteTarget(entry)}>
                            删除
                          </Button>
                        </div>
                      </div>
                    </Fragment>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="删除此接入点？"
        description={`确定删除「${deleteTarget?.name || ""}」吗？删除后对应的长连接与 Webhook 地址将立即失效。`}
        confirmLabel="确认删除"
        cancelLabel="取消"
        onConfirm={confirmDelete}
      />

      <Dialog
        open={Boolean(inspectEntry)}
        onOpenChange={(open) => {
          if (!open) setInspectEntry(null);
        }}
        size="lg"
        title={`接入点检查 · ${inspectEntry?.name || ""}`}
        description="演练指令路由结果与飞书 Card 2.0 输出结构。"
      >
        <div className="reins-stack">
          <div className="reins-row">
            <div style={{ flex: 1, minWidth: 220 }}>
              <TextField
                aria-label="模拟输入文本"
                value={simInput}
                onChange={(e) => setSimInput(e.target.value)}
                placeholder="/reins help"
              />
            </div>
            <Button loading={simBusy} onClick={() => void runSimulate()}>
              运行模拟
            </Button>
          </div>
          <CodeBlock
            language="json"
            filename="dispatch-plan.json"
            maxHeight={180}
            code={simResult ? JSON.stringify(simResult.plan, null, 2) : "{}"}
          />
          <CodeBlock
            language="json"
            filename="feishu-card-v2.json"
            maxHeight={220}
            code={simResult ? JSON.stringify(simResult.card, null, 2) : "{}"}
          />
          {inspectData && (inspectData.triggers.length > 0 || inspectData.deliveries.length > 0) && (
            <CodeBlock
              language="json"
              filename="recent-events.json"
              maxHeight={180}
              code={JSON.stringify(inspectData, null, 2)}
            />
          )}
        </div>
      </Dialog>

      <Dialog
        open={permsModalOpen}
        onOpenChange={setPermsModalOpen}
        size="lg"
        title="飞书权限 JSON 与指令速查"
        description="可直接复制导入飞书开放平台权限管理。"
      >
        <div className="reins-stack">
          <CodeBlock
            language="json"
            filename="feishu-permissions.json"
            maxHeight={260}
            code={guides?.feishu.permissionsJson || "{}"}
            onCopy={() => toast.success("已复制权限 JSON")}
          />
          <CodeBlock
            language="bash"
            filename="feishu-commands.txt"
            maxHeight={200}
            code={
              guides?.feishu.commandCheatsheet
                .map((c) => `${c.cmd}  # ${c.desc}`)
                .join("\n") || ""
            }
          />
        </div>
      </Dialog>

      <Dialog
        open={promptModalOpen}
        onOpenChange={setPromptModalOpen}
        size="lg"
        title="飞书配置 AI 协助指令"
        description="复制后交给任意 Coding Agent 自动核对接入点。"
      >
        <CodeBlock
          language="bash"
          filename="feishu-setup-prompt.txt"
          wrap
          maxHeight={320}
          code={guides?.feishu.defaultAiPrompt || "加载中..."}
          onCopy={() => toast.success("已复制飞书 AI 协助指令")}
        />
      </Dialog>
    </div>
  );
}

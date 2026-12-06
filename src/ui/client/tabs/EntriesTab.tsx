import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { CodeBlock } from "@/components/ui/code-block-clean";
import { AlertDialog, Dialog } from "@/components/ui/dialog-clean";
import { EmptyState } from "@/components/ui/empty-state-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import { Select, type SelectOption } from "@/components/ui/select-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { apiJson, copyText } from "../api";
import { toast } from "../components/ToastHost";
import { VisualStepGuide, type GuideStepItem } from "../components/VisualStepGuide";
import { UI_TEXT, guideImagePath, type Locale } from "../i18n";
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
  readonly locale: Locale;
  readonly schemas: EntrySchema[];
  readonly projects: ProjectSummary[];
  readonly providers: ProviderSummary[];
  readonly entries: EntryItem[];
  readonly guides: SetupGuidesResponse | null;
  readonly guideOpen: boolean;
  readonly onGuideOpenChange: (open: boolean) => void;
  readonly createOpen: boolean;
  readonly onCreateOpenChange: (open: boolean) => void;
  readonly onReload: () => Promise<void>;
}

type ChannelGuideKey = "feishu" | "webhook" | "bots";

export function EntriesTab({
  locale,
  schemas,
  projects,
  providers,
  entries,
  guides,
  guideOpen,
  onGuideOpenChange,
  createOpen,
  onCreateOpenChange,
  onReload,
}: EntriesTabProps) {
  const te = UI_TEXT[locale].entries;
  const tb = UI_TEXT[locale].toolbar;
  const cancelLabel = UI_TEXT[locale].connect.cancel;

  const [guideChannel, setGuideChannel] = useState<ChannelGuideKey>("feishu");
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
  const [webhookModalOpen, setWebhookModalOpen] = useState(false);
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
  }, [activeSchema?.name, locale]);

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
      onCreateOpenChange(false);
      toast.success(te.createdToast);
      await onReload();
    } catch (err) {
      toast.error(te.createFailToast, { description: err instanceof Error ? err.message : String(err) });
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
      toast.success(entry.enabled ? te.stoppedToast : te.startedToast);
      await onReload();
    } catch (err) {
      toast.error(te.createFailToast, { description: err instanceof Error ? err.message : String(err) });
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    await apiJson(`/api/reins/entries/${encodeURIComponent(deleteTarget.id)}`, {
      method: "DELETE",
    });
    if (inspectEntry?.id === deleteTarget.id) setInspectEntry(null);
    toast(te.deletedToast, { description: deleteTarget.name });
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
      toast.error(te.createFailToast, { description: err instanceof Error ? err.message : String(err) });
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
      toast.error(te.createFailToast, { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setSimBusy(false);
    }
  }

  const guideStepsByChannel: Record<ChannelGuideKey, GuideStepItem[]> = {
    feishu: [
      {
        id: "f1",
        label: te.fStep1,
        cue: te.fStep1Cue,
        imageSrc: guideImagePath("feishu-step1-official", locale),
        imageAlt: te.fStep1,
        action: (
          <a
            className="reins-link-btn"
            href={locale === "en" ? "https://open.larksuite.com/app" : "https://open.feishu.cn/app"}
            target="_blank"
            rel="noopener"
          >
            {te.fStep1Btn}
          </a>
        ),
      },
      {
        id: "f2",
        label: te.fStep2,
        cue: te.fStep2Cue,
        imageSrc: guideImagePath("feishu-step3-start", locale),
        imageAlt: te.fStep2,
        action: (
          <div className="reins-row">
            <Button
              size="sm"
              onClick={() => void copyAndToast(guides?.feishu.permissionsJson || "", te.copiedPerms)}
            >
              {te.copyPermsBtn}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setPermsModalOpen(true)}>
              {te.fStep2Btn}
            </Button>
          </div>
        ),
      },
      {
        id: "f3",
        label: te.fStep3,
        cue: te.fStep3Cue,
        imageSrc: "/reins/assets/guides/feishu-step4-events.png",
        imageAlt: te.fStep3,
        action: (
          <div className="reins-row">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void copyAndToast("im.message.receive_v1", "im.message.receive_v1")}
            >
              im.message.receive_v1
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void copyAndToast("card.action.trigger", "card.action.trigger")}
            >
              card.action.trigger
            </Button>
          </div>
        ),
      },
    ],
    webhook: [
      {
        id: "w1",
        label: te.wStep1,
        cue: te.wStep1Cue,
        imageSrc: guideImagePath("webhook-step1", locale),
        imageAlt: te.wStep1,
      },
      {
        id: "w2",
        label: te.wStep2,
        cue: te.wStep2Cue,
        action: (
          <Button size="sm" onClick={() => setWebhookModalOpen(true)}>
            {te.wViewExampleBtn}
          </Button>
        ),
      },
    ],
    bots: [
      {
        id: "b1",
        label: te.bStep1,
        cue: te.bStep1Cue,
        imageSrc: guideImagePath("bots-telegram", locale),
        imageAlt: te.bStep1,
      },
      {
        id: "b2",
        label: te.bStep2,
        cue: te.bStep2Cue,
        imageSrc: guideImagePath("bots-slack", locale),
        imageAlt: te.bStep2,
      },
    ],
  };

  const kindOptions: SelectOption[] = schemas.map((s) => ({
    value: s.name,
    label: s.label,
  }));

  const projectOptions: SelectOption[] = [
    { value: "__auto__", label: te.projectAuto },
    ...projects.map((p) => ({ value: p.projectId, label: p.title, description: p.workspaceRoot })),
  ];

  const providerOptions: SelectOption[] = [
    { value: "__auto__", label: te.providerAuto },
    ...providers.map((p) => ({
      value: p.instanceId,
      label: p.displayName || p.instanceId,
      description: p.status,
    })),
  ];

  const webhookCurlExample = `curl -X POST http://127.0.0.1:18789/api/hooks/entry/<ENTRY_ID> \\
  -H "Authorization: Bearer <t3_ek_secret>" \\
  -H "Content-Type: application/json" \\
  -d '{"id":"run_42","event":"ci_failed","source":"github-actions","title":"Typecheck failed"}'`;

  return (
    <div className="reins-stack">
      {createdSecret && (
        <div className="reins-group">
          <div className="reins-setting-row">
            <div style={{ flex: 1, minWidth: 240 }}>
              <TextField label={te.webhookSecretLabel} readOnly copyable value={createdSecret} />
            </div>
            <Button variant="ghost" size="sm" onClick={() => setCreatedSecret(null)}>
              {te.dismissSecret}
            </Button>
          </div>
        </div>
      )}

      {entries.length === 0 ? (
        <div className="reins-group" style={{ padding: "24px 16px" }}>
          <EmptyState
            bare
            title={te.emptyTitle}
            text={te.emptyText}
            action={
              <div className="reins-row">
                <Button size="sm" onClick={() => onCreateOpenChange(true)}>
                  {tb.addChannel}
                </Button>
                <Button variant="secondary" size="sm" onClick={() => onGuideOpenChange(true)}>
                  {tb.guideBtn}
                </Button>
              </div>
            }
          />
        </div>
      ) : (
        <div className="reins-group">
          {entries.map((entry) => {
            const st = entry.runtimeStatus || (entry.enabled ? "enabled" : "stopped");
            const isLive = st === "ws_connected" || st === "running" || entry.enabled;
            return (
              <div key={entry.id} className="reins-channel-row">
                <div className="reins-channel-left">
                  <span className="reins-led" data-state={isLive ? "ok" : "off"} />
                  <span className="reins-channel-name">{entry.name}</span>
                  <Badge size="sm">{entry.kind}</Badge>
                  <Badge size="sm" tone={isLive ? "success" : "neutral"}>
                    {st}
                  </Badge>
                </div>

                <div className="reins-channel-right">
                  <button
                    type="button"
                    className="reins-hook-pill"
                    title={entry.webhookUrl}
                    onClick={() => void copyAndToast(entry.webhookUrl, te.copyHookToast)}
                  >
                    {entry.webhookUrl}
                  </button>
                  <Button
                    size="sm"
                    variant={entry.enabled ? "secondary" : "primary"}
                    onClick={() => void toggleEntry(entry)}
                  >
                    {entry.enabled ? te.stop : te.start}
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => void openInspect(entry)}>
                    {te.inspectBtn}
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => setDeleteTarget(entry)}>
                    {te.deleteBtn}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Dialog
        open={createOpen}
        onOpenChange={onCreateOpenChange}
        width="min(92vw, 520px)"
        title={te.newTitle}
        description={te.newDesc}
      >
        <div className="reins-stack">
          <Select label={te.kindLabel} options={kindOptions} value={kind || null} onChange={setKind} />
          <TextField
            label={te.nameLabel}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={te.namePlaceholder}
          />
          <div className="reins-grid-2">
            <Select label={te.projectLabel} options={projectOptions} value={projectId} onChange={setProjectId} />
            <Select label={te.providerLabel} options={providerOptions} value={providerId} onChange={setProviderId} />
          </div>
          <TextField
            label={te.modelLabel}
            optional={te.modelOptional}
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder={te.modelPlaceholder}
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
          <div className="reins-row" style={{ justifyContent: "flex-end", marginTop: 4 }}>
            <Button variant="secondary" size="sm" onClick={() => onCreateOpenChange(false)}>
              {cancelLabel}
            </Button>
            <Button size="sm" loading={creating} onClick={() => void handleCreate()}>
              {te.createBtn}
            </Button>
          </div>
        </div>
      </Dialog>

      <VisualStepGuide
        locale={locale}
        asModal
        open={guideOpen}
        onOpenChange={onGuideOpenChange}
        title={te.guideTitle}
        description={te.guideDesc}
        topControls={
          <SegmentedControl
            aria-label={te.channelSwitchAria}
            size="sm"
            value={guideChannel}
            onChange={(v) => setGuideChannel(v as ChannelGuideKey)}
            options={[
              { value: "feishu", label: te.channels.feishu },
              { value: "webhook", label: te.channels.webhook },
              { value: "bots", label: te.channels.bots },
            ]}
          />
        }
        headerAction={
          guideChannel === "feishu" ? (
            <div className="reins-row">
              <Button variant="secondary" size="sm" onClick={() => setPromptModalOpen(true)}>
                {te.aiPromptBtn}
              </Button>
              <Button
                size="sm"
                onClick={() => void copyAndToast(guides?.feishu.permissionsJson || "", te.copiedPerms)}
              >
                {te.copyPermsBtn}
              </Button>
            </div>
          ) : undefined
        }
        steps={guideStepsByChannel[guideChannel]}
      />

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title={te.deleteTitle}
        description={`${te.deleteDescPrefix}${deleteTarget?.name || ""}${te.deleteDescSuffix}`}
        confirmLabel={te.confirmDelete}
        cancelLabel={cancelLabel}
        onConfirm={confirmDelete}
      />

      <Dialog
        open={Boolean(inspectEntry)}
        onOpenChange={(open) => {
          if (!open) setInspectEntry(null);
        }}
        size="lg"
        title={`${te.inspectPrefix}${inspectEntry?.name || ""}`}
        description={te.inspectDesc}
      >
        <div className="reins-stack">
          <div className="reins-row">
            <div style={{ flex: 1, minWidth: 220 }}>
              <TextField
                aria-label="Simulate input"
                value={simInput}
                onChange={(e) => setSimInput(e.target.value)}
                placeholder={te.simPlaceholder}
              />
            </div>
            <Button loading={simBusy} onClick={() => void runSimulate()}>
              {te.runSimBtn}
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
        title={te.permsModalTitle}
        description={te.permsModalDesc}
      >
        <div className="reins-stack">
          <CodeBlock
            language="json"
            filename="feishu-permissions.json"
            maxHeight={260}
            code={guides?.feishu.permissionsJson || "{}"}
            onCopy={() => toast.success(te.copiedPerms)}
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
        open={webhookModalOpen}
        onOpenChange={setWebhookModalOpen}
        size="lg"
        title={te.webhookModalTitle}
        description={te.webhookModalDesc}
      >
        <CodeBlock
          language="bash"
          filename="webhook-trigger.sh"
          wrap
          maxHeight={260}
          code={webhookCurlExample}
        />
      </Dialog>

      <Dialog
        open={promptModalOpen}
        onOpenChange={setPromptModalOpen}
        size="lg"
        title={te.promptModalTitle}
        description={te.promptModalDesc}
      >
        <CodeBlock
          language="bash"
          filename="feishu-setup-prompt.txt"
          wrap
          maxHeight={320}
          code={guides?.feishu.defaultAiPrompt || "..."}
          onCopy={() => toast.success(te.copiedPrompt)}
        />
      </Dialog>
    </div>
  );
}

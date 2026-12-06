import * as NodeCrypto from "node:crypto";
import type {
  ProviderApprovalDecision,
  RawAttachmentInput,
  RuntimeMode,
  StoredEntryConnection,
  T3Bridge,
  T3DomainEvent,
  UserInputQuestion,
} from "../../types.ts";
import type { ReinsStore } from "../../store.ts";
import { constantTimeEqualStrings, sha256Hex } from "../schemas.ts";
import { FeishuApiClient, type FeishuMessageItem } from "./api.ts";
import {
  buildReviewFixPrompt,
  buildReviewHandoffPrompt,
  defaultReviewerFor,
  type ReviewRecord,
} from "./autoReview.ts";
import {
  buildCallbackResult,
  buildCardV2,
  buildQuestionCard,
  chunkMarkdownSafe,
  type ChoiceButton,
  type PendingQuestionState,
} from "./cardV2.ts";
import { injectFeishuDeliveryPrompt, publishArtifactsToFeishu } from "./delivery.ts";
import { appendLivingDoc } from "./docs.ts";
import {
  extractIncomingContent,
  extractWorkspaceMentions,
  parseFreeTextQuestionAnswer,
  parseMessage,
  type DispatchPlan,
} from "./router.ts";
import { FeishuWSClient } from "./wsClient.ts";

interface ChatPrefs {
  readonly projectId?: string | undefined;
  readonly harness?: string | undefined;
  readonly model?: string | undefined;
  readonly effort?: string | undefined;
  readonly runtimeMode?: RuntimeMode | undefined;
  readonly pinnedThreadId?: string | undefined;
  readonly autoReview?: boolean | undefined;
  readonly dedicatedGroup?: boolean | undefined;
}

interface ThreadBinding {
  readonly threadId: string;
  readonly providerInstanceId: string;
  readonly projectId: string;
}

interface ActiveWatcher {
  readonly id: string;
  readonly chatId: string;
  readonly threadId: string;
  readonly cardMessageId: string;
  readonly provider: string;
  readonly cancel: () => void;
}

interface PendingApprovalMeta {
  readonly requestId: string;
  readonly threadId: string;
  readonly chatId: string;
  readonly cardMessageId: string;
  readonly title: string;
}

interface ActiveFeishuRuntime {
  readonly conn: StoredEntryConnection;
  readonly api: FeishuApiClient;
  wsClient: FeishuWSClient | null;
  readonly catchUpTimer: ReturnType<typeof setInterval>;
  status: string;
}

const SEEN_MEMORY_TTL_MS = 10 * 60_000;
const SEEN_MEMORY_MAX = 512;
const SEEN_DISK_TTL_MS = 48 * 3600_000;
const SEEN_DISK_MAX = 600;
const CATCHUP_INTERVAL_MS = 45_000;
const STREAM_PATCH_THROTTLE_MS = 3_000;
const IDLE_STALL_MS = 15 * 60_000;
const APPROVAL_STALL_MS = 2 * 3600_000;

function makeId(prefix: string): string {
  return `${prefix}_${NodeCrypto.randomBytes(8).toString("hex")}`;
}

function safeParseJsonObject(raw: string): Record<string, unknown> | null {
  try {
    const parsed: unknown = JSON.parse(raw || "{}");
    return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return null;
  }
}

export class FeishuAdapter {
  private readonly store: ReinsStore;
  private readonly bridge: T3Bridge;
  private readonly runtimes = new Map<string, ActiveFeishuRuntime>();
  private readonly seenMemory = new Map<string, number>();
  private readonly activeWatchers = new Map<string, ActiveWatcher>();
  private readonly pendingApprovals = new Map<string, PendingApprovalMeta>();
  private readonly pendingQuestions = new Map<string, PendingQuestionState>();
  private readonly chatActiveQuestion = new Map<string, string>();
  private readonly reviewRecords = new Map<string, ReviewRecord>();

  syncConnection: (conn: StoredEntryConnection) => Promise<void>;
  stopConnection: (connectionId: string) => Promise<void>;
  stopAll: () => void;
  getRuntimeStatus: (connectionId: string) => string | undefined;
  handleWebhook: (input: {
    readonly conn: StoredEntryConnection;
    readonly rawBody: string;
  }) => Promise<{ readonly status: number; readonly body: Record<string, unknown> }>;

  constructor(store: ReinsStore, bridge: T3Bridge) {
    this.store = store;
    this.bridge = bridge;
    const { runtimes, seenMemory, activeWatchers, pendingApprovals, pendingQuestions, chatActiveQuestion, reviewRecords } = this;

  const markSeen = async (dedupKey: string): Promise<boolean> => {
    const now = Date.now();
    const memTs = seenMemory.get(dedupKey);
    if (memTs !== undefined && now - memTs < SEEN_MEMORY_TTL_MS) {
      return false;
    }
    const persisted = await store.getFeishuState<{ ts: number }>("seen_message", dedupKey);
    if (persisted && now - persisted.ts < SEEN_DISK_TTL_MS) {
      seenMemory.set(dedupKey, now);
      return false;
    }
    seenMemory.set(dedupKey, now);
    if (seenMemory.size > SEEN_MEMORY_MAX) {
      const cutoff = now - SEEN_MEMORY_TTL_MS;
      for (const [k, ts] of seenMemory) {
        if (ts < cutoff) seenMemory.delete(k);
      }
      while (seenMemory.size > SEEN_MEMORY_MAX) {
        const firstKey = seenMemory.keys().next().value;
        if (firstKey) seenMemory.delete(firstKey);
        else break;
      }
    }
    await store.setFeishuState("seen_message", dedupKey, { ts: now });
    await store.pruneFeishuSeenMessages(SEEN_DISK_TTL_MS, SEEN_DISK_MAX);
    return true;
  };

  const getChatPrefs = async (chatId: string): Promise<ChatPrefs> =>
    store.getFeishuState<ChatPrefs>("chat_prefs", chatId) ?? {};

  const updateChatPrefs = async (chatId: string, patch: Partial<ChatPrefs>): Promise<ChatPrefs> => {
    const prev = await getChatPrefs(chatId);
    const next: ChatPrefs = { ...prev, ...patch };
    await store.setFeishuState("chat_prefs", chatId, next);
    return next;
  };

  const bindSession = async (opts: {
    readonly msgId?: string | undefined;
    readonly replyMsgId?: string | undefined;
    readonly rootId?: string | undefined;
    readonly threadKey?: string | undefined;
    readonly chatId: string;
    readonly binding: ThreadBinding;
  }): Promise<void> => {
    if (opts.msgId) store.setFeishuState("msg_to_thread", opts.msgId, opts.binding);
    if (opts.replyMsgId) store.setFeishuState("msg_to_thread", opts.replyMsgId, opts.binding);
    if (opts.rootId) store.setFeishuState("msg_to_thread", opts.rootId, opts.binding);
    if (opts.threadKey) store.setFeishuState("thread_to_thread", opts.threadKey, opts.binding);
    store.setFeishuState("chat_last_thread", opts.chatId, opts.binding);
  };

  const lookupQuotedBinding = async (
    parentId?: string,
    threadKey?: string,
    rootId?: string,
  ): Promise<ThreadBinding | null> => {
    if (parentId) {
      const byParent = await store.getFeishuState<ThreadBinding>("msg_to_thread", parentId);
      if (byParent) return byParent;
    }
    if (threadKey) {
      const byThread = await store.getFeishuState<ThreadBinding>("thread_to_thread", threadKey);
      if (byThread) return byThread;
    }
    if (rootId) {
      const byRoot = await store.getFeishuState<ThreadBinding>("msg_to_thread", rootId);
      if (byRoot) return byRoot;
    }
    return null;
  };

  const listSyncChatIds = async (): Promise<string[]> => {
    const lastThreads = store.listFeishuState<ThreadBinding>("chat_last_thread");
    const projectChats = store.listFeishuState<string>("project_chats");
    const prefsList = store.listFeishuState<ChatPrefs>("chat_prefs");
    const ids = new Set<string>();
    for (const row of lastThreads) ids.add(row.key);
    for (const row of projectChats) {
      if (typeof row.value === "string" && row.value.startsWith("oc_")) ids.add(row.value);
    }
    for (const row of prefsList) {
      if (row.value.dedicatedGroup) ids.add(row.key);
    }
    return [...ids];
  };

  const resolveDeliveryChatIds = async (
    originChatId: string,
    projectId: string,
  ): Promise<string[]> => {
    const out = new Set<string>([originChatId]);
    const bound = await store.getFeishuState<string>("project_chats", projectId);
    if (bound) out.add(bound);
    return [...out];
  };

  const buildHelpCard = (harness: string, prefs: ChatPrefs) =>
    buildCardV2({
      title: "T3 Code · Feishu Console",
      subtitle: `Active provider: ${harness}${prefs.autoReview ? " · Auto-Review ON" : ""}`,
      bodyMd: [
        "**Session & Prompting**",
        "- Direct message or `@bot <prompt>`: start or continue pinned/quoted session",
        "- `new <prompt>` or `/new <prompt>`: force a new T3 Code thread",
        "- `c <prompt>` / `继续 <prompt>`: continue the latest thread in this chat",
        "- `#1 <prompt>` / `#<id> <prompt>`: continue a listed thread",
        "- `sessions` / `list`: list recent threads for this project",
        "",
        "**Projects, Models & Modes**",
        "- `projects` / `项目`: browse projects & open/create dedicated project groups",
        "- `建群 <project|#N>` / `一键建群`: create private `Reins · <project>` group(s)",
        "- `/cd <project>` / `/bind <project>`: switch default project for this chat",
        "- `/use <cc|cx|oc|...>`: switch active provider (`claude`, `codex`, `opencode`, ...)",
        "- `models` / `刷新模型` / `/model <#N|slug> [effort]`: inspect or pick model",
        "- `/mode [full-access|auto-accept-edits|approval-required]`: execution policy",
        "",
        "**Review & Cloud Docs**",
        "- `自动审阅 [on|off]` / `/pipeline <task>`: cross-provider Writer -> Reviewer pipeline",
        "- `审阅` / `review`: run read-only review on the latest thread",
        "- `转飞书文档 [title]` / `/doc [title]`: export output to Feishu Cloud Doc / Sheet",
        "- `sync` / `clear`: sync live thread status or clear pinned session",
      ].join("\n"),
      color: "blue",
      buttons: [
        { label: "Projects · 项目列表", value: { action: "reins_open_projects" } },
        { label: "Models · 切换模型", value: { action: "reins_open_models", harness } },
        {
          label: prefs.autoReview ? "Auto-Review: ON" : "Auto-Review: OFF",
          type: prefs.autoReview ? "primary" : "default",
          value: { action: "reins_toggle_autoreview" },
        },
        { label: "Sync Session · 同步", value: { action: "reins_sync_session" } },
      ],
    });

  const buildProjectsCard = async (chatId: string) => {
    const projects = await bridge.listProjects();
    const threads = await bridge.listThreads(null);
    const prefs = await getChatPrefs(chatId);
    const projectChats = await store.listFeishuState<string>("project_chats");
    const groupMap = new Map(projectChats.map((p) => [p.key, p.value]));
    const countMap = new Map<string, number>();
    for (const t of threads) {
      countMap.set(t.projectId, (countMap.get(t.projectId) ?? 0) + 1);
    }

    const sorted = [...projects].sort(
      (a, b) => (countMap.get(b.projectId) ?? 0) - (countMap.get(a.projectId) ?? 0),
    );
    store.setFeishuState(
      "chat_project_cache",
      chatId,
      sorted.map((p) => p.projectId),
    );

    const lines = sorted.slice(0, 12).map((p, idx) => {
      const cnt = countMap.get(p.projectId) ?? 0;
      const bound = groupMap.has(p.projectId) ? " · 💬 已建群" : "";
      const activeMark = prefs.projectId === p.projectId ? " **[当前]**" : "";
      return `**#${idx + 1} ${p.title}**${activeMark}${bound}\n\`${p.workspaceRoot}\` (${cnt} threads)`;
    });

    const buttons: ChoiceButton[] = sorted.slice(0, 6).map((p, idx) => ({
      label: `建群 #${idx + 1} ${p.title.slice(0, 12)}`,
      value: { action: "reins_open_project_group", chat_id: chatId, project_key: p.projectId },
    }));
    buttons.push({
      label: "一键建群 (Top 6)",
      type: "primary",
      value: { action: "reins_sync_project_groups", chat_id: chatId },
    });

    return buildCardV2({
      title: `Projects · ${sorted.length} 个项目`,
      subtitle: "点击建群或使用 `/cd <#N|name>` 切换项目",
      bodyMd: lines.length > 0 ? lines.join("\n\n") : "暂无项目，请先在 T3 Code 中添加项目。",
      color: "blue",
      buttons,
    });
  };

  const buildModelsCard = async (chatId: string, requestedHarness: string, refresh: boolean) => {
    const providers = await bridge.listProviders(refresh);
    const prefs = await getChatPrefs(chatId);
    const targetHarness = requestedHarness || prefs.harness || "";
    const enabled = providers.filter((p) => p.enabled && p.installed);
    const pool = enabled.length > 0 ? enabled : providers.filter((p) => p.enabled);
    const provider =
      pool.find(
        (p) =>
          p.instanceId.toLowerCase() === targetHarness.toLowerCase() ||
          p.driver.toLowerCase() === targetHarness.toLowerCase(),
      ) ?? pool[0];

    if (!provider) {
      return buildCardV2({
        title: "Models · 无可用 Provider",
        bodyMd: "当前未检测到启用的 Provider，请在 T3 Code Settings > Providers 中启用。",
        color: "orange",
      });
    }

    const models = provider.models.slice(0, 12);
    await store.setFeishuState("chat_model_cache", chatId, {
        harness: provider.instanceId,
        models: models.map((m) => m.slug),
      });

    const lines = models.map((m, idx) => {
      const currentMark = prefs.model === m.slug || (!prefs.model && m.isDefault) ? " ✅" : "";
      return `**#${idx + 1}** \`${m.slug}\`: ${m.name}${currentMark}`;
    });

    const buttons: ChoiceButton[] = models.slice(0, 6).map((m, idx) => ({
      label: `#${idx + 1} ${(m.shortName || m.name || m.slug).slice(0, 16)}`,
      type: prefs.model === m.slug ? "primary" : "default",
      value: {
        action: "reins_select_model",
        chat_id: chatId,
        harness: provider.instanceId,
        model: m.slug,
        effort: prefs.effort ?? "",
      },
    }));
    buttons.push({
      label: "刷新模型 · Refresh",
      value: { action: "reins_refresh_models", chat_id: chatId, harness: provider.instanceId },
    });

    return buildCardV2({
      title: `Models · ${provider.displayName || provider.instanceId}`,
      subtitle: `Current: ${prefs.model || "default"}${prefs.effort ? ` (${prefs.effort})` : ""}`,
      bodyMd:
        lines.length > 0
          ? lines.join("\n")
          : "该 Provider 暂未列出模型，可直接 `/model <slug>` 指定。",
      color: "blue",
      buttons,
    });
  };

  const buildModeCard = (chatId: string, currentMode: RuntimeMode) => {
    const modes: ReadonlyArray<{
      readonly id: RuntimeMode;
      readonly label: string;
      readonly desc: string;
    }> = [
      { id: "full-access", label: "Full Access (自动执行)", desc: "无需逐条审批工具调用" },
      {
        id: "auto-accept-edits",
        label: "Auto-Accept Edits",
        desc: "自动批准文件修改，危险命令仍询问",
      },
      {
        id: "approval-required",
        label: "Approval Required (HITL)",
        desc: "关键工具执行需飞书卡片审批",
      },
    ];
    return buildCardV2({
      title: "Execution Mode · 权限模式",
      subtitle: `Current: ${currentMode}`,
      bodyMd: modes
        .map((m) => `- \`${m.id}\`${m.id === currentMode ? " ✅" : ""}: ${m.desc}`)
        .join("\n"),
      color: "blue",
      buttons: modes.map((m) => ({
        label: m.label,
        type: m.id === currentMode ? "primary" : "default",
        value: { action: "reins_select_mode", chat_id: chatId, mode: m.id },
      })),
    });
  };

  const ensureProjectGroup = async (
    api: FeishuApiClient,
    originChatId: string,
    projectIdOrQuery: string,
  ): Promise<{ readonly chatId: string; readonly projectTitle: string }> => {
    const project = await bridge.resolveProject(projectIdOrQuery);
    const existingChatId = await store.getFeishuState<string>("project_chats", project.projectId);
    if (existingChatId) {
      const check = await api.getChatStatus(existingChatId);
      if (check.active) {
        return { chatId: existingChatId, projectTitle: project.title };
      }
    }

    const openId = await store.getFeishuState<string>("last_user_open_id", "owner");
    const newChatId = await api.createProjectGroup(`Reins · ${project.title}`, openId ?? undefined);
    await store.setFeishuState("project_chats", project.projectId, newChatId);
    await updateChatPrefs(newChatId, {
      projectId: project.projectId,
      dedicatedGroup: true,
    });

    const threads = await bridge.listThreads(project.projectId);
    const recent = threads.slice(0, 4);
    store.setFeishuState(
      "chat_list_cache",
      newChatId,
      recent.map((t) => t.id),
    );
    const buttons: ChoiceButton[] = recent.map((t, idx) => ({
      label: `绑定会话 #${idx + 1}`,
      value: {
        action: "reins_bind_session",
        chat_id: newChatId,
        session_id: t.id,
        harness: "",
        scope: project.projectId,
        title: t.title,
      },
    }));
    buttons.push({
      label: "查看/切换模型 · Models",
      value: { action: "reins_open_models", chat_id: newChatId, harness: "" },
    });

    const welcomeCard = buildCardV2({
      title: `Project · ${project.title}`,
      subtitle: project.workspaceRoot,
      bodyMd: [
        `专属项目群已就绪！在此群中发送消息无需 \`@bot\`，将自动路由至项目 **${project.title}**。`,
        recent.length > 0
          ? `\n**最近会话**：\n${recent.map((t, i) => `#${i + 1} \`${t.id.slice(0, 14)}\` ${t.title}`).join("\n")}`
          : "",
      ].join("\n"),
      color: "green",
      buttons,
    });
    await api.replyCard(newChatId, undefined, welcomeCard).catch(() => undefined);

    if (originChatId !== newChatId) {
      await api
        .replyCard(
          originChatId,
          undefined,
          buildCardV2({
            title: `项目群已就绪 · ${project.title}`,
            bodyMd: `群 ID: \`${newChatId}\`\n已自动绑定项目 \`${project.workspaceRoot}\`。`,
            color: "green",
          }),
        )
        .catch(() => undefined);
    }
    return { chatId: newChatId, projectTitle: project.title };
  };

  const watchThreadRun = (opts: {
    readonly conn: StoredEntryConnection;
    readonly api: FeishuApiClient;
    readonly chatId: string;
    readonly cardMessageId: string;
    readonly threadId: string;
    readonly runId: string | null;
    readonly projectId: string;
    readonly workspaceRoot: string;
    readonly provider: string;
    readonly prompt: string;
    readonly stageLabel?: string | undefined;
    readonly autoReview?: boolean | undefined;
    readonly reviewMeta?: {
      readonly writerProvider: string;
      readonly writerThreadId: string;
      readonly isReviewStage: boolean;
      readonly isFixStage: boolean;
    };
  }) => {
    const watcherKey = `${opts.chatId}:${opts.threadId}`;
    const existing = activeWatchers.get(watcherKey);
    if (existing) {
      existing.cancel();
      void opts.api
        .patchCard(
          existing.cardMessageId,
          buildCardV2({
            title: `Merged · ${existing.provider}`,
            bodyMd: "已有新消息接管此会话的输出流。",
            color: "neutral",
          }),
        )
        .catch(() => undefined);
    }

    const watcherId = makeId("watch");
    let stopped = false;
    let lastText = "";
    let toolCount = 0;
    let lastPatchedAt = 0;
    let lastActivityAt = Date.now();
    let waitingApproval = false;
    let currentRunId = opts.runId;
    let settled = false;
    const seenRequests = new Set<string>();

    const abortController = new AbortController();
    let unsubDomain: (() => void) | null = null;
    const cancel = () => {
      if (stopped) return;
      stopped = true;
      abortController.abort();
      clearInterval(periodicTimer);
      unsubDomain?.();
      unsubDomain = null;
      if (activeWatchers.get(watcherKey)?.id === watcherId) {
        activeWatchers.delete(watcherKey);
      }
    };

    activeWatchers.set(watcherKey, {
      id: watcherId,
      chatId: opts.chatId,
      threadId: opts.threadId,
      cardMessageId: opts.cardMessageId,
      provider: opts.provider,
      cancel,
    });

    const handleRuntimeRequest = async (
      requestId: string,
      kind: string,
      title: string,
      bodyMd: string,
      questions?: ReadonlyArray<UserInputQuestion>,
    ) => {
      if (seenRequests.has(requestId) || stopped) return;
      seenRequests.add(requestId);
      waitingApproval = true;
      lastActivityAt = Date.now();

      if (kind === "user_input" && questions && questions.length > 0) {
        const state: PendingQuestionState = {
          approvalId: requestId,
          threadId: opts.threadId,
          chatId: opts.chatId,
          messageId: "",
          questions,
          answers: {},
          multiDrafts: {},
          createdAt: Date.now(),
        };
        const sentId = await opts.api
          .replyCard(opts.chatId, opts.cardMessageId || undefined, buildQuestionCard(state, false))
          .catch(() => "");
        const fullState: PendingQuestionState = { ...state, messageId: sentId };
        pendingQuestions.set(requestId, fullState);
        chatActiveQuestion.set(opts.chatId, requestId);
        return;
      }

      const approvalCard = buildCardV2({
        title: `需要审批 · ${title}`,
        subtitle: `Thread ${opts.threadId.slice(0, 12)}`,
        bodyMd,
        color: "orange",
        approval: { approvalId: requestId },
      });
      const sentId = await opts.api
        .replyCard(opts.chatId, opts.cardMessageId || undefined, approvalCard)
        .catch(() => "");
      pendingApprovals.set(requestId, {
        requestId,
        threadId: opts.threadId,
        chatId: opts.chatId,
        cardMessageId: sentId,
        title,
      });
    };

    const finalizeRun = async (status: string) => {
      if (settled || stopped) return;
      settled = true;
      cancel();

      const projection = await bridge.getThreadProjection(opts.threadId).catch(
        () => null,
      );
      const finalAssistant = projection
        ? ([...projection.messages]
            .reverse()
            .find((m) => m.role === "assistant" && m.text.trim().length > 0)?.text ?? lastText)
        : lastText;

      const outputText = finalAssistant.trim() || `(Run ${status})`;

      if (opts.reviewMeta?.isReviewStage) {
        const reviewRunId = currentRunId || makeId("rev");
        reviewRecords.set(reviewRunId, {
          reviewRunId,
          chatId: opts.chatId,
          writerProvider: opts.reviewMeta.writerProvider,
          writerThreadId: opts.reviewMeta.writerThreadId,
          reviewerProvider: opts.provider,
          reviewThreadId: opts.threadId,
          projectId: opts.projectId,
          reviewOutput: outputText,
          createdAt: Date.now(),
        });
        if (reviewRecords.size > 128) {
          const oldest = [...reviewRecords.keys()].slice(0, reviewRecords.size - 96);
          for (const k of oldest) reviewRecords.delete(k);
        }
        const changesRequested = /CHANGES_REQUESTED/i.test(outputText);
        const chunks = chunkMarkdownSafe(outputText, 3200);
        await opts.api
          .patchCard(
            opts.cardMessageId,
            buildCardV2({
              title: `Review Complete · ${opts.provider}`,
              subtitle: changesRequested ? "Changes Requested" : "Review Passed",
              bodyMd: chunks[0] ?? outputText,
              color: changesRequested ? "orange" : "green",
              buttons: [
                {
                  label: `一键让 ${opts.reviewMeta.writerProvider} 修复`,
                  type: "primary",
                  value: {
                    action: "reins_apply_review_fix",
                    chat_id: opts.chatId,
                    review_run_id: reviewRunId,
                  },
                },
                {
                  label: "忽略 / 通过 · Dismiss",
                  value: {
                    action: "reins_dismiss_review",
                    chat_id: opts.chatId,
                    review_run_id: reviewRunId,
                  },
                },
              ],
            }),
          )
          .catch(() => undefined);
        return;
      }

      let deliveredDocs: Awaited<ReturnType<typeof publishArtifactsToFeishu>> = [];
      if (status === "completed") {
        const deliveryChats = await resolveDeliveryChatIds(opts.chatId, opts.projectId);
        const userOpenId = await store.getFeishuState<string>("last_user_open_id", "owner");
        deliveredDocs = await publishArtifactsToFeishu({
          api: opts.api,
          chatIds: deliveryChats,
          userOpenId: userOpenId ?? undefined,
          prompt: opts.prompt,
          outputText,
          workspaceRoot: opts.workspaceRoot,
        }).catch(() => []);

        const livingToken =
          typeof opts.conn.config.living_doc_token === "string"
            ? opts.conn.config.living_doc_token.trim()
            : "";
        if (livingToken) {
          await appendLivingDoc(
            opts.api,
            livingToken,
            `${opts.provider} · ${opts.threadId.slice(0, 12)}`,
            outputText,
          ).catch(() => undefined);
        }
      }

      const fallbackNotices = deliveredDocs
        .map((d) => d.fallbackNotice)
        .filter((x): x is string => Boolean(x));
      const fullBody =
        fallbackNotices.length > 0
          ? `${outputText}\n\n---\n${fallbackNotices.join("\n")}`
          : outputText;

      const chunks = chunkMarkdownSafe(fullBody, 3200);
      const color =
        status === "completed"
          ? "green"
          : status === "cancelled" || status === "interrupted"
            ? "orange"
            : "red";
      const titlePrefix = opts.reviewMeta?.isFixStage
        ? "Fix Completed"
        : opts.stageLabel
          ? opts.stageLabel
          : status === "completed"
            ? "Completed"
            : status === "cancelled" || status === "interrupted"
              ? "Cancelled"
              : "Error";

      const buttons: ChoiceButton[] = [];
      for (const doc of deliveredDocs.slice(0, 4)) {
        if (doc.url) {
          buttons.push({
            label: `${doc.kind === "sheet" ? "📊" : "📄"} ${doc.title.slice(0, 18)}`,
            type: "primary",
            url: doc.url,
          });
        }
      }
      if (status === "completed") {
        const providers = await bridge.listProviders(false);
        const revProvider = defaultReviewerFor(opts.provider, providers);
        buttons.push({
          label: `让 ${revProvider} Review 改动`,
          value: {
            action: "reins_trigger_review",
            chat_id: opts.chatId,
            source_harness: opts.provider,
            source_session_id: opts.threadId,
            root_id: opts.projectId,
            reviewer_harness: revProvider,
          },
        });
        if (!deliveredDocs.some((d) => d.url)) {
          buttons.push({
            label: "生成飞书云文档",
            value: {
              action: "reins_export_feishu_doc",
              chat_id: opts.chatId,
              harness: opts.provider,
              session_id: opts.threadId,
              root_id: opts.projectId,
            },
          });
        }
      }

      const firstTitle = `${titlePrefix} · ${opts.provider}${chunks.length > 1 ? ` (1/${chunks.length})` : ""}`;
      await opts.api
        .patchCard(
          opts.cardMessageId,
          buildCardV2({
            title: firstTitle,
            subtitle: `Thread ${opts.threadId.slice(0, 12)} · ${toolCount} tool(s)`,
            bodyMd: chunks[0] ?? outputText,
            color,
            buttons,
          }),
        )
        .catch(() => undefined);

      for (let i = 1; i < chunks.length; i += 1) {
        const replyMid = await opts.api
          .replyCard(
            opts.chatId,
            opts.cardMessageId,
            buildCardV2({
              title: `${titlePrefix} · ${opts.provider} (${i + 1}/${chunks.length})`,
              bodyMd: chunks[i]!,
              color,
            }),
          )
          .catch(() => "");
        if (replyMid) {
          await bindSession({
            replyMsgId: replyMid,
            chatId: opts.chatId,
            binding: {
              threadId: opts.threadId,
              providerInstanceId: opts.provider,
              projectId: opts.projectId,
            },
          });
        }
      }

      if (status === "completed" && opts.autoReview && !opts.reviewMeta?.isReviewStage) {
        await triggerReviewForThread(
          opts.conn,
          opts.api,
          opts.chatId,
          opts.threadId,
          opts.provider,
          opts.projectId,
          undefined,
          opts.cardMessageId,
        );
      }
    };

    const periodicTimer = setInterval(() => {
      if (stopped || settled) return;
      const now = Date.now();
      const stallThreshold = waitingApproval ? APPROVAL_STALL_MS : IDLE_STALL_MS;
      if (now - lastActivityAt > stallThreshold) {
        stopped = true;
        clearInterval(periodicTimer);
        void opts.api
          .patchCard(
            opts.cardMessageId,
            buildCardV2({
              title: `Stalled · ${opts.provider}`,
              subtitle: `Thread ${opts.threadId.slice(0, 12)}`,
              bodyMd: lastText
                ? `${lastText.slice(-1800)}\n\n⚠️ 长时间无新事件，可能正在等待响应或已中断。`
                : "⚠️ 长时间无新事件，可点击下方按钮同步、继续或停止。",
              color: "orange",
              buttons: [
                {
                  label: "Sync · 同步",
                  type: "primary",
                  value: {
                    action: "reins_sync_session",
                    chat_id: opts.chatId,
                    session_id: opts.threadId,
                    harness: opts.provider,
                    root_id: opts.projectId,
                  },
                },
                {
                  label: "Resume · 继续",
                  value: {
                    action: "reins_resume_session",
                    chat_id: opts.chatId,
                    session_id: opts.threadId,
                    harness: opts.provider,
                    root_id: opts.projectId,
                  },
                },
                {
                  label: "Stop · 停止",
                  type: "danger",
                  value: {
                    action: "reins_stop_session",
                    chat_id: opts.chatId,
                    session_id: opts.threadId,
                    run_id: currentRunId ?? "",
                  },
                },
              ],
            }),
          )
          .catch(() => undefined);
        return;
      }

      if (now - lastPatchedAt >= STREAM_PATCH_THROTTLE_MS && (lastText || toolCount > 0)) {
        lastPatchedAt = now;
        const preview = lastText
          ? (chunkMarkdownSafe(lastText, 2800).at(-1) ?? lastText)
          : `⚙️ 正在执行中 · 已调用 ${toolCount} 个工具`;
        void opts.api
          .patchCard(
            opts.cardMessageId,
            buildCardV2({
              title: `${lastText ? "Streaming" : "Running"} · ${opts.provider}`,
              subtitle: `Thread ${opts.threadId.slice(0, 12)} · ${toolCount} tool(s)`,
              bodyMd: preview,
              color: "blue",
            }),
          )
          .catch(() => undefined);
      }
    }, 2_000);

    void bridge.watchThread(opts.threadId).catch(() => undefined);

    const handleDomainEvent = async (event: T3DomainEvent) => {
      if (event.threadId !== opts.threadId || stopped || settled) return;
      lastActivityAt = Date.now();
      const payload = event.payload;

      if (event.type === "message.updated" && payload.role === "assistant") {
        const text = typeof payload.text === "string" ? payload.text : "";
        if (text.trim()) {
          lastText = text;
        }
      } else if (event.type === "turn-item.updated") {
        const itemType = typeof payload.type === "string" ? payload.type : "";
        if (itemType === "assistant_message") {
          const text = typeof payload.text === "string" ? payload.text : "";
          if (text.trim()) {
            lastText = text;
          }
        } else if (
          itemType === "command_execution" ||
          itemType === "file_change" ||
          itemType === "web_search" ||
          itemType === "file_search"
        ) {
          toolCount += 1;
        } else if (itemType === "approval_request") {
          const reqId = String(payload.requestId ?? "");
          const reqKind = String(payload.requestKind ?? "approval");
          const promptText =
            (typeof payload.prompt === "string" && payload.prompt) ||
            (typeof payload.reason === "string" && payload.reason) ||
            "请确认是否允许该工具调用。";
          await handleRuntimeRequest(reqId, reqKind, reqKind, promptText);
        } else if (itemType === "user_input_request") {
          const reqId = String(payload.requestId ?? "");
          const questions = Array.isArray(payload.questions)
            ? (payload.questions as UserInputQuestion[])
            : undefined;
          await handleRuntimeRequest(
            reqId,
            "user_input",
            "User Input",
            "请回答以下问题以继续执行。",
            questions,
          );
        }
      } else if (event.type === "runtime-request.updated") {
        const st = String(payload.status ?? "");
        if (st === "resolved" || st === "cancelled" || st === "expired") {
          waitingApproval = false;
        }
      } else if (event.type === "run.updated") {
        currentRunId = typeof payload.id === "string" ? payload.id : currentRunId;
        const st = String(payload.status ?? "");
        if (
          st === "completed" ||
          st === "failed" ||
          st === "cancelled" ||
          st === "interrupted" ||
          st === "rolled_back"
        ) {
          clearInterval(periodicTimer);
          unsubDomain?.();
          unsubDomain = null;
          if (activeWatchers.get(watcherKey)?.id === watcherId) {
            activeWatchers.delete(watcherKey);
          }
          await finalizeRun(st);
        }
      }
    };

    unsubDomain = bridge.onDomainEvent((event) => {
      void handleDomainEvent(event);
    });
  };

  const triggerReviewForThread = async (
    conn: StoredEntryConnection,
    api: FeishuApiClient,
    chatId: string,
    writerThreadId: string,
    writerProvider: string,
    projectId: string,
    requestedReviewer?: string,
    replyToMsgId?: string,
  ) => {
    const projection = await bridge.getThreadProjection(writerThreadId);
    const project = await bridge.resolveProject(projectId);
    const providers = await bridge.listProviders(false);
    const reviewer = requestedReviewer || defaultReviewerFor(writerProvider, providers);
    const reviewPrompt = buildReviewHandoffPrompt({
      projection,
      workspaceRoot: project.workspaceRoot,
      writerProvider,
    });

    const stageCardId = await api
      .replyCard(
        chatId,
        replyToMsgId,
        buildCardV2({
          title: `Stage 2/2 · Reviewing with ${reviewer}`,
          subtitle: `Reviewing ${writerProvider} (${writerThreadId.slice(0, 12)})`,
          bodyMd: "⚙️ 正在进行只读代码审阅…",
          color: "blue",
        }),
      )
      .catch(() => "");

    const launched = await bridge.startOrContinueThread({
        projectId: project.projectId,
        title: `Review · ${projection.thread.title}`,
        prompt: reviewPrompt,
        requestedHarness: reviewer,
        runtimeMode: "approval-required",
        interactionMode: "plan",
      });

    watchThreadRun({
      conn,
      api,
      chatId,
      cardMessageId: stageCardId,
      threadId: launched.threadId,
      runId: launched.runId,
      projectId: launched.projectId,
      workspaceRoot: launched.workspaceRoot,
      provider: launched.providerInstanceId,
      prompt: reviewPrompt,
      reviewMeta: {
        writerProvider,
        writerThreadId,
        isReviewStage: true,
        isFixStage: false,
      },
    });
  };

  const handleParsedMessage = async (
    conn: StoredEntryConnection,
    api: FeishuApiClient,
    msg: {
      readonly messageId: string;
      readonly rootId?: string | undefined;
      readonly parentId?: string | undefined;
      readonly threadKey?: string | undefined;
      readonly chatId: string;
      readonly chatType: string;
      readonly senderOpenId?: string | undefined;
      readonly msgType: string;
      readonly rawContent: string;
      readonly hasMentions?: boolean | undefined;
    },
  ): Promise<void> => {
    if (msg.senderOpenId) {
      await store.setFeishuState("last_user_open_id", "owner", msg.senderOpenId);
    }

    const allowedRaw =
      typeof conn.config.allowed_chats === "string" ? conn.config.allowed_chats.trim() : "";
    if (allowedRaw) {
      const allowedSet = new Set(
        allowedRaw
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      );
      if (!allowedSet.has(msg.chatId)) return;
    }

    const prefs = await getChatPrefs(msg.chatId);
    const extracted = extractIncomingContent(msg.msgType, msg.rawContent);
    const addressed =
      msg.chatType === "p2p" ||
      Boolean(prefs.dedicatedGroup) ||
      Boolean(msg.hasMentions) ||
      extracted.mentioned;

    if (!addressed && !extracted.text.startsWith("/")) {
      return;
    }

    // Intercept free-text / numeric answers for active multi-question cards in this chat.
    const activeQId = chatActiveQuestion.get(msg.chatId);
    if (activeQId && extracted.resources.length === 0 && extracted.text) {
      const qState = pendingQuestions.get(activeQId);
      if (qState) {
        const cleanLower = extracted.text.trim().toLowerCase();
        if (cleanLower === "clear" || cleanLower === "/clear" || cleanLower === "/new") {
          pendingQuestions.delete(activeQId);
          chatActiveQuestion.delete(msg.chatId);
          await bridge.dismissUserInput({ threadId: qState.threadId, requestId: qState.approvalId }).catch(() => undefined);
          await api.replyCard(
            msg.chatId,
            msg.messageId,
            buildCardV2({
              title: "已取消待回答问题",
              bodyMd: "可以发送新的指令。",
              color: "neutral",
            }),
          );
          return;
        }
        const nextQuestion = qState.questions.find((q) => qState.answers[q.id] === undefined);
        if (nextQuestion) {
          const parsedAns = parseFreeTextQuestionAnswer(nextQuestion, extracted.text);
          if (parsedAns !== null) {
            const nextAnswers = { ...qState.answers, [nextQuestion.id]: parsedAns };
            const updated: PendingQuestionState = { ...qState, answers: nextAnswers };
            const allDone = updated.questions.every((q) => updated.answers[q.id] !== undefined);
            pendingQuestions.set(activeQId, updated);
            if (updated.messageId) {
              await api
                .patchCard(updated.messageId, buildQuestionCard(updated, allDone))
                .catch(() => undefined);
            }
            if (allDone) {
              pendingQuestions.delete(activeQId);
              chatActiveQuestion.delete(msg.chatId);
              await bridge.respondToRuntimeRequest({
                  threadId: updated.threadId,
                  requestId: updated.approvalId,
                  answers: updated.answers,
                }).catch(() => undefined);
            }
            return;
          }
        }
      }
    }

    const quoted = await lookupQuotedBinding(msg.parentId, msg.threadKey, msg.rootId);
    const defaultHarness = prefs.harness || conn.providerInstanceId || "codex";
    const plan: DispatchPlan = parseMessage(extracted.text, quoted, defaultHarness, addressed);

    if (plan.action === "help") {
      await api.replyCard(msg.chatId, msg.messageId, buildHelpCard(plan.harness, prefs));
      return;
    }

    if (plan.action === "hosts") {
      const providers = await bridge.listProviders(false);
      const projects = await bridge.listProjects();
      const lines = [
        `**Projects**: ${projects.length}`,
        `**Providers**: ${
          providers
            .filter((p) => p.enabled)
            .map((p) => `\`${p.instanceId}\` (${p.status})`)
            .join(", ") || "none"
        }`,
        `**Chat Project**: ${prefs.projectId || conn.projectId || "(first project)"}`,
        `**Chat Provider**: ${defaultHarness} · Model: ${prefs.model || "default"}`,
        `**Mode**: ${prefs.runtimeMode || "full-access"} · Auto-Review: ${prefs.autoReview ? "ON" : "OFF"}`,
      ];
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({ title: "T3 Code Status", bodyMd: lines.join("\n"), color: "blue" }),
      );
      return;
    }

    if (plan.action === "roots" || plan.action === "projects") {
      const card = await buildProjectsCard(msg.chatId);
      await api.replyCard(msg.chatId, msg.messageId, card);
      return;
    }

    if (plan.action === "project_group") {
      const rawArg = (plan.arg ?? "").trim();
      let target = rawArg;
      if (/^#\d+$/.test(rawArg)) {
        const idx = Number.parseInt(rawArg.slice(1), 10) - 1;
        const cached = await store.getFeishuState<string[]>("chat_project_cache", msg.chatId);
        if (cached && cached[idx]) target = cached[idx]!;
      }
      await ensureProjectGroup(api, msg.chatId, target);
      return;
    }

    if (plan.action === "sync_projects") {
      const projects = await bridge.listProjects();
      const created: string[] = [];
      for (const proj of projects.slice(0, 6)) {
        const res = await ensureProjectGroup(api, msg.chatId, proj.projectId).catch(() => null);
        if (res) created.push(`- **${res.projectTitle}** (\`${res.chatId}\`)`);
      }
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: `已同步 ${created.length} 个项目群`,
          bodyMd: created.join("\n") || "未创建新群。",
          color: "green",
        }),
      );
      return;
    }

    if (plan.action === "bind_project" || plan.action === "cd") {
      const rawArg = (plan.arg ?? "").trim();
      let query = rawArg;
      if (/^#\d+$/.test(rawArg)) {
        const idx = Number.parseInt(rawArg.slice(1), 10) - 1;
        const cached = await store.getFeishuState<string[]>("chat_project_cache", msg.chatId);
        if (cached && cached[idx]) query = cached[idx]!;
      }
      const proj = await bridge.resolveProject(query);
      await updateChatPrefs(msg.chatId, { projectId: proj.projectId });
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: `已切换项目 · ${proj.title}`,
          bodyMd: `\`${proj.workspaceRoot}\``,
          color: "green",
        }),
      );
      return;
    }

    if (plan.action === "use") {
      const selection = await bridge.resolveModelSelection({ requestedHarness: plan.harness });
      await updateChatPrefs(msg.chatId, { harness: selection.instanceId, model: undefined });
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: `已切换 Provider · ${selection.instanceId}`,
          bodyMd: `默认模型将使用 \`${selection.model}\`。`,
          color: "green",
        }),
      );
      return;
    }

    if (plan.action === "models") {
      const card = await buildModelsCard(msg.chatId, plan.harness, Boolean(plan.refreshModels));
      await api.replyCard(msg.chatId, msg.messageId, card);
      return;
    }

    if (plan.action === "model") {
      const parts = (plan.arg ?? "").trim().split(/\s+/).filter(Boolean);
      const first = parts[0] ?? "";
      const effort = parts[1] ?? "";
      if (!first || first === "reset" || first === "default" || first === "auto") {
        await updateChatPrefs(msg.chatId, { model: undefined, effort: undefined });
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: "已重置为默认模型",
            bodyMd: "使用 Provider 默认模型。",
            color: "green",
          }),
        );
        return;
      }
      let modelSlug = first;
      let nextHarness = prefs.harness;
      if (/^#\d+$/.test(first)) {
        const idx = Number.parseInt(first.slice(1), 10) - 1;
        const cached = store.getFeishuState<{ harness: string; models: string[] }>(
          "chat_model_cache",
          msg.chatId,
        );
        if (cached && cached.models[idx]) {
          modelSlug = cached.models[idx]!;
          nextHarness = cached.harness;
        }
      }
      await updateChatPrefs(msg.chatId, {
        ...(nextHarness ? { harness: nextHarness } : {}),
        model: modelSlug,
        ...(effort ? { effort } : {}),
      });
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: `已切换模型 · ${modelSlug}`,
          bodyMd: effort ? `Reasoning effort: \`${effort}\`` : "已保存到当前会话。",
          color: "green",
        }),
      );
      return;
    }

    if (plan.action === "mode") {
      const arg = (plan.arg ?? "").trim().toLowerCase();
      if (!arg) {
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildModeCard(msg.chatId, prefs.runtimeMode || "full-access"),
        );
        return;
      }
      const nextMode: RuntimeMode =
        arg === "reset" || arg === "full" || arg === "full-access"
          ? "full-access"
          : arg.includes("edit")
            ? "auto-accept-edits"
            : "approval-required";
      await updateChatPrefs(msg.chatId, { runtimeMode: nextMode });
      await api.replyCard(msg.chatId, msg.messageId, buildModeCard(msg.chatId, nextMode));
      return;
    }

    if (plan.action === "quota") {
      const providers = await bridge.listProviders(Boolean(plan.refreshQuota));
      const lines = providers
        .filter((p) => p.enabled)
        .map(
          (p) =>
            `- **${p.displayName || p.instanceId}**: \`${p.status}\` (${p.auth?.label ?? "configured"})`,
        );
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: "Provider Status & Auth",
          bodyMd: lines.join("\n") || "暂无启用中的 Provider。",
          color: "blue",
          buttons: [
            {
              label: "Refresh · 刷新",
              value: { action: "reins_refresh_quota", chat_id: msg.chatId, harness: plan.harness },
            },
          ],
        }),
      );
      return;
    }

    if (plan.action === "autoreview") {
      const arg = (plan.arg ?? "").trim().toLowerCase();
      const next =
        arg === "on" ? true : arg === "off" || arg === "reset" ? false : !prefs.autoReview;
      await updateChatPrefs(msg.chatId, { autoReview: next });
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: `Auto-Review · ${next ? "已开启" : "已关闭"}`,
          bodyMd: next
            ? "Stage 1 完成后将自动触发跨 Provider 只读代码审阅（Stage 2）。"
            : "已恢复单阶段执行模式。",
          color: next ? "green" : "neutral",
          buttons: [
            {
              label: next ? "关闭 Auto-Review" : "开启 Auto-Review",
              value: { action: "reins_toggle_autoreview", chat_id: msg.chatId },
            },
          ],
        }),
      );
      return;
    }

    if (plan.action === "sessions") {
      const targetProjId = prefs.projectId || conn.projectId || null;
      const threads = await bridge.listThreads(targetProjId);
      const slice = threads.slice(0, 10);
      store.setFeishuState(
        "chat_list_cache",
        msg.chatId,
        slice.map((t) => t.id),
      );
      const lines = slice.map(
        (t, idx) =>
          `**#${idx + 1}** \`${t.id.slice(0, 14)}\`: ${t.title}${prefs.pinnedThreadId === t.id ? " 📌" : ""}`,
      );
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: `Threads · ${slice.length} 个最近会话`,
          subtitle: "回复 `#1 <消息>` 可直接追问对应会话",
          bodyMd: lines.join("\n") || "暂无会话。",
          color: "blue",
        }),
      );
      return;
    }

    if (plan.action === "clear") {
      await updateChatPrefs(msg.chatId, { pinnedThreadId: undefined });
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: "已清除会话固定",
          bodyMd: "下一条消息将创建新线程。",
          color: "neutral",
        }),
      );
      return;
    }

    if (plan.action === "sync_session") {
      const last = await store.getFeishuState<ThreadBinding>("chat_last_thread", msg.chatId);
      const targetTid = quoted?.threadId || prefs.pinnedThreadId || last?.threadId;
      if (!targetTid) {
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: "无可同步会话",
            bodyMd: "当前群聊暂无历史线程。",
            color: "neutral",
          }),
        );
        return;
      }
      const proj = await bridge.getThreadProjection(targetTid);
      const latestRun = proj.runs.toSorted((a, b) => b.ordinal - a.ordinal)[0];
      const latestMsg =
        [...proj.messages].reverse().find((m) => m.role === "assistant")?.text ?? "(无输出)";
      const chunks = chunkMarkdownSafe(latestMsg, 3200);
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: `Sync · ${proj.thread.title}`,
          subtitle: `Status: ${latestRun?.status ?? "idle"}`,
          bodyMd: chunks[0] ?? latestMsg,
          color: "blue",
        }),
      );
      return;
    }

    if (plan.action === "review_last") {
      const last = await store.getFeishuState<ThreadBinding>("chat_last_thread", msg.chatId);
      const targetTid = quoted?.threadId || prefs.pinnedThreadId || last?.threadId;
      if (!targetTid) {
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: "无可审阅会话",
            bodyMd: "请先执行一个任务或引用对应卡片。",
            color: "orange",
          }),
        );
        return;
      }
      await triggerReviewForThread(
        conn,
        api,
        msg.chatId,
        targetTid,
        last?.providerInstanceId || defaultHarness,
        last?.projectId || prefs.projectId || conn.projectId || "",
        plan.targetHarness,
        msg.messageId,
      );
      return;
    }

    if (plan.action === "export_doc") {
      const last = await store.getFeishuState<ThreadBinding>("chat_last_thread", msg.chatId);
      const targetTid = quoted?.threadId || prefs.pinnedThreadId || last?.threadId;
      if (!targetTid) {
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: "无可导出内容",
            bodyMd: "请引用消息或先运行一次会话。",
            color: "orange",
          }),
        );
        return;
      }
      const proj = await bridge.getThreadProjection(targetTid);
      const project = await bridge.resolveProject(proj.thread.projectId);
      const content = proj.messages
        .filter((m) => m.role === "assistant" && m.text.trim())
        .slice(-2)
        .map((m) => m.text)
        .join("\n\n---\n\n");
      const userOpenId = await store.getFeishuState<string>("last_user_open_id", "owner");
      const delivered = await publishArtifactsToFeishu({
        api,
        chatIds: await resolveDeliveryChatIds(msg.chatId, project.projectId),
        userOpenId: userOpenId ?? undefined,
        prompt: plan.arg || "导出飞书文档",
        outputText: content || "(empty)",
        workspaceRoot: project.workspaceRoot,
        explicitTitle: plan.arg || proj.thread.title,
        forcePublish: true,
      });
      const buttons: ChoiceButton[] = delivered
        .filter(
          (d): d is typeof d & { readonly url: string } =>
            typeof d.url === "string" && d.url.length > 0,
        )
        .map((d) => ({
          label: `${d.kind === "sheet" ? "📊" : "📄"} ${d.title.slice(0, 18)}`,
          type: "primary",
          url: d.url,
        }));
      await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: "飞书文档导出结果",
          bodyMd:
            delivered
              .map(
                (d) =>
                  `- **${d.title}**${d.url ? `: ${d.url}` : ""}${d.fallbackNotice ? `\n  ${d.fallbackNotice}` : ""}`,
              )
              .join("\n") || "未生成文档。",
          color: buttons.length > 0 ? "green" : "orange",
          buttons,
        }),
      );
      return;
    }

    // Download image/file attachments if present
    const rawAttachments: RawAttachmentInput[] = [];
    for (const res of extracted.resources) {
      const downloaded = await api
        .downloadMessageResource(msg.messageId, res.key, res.type, res.name)
        .catch(() => null);
      if (downloaded) {
        rawAttachments.push({
          name: downloaded.fileName,
          mimeType: downloaded.mimeType,
          bytes: downloaded.bytes,
          isImage: res.type === "image" || downloaded.mimeType.startsWith("image/"),
        });
      }
    }

    let promptText = plan.prompt.trim();
    if (!promptText && rawAttachments.length > 0) {
      promptText = "Please inspect the attached image/file.";
    }
    if (!promptText) {
      await api.replyCard(msg.chatId, msg.messageId, buildHelpCard(plan.harness, prefs));
      return;
    }

    // Resolve continuation thread ID
    let continueThreadId: string | null = null;
    if (plan.mode === "continue_quoted" && plan.sessionId) {
      continueThreadId = plan.sessionId;
    } else if (plan.mode === "continue_index" && plan.sessionIndex) {
      const cached = await store.getFeishuState<string[]>("chat_list_cache", msg.chatId);
      continueThreadId = cached?.[plan.sessionIndex - 1] ?? null;
    } else if (plan.mode === "continue_id" && plan.sessionId) {
      const threads = await bridge.listThreads(prefs.projectId || conn.projectId || null);
      continueThreadId =
        threads.find((t) => t.id === plan.sessionId || t.id.startsWith(plan.sessionId!))?.id ??
        plan.sessionId;
    } else if (plan.mode === "continue_last") {
      const last = await store.getFeishuState<ThreadBinding>("chat_last_thread", msg.chatId);
      continueThreadId = last?.threadId ?? null;
    } else if (plan.mode === "new" && !plan.explicitNew && prefs.pinnedThreadId) {
      continueThreadId = prefs.pinnedThreadId;
    }

    // Handoff action launches fresh thread on targetHarness with prior thread context
    let effectiveHarness = plan.harness;
    if (plan.action === "handoff" && plan.targetHarness) {
      effectiveHarness = plan.targetHarness;
      continueThreadId = null;
    }

    const mentions = extractWorkspaceMentions(promptText);
    if (mentions.length > 0) {
      promptText = `${promptText}\n\n[Referenced workspace paths: ${mentions.join(", ")}]`;
    }
    promptText = injectFeishuDeliveryPrompt(promptText);

    const targetProjectId = prefs.projectId || conn.projectId || null;
    const targetModel = prefs.model || conn.model || null;
    const autoReview = Boolean(plan.autoReview || prefs.autoReview);

    const cardMessageId = await api.replyCard(
      msg.chatId,
      msg.messageId,
      buildCardV2({
        title: `${autoReview ? "Stage 1/2 · " : ""}Running · ${effectiveHarness}`,
        subtitle: continueThreadId ? `Thread ${continueThreadId.slice(0, 12)}` : "New Thread",
        bodyMd: "⚙️ 已提交任务，正在等待执行输出…",
        color: "blue",
      }),
    );

    const launched = await bridge.startOrContinueThread({
        projectId: targetProjectId,
        threadId: continueThreadId,
        prompt: promptText,
        rawAttachments,
        requestedHarness: effectiveHarness,
        requestedModel: targetModel,
        effort: prefs.effort ?? null,
        runtimeMode: prefs.runtimeMode ?? "full-access",
      });

    await bindSession({
      msgId: msg.messageId,
      replyMsgId: cardMessageId,
      rootId: msg.rootId,
      threadKey: msg.threadKey,
      chatId: msg.chatId,
      binding: {
        threadId: launched.threadId,
        providerInstanceId: launched.providerInstanceId,
        projectId: launched.projectId,
      },
    });

    watchThreadRun({
      conn,
      api,
      chatId: msg.chatId,
      cardMessageId,
      threadId: launched.threadId,
      runId: launched.runId,
      projectId: launched.projectId,
      workspaceRoot: launched.workspaceRoot,
      provider: launched.providerInstanceId,
      prompt: promptText,
      stageLabel: autoReview ? "Stage 1/2 Completed" : undefined,
      autoReview,
    });
  };

  const handleCardAction = async (
    conn: StoredEntryConnection,
    api: FeishuApiClient,
    payload: Record<string, unknown>,
  ): Promise<Uint8Array> => {
    const actionObj = (payload.action as Record<string, unknown> | undefined) ?? {};
    const val = (actionObj.value as Record<string, unknown> | undefined) ?? {};
    const actionName = String(val.action ?? "");
    const chatId =
      String(val.chat_id ?? "") ||
      String((payload.context as Record<string, unknown> | undefined)?.open_chat_id ?? "");
    const approvalId = String(val.approval_id ?? "");

    if (
      actionName === "reins_approve" ||
      (approvalId && !actionName.startsWith("reins_answer_question"))
    ) {
      const meta = pendingApprovals.get(approvalId);
      const approved = val.approved !== false;
      const decision: ProviderApprovalDecision =
        (val.decision as ProviderApprovalDecision | undefined) ?? (approved ? "accept" : "decline");
      if (meta) {
        pendingApprovals.delete(approvalId);
        await bridge.respondToRuntimeRequest({
            threadId: meta.threadId,
            requestId: approvalId,
            decision,
          }).catch(() => undefined);
      }
      const card = buildCardV2({
        title: approved ? `Approved · ${decision}` : "Denied · Declined",
        bodyMd: meta ? `工具权限请求（${meta.title}）已处理。` : "已处理审批请求。",
        color: approved ? "green" : "red",
      });
      return buildCallbackResult(
        approved ? "success" : "warning",
        approved ? "已批准" : "已拒绝",
        card,
      );
    }

    if (actionName === "reins_answer_question") {
      const qState = pendingQuestions.get(approvalId);
      if (!qState) {
        return buildCallbackResult("info", "该问题已完成或已过期");
      }

      let nextState = qState;
      if (val.use_recommended === true) {
        const nextAnswers: Record<string, string | string[]> = { ...qState.answers };
        for (const q of qState.questions) {
          if (nextAnswers[q.id] !== undefined) continue;
          const first = q.options[0];
          const chosen = first ? (first.value ?? first.label) : "";
          nextAnswers[q.id] = q.multiSelect ? (chosen ? [chosen] : []) : chosen;
        }
        nextState = { ...qState, answers: nextAnswers };
      } else {
        const qIndex = Number(val.q_index ?? 0);
        const question = qState.questions[qIndex];
        if (!question) {
          return buildCallbackResult("warning", "问题索引无效");
        }
        if (question.multiSelect) {
          if (val.submit_multi === true) {
            const pickedIndices = qState.multiDrafts[qIndex] ?? [];
            const chosen = pickedIndices
              .map((idx) => question.options[idx])
              .filter(Boolean)
              .map((o) => o!.value ?? o!.label);
            nextState = {
              ...qState,
              answers: { ...qState.answers, [question.id]: chosen },
            };
          } else {
            const optIdx = Number(val.opt_index ?? -1);
            const cur = new Set(qState.multiDrafts[qIndex] ?? []);
            if (cur.has(optIdx)) cur.delete(optIdx);
            else if (optIdx >= 0) cur.add(optIdx);
            nextState = {
              ...qState,
              multiDrafts: { ...qState.multiDrafts, [qIndex]: [...cur].sort((a, b) => a - b) },
            };
            pendingQuestions.set(approvalId, nextState);
            return buildCallbackResult("info", "已更新选择", buildQuestionCard(nextState, false));
          }
        } else {
          const optIdx = Number(val.opt_index ?? 0);
          const opt = question.options[optIdx];
          const answerVal =
            typeof val.custom_text === "string"
              ? val.custom_text
              : opt
                ? (opt.value ?? opt.label)
                : "";
          nextState = {
            ...qState,
            answers: { ...qState.answers, [question.id]: answerVal },
          };
        }
      }

      const allDone = nextState.questions.every((q) => nextState.answers[q.id] !== undefined);
      pendingQuestions.set(approvalId, nextState);
      if (allDone) {
        pendingQuestions.delete(approvalId);
        chatActiveQuestion.delete(nextState.chatId);
        await bridge.respondToRuntimeRequest({
            threadId: nextState.threadId,
            requestId: nextState.approvalId,
            answers: nextState.answers,
          }).catch(() => undefined);
      }
      return buildCallbackResult(
        allDone ? "success" : "info",
        allDone ? "已提交全部回答" : "已记录，请继续下一题",
        buildQuestionCard(nextState, allDone),
      );
    }

    if (actionName === "reins_select_model" && chatId) {
      const harness = String(val.harness ?? "");
      const model = String(val.model ?? "");
      const effort = String(val.effort ?? "");
      await updateChatPrefs(chatId, {
        ...(harness ? { harness } : {}),
        ...(model ? { model } : {}),
        ...(effort ? { effort } : {}),
      });
      const card = buildCardV2({
        title: `已切换模型 · ${model}`,
        bodyMd: `Provider: \`${harness || "default"}\``,
        color: "green",
      });
      return buildCallbackResult("success", `已切换至 ${model}`, card);
    }

    if (actionName === "reins_select_mode" && chatId) {
      const mode = String(val.mode ?? "full-access") as RuntimeMode;
      await updateChatPrefs(chatId, { runtimeMode: mode });
      return buildCallbackResult("success", `模式已切换为 ${mode}`, buildModeCard(chatId, mode));
    }

    if (actionName === "reins_open_projects" && chatId) {
      const card = await buildProjectsCard(chatId);
      return buildCallbackResult("info", "已刷新项目列表", card);
    }

    if ((actionName === "reins_open_models" || actionName === "reins_refresh_models") && chatId) {
      const card = await buildModelsCard(
        chatId,
        String(val.harness ?? ""),
        actionName === "reins_refresh_models",
      );
      return buildCallbackResult("info", "模型列表已更新", card);
    }

    if (actionName === "reins_refresh_quota") {
      const providers = await bridge.listProviders(true);
      const card = buildCardV2({
        title: "Provider Status & Auth (Refreshed)",
        bodyMd:
          providers
            .filter((p) => p.enabled)
            .map((p) => `- **${p.displayName || p.instanceId}**: \`${p.status}\``)
            .join("\n") || "无启用 Provider",
        color: "blue",
      });
      return buildCallbackResult("success", "已刷新", card);
    }

    if (actionName === "reins_open_project_group" && chatId) {
      const projectKey = String(val.project_key ?? "");
      void ensureProjectGroup(api, chatId, projectKey).catch(() => undefined);
      return buildCallbackResult("info", "正在创建/打开项目专属群…");
    }

    if (actionName === "reins_sync_project_groups" && chatId) {
      void (async () => {
        const projects = await bridge.listProjects();
        for (const p of projects.slice(0, 6)) {
          await ensureProjectGroup(api, chatId, p.projectId).catch(() => undefined);
        }
      })();
      return buildCallbackResult("info", "正在后台批量建群…");
    }

    if (actionName === "reins_bind_session" && chatId) {
      const sid = String(val.session_id ?? "");
      const title = String(val.title ?? sid.slice(0, 12));
      await updateChatPrefs(chatId, { pinnedThreadId: sid });
      return buildCallbackResult(
        "success",
        `已固定会话 ${title}`,
        buildCardV2({
          title: `Pinned · ${title}`,
          bodyMd: `后续消息将默认续接线程 \`${sid}\`。发送 \`/clear\` 可解除固定。`,
          color: "green",
        }),
      );
    }

    if (actionName === "reins_toggle_autoreview" && chatId) {
      const prefs = await getChatPrefs(chatId);
      const next = !prefs.autoReview;
      await updateChatPrefs(chatId, { autoReview: next });
      return buildCallbackResult(
        "success",
        next ? "已开启 Auto-Review" : "已关闭 Auto-Review",
        buildHelpCard(prefs.harness || conn.providerInstanceId || "codex", {
          ...prefs,
          autoReview: next,
        }),
      );
    }

    if (actionName === "reins_trigger_review" && chatId) {
      const srcThread = String(val.source_session_id ?? "");
      const srcHarness = String(val.source_harness ?? "");
      const rootId = String(val.root_id ?? "");
      const revHarness = String(val.reviewer_harness ?? "");
      void triggerReviewForThread(
        conn,
        api,
        chatId,
        srcThread,
        srcHarness,
        rootId,
        revHarness,
      ).catch(() => undefined);
      return buildCallbackResult("info", "已发起代码审阅…");
    }

    if (actionName === "reins_apply_review_fix" && chatId) {
      const reviewRunId = String(val.review_run_id ?? "");
      const rec = reviewRecords.get(reviewRunId);
      if (!rec) {
        return buildCallbackResult("warning", "审阅记录已过期");
      }
      void (async () => {
        const fixPrompt = buildReviewFixPrompt(rec.reviewOutput, rec.reviewerProvider);
        const cardId = await api.replyCard(
          chatId,
          undefined,
          buildCardV2({
            title: `Fixing · ${rec.writerProvider}`,
            subtitle: `Thread ${rec.writerThreadId.slice(0, 12)}`,
            bodyMd: "⚙️ 正在将审阅意见回传给编写模型进行修复…",
            color: "blue",
          }),
        );
        const launched = await bridge.startOrContinueThread({
            projectId: rec.projectId,
            threadId: rec.writerThreadId,
            prompt: fixPrompt,
            requestedHarness: rec.writerProvider,
          });
        watchThreadRun({
          conn,
          api,
          chatId,
          cardMessageId: cardId,
          threadId: launched.threadId,
          runId: launched.runId,
          projectId: launched.projectId,
          workspaceRoot: launched.workspaceRoot,
          provider: launched.providerInstanceId,
          prompt: fixPrompt,
          reviewMeta: {
            writerProvider: rec.writerProvider,
            writerThreadId: rec.writerThreadId,
            isReviewStage: false,
            isFixStage: true,
          },
        });
      })();
      return buildCallbackResult(
        "success",
        "已派发修复任务",
        buildCardV2({
          title: `Fix Dispatched · ${rec.writerProvider}`,
          bodyMd: "已将 Review Findings 发送至原编写会话。",
          color: "green",
        }),
      );
    }

    if (actionName === "reins_dismiss_review") {
      const reviewRunId = String(val.review_run_id ?? "");
      const rec = reviewRecords.get(reviewRunId);
      if (rec) {
        reviewRecords.set(reviewRunId, { ...rec, dismissed: true });
      }
      return buildCallbackResult(
        "info",
        "已忽略",
        buildCardV2({
          title: "Review Dismissed",
          bodyMd: "已标记为通过/忽略。",
          color: "neutral",
        }),
      );
    }

    if (actionName === "reins_export_feishu_doc" && chatId) {
      const sid = String(val.session_id ?? "");
      const rootId = String(val.root_id ?? "");
      void (async () => {
        const proj = await bridge.getThreadProjection(sid);
        const project = await bridge.resolveProject(rootId || proj.thread.projectId);
        const content = proj.messages
          .filter((m) => m.role === "assistant" && m.text.trim())
          .slice(-2)
          .map((m) => m.text)
          .join("\n\n---\n\n");
        const userOpenId = await store.getFeishuState<string>("last_user_open_id", "owner");
        const delivered = await publishArtifactsToFeishu({
          api,
          chatIds: await resolveDeliveryChatIds(chatId, project.projectId),
          userOpenId: userOpenId ?? undefined,
          prompt: "导出飞书文档",
          outputText: content || "(empty)",
          workspaceRoot: project.workspaceRoot,
          explicitTitle: proj.thread.title,
          forcePublish: true,
        });
        const buttons: ChoiceButton[] = delivered
          .filter(
            (d): d is typeof d & { readonly url: string } =>
              typeof d.url === "string" && d.url.length > 0,
          )
          .map((d) => ({
            label: `${d.kind === "sheet" ? "📊" : "📄"} ${d.title.slice(0, 18)}`,
            type: "primary",
            url: d.url,
          }));
        await api.replyCard(
          chatId,
          undefined,
          buildCardV2({
            title: "飞书文档导出完成",
            bodyMd:
              delivered.map((d) => `- **${d.title}**${d.url ? `: ${d.url}` : ""}`).join("\n") ||
              "无输出",
            color: buttons.length > 0 ? "green" : "orange",
            buttons,
          }),
        );
      })();
      return buildCallbackResult("info", "正在生成飞书云文档…");
    }

    if (actionName === "reins_sync_session" && chatId) {
      const sid = String(val.session_id ?? "");
      if (sid) {
        const proj = await bridge.getThreadProjection(sid);
        const latestMsg =
          [...proj.messages].reverse().find((m) => m.role === "assistant")?.text ?? "(无输出)";
        return buildCallbackResult(
          "info",
          "已同步最新状态",
          buildCardV2({
            title: `Sync · ${proj.thread.title}`,
            bodyMd: chunkMarkdownSafe(latestMsg, 3200)[0] ?? latestMsg,
            color: "blue",
          }),
        );
      }
      return buildCallbackResult("info", "无可同步会话");
    }

    if (actionName === "reins_resume_session" && chatId) {
      const sid = String(val.session_id ?? "");
      const rootId = String(val.root_id ?? "");
      const harness = String(val.harness ?? "");
      void (async () => {
        const cardId = await api.replyCard(
          chatId,
          undefined,
          buildCardV2({
            title: `Resuming · ${harness || "agent"}`,
            bodyMd: "⚙️ 正在继续会话…",
            color: "blue",
          }),
        );
        const launched = await bridge.startOrContinueThread({
            projectId: rootId || null,
            threadId: sid,
            prompt: "Please continue and summarize the current status.",
            requestedHarness: harness || null,
          });
        watchThreadRun({
          conn,
          api,
          chatId,
          cardMessageId: cardId,
          threadId: launched.threadId,
          runId: launched.runId,
          projectId: launched.projectId,
          workspaceRoot: launched.workspaceRoot,
          provider: launched.providerInstanceId,
          prompt: "continue",
        });
      })();
      return buildCallbackResult("info", "正在恢复会话…");
    }

    if (actionName === "reins_stop_session") {
      const sid = String(val.session_id ?? "");
      if (sid) {
        await bridge.forceStopThread(sid).catch(() =>
          bridge.interruptThread(sid).catch(() => undefined),
        );
      }
      return buildCallbackResult(
        "warning",
        "已请求停止",
        buildCardV2({ title: "Stopped", bodyMd: "已中断该线程的当前运行。", color: "neutral" }),
      );
    }

    return buildCallbackResult("info", "操作已收到");
  };

  const catchUpChatMessages = async (conn: StoredEntryConnection, api: FeishuApiClient) => {
    const chatIds = await listSyncChatIds();
    const nowSec = Math.floor(Date.now() / 1_000);
    for (const chatId of chatIds) {
      const storedWm = await store.getFeishuState<number>("chat_watermark", chatId);
      const startSec = Math.max(nowSec - 900, storedWm ?? nowSec - 180);
      const items: ReadonlyArray<FeishuMessageItem> = await api
        .listChatMessages(chatId, startSec)
        .catch(() => []);
      let maxCreateSec = startSec;
      for (const item of items) {
        if (item.deleted || item.sender?.sender_type !== "user" || !item.message_id) continue;
        const createMs = Number(item.create_time ?? "0");
        const createSec = createMs > 1_000_000_000_000 ? Math.floor(createMs / 1000) : createMs;
        if (createSec > maxCreateSec) maxCreateSec = createSec;

        const isNew = await markSeen(`${conn.id}:${item.message_id}`);
        if (!isNew) continue;

        await handleParsedMessage(conn, api, {
          messageId: item.message_id,
          rootId: item.root_id,
          parentId: item.parent_id,
          threadKey: item.thread_id,
          chatId,
          chatType: chatId.startsWith("oc_") ? "group" : "p2p",
          senderOpenId: item.sender?.id,
          msgType: item.msg_type ?? "text",
          rawContent: item.body?.content ?? "{}",
        }).catch(() => undefined);
      }
      if (maxCreateSec > startSec) {
        await store.setFeishuState("chat_watermark", chatId, maxCreateSec);
      }
    }
  };

    const stopConnection = async (connectionId: string): Promise<void> => {
      const active = runtimes.get(connectionId);
      if (!active) return;
      clearInterval(active.catchUpTimer);
      active.wsClient?.stop();
      runtimes.delete(connectionId);
    };

    const syncConnection = async (conn: StoredEntryConnection): Promise<void> => {
      await stopConnection(conn.id);
    if (!conn.enabled || conn.kind !== "feishu") {
      return;
    }

    const appId = typeof conn.config.app_id === "string" ? conn.config.app_id.trim() : "";
    const appSecret =
      typeof conn.config.app_secret === "string" ? conn.config.app_secret.trim() : "";
    const channelMode =
      typeof conn.config.channel_mode === "string" ? conn.config.channel_mode : "websocket";

    if (!appId || !appSecret) {
      return;
    }

    const api = new FeishuApiClient(appId, appSecret);
    const runtime: ActiveFeishuRuntime = {
      conn,
      api,
      wsClient: null,
      catchUpTimer: setInterval(() => {
        void catchUpChatMessages(conn, api).catch(() => undefined);
      }, CATCHUP_INTERVAL_MS),
      status: channelMode === "webhook" ? "webhook-ready" : "starting",
    };

    if (channelMode !== "webhook") {
      const wsClient = new FeishuWSClient({
        appId,
        appSecret,
        onStatus: (st) => {
          runtime.status = st;
          console.log(`[feishu:${conn.id}] WS status -> ${st}`);
        },
        onConnect: () => {
          console.log(`[feishu:${conn.id}] WS connected (appId=${appId})`);
          void catchUpChatMessages(conn, api).catch(() => undefined);
        },
        onEvent: async (msgType, payloadBytes) => {
          const text = new TextDecoder().decode(payloadBytes);
          let payload: Record<string, unknown> = {};
          try {
            payload = JSON.parse(text) as Record<string, unknown>;
          } catch {
            return { code: 200 };
          }

          if (msgType === "card") {
            console.log(`[feishu:${conn.id}] WS card action`);
            const eventObj = (payload.event as Record<string, unknown> | undefined) ?? payload;
            const resBytes = await handleCardAction(conn, api, eventObj);
            return { code: 200, data: resBytes };
          }

          const header = (payload.header as Record<string, unknown> | undefined) ?? {};
          const eventType = String(header.event_type ?? "");
          const eventObj = (payload.event as Record<string, unknown> | undefined) ?? {};
          console.log(`[feishu:${conn.id}] WS event: ${eventType || msgType}`);

          if (eventType === "card.action.trigger") {
            const resBytes = await handleCardAction(conn, api, eventObj);
            return { code: 200, data: resBytes };
          }

          if (eventType === "im.message.receive_v1") {
            const message = (eventObj.message as Record<string, unknown> | undefined) ?? {};
            const sender = (eventObj.sender as Record<string, unknown> | undefined) ?? {};
            const senderIdObj = (sender.sender_id as Record<string, unknown> | undefined) ?? {};
            const msgId = String(message.message_id ?? "");
            const chatId = String(message.chat_id ?? "");
            const chatType = String(message.chat_type ?? "p2p");
            const messageType = String(message.message_type ?? "text");
            console.log(
              `[feishu:${conn.id}] msg id=${msgId} chat=${chatId} type=${chatType}/${messageType}`,
            );
            if (!msgId || !chatId) return { code: 200 };

            const isNew = await markSeen(`${conn.id}:${msgId}`);
            if (!isNew) return { code: 200 };

            try {
              store.enqueueTrigger({
                id: makeId("trg"),
                connectionId: conn.id,
                kind: conn.kind,
                dedupKey: `ws:${msgId}`,
                state: "accepted",
                reason: null,
                threadId: null,
                runId: null,
                sourceRef: `feishu:${chatId}:${msgId}`,
                instruction: null,
                materials: null,
                runsPerHour: conn.runsPerHour,
              });
            } catch {
              // Best-effort trigger audit; never block message dispatch.
            }

            const mentions = Array.isArray(message.mentions) ? message.mentions : [];
            const senderOpenId =
              typeof senderIdObj.open_id === "string" ? senderIdObj.open_id : undefined;

            void handleParsedMessage(conn, api, {
              messageId: msgId,
              rootId: typeof message.root_id === "string" ? message.root_id : undefined,
              parentId: typeof message.parent_id === "string" ? message.parent_id : undefined,
              threadKey: typeof message.thread_id === "string" ? message.thread_id : undefined,
              chatId,
              chatType,
              senderOpenId,
              msgType: messageType,
              rawContent: String(message.content ?? "{}"),
              hasMentions: mentions.length > 0,
            }).catch((err) => {
              const errMsg = err instanceof Error ? err.message : String(err);
              console.error(`[feishu:${conn.id}] handleParsedMessage failed:`, errMsg);
              void api
                .replyCard(
                  chatId,
                  msgId,
                  buildCardV2({
                    title: "Error",
                    bodyMd: errMsg,
                    color: "red",
                  }),
                )
                .catch((replyErr) => {
                  console.error(
                    `[feishu:${conn.id}] replyCard error:`,
                    replyErr instanceof Error ? replyErr.message : String(replyErr),
                  );
                });
            });
          }

          return { code: 200 };
        },
      });
      runtime.wsClient = wsClient;
      runtimes.set(conn.id, runtime);
      wsClient.start();
    } else {
      runtimes.set(conn.id, runtime);
    }
    };

    const handleWebhook = async (input: {
      readonly conn: StoredEntryConnection;
      readonly rawBody: string;
    }): Promise<{ readonly status: number; readonly body: Record<string, unknown> }> => {
    const { conn, rawBody } = input;
    const body = safeParseJsonObject(rawBody);
    if (!body) {
      return { status: 400, body: { error: "invalid json" } };
    }

    const expectedToken =
      typeof conn.config.verification_token === "string"
        ? conn.config.verification_token.trim()
        : "";
    if (expectedToken) {
      const header = (body.header as Record<string, unknown> | undefined) ?? {};
      const actualToken = String(body.token ?? header.token ?? "").trim();
      if (!actualToken || !constantTimeEqualStrings(actualToken, expectedToken)) {
        return { status: 401, body: { error: "invalid verification token" } };
      }
    }

    if (body.type === "url_verification") {
      return { status: 200, body: { challenge: body.challenge ?? "" } };
    }

    if (!conn.enabled) {
      return { status: 200, body: { ok: true, ignored: "disabled" } };
    }

    const appId = typeof conn.config.app_id === "string" ? conn.config.app_id.trim() : "";
    const appSecret =
      typeof conn.config.app_secret === "string" ? conn.config.app_secret.trim() : "";
    if (!appId || !appSecret) {
      return { status: 400, body: { error: "missing app_id or app_secret" } };
    }
    const api = runtimes.get(conn.id)?.api ?? new FeishuApiClient(appId, appSecret);

    const header = (body.header as Record<string, unknown> | undefined) ?? {};
    const eventType = String(header.event_type ?? "");
    const eventObj = (body.event as Record<string, unknown> | undefined) ?? {};

      if (eventType === "card.action.trigger") {
        const resBytes = await handleCardAction(conn, api, eventObj);
        const parsedCardResp = safeParseJsonObject(new TextDecoder().decode(resBytes));
        return { status: 200, body: parsedCardResp ?? { ok: true } };
      }

      const dedup =
        (typeof header.event_id === "string" && header.event_id) || sha256Hex(rawBody).slice(0, 16);
      const enqueued = store.enqueueTrigger({
      id: makeId("trg"),
      connectionId: conn.id,
      kind: conn.kind,
      dedupKey: dedup,
      state: "accepted",
      reason: null,
      threadId: null,
      runId: null,
      sourceRef: `feishu:${dedup}`,
      instruction: null,
      materials: null,
      runsPerHour: conn.runsPerHour,
    });
    if (enqueued.rateLimited) {
      return { status: 429, body: { error: "hourly rate limit exceeded" } };
    }
    if (!enqueued.added) {
      return { status: 200, body: { ok: true, deduplicated: true } };
    }

    if (eventType === "im.message.receive_v1") {
      const message = (eventObj.message as Record<string, unknown> | undefined) ?? {};
      const sender = (eventObj.sender as Record<string, unknown> | undefined) ?? {};
      const senderIdObj = (sender.sender_id as Record<string, unknown> | undefined) ?? {};
      const msgId = String(message.message_id ?? "");
      const chatId = String(message.chat_id ?? "");
      if (msgId && chatId) {
        const mentions = Array.isArray(message.mentions) ? message.mentions : [];
        void handleParsedMessage(conn, api, {
          messageId: msgId,
          rootId: typeof message.root_id === "string" ? message.root_id : undefined,
          parentId: typeof message.parent_id === "string" ? message.parent_id : undefined,
          threadKey: typeof message.thread_id === "string" ? message.thread_id : undefined,
          chatId,
          chatType: String(message.chat_type ?? "p2p"),
          senderOpenId: typeof senderIdObj.open_id === "string" ? senderIdObj.open_id : undefined,
          msgType: String(message.message_type ?? "text"),
          rawContent: String(message.content ?? "{}"),
          hasMentions: mentions.length > 0,
        }).catch(() => undefined);
      }
    }

      return { status: 200, body: { ok: true, trigger_id: enqueued.trigger.id } };
    };

    const stopAll = () => {
      for (const [, rt] of runtimes) {
        clearInterval(rt.catchUpTimer);
        rt.wsClient?.stop();
      }
      runtimes.clear();
    };

    const getRuntimeStatus = (connectionId: string): string | undefined =>
      runtimes.get(connectionId)?.status;

    this.syncConnection = syncConnection;
    this.stopConnection = stopConnection;
    this.stopAll = stopAll;
    this.getRuntimeStatus = getRuntimeStatus;
    this.handleWebhook = handleWebhook;
  }
}

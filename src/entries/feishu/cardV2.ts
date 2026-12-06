import type { ProviderApprovalOption, UserInputQuestion } from "../../types.ts";

export type CardColor = "blue" | "green" | "orange" | "red" | "neutral";

export interface ChoiceButton {
  readonly label: string;
  readonly type?: "default" | "primary" | "danger";
  readonly value?: Record<string, unknown>;
  readonly url?: string;
}

export interface ApprovalButtons {
  readonly approvalId: string;
  readonly options?: ReadonlyArray<ProviderApprovalOption>;
}

function formatForFeishu(input: string): string {
  return input
    .replace(/\r\n/g, "\n")
    .replace(/\[([^\]]+)\]\((?:file|conversation):\/\/[^)]+\)/g, "`$1`")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function chunkMarkdownSafe(input: string, maxChars = 3600): string[] {
  const formatted = formatForFeishu(input);
  if (formatted.length <= maxChars) {
    return [formatted];
  }
  const lines = formatted.split("\n");
  const chunks: string[] = [];
  let current: string[] = [];
  let currentLen = 0;
  let openFence: string | null = null;

  const flush = () => {
    if (current.length === 0) return;
    let body = current.join("\n");
    if (openFence !== null) {
      body += "\n```";
    }
    chunks.push(body);
    current = openFence !== null ? [openFence] : [];
    currentLen = openFence !== null ? openFence.length : 0;
  };

  for (const line of lines) {
    const trimmed = line.trim();
    const addedLen = (current.length > 0 ? 1 : 0) + line.length;
    if (currentLen + addedLen > maxChars && current.length > 0) {
      flush();
    }
    if (trimmed.startsWith("```")) {
      openFence = openFence === null ? trimmed : null;
    }
    current.push(line);
    currentLen += (current.length > 1 ? 1 : 0) + line.length;
  }
  if (current.length > 0) {
    chunks.push(current.join("\n"));
  }
  return chunks.length > 0 ? chunks : [formatted.slice(0, maxChars)];
}

export function buildCardV2(opts: {
  readonly title: string;
  readonly subtitle?: string;
  readonly bodyMd: string;
  readonly footer?: string;
  readonly color?: CardColor;
  readonly buttons?: ReadonlyArray<ChoiceButton>;
  readonly approval?: ApprovalButtons;
}): Record<string, unknown> {
  const elements: Record<string, unknown>[] = [
    {
      tag: "markdown",
      content: formatForFeishu(opts.bodyMd) || " ",
    },
  ];

  if (opts.approval) {
    const columns =
      opts.approval.options && opts.approval.options.length > 0
        ? opts.approval.options.slice(0, 4).map((opt) => ({
            tag: "column",
            width: "auto",
            elements: [
              {
                tag: "button",
                text: { tag: "plain_text", content: opt.label },
                type:
                  opt.decision === "decline" || opt.decision === "cancel"
                    ? "danger"
                    : opt.decision === "accept"
                      ? "primary"
                      : "default",
                size: "medium",
                behaviors: [
                  {
                    type: "callback",
                    value: {
                      action: "reins_approve",
                      approval_id: opts.approval!.approvalId,
                      decision: opt.decision,
                      approved: opt.decision !== "decline" && opt.decision !== "cancel",
                    },
                  },
                ],
              },
            ],
          }))
        : [
            {
              tag: "column",
              width: "auto",
              elements: [
                {
                  tag: "button",
                  text: { tag: "plain_text", content: "Approve Tool" },
                  type: "primary",
                  size: "medium",
                  behaviors: [
                    {
                      type: "callback",
                      value: {
                        action: "reins_approve",
                        approval_id: opts.approval.approvalId,
                        decision: "accept",
                        approved: true,
                      },
                    },
                  ],
                },
              ],
            },
            {
              tag: "column",
              width: "auto",
              elements: [
                {
                  tag: "button",
                  text: { tag: "plain_text", content: "Allow Session" },
                  type: "default",
                  size: "medium",
                  behaviors: [
                    {
                      type: "callback",
                      value: {
                        action: "reins_approve",
                        approval_id: opts.approval.approvalId,
                        decision: "acceptForSession",
                        approved: true,
                      },
                    },
                  ],
                },
              ],
            },
            {
              tag: "column",
              width: "auto",
              elements: [
                {
                  tag: "button",
                  text: { tag: "plain_text", content: "Deny" },
                  type: "danger",
                  size: "medium",
                  behaviors: [
                    {
                      type: "callback",
                      value: {
                        action: "reins_approve",
                        approval_id: opts.approval.approvalId,
                        decision: "decline",
                        approved: false,
                      },
                    },
                  ],
                },
              ],
            },
          ];

    elements.push({
      tag: "column_set",
      flex_mode: "none",
      horizontal_spacing: "8px",
      columns,
    });
  }

  if (opts.buttons && opts.buttons.length > 0) {
    for (let i = 0; i < opts.buttons.length; i += 2) {
      const pair = opts.buttons.slice(i, i + 2);
      elements.push({
        tag: "column_set",
        flex_mode: "none",
        horizontal_spacing: "8px",
        columns: pair.map((btn) => ({
          tag: "column",
          width: "weighted",
          weight: 1,
          elements: [
            {
              tag: "button",
              text: { tag: "plain_text", content: btn.label },
              type: btn.type ?? "default",
              size: "medium",
              width: "fill",
              behaviors: btn.url
                ? [
                    {
                      type: "open_url",
                      default_url: btn.url,
                      pc_url: "",
                      ios_url: "",
                      android_url: "",
                    },
                  ]
                : [
                    {
                      type: "callback",
                      value: btn.value ?? {},
                    },
                  ],
            },
          ],
        })),
      });
    }
  }

  if (opts.footer) {
    elements.push({ tag: "hr" });
    elements.push({
      tag: "markdown",
      text_size: "notation",
      content: opts.footer,
    });
  }

  return {
    schema: "2.0",
    config: {
      wide_screen_mode: true,
      update_multi: true,
    },
    header: {
      title: { tag: "plain_text", content: opts.title },
      ...(opts.subtitle ? { subtitle: { tag: "plain_text", content: opts.subtitle } } : {}),
      template: opts.color ?? "blue",
    },
    body: {
      direction: "vertical",
      padding: "12px 12px 12px 12px",
      elements,
    },
  };
}

export interface PendingQuestionState {
  readonly approvalId: string;
  readonly threadId: string;
  readonly chatId: string;
  readonly messageId: string;
  readonly questions: ReadonlyArray<UserInputQuestion>;
  readonly answers: Record<string, string | string[]>;
  readonly multiDrafts: Record<number, number[]>;
  readonly createdAt: number;
}

function shortLabel(text: string, maxLen = 20): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLen) return trimmed;
  return `${trimmed.slice(0, Math.max(1, maxLen - 1))}…`;
}

export function buildQuestionCard(
  state: PendingQuestionState,
  resolved = false,
): Record<string, unknown> {
  if (resolved) {
    const lines = state.questions.map((q, idx) => {
      const ans = state.answers[q.id];
      const text = Array.isArray(ans) ? ans.join(", ") : String(ans ?? "");
      return `✅ **Q${idx + 1} · ${q.header}**: ${text}`;
    });
    return buildCardV2({
      title: "已提交回答 · Answers Submitted",
      subtitle: `${state.questions.length} question(s) answered`,
      bodyMd: lines.join("\n"),
      color: "green",
    });
  }

  const lines: string[] = [];
  let currentIdx = -1;
  for (let i = 0; i < state.questions.length; i += 1) {
    const q = state.questions[i]!;
    if (state.answers[q.id] !== undefined) {
      const ans = state.answers[q.id];
      const text = Array.isArray(ans) ? ans.join(", ") : String(ans ?? "");
      lines.push(`✅ **Q${i + 1} · ${q.header}**: ${text}`);
    } else if (currentIdx === -1) {
      currentIdx = i;
    }
  }

  if (currentIdx === -1) {
    currentIdx = Math.max(0, state.questions.length - 1);
  }

  const current = state.questions[currentIdx]!;
  if (lines.length > 0) lines.push("");
  lines.push(`**Q${currentIdx + 1}/${state.questions.length} · ${current.header}**`);
  lines.push(current.question);
  lines.push("");

  const buttons: ChoiceButton[] = [];
  const selectedSet = new Set(state.multiDrafts[currentIdx] ?? []);
  current.options.slice(0, 8).forEach((opt, optIdx) => {
    const isMulti = Boolean(current.multiSelect);
    const checked = selectedSet.has(optIdx);
    const prefix = isMulti ? (checked ? "[✓] " : "[ ] ") : `#${optIdx + 1} `;
    lines.push(`- **#${optIdx + 1} ${opt.label}**${opt.description ? `: ${opt.description}` : ""}`);
    buttons.push({
      label: shortLabel(`${prefix}${opt.label}`, 22),
      type: checked ? "primary" : "default",
      value: {
        action: "reins_answer_question",
        chat_id: state.chatId,
        approval_id: state.approvalId,
        q_index: currentIdx,
        opt_index: optIdx,
      },
    });
  });

  if (current.multiSelect) {
    buttons.push({
      label: "确认提交本题",
      type: "primary",
      value: {
        action: "reins_answer_question",
        chat_id: state.chatId,
        approval_id: state.approvalId,
        q_index: currentIdx,
        submit_multi: true,
      },
    });
  }

  if (state.questions.length > 1) {
    buttons.push({
      label: "全部采用推荐项",
      type: "default",
      value: {
        action: "reins_answer_question",
        chat_id: state.chatId,
        approval_id: state.approvalId,
        use_recommended: true,
      },
    });
  }

  lines.push("");
  lines.push("💡 可直接点击按钮，或回复编号 `1`/`2` 或自由文本作答。");

  return buildCardV2({
    title: `需要确认 · Question ${currentIdx + 1}/${state.questions.length}`,
    subtitle: current.header,
    bodyMd: lines.join("\n"),
    color: "orange",
    buttons,
  });
}

export function buildCallbackResult(
  toastType: "success" | "info" | "warning",
  toastContent: string,
  card?: Record<string, unknown>,
): Uint8Array {
  const obj: Record<string, unknown> = {
    toast: { type: toastType, content: toastContent },
    ...(card ? { card: { type: "raw", data: card } } : {}),
  };
  return new TextEncoder().encode(JSON.stringify(obj));
}

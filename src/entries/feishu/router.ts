import type { UserInputQuestion } from "../../types.ts";

export type FeishuDispatchAction =
  | "help"
  | "hosts"
  | "roots"
  | "projects"
  | "project_group"
  | "sync_projects"
  | "bind_project"
  | "cd"
  | "use"
  | "models"
  | "model"
  | "mode"
  | "quota"
  | "sync_session"
  | "autoreview"
  | "review_last"
  | "export_doc"
  | "pipeline"
  | "sessions"
  | "handoff"
  | "clear"
  | "run";

export type SessionContinuationMode =
  | "new"
  | "continue_quoted"
  | "continue_index"
  | "continue_id"
  | "continue_last";

export interface DispatchPlan {
  readonly action: FeishuDispatchAction;
  readonly harness: string;
  readonly targetHarness?: string | undefined;
  readonly prompt: string;
  readonly cleanText: string;
  readonly mode: SessionContinuationMode;
  readonly sessionIndex?: number | undefined;
  readonly sessionId?: string | undefined;
  readonly explicitNew?: boolean | undefined;
  readonly refreshModels?: boolean | undefined;
  readonly refreshQuota?: boolean | undefined;
  readonly autoReview?: boolean | undefined;
  readonly arg?: string | undefined;
}

export interface IncomingResourceRef {
  readonly key: string;
  readonly type: "image" | "file";
  readonly name: string;
}

export interface ExtractedIncomingContent {
  readonly text: string;
  readonly resources: ReadonlyArray<IncomingResourceRef>;
  readonly mentioned: boolean;
}

export interface QuotedSessionBinding {
  readonly threadId: string;
  readonly providerInstanceId: string;
}

export function normalizeHarnessAlias(raw: string | undefined | null): string {
  const val = (raw ?? "").trim().toLowerCase();
  if (!val) return "";
  if (val === "ag" || val === "agy" || val === "antigravity") return "antigravity";
  if (val === "claude" || val === "claude-code" || val === "cc" || val === "claudeagent") {
    return "claudeAgent";
  }
  if (val === "codex" || val === "cx") return "codex";
  if (val === "opencode" || val === "oc") return "opencode";
  if (val === "dsh" || val === "deepseek") return "dsh";
  if (val === "cb" || val === "codebuddy" || val === "workbuddy") return "codebuddy";
  if (val === "trae") return "trae";
  if (val === "qoder") return "qoder";
  return val;
}

function isKnownHarnessToken(raw: string): boolean {
  const lower = raw.trim().toLowerCase();
  return [
    "ag",
    "agy",
    "antigravity",
    "claude",
    "claude-code",
    "cc",
    "claudeagent",
    "codex",
    "cx",
    "opencode",
    "oc",
    "dsh",
    "deepseek",
    "cb",
    "codebuddy",
    "workbuddy",
    "trae",
    "qoder",
  ].includes(lower);
}

export function extractIncomingContent(
  msgType: string,
  rawContent: string,
): ExtractedIncomingContent {
  const type = (msgType || "text").trim().toLowerCase();
  let parsed: Record<string, unknown> = {};
  try {
    parsed = JSON.parse(rawContent || "{}") as Record<string, unknown>;
  } catch {
    return {
      text: rawContent.trim(),
      resources: [],
      mentioned: rawContent.includes("@_user_"),
    };
  }

  if (type === "text" || type === "") {
    const text = typeof parsed.text === "string" ? parsed.text : "";
    return {
      text: text.trim(),
      resources: [],
      mentioned: text.includes("@_user_"),
    };
  }

  if (type === "image") {
    const key = typeof parsed.image_key === "string" ? parsed.image_key.trim() : "";
    return {
      text: "",
      resources: key ? [{ key, type: "image", name: "feishu-image.png" }] : [],
      mentioned: false,
    };
  }

  if (type === "file" || type === "media" || type === "audio") {
    const fileKey = typeof parsed.file_key === "string" ? parsed.file_key.trim() : "";
    const imageKey = typeof parsed.image_key === "string" ? parsed.image_key.trim() : "";
    const fileName =
      typeof parsed.file_name === "string" && parsed.file_name.trim()
        ? parsed.file_name.trim()
        : type === "audio"
          ? "feishu-audio"
          : "feishu-file";
    const resources: IncomingResourceRef[] = [];
    if (fileKey) resources.push({ key: fileKey, type: "file", name: fileName });
    if (imageKey) resources.push({ key: imageKey, type: "image", name: "feishu-image.png" });
    return { text: "", resources, mentioned: false };
  }

  if (type === "post") {
    const postObj =
      (parsed.zh_cn as Record<string, unknown> | undefined) ??
      (parsed.en_us as Record<string, unknown> | undefined) ??
      (parsed.ja_jp as Record<string, unknown> | undefined) ??
      (Array.isArray(parsed.content) ? parsed : undefined) ??
      (Object.values(parsed).find(
        (v) =>
          v !== null &&
          typeof v === "object" &&
          Array.isArray((v as Record<string, unknown>).content),
      ) as Record<string, unknown> | undefined);

    if (!postObj) {
      return { text: rawContent.trim(), resources: [], mentioned: false };
    }

    const lines: string[] = [];
    const resources: IncomingResourceRef[] = [];
    let mentioned = false;

    if (typeof postObj.title === "string" && postObj.title.trim()) {
      lines.push(postObj.title.trim());
    }

    const paragraphs = Array.isArray(postObj.content) ? postObj.content : [];
    for (const para of paragraphs) {
      if (!Array.isArray(para)) continue;
      let line = "";
      for (const node of para) {
        if (!node || typeof node !== "object") continue;
        const n = node as Record<string, unknown>;
        const tag = String(n.tag ?? "");
        if (tag === "text") {
          line += String(n.text ?? "");
        } else if (tag === "a") {
          const lbl = String(n.text ?? "").trim();
          const href = String(n.href ?? "").trim();
          line += lbl || href;
        } else if (tag === "at") {
          mentioned = true;
          const uid = String(n.user_id ?? "");
          const uname = String(n.user_name ?? "").trim();
          if (!uid.startsWith("_user_") && isKnownHarnessToken(uname)) {
            line += `@${uname} `;
          }
        } else if (tag === "code_block" || tag === "pre") {
          const lang = String(n.language ?? "");
          const codeText = String(n.text ?? "");
          line += `\n\`\`\`${lang}\n${codeText}\n\`\`\`\n`;
        } else if (tag === "img") {
          const key = String(n.image_key ?? "").trim();
          if (key) resources.push({ key, type: "image", name: "feishu-image.png" });
        } else if (tag === "media") {
          const key = String(n.file_key ?? "").trim();
          const name = String(n.file_name ?? "feishu-media").trim();
          if (key) resources.push({ key, type: "file", name });
        }
      }
      if (line.trim()) lines.push(line.trimEnd());
    }

    const combined = lines.join("\n").trim();
    return {
      text: combined,
      resources,
      mentioned: mentioned || combined.includes("@_user_"),
    };
  }

  return { text: rawContent.trim(), resources: [], mentioned: false };
}

export function extractWorkspaceMentions(prompt: string): string[] {
  const re = /(?:^|\s)@([A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.\-/]*|\.[A-Za-z0-9]+))/g;
  const out: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = re.exec(prompt)) !== null) {
    const candidate = (match[1] ?? "").replace(/[.,;:!?"')]+$/, "");
    if (!candidate || candidate.startsWith("_user_")) continue;
    if (!out.includes(candidate)) out.push(candidate);
  }
  return out;
}

const MENTION_TOKEN_RE = /@_user_\d+\s*/g;
const REINS_SLASH_RE = /^\/reins(?:\s+(.*))?$/is;
const HARNESS_PREFIX_RE = /^\/([a-z0-9_-]+)(?:\s+([\s\S]*))?$/i;
const HARNESS_AT_RE = /^@([a-z0-9_-]+)(?:\s+([\s\S]*))?$/i;
const FORCE_NEW_RE = /^(?:new|\/new|新开[:：\s]+)\s*([\s\S]+)$/i;
const INDEX_REF_RE = /^#([1-9]\d?)(?:\s*[:：]\s*|\s+)([\s\S]+)$/;
const ID_REF_RE = /^#([0-9a-z_-]{6,48})(?:\s*[:：]\s*|\s+)([\s\S]+)$/i;
const CONTINUE_LAST_RE = /^(?:c|continue|继续|追问)(?:\s*[:：]\s*|\s+)([\s\S]+)$/i;

export function parseMessage(
  rawText: string,
  quoted: QuotedSessionBinding | null,
  defaultHarness: string,
  addressed: boolean,
): DispatchPlan {
  const cleanText = rawText.replace(MENTION_TOKEN_RE, "").trim();
  const baseHarness = defaultHarness || "codex";

  const resolveBody = (harness: string, body: string): DispatchPlan => {
    const trimmed = body.trim();
    const forceNewMatch = FORCE_NEW_RE.exec(trimmed);
    if (forceNewMatch) {
      return {
        action: "run",
        harness,
        prompt: (forceNewMatch[1] ?? "").trim(),
        cleanText,
        mode: "new",
        explicitNew: true,
      };
    }
    const idxMatch = INDEX_REF_RE.exec(trimmed);
    if (idxMatch) {
      return {
        action: "run",
        harness,
        prompt: (idxMatch[2] ?? "").trim(),
        cleanText,
        mode: "continue_index",
        sessionIndex: Number.parseInt(idxMatch[1]!, 10),
      };
    }
    const idMatch = ID_REF_RE.exec(trimmed);
    if (idMatch) {
      return {
        action: "run",
        harness,
        prompt: (idMatch[2] ?? "").trim(),
        cleanText,
        mode: "continue_id",
        sessionId: idMatch[1]!,
      };
    }
    const contMatch = CONTINUE_LAST_RE.exec(trimmed);
    if (contMatch) {
      return {
        action: "run",
        harness,
        prompt: (contMatch[1] ?? "").trim(),
        cleanText,
        mode: "continue_last",
      };
    }
    if (quoted && (quoted.providerInstanceId === harness || addressed)) {
      return {
        action: "run",
        harness: quoted.providerInstanceId || harness,
        prompt: trimmed,
        cleanText,
        mode: "continue_quoted",
        sessionId: quoted.threadId,
      };
    }
    return {
      action: "run",
      harness,
      prompt: trimmed,
      cleanText,
      mode: "new",
    };
  };

  const reinsMatch = REINS_SLASH_RE.exec(cleanText);
  if (reinsMatch) {
    const rest = (reinsMatch[1] ?? "").trim();
    if (!rest) {
      return { action: "help", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    const parts = rest.split(/\s+/);
    const sub = (parts[0] ?? "").toLowerCase();
    const arg = rest.slice(sub.length).trim();

    if (
      sub === "help" ||
      sub === "?" ||
      sub === "？" ||
      sub === "帮助" ||
      sub === "commands" ||
      sub === "actions"
    ) {
      return { action: "help", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "hosts" || sub === "status") {
      return { action: "hosts", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "roots") {
      return { action: "roots", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "projects" || sub === "project-list") {
      return { action: "projects", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "project" || sub === "group") {
      return {
        action: arg ? "project_group" : "projects",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg,
      };
    }
    if (sub === "sync-projects" || sub === "sync_projects") {
      return { action: "sync_projects", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "bind") {
      return {
        action: "bind_project",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg,
      };
    }
    if (sub === "cd") {
      return { action: "cd", harness: baseHarness, prompt: "", cleanText, mode: "new", arg };
    }
    if (sub === "use") {
      return {
        action: "use",
        harness: normalizeHarnessAlias(arg) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg,
      };
    }
    if (sub === "models" || sub === "models-refresh") {
      const tokens = arg.split(/\s+/).filter(Boolean);
      const refresh =
        sub === "models-refresh" || tokens.includes("refresh") || tokens.includes("刷新");
      const target = tokens.find((t) => t !== "refresh" && t !== "刷新");
      return {
        action: "models",
        harness: normalizeHarnessAlias(target) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshModels: refresh,
      };
    }
    if (sub === "model") {
      return { action: "model", harness: baseHarness, prompt: "", cleanText, mode: "new", arg };
    }
    if (sub === "mode" || sub === "perm" || sub === "permissions") {
      return { action: "mode", harness: baseHarness, prompt: "", cleanText, mode: "new", arg };
    }
    if (sub === "quota" || sub === "usage" || sub === "quota-refresh") {
      const tokens = arg.split(/\s+/).filter(Boolean);
      const refresh =
        sub === "quota-refresh" || tokens.includes("refresh") || tokens.includes("刷新");
      const target = tokens.find((t) => t !== "refresh" && t !== "刷新");
      return {
        action: "quota",
        harness: normalizeHarnessAlias(target) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshQuota: refresh,
      };
    }
    if (sub === "sync") {
      return { action: "sync_session", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "autoreview" || sub === "auto-review") {
      return {
        action: "autoreview",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg,
      };
    }
    if (sub === "review" || sub === "review-last") {
      return {
        action: "review_last",
        harness: baseHarness,
        targetHarness: normalizeHarnessAlias(arg) || undefined,
        prompt: "",
        cleanText,
        mode: "new",
        arg,
      };
    }
    if (sub === "doc" || sub === "docx" || sub === "export-doc") {
      return {
        action: "export_doc",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg,
      };
    }
    if (sub === "pipeline" || sub === "pipe") {
      if (!arg) {
        return { action: "autoreview", harness: baseHarness, prompt: "", cleanText, mode: "new" };
      }
      return {
        ...resolveBody(baseHarness, arg),
        autoReview: true,
      };
    }
    if (sub === "list" || sub === "ls" || sub === "sessions") {
      return { action: "sessions", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "handoff") {
      const targetToken = parts[1] ?? "";
      const task = rest.replace(/^handoff\s+\S+\s*/i, "").trim();
      return {
        action: "handoff",
        harness: baseHarness,
        targetHarness: normalizeHarnessAlias(targetToken) || targetToken,
        prompt: task,
        cleanText,
        mode: "new",
      };
    }
    if (sub === "clear" || sub === "reset") {
      return { action: "clear", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    return resolveBody(baseHarness, rest);
  }

  // Direct slash / localized shortcuts
  const lower = cleanText.toLowerCase();
  if (addressed || cleanText.startsWith("/")) {
    if (/^(?:help|\/help|\?|？|帮助|commands|\/commands|actions|\/actions)$/i.test(cleanText)) {
      return { action: "help", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (/^(?:hosts|\/hosts|status|\/status)$/i.test(cleanText)) {
      return { action: "hosts", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (/^(?:roots|\/roots)$/i.test(cleanText)) {
      return { action: "roots", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (/^(?:projects|\/projects|project-list|项目|项目列表)$/i.test(cleanText)) {
      return { action: "projects", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (/^(?:sync-projects|sync_projects|\/sync-projects|一键建群)$/i.test(cleanText)) {
      return { action: "sync_projects", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    const projGrpMatch = /^(?:\/project|project|建群)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (projGrpMatch) {
      const arg = (projGrpMatch[1] ?? "").trim();
      return {
        action: arg ? "project_group" : "projects",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg,
      };
    }
    const bindMatch = /^(?:\/bind|bind)\s+([\s\S]+)$/i.exec(cleanText);
    if (bindMatch) {
      return {
        action: "bind_project",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (bindMatch[1] ?? "").trim(),
      };
    }
    const cdMatch = /^(?:\/cd|cd)\s+([\s\S]+)$/i.exec(cleanText);
    if (cdMatch) {
      return {
        action: "cd",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (cdMatch[1] ?? "").trim(),
      };
    }
    const useMatch = /^(?:\/use|use)\s+(\S+)$/i.exec(cleanText);
    if (useMatch) {
      const target = normalizeHarnessAlias(useMatch[1]) || useMatch[1]!;
      return {
        action: "use",
        harness: target,
        prompt: "",
        cleanText,
        mode: "new",
        arg: useMatch[1],
      };
    }
    if (/^(?:刷新模型|models-refresh|\/models-refresh)$/i.test(cleanText)) {
      return {
        action: "models",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshModels: true,
      };
    }
    const modelsMatch = /^(?:models|\/models|模型)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (modelsMatch) {
      const tokens = (modelsMatch[1] ?? "").trim().split(/\s+/).filter(Boolean);
      const refresh = tokens.includes("refresh") || tokens.includes("刷新");
      const target = tokens.find((t) => t !== "refresh" && t !== "刷新");
      return {
        action: "models",
        harness: normalizeHarnessAlias(target) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshModels: refresh,
      };
    }
    const modelMatch = /^(?:\/model|model)\s+([\s\S]+)$/i.exec(cleanText);
    if (modelMatch) {
      return {
        action: "model",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (modelMatch[1] ?? "").trim(),
      };
    }
    const modeMatch = /^(?:mode|\/mode|perm|permissions|\/permissions)(?:\s+([\s\S]+))?$/i.exec(
      cleanText,
    );
    if (modeMatch) {
      return {
        action: "mode",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (modeMatch[1] ?? "").trim(),
      };
    }
    if (/^(?:刷新额度|quota-refresh|\/quota-refresh)$/i.test(cleanText)) {
      return {
        action: "quota",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshQuota: true,
      };
    }
    const quotaMatch =
      /^(?:quota|\/quota|usage|\/usage|额度|剩余额度|用量)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (quotaMatch) {
      const tokens = (quotaMatch[1] ?? "").trim().split(/\s+/).filter(Boolean);
      const refresh = tokens.includes("refresh") || tokens.includes("刷新");
      const target = tokens.find((t) => t !== "refresh" && t !== "刷新");
      return {
        action: "quota",
        harness: normalizeHarnessAlias(target) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshQuota: refresh,
      };
    }
    if (/^(?:sync|\/sync|同步|同步结果)$/i.test(cleanText)) {
      return { action: "sync_session", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    const autoRevMatch =
      /^(?:autoreview|\/autoreview|auto-review|自动审阅)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (autoRevMatch) {
      return {
        action: "autoreview",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (autoRevMatch[1] ?? "").trim(),
      };
    }
    const revMatch = /^(?:review|review-last|\/review-last|审阅)(?:\s+([\s\S]+))?$/i.exec(
      cleanText,
    );
    if (revMatch) {
      const arg = (revMatch[1] ?? "").trim();
      return {
        action: "review_last",
        harness: baseHarness,
        targetHarness: normalizeHarnessAlias(arg) || undefined,
        prompt: "",
        cleanText,
        mode: "new",
        arg,
      };
    }
    const docMatch =
      /^(?:doc|docx|export-doc|\/doc|\/docx|转飞书文档|发飞书文档|生成飞书文档|生成飞书云文档|导出飞书文档)(?:\s+([\s\S]+))?$/i.exec(
        cleanText,
      );
    if (docMatch) {
      return {
        action: "export_doc",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (docMatch[1] ?? "").trim(),
      };
    }
    const pipeMatch = /^(?:\/pipeline|\/pipe)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (pipeMatch) {
      const arg = (pipeMatch[1] ?? "").trim();
      if (!arg) {
        return { action: "autoreview", harness: baseHarness, prompt: "", cleanText, mode: "new" };
      }
      return {
        ...resolveBody(baseHarness, arg),
        autoReview: true,
      };
    }
    if (
      lower === "list" ||
      lower === "ls" ||
      lower === "sessions" ||
      lower === "/list" ||
      lower === "/ls" ||
      lower === "/sessions"
    ) {
      return { action: "sessions", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (lower === "clear" || lower === "/clear" || lower === "reset") {
      return { action: "clear", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }

    // /<harness> <body>
    const hpMatch = HARNESS_PREFIX_RE.exec(cleanText);
    if (hpMatch && isKnownHarnessToken(hpMatch[1] ?? "")) {
      const h = normalizeHarnessAlias(hpMatch[1]);
      const body = (hpMatch[2] ?? "").trim();
      if (!body) return { action: "help", harness: h, prompt: "", cleanText, mode: "new" };
      const bodyLower = body.toLowerCase();
      if (bodyLower === "list" || bodyLower === "sessions") {
        return { action: "sessions", harness: h, prompt: "", cleanText, mode: "new" };
      }
      if (bodyLower === "models") {
        return { action: "models", harness: h, prompt: "", cleanText, mode: "new" };
      }
      return resolveBody(h, body);
    }

    // @<harness> <body>
    const atMatch = HARNESS_AT_RE.exec(cleanText);
    if (atMatch && isKnownHarnessToken(atMatch[1] ?? "")) {
      const h = normalizeHarnessAlias(atMatch[1]);
      const body = (atMatch[2] ?? "").trim();
      if (!body) return { action: "use", harness: h, prompt: "", cleanText, mode: "new" };
      const bodyLower = body.toLowerCase();
      if (bodyLower === "list" || bodyLower === "sessions") {
        return { action: "sessions", harness: h, prompt: "", cleanText, mode: "new" };
      }
      if (bodyLower === "models") {
        return { action: "models", harness: h, prompt: "", cleanText, mode: "new" };
      }
      return resolveBody(h, body);
    }
  }

  return resolveBody(baseHarness, cleanText);
}

export function parseFreeTextQuestionAnswer(
  question: UserInputQuestion,
  rawText: string,
): string | string[] | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;
  if (question.multiSelect) {
    const parts = trimmed
      .split(/[,，\s]+/)
      .map((p) => p.trim())
      .filter(Boolean);
    const chosen: string[] = [];
    for (const part of parts) {
      const num = Number.parseInt(part.replace(/^#/, ""), 10);
      if (Number.isFinite(num) && num >= 1 && num <= question.options.length) {
        const opt = question.options[num - 1]!;
        chosen.push(opt.value ?? opt.label);
      } else {
        chosen.push(part);
      }
    }
    return chosen.length > 0 ? chosen : null;
  }

  const num = Number.parseInt(trimmed.replace(/^#/, ""), 10);
  if (
    /^(?:#)?\d+$/.test(trimmed) &&
    Number.isFinite(num) &&
    num >= 1 &&
    num <= question.options.length
  ) {
    const opt = question.options[num - 1]!;
    return opt.value ?? opt.label;
  }
  return trimmed;
}

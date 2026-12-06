import * as NodeCrypto from "node:crypto";
import type { EntryConnection, EntryKind, EntrySchema } from "../types.ts";

const ENTRY_SECRET_MASK = "••••••••";

export const ENTRY_SCHEMAS: ReadonlyArray<EntrySchema> = [
  {
    name: "feishu",
    label: "飞书 / Lark 机器人",
    description:
      "支持飞书官方 WebSocket 长连接（零公网 IP 也能收发消息）或 Webhook 回调模式，自带 Card 2.0 流式输出、HITL 审批与多题表单、项目专属群、跨引擎 Auto-Review 与云文档/表格导出。",
    supportsWs: true,
    fields: [
      {
        name: "channel_mode",
        label: "通信模式 (Channel Mode)",
        type: "select",
        required: true,
        default: "websocket",
        options: ["websocket", "webhook"],
        help: "推荐 websocket 长连接模式（无需公网 IP）；webhook 模式回调地址为 /api/hooks/feishu/:id。",
      },
      {
        name: "app_id",
        label: "App ID",
        type: "text",
        placeholder: "cli_xxxxxxxxxx",
        help: "飞书开放平台「凭证与基础信息」中的 App ID。",
      },
      {
        name: "app_secret",
        label: "App Secret",
        type: "password",
        secret: true,
        help: "飞书开放平台 App Secret（保存后脱敏存储，绝不回传明文）。",
      },
      {
        name: "verification_token",
        label: "Verification Token",
        type: "password",
        secret: true,
        help: "仅在 Webhook 事件回调模式下用于校验飞书请求签名。",
      },
      {
        name: "allowed_chats",
        label: "允许的群/会话 ID (可选)",
        type: "text",
        placeholder: "oc_xxx,oc_yyy (留空允许私聊 / @机器人 / 项目专属群)",
        help: "逗号分隔的 Feishu chat_id 白名单；留空则允许主人私聊、群内 @ 提及和专属项目群。",
      },
      {
        name: "living_doc_token",
        label: "Live 汇报云文档 Token (可选)",
        type: "text",
        placeholder: "doxcn...",
        help: "填写飞书 Docx Token 后，每次任务完成会自动向该云文档追加结果摘要。",
      },
      {
        name: "runs_per_hour",
        label: "每小时最大触发次数",
        type: "number",
        default: 20,
        min: 1,
        max: 120,
      },
    ],
  },
  {
    name: "webhook",
    label: "通用 Webhook (CI / 监控告警)",
    description:
      "通过 Bearer 鉴权的 HTTPS Webhook 从 CI/CD、GitHub Actions、Sentry 或自定义脚本触发 T3 Code 自动排查与执行。",
    supportsWs: false,
    fields: [
      {
        name: "instruction_template",
        label: "提示词模板 (Instruction Template)",
        type: "textarea",
        required: true,
        default:
          "请分析入站 Webhook 负载并总结根因及建议的后续修复步骤。",
        help: "支持 {{event}}、{{title}}、{{source}} 占位符；原始负载会被隔离在 <EXTERNAL_MATERIALS> 中。",
      },
      {
        name: "callback_url",
        label: "回调通知 URL (可选)",
        type: "text",
        placeholder: "https://hooks.example.com/...",
        help: "任务受理或完成时回调通知的外部 URL。",
      },
      {
        name: "autonomy",
        label: "自治级别 (Autonomy)",
        type: "select",
        default: "analyze",
        options: ["analyze", "hitl", "auto"],
      },
      {
        name: "runs_per_hour",
        label: "每小时最大触发次数",
        type: "number",
        default: 10,
        min: 1,
        max: 60,
      },
    ],
  },
  {
    name: "telegram",
    label: "Telegram Bot（扩展槽位）",
    description: "Telegram Bot Webhook 触发器扩展槽位。",
    supportsWs: false,
    fields: [
      {
        name: "bot_token",
        label: "Bot Token",
        type: "password",
        secret: true,
        required: true,
      },
      {
        name: "allowed_chat_ids",
        label: "Allowed Chat IDs",
        type: "text",
        placeholder: "123456789",
      },
      {
        name: "runs_per_hour",
        label: "Runs Per Hour Limit",
        type: "number",
        default: 20,
        min: 1,
        max: 120,
      },
    ],
  },
  {
    name: "slack",
    label: "Slack App（扩展槽位）",
    description: "Slack Events API 触发器扩展槽位。",
    supportsWs: false,
    fields: [
      {
        name: "bot_token",
        label: "Bot Token",
        type: "password",
        secret: true,
        required: true,
      },
      {
        name: "signing_secret",
        label: "Signing Secret",
        type: "password",
        secret: true,
      },
      {
        name: "allowed_channels",
        label: "Allowed Channel IDs",
        type: "text",
        placeholder: "C01234567",
      },
      {
        name: "runs_per_hour",
        label: "Runs Per Hour Limit",
        type: "number",
        default: 20,
        min: 1,
        max: 120,
      },
    ],
  },
];

export function getEntrySchema(kind: EntryKind): EntrySchema | undefined {
  return ENTRY_SCHEMAS.find((item) => item.name === kind);
}

export function applySchemaDefaults(
  kind: EntryKind,
  rawConfig: Record<string, unknown> | undefined,
): Record<string, unknown> {
  const schema = getEntrySchema(kind);
  const out: Record<string, unknown> = { ...rawConfig };
  if (!schema) return out;
  for (const field of schema.fields) {
    if (out[field.name] === undefined && field.default !== undefined) {
      out[field.name] = field.default;
    }
  }
  return out;
}

export function mergeConfigPreservingSecrets(
  kind: EntryKind,
  existing: Record<string, unknown>,
  patch: Record<string, unknown>,
): Record<string, unknown> {
  const schema = getEntrySchema(kind);
  const secretFields = new Set((schema?.fields ?? []).filter((f) => f.secret).map((f) => f.name));
  const next: Record<string, unknown> = { ...existing };
  for (const [key, value] of Object.entries(patch)) {
    if (secretFields.has(key) && value === ENTRY_SECRET_MASK) {
      continue;
    }
    next[key] = value;
  }
  return next;
}

export function redactEntryConnection(
  conn: EntryConnection & { readonly secretHash?: string },
): EntryConnection {
  const schema = getEntrySchema(conn.kind);
  const secretFields = new Set((schema?.fields ?? []).filter((f) => f.secret).map((f) => f.name));
  const redactedConfig: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(conn.config)) {
    if (secretFields.has(key) && typeof value === "string" && value.length > 0) {
      redactedConfig[key] = ENTRY_SECRET_MASK;
    } else {
      redactedConfig[key] = value;
    }
  }
  return {
    id: conn.id,
    kind: conn.kind,
    name: conn.name,
    enabled: conn.enabled,
    projectId: conn.projectId,
    providerInstanceId: conn.providerInstanceId,
    model: conn.model,
    config: redactedConfig,
    hasSecret: conn.hasSecret,
    webhookUrl: conn.webhookUrl,
    runsPerHour: conn.runsPerHour,
    ...(conn.runtimeStatus !== undefined ? { runtimeStatus: conn.runtimeStatus } : {}),
    createdAt: conn.createdAt,
    updatedAt: conn.updatedAt,
  };
}

export function sha256Hex(value: string): string {
  return NodeCrypto.createHash("sha256").update(value, "utf8").digest("hex");
}

export function constantTimeEqualStrings(a: string, b: string): boolean {
  const left = sha256Hex(a);
  const right = sha256Hex(b);
  return NodeCrypto.timingSafeEqual(Buffer.from(left, "hex"), Buffer.from(right, "hex"));
}

export function constantTimeMatchSecretHash(plain: string, expectedHashHex: string): boolean {
  if (!/^[0-9a-f]{64}$/i.test(expectedHashHex)) return false;
  const candidate = NodeCrypto.createHash("sha256").update(plain, "utf8").digest();
  const expected = Buffer.from(expectedHashHex, "hex");
  return candidate.length === expected.length && NodeCrypto.timingSafeEqual(candidate, expected);
}

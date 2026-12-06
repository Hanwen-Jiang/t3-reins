// @effect-diagnostics globalFetch:off globalDate:off globalTimers:off nodeBuiltinImport:off -- Feishu OpenAPI client runs over native fetch
import * as NodePath from "node:path";

const FEISHU_OPEN_API = "https://open.feishu.cn/open-apis";
const MAX_RESOURCE_BYTES = 20 * 1024 * 1024;

export interface FeishuMessageItem {
  readonly message_id: string;
  readonly root_id?: string;
  readonly parent_id?: string;
  readonly thread_id?: string;
  readonly msg_type?: string;
  readonly create_time?: string;
  readonly deleted?: boolean;
  readonly sender?: {
    readonly id?: string;
    readonly sender_type?: string;
  };
  readonly body?: {
    readonly content?: string;
  };
}

export interface FeishuDownloadedResource {
  readonly bytes: Uint8Array;
  readonly mimeType: string;
  readonly fileName: string;
}

export class FeishuApiClient {
  private readonly appId: string;
  private readonly appSecret: string;
  private cachedToken = "";
  private tokenExpiresAt = 0;

  constructor(appId: string, appSecret: string) {
    this.appId = appId;
    this.appSecret = appSecret;
  }

  async getTenantToken(): Promise<string> {
    const now = Date.now();
    if (this.cachedToken && now < this.tokenExpiresAt) {
      return this.cachedToken;
    }
    const resp = await fetch(`${FEISHU_OPEN_API}/auth/v3/tenant_access_token/internal`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ app_id: this.appId, app_secret: this.appSecret }),
    });
    const out = (await resp.json()) as {
      code?: number;
      msg?: string;
      tenant_access_token?: string;
      expire?: number;
    };
    if (!resp.ok || out.code !== 0 || !out.tenant_access_token) {
      throw new Error(
        `Feishu tenant_access_token error ${out.code ?? resp.status}: ${out.msg ?? ""}`,
      );
    }
    const ttlSec = Math.max(60, (out.expire ?? 7200) - 120);
    this.cachedToken = out.tenant_access_token;
    this.tokenExpiresAt = now + ttlSec * 1_000;
    return this.cachedToken;
  }

  async apiJson<T = Record<string, unknown>>(
    method: string,
    path: string,
    body?: unknown,
    timeoutMs = 20_000,
  ): Promise<T> {
    const token = await this.getTenantToken();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const resp = await fetch(`${FEISHU_OPEN_API}${path}`, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(body !== undefined ? { "Content-Type": "application/json; charset=utf-8" } : {}),
        },
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        signal: controller.signal,
      });
      const text = await resp.text();
      let parsed: Record<string, unknown> = {};
      try {
        parsed = JSON.parse(text) as Record<string, unknown>;
      } catch {
        throw new Error(`Feishu API ${path} HTTP ${resp.status}: ${text.slice(0, 240)}`);
      }
      const code = Number(parsed.code ?? 0);
      if (!resp.ok || code !== 0) {
        throw new Error(
          `Feishu API ${path} error ${code || resp.status}: ${String(parsed.msg ?? text.slice(0, 200))}`,
        );
      }
      return parsed as T;
    } finally {
      clearTimeout(timer);
    }
  }

  async replyCard(
    chatId: string,
    replyToMsgId: string | undefined,
    card: Record<string, unknown>,
  ): Promise<string> {
    const content = JSON.stringify(card);
    if (replyToMsgId) {
      const res = await this.apiJson<{ data?: { message_id?: string } }>(
        "POST",
        `/im/v1/messages/${encodeURIComponent(replyToMsgId)}/reply`,
        { msg_type: "interactive", content },
      );
      return res.data?.message_id ?? "";
    }
    const res = await this.apiJson<{ data?: { message_id?: string } }>(
      "POST",
      "/im/v1/messages?receive_id_type=chat_id",
      { receive_id: chatId, msg_type: "interactive", content },
    );
    return res.data?.message_id ?? "";
  }

  async patchCard(messageId: string, card: Record<string, unknown>): Promise<void> {
    if (!messageId) return;
    await this.apiJson("PATCH", `/im/v1/messages/${encodeURIComponent(messageId)}`, {
      content: JSON.stringify(card),
    });
  }

  async listChatMessages(
    chatId: string,
    startTimeSec: number,
  ): Promise<ReadonlyArray<FeishuMessageItem>> {
    const params = new URLSearchParams({
      container_id_type: "chat",
      container_id: chatId,
      sort_type: "ByCreateTimeAsc",
      page_size: "20",
      start_time: String(Math.floor(startTimeSec)),
    });
    const res = await this.apiJson<{ data?: { items?: FeishuMessageItem[] } }>(
      "GET",
      `/im/v1/messages?${params.toString()}`,
      undefined,
      25_000,
    );
    return res.data?.items ?? [];
  }

  async downloadMessageResource(
    messageId: string,
    fileKey: string,
    type: "image" | "file",
    suggestedName?: string,
  ): Promise<FeishuDownloadedResource> {
    const token = await this.getTenantToken();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45_000);
    try {
      const url = `${FEISHU_OPEN_API}/im/v1/messages/${encodeURIComponent(messageId)}/resources/${encodeURIComponent(fileKey)}?type=${encodeURIComponent(type)}`;
      const resp = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
        signal: controller.signal,
      });
      if (!resp.ok) {
        throw new Error(`Resource download HTTP ${resp.status}`);
      }
      const arr = new Uint8Array(await resp.arrayBuffer());
      if (arr.byteLength > MAX_RESOURCE_BYTES) {
        throw new Error(`Resource exceeds 20 MiB cap (${arr.byteLength} bytes)`);
      }
      const contentType =
        resp.headers.get("content-type")?.split(";")[0]?.trim() ||
        (type === "image" ? "image/png" : "application/octet-stream");
      const ext = inferExtFromMime(contentType, type === "image" ? ".png" : ".bin");
      const rawName = suggestedName?.trim() || `${type}-${fileKey.slice(-8)}${ext}`;
      const fileName = NodePath.extname(rawName) ? rawName : `${rawName}${ext}`;
      return {
        bytes: arr,
        mimeType: contentType,
        fileName,
      };
    } finally {
      clearTimeout(timer);
    }
  }

  async getChatStatus(chatId: string): Promise<{ readonly active: boolean }> {
    try {
      const res = await this.apiJson<{ data?: { chat_status?: string; dissolved?: boolean } }>(
        "GET",
        `/im/v1/chats/${encodeURIComponent(chatId)}`,
      );
      const dissolved = res.data?.dissolved === true || res.data?.chat_status === "dissolved";
      return { active: !dissolved };
    } catch {
      return { active: false };
    }
  }

  async createProjectGroup(name: string, openId?: string): Promise<string> {
    const body: Record<string, unknown> = {
      name,
      chat_mode: "group",
      chat_type: "private",
      ...(openId ? { user_id_list: [openId] } : {}),
    };
    const res = await this.apiJson<{ data?: { chat_id?: string } }>(
      "POST",
      "/im/v1/chats?user_id_type=open_id&set_bot_manager=true",
      body,
    );
    const chatId = res.data?.chat_id ?? "";
    if (!chatId) {
      throw new Error("Feishu create chat returned empty chat_id");
    }
    if (openId) {
      await this.apiJson(
        "POST",
        `/im/v1/chats/${encodeURIComponent(chatId)}/members?member_id_type=open_id`,
        { id_list: [openId] },
      ).catch(() => undefined);
    }
    return chatId;
  }

  async uploadAndSendFile(chatId: string, fileName: string, bytes: Uint8Array): Promise<string> {
    const token = await this.getTenantToken();
    const ext = NodePath.extname(fileName).toLowerCase();
    const fileType =
      ext === ".xls" || ext === ".xlsx" || ext === ".csv"
        ? "xls"
        : ext === ".doc" || ext === ".docx"
          ? "doc"
          : ext === ".pdf"
            ? "pdf"
            : "stream";

    const form = new FormData();
    form.set("file_type", fileType);
    form.set("file_name", fileName);
    form.set(
      "file",
      new Blob([
        bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer,
      ]),
      fileName,
    );

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45_000);
    let fileKey = "";
    try {
      const resp = await fetch(`${FEISHU_OPEN_API}/im/v1/files`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
        signal: controller.signal,
      });
      const parsed = (await resp.json()) as {
        code?: number;
        msg?: string;
        data?: { file_key?: string };
      };
      if (!resp.ok || parsed.code !== 0 || !parsed.data?.file_key) {
        throw new Error(
          `Feishu im/v1/files error ${parsed.code ?? resp.status}: ${parsed.msg ?? ""}`,
        );
      }
      fileKey = parsed.data.file_key;
    } finally {
      clearTimeout(timer);
    }

    const msgRes = await this.apiJson<{ data?: { message_id?: string } }>(
      "POST",
      "/im/v1/messages?receive_id_type=chat_id",
      {
        receive_id: chatId,
        msg_type: "file",
        content: JSON.stringify({ file_key: fileKey }),
      },
    );
    return msgRes.data?.message_id ?? "";
  }
}

function inferExtFromMime(mime: string, fallback: string): string {
  const lower = mime.toLowerCase();
  if (lower.includes("png")) return ".png";
  if (lower.includes("jpeg") || lower.includes("jpg")) return ".jpg";
  if (lower.includes("webp")) return ".webp";
  if (lower.includes("gif")) return ".gif";
  if (lower.includes("pdf")) return ".pdf";
  if (lower.includes("json")) return ".json";
  if (lower.includes("text/plain")) return ".txt";
  return fallback;
}

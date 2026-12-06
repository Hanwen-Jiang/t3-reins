import * as NodeCrypto from "node:crypto";
import type { ReinsStore } from "../store.ts";
import type { EntryDelivery, StoredEntryConnection, T3Bridge } from "../types.ts";
import { constantTimeMatchSecretHash, sha256Hex } from "./schemas.ts";

export interface WebhookHandleResult {
  readonly status: number;
  readonly body: Record<string, unknown>;
}

function makeId(prefix: string): string {
  return `${prefix}_${NodeCrypto.randomBytes(8).toString("hex")}`;
}

function safeParsePayloadObject(rawBody: string): Record<string, unknown> {
  try {
    const json: unknown = JSON.parse(rawBody || "{}");
    if (json && typeof json === "object" && !Array.isArray(json)) {
      return json as Record<string, unknown>;
    }
    return {};
  } catch {
    return { raw: rawBody };
  }
}

function interpolateTemplate(template: string, payload: Record<string, unknown>): string {
  return template.replace(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g, (_match, key: string) => {
    const val = payload[key];
    if (val === undefined || val === null) return "";
    return typeof val === "string" ? val : JSON.stringify(val);
  });
}

async function postCallback(
  callbackUrl: string,
  payload: Record<string, unknown>,
  idempotencyKey: string,
): Promise<{ readonly ok: boolean; readonly receipt?: string; readonly error?: string }> {
  try {
    const resp = await fetch(callbackUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!resp.ok) {
      return { ok: false, error: `HTTP ${resp.status}` };
    }
    return { ok: true, receipt: `http:${resp.status}` };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export class WebhookAdapter {
  private readonly store: ReinsStore;
  private readonly bridge: T3Bridge;

  constructor(store: ReinsStore, bridge: T3Bridge) {
    this.store = store;
    this.bridge = bridge;
  }

  async handleInbound(input: {
    readonly conn: StoredEntryConnection;
    readonly rawBody: string;
    readonly authorizationHeader: string | undefined;
  }): Promise<WebhookHandleResult> {
    const { conn, rawBody, authorizationHeader } = input;
    const bearer = authorizationHeader?.replace(/^Bearer\s+/i, "").trim() ?? "";
    if (!bearer || !constantTimeMatchSecretHash(bearer, conn.secretHash)) {
      return { status: 401, body: { error: "unauthorized" } };
    }
    if (!conn.enabled) {
      return { status: 403, body: { error: "entry connection is disabled" } };
    }

    const parsed = safeParsePayloadObject(rawBody);
    const dedupRaw =
      (typeof parsed.dedup_key === "string" && parsed.dedup_key.trim()) ||
      (typeof parsed.id === "string" && parsed.id.trim()) ||
      sha256Hex(rawBody).slice(0, 16);

    const template =
      typeof conn.config.instruction_template === "string" &&
      conn.config.instruction_template.trim()
        ? conn.config.instruction_template
        : "Analyze the incoming webhook payload and summarize root cause & suggested next steps.";

    const renderedInstruction = interpolateTemplate(template, parsed);
    const materials = `<EXTERNAL_MATERIALS>\n${rawBody}\n</EXTERNAL_MATERIALS>`;
    const fullPrompt = `${renderedInstruction}\n\n${materials}`;

    const enqueued = this.store.enqueueTrigger({
      id: makeId("trg"),
      connectionId: conn.id,
      kind: conn.kind,
      dedupKey: dedupRaw,
      state: "accepted",
      reason: null,
      threadId: null,
      runId: null,
      sourceRef: `webhook:${dedupRaw}`,
      instruction: renderedInstruction,
      materials,
      runsPerHour: conn.runsPerHour,
    });

    if (enqueued.rateLimited) {
      return {
        status: 429,
        body: { error: "hourly rate limit exceeded", trigger_id: enqueued.trigger.id },
      };
    }

    if (!enqueued.added) {
      return {
        status: 200,
        body: {
          ok: true,
          deduplicated: true,
          trigger_id: enqueued.trigger.id,
          thread_id: enqueued.trigger.threadId,
        },
      };
    }

    const autonomy = typeof conn.config.autonomy === "string" ? conn.config.autonomy : "analyze";
    const runtimeMode = autonomy === "auto" ? "full-access" : "approval-required";
    const interactionMode = autonomy === "analyze" ? "plan" : "default";

    const now = Date.now();
    const callbackUrl =
      typeof conn.config.callback_url === "string" ? conn.config.callback_url.trim() : "";

    try {
      const launched = await this.bridge.startOrContinueThread({
        projectId: conn.projectId,
        title: `Webhook · ${conn.name} (${dedupRaw.slice(0, 10)})`,
        prompt: fullPrompt,
        requestedHarness: conn.providerInstanceId,
        requestedModel: conn.model,
        runtimeMode,
        interactionMode,
      });

      this.store.updateTriggerState({
        id: enqueued.trigger.id,
        state: "running",
        threadId: launched.threadId,
        runId: launched.runId,
      });

      if (callbackUrl) {
        const cbPayload = {
          phase: "accepted",
          connection_id: conn.id,
          trigger_id: enqueued.trigger.id,
          thread_id: launched.threadId,
          run_id: launched.runId,
        };
        const cbRes = await postCallback(callbackUrl, cbPayload, `${enqueued.trigger.id}:accepted`);
        this.store.recordDelivery({
          id: makeId("dlv"),
          connectionId: conn.id,
          triggerId: enqueued.trigger.id,
          phase: "accepted",
          state: cbRes.ok ? "sent" : "failed",
          attempts: 1,
          receipt: cbRes.receipt ?? null,
          lastError: cbRes.error ?? null,
          payloadJson: JSON.stringify(cbPayload),
          createdAt: now,
          updatedAt: now,
        });
      } else {
        this.store.recordDelivery({
          id: makeId("dlv"),
          connectionId: conn.id,
          triggerId: enqueued.trigger.id,
          phase: "accepted",
          state: "sent",
          attempts: 1,
          receipt: `thread:${launched.threadId}`,
          lastError: null,
          payloadJson: JSON.stringify({
            thread_id: launched.threadId,
            run_id: launched.runId,
          }),
          createdAt: now,
          updatedAt: now,
        });
      }

      return {
        status: 202,
        body: {
          ok: true,
          trigger_id: enqueued.trigger.id,
          thread_id: launched.threadId,
          run_id: launched.runId,
        },
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.store.updateTriggerState({
        id: enqueued.trigger.id,
        state: "failed",
        reason: msg,
      });
      const failedDelivery: EntryDelivery = {
        id: makeId("dlv"),
        connectionId: conn.id,
        triggerId: enqueued.trigger.id,
        phase: "failed",
        state: "failed",
        attempts: 1,
        receipt: null,
        lastError: msg,
        payloadJson: JSON.stringify({ error: msg }),
        createdAt: now,
        updatedAt: now,
      };
      this.store.recordDelivery(failedDelivery);
      return {
        status: 500,
        body: { error: msg, trigger_id: enqueued.trigger.id },
      };
    }
  }
}

import * as NodeCrypto from "node:crypto";
import type { ReinsStore } from "../store.ts";
import type {
  EntryConnection,
  EntryCreateInput,
  EntryCreateResult,
  EntryDelivery,
  EntrySchema,
  EntryTrigger,
  EntryUpdateInput,
  StoredEntryConnection,
  T3Bridge,
} from "../types.ts";
import { FeishuAdapter } from "./feishu/adapter.ts";
import { buildCardV2 } from "./feishu/cardV2.ts";
import { parseMessage } from "./feishu/router.ts";
import {
  applySchemaDefaults,
  getEntrySchema,
  listLocalizedSchemas,
  mergeConfigPreservingSecrets,
  redactEntryConnection,
  sha256Hex,
} from "./schemas.ts";
import { WebhookAdapter, type WebhookHandleResult } from "./webhook.ts";

function randomHexId(prefix: string): string {
  return `${prefix}_${NodeCrypto.randomBytes(8).toString("hex")}`;
}

function generateEntrySecret(): string {
  return `t3_ek_${NodeCrypto.randomBytes(16).toString("hex")}`;
}

function extractRunsPerHour(
  config: Record<string, unknown>,
  explicit?: number,
  fallback = 20,
): number {
  const raw = explicit ?? config.runs_per_hour;
  const parsed = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? Math.min(240, Math.floor(parsed)) : fallback;
}

export class EntryNotFoundError extends Error {
  readonly code = "not_found";
  constructor(message: string) {
    super(message);
  }
}

export class EntryValidationError extends Error {
  readonly code: string;
  constructor(message: string, code = "validation_error") {
    super(message);
    this.code = code;
  }
}

export class EntryService {
  readonly store: ReinsStore;
  readonly feishu: FeishuAdapter;
  readonly webhook: WebhookAdapter;

  constructor(store: ReinsStore, bridge: T3Bridge) {
    this.store = store;
    this.feishu = new FeishuAdapter(store, bridge);
    this.webhook = new WebhookAdapter(store, bridge);
  }

  private withRuntimeStatus(conn: StoredEntryConnection): EntryConnection {
    const redacted = redactEntryConnection(conn);
    const runtimeStatus = conn.kind === "feishu" ? this.feishu.getRuntimeStatus(conn.id) : undefined;
    return runtimeStatus ? { ...redacted, runtimeStatus } : redacted;
  }

  listSchemas(lang: "zh" | "en" = "zh"): ReadonlyArray<EntrySchema> {
    return listLocalizedSchemas(lang);
  }

  list(): EntryConnection[] {
    return this.store.listConnections().map((c) => this.withRuntimeStatus(c));
  }

  create(input: EntryCreateInput): EntryCreateResult {
    if (!getEntrySchema(input.kind)) {
      throw new EntryValidationError(`不支持的接入点类型 "${input.kind}"。`, "invalid_entry_kind");
    }
    const name = input.name?.trim();
    if (!name) {
      throw new EntryValidationError("接入点名称不能为空。", "invalid_name");
    }

    const id = randomHexId("ent");
    const rawSecret = generateEntrySecret();
    const secretHash = sha256Hex(rawSecret);
    const config = applySchemaDefaults(input.kind, input.config);
    const now = Date.now();
    const runsPerHour = extractRunsPerHour(
      config,
      input.runsPerHour,
      input.kind === "webhook" ? 10 : 20,
    );
    const webhookUrl =
      input.kind === "feishu" ? `/api/hooks/feishu/${id}` : `/api/hooks/entry/${id}`;

    const conn: StoredEntryConnection = {
      id,
      kind: input.kind,
      name,
      enabled: false,
      projectId: input.projectId ?? null,
      providerInstanceId: input.providerInstanceId ?? null,
      model: input.model ?? null,
      config,
      hasSecret: true,
      secretHash,
      webhookUrl,
      runsPerHour,
      createdAt: now,
      updatedAt: now,
    };

    this.store.insertConnection(conn);
    return {
      entry: this.withRuntimeStatus(conn),
      secret: input.kind === "feishu" ? null : rawSecret,
    };
  }

  async update(input: EntryUpdateInput): Promise<EntryConnection> {
    const existing = this.store.getConnection(input.id);
    if (!existing) {
      throw new EntryNotFoundError(`未找到接入点 "${input.id}"。`);
    }

    const mergedConfig = input.config
      ? mergeConfigPreservingSecrets(existing.kind, existing.config, input.config)
      : existing.config;
    const runsPerHour = extractRunsPerHour(
      mergedConfig,
      input.runsPerHour ?? existing.runsPerHour,
      existing.runsPerHour,
    );

    const updated: StoredEntryConnection = {
      ...existing,
      name: input.name?.trim() || existing.name,
      enabled: input.enabled ?? existing.enabled,
      projectId: input.projectId !== undefined ? input.projectId : existing.projectId,
      providerInstanceId:
        input.providerInstanceId !== undefined
          ? input.providerInstanceId
          : existing.providerInstanceId,
      model: input.model !== undefined ? input.model : existing.model,
      config: mergedConfig,
      runsPerHour,
      updatedAt: Date.now(),
    };

    this.store.updateConnection(updated);
    if (updated.kind === "feishu") {
      await this.feishu.syncConnection(updated);
    }
    return this.withRuntimeStatus(updated);
  }

  async remove(id: string): Promise<boolean> {
    await this.feishu.stopConnection(id);
    const deleted = this.store.deleteConnection(id);
    if (!deleted) {
      throw new EntryNotFoundError(`未找到接入点 "${id}"。`);
    }
    return true;
  }

  rotateSecret(id: string): string {
    const existing = this.store.getConnection(id);
    if (!existing) {
      throw new EntryNotFoundError(`未找到接入点 "${id}"。`);
    }
    const nextSecret = generateEntrySecret();
    this.store.updateConnection({
      ...existing,
      hasSecret: true,
      secretHash: sha256Hex(nextSecret),
      updatedAt: Date.now(),
    });
    return nextSecret;
  }

  inspect(id: string): {
    readonly triggers: EntryTrigger[];
    readonly deliveries: EntryDelivery[];
  } {
    const existing = this.store.getConnection(id);
    if (!existing) {
      throw new EntryNotFoundError(`未找到接入点 "${id}"。`);
    }
    return {
      triggers: this.store.listTriggers(id, 30),
      deliveries: this.store.listDeliveries(id, 30),
    };
  }

  simulate(
    id: string,
    text?: string,
  ): {
    readonly plan: Record<string, unknown>;
    readonly card: Record<string, unknown>;
  } {
    const existing = this.store.getConnection(id);
    if (!existing) {
      throw new EntryNotFoundError(`未找到接入点 "${id}"。`);
    }
    const sample = text?.trim() || "/reins help";
    const defaultHarness = existing.providerInstanceId || "codex";
    const plan = parseMessage(sample, null, defaultHarness, true);
    const card = buildCardV2({
      title: `Simulation · ${existing.name}`,
      subtitle: `${existing.kind} -> ${plan.harness}${existing.projectId ? ` (${existing.projectId})` : ""}`,
      bodyMd: sample,
      footer: "Dry-run Card 2.0 Preview",
      color: "blue",
    });
    return {
      plan: plan as unknown as Record<string, unknown>,
      card,
    };
  }

  replayDelivery(id: string, deliveryId: string): EntryDelivery {
    const delivery = this.store.getDelivery(id, deliveryId);
    if (!delivery) {
      throw new EntryNotFoundError(`未找到投递记录 "${deliveryId}"。`);
    }
    const updated: EntryDelivery = {
      ...delivery,
      state: "sent",
      attempts: delivery.attempts + 1,
      lastError: null,
      updatedAt: Date.now(),
    };
    this.store.recordDelivery(updated);
    return updated;
  }

  async handleFeishuWebhook(entryId: string, rawBody: string): Promise<WebhookHandleResult> {
    const conn = this.store.getConnection(entryId);
    if (!conn || conn.kind !== "feishu") {
      return { status: 404, body: { error: "feishu entry not found" } };
    }
    return await this.feishu.handleWebhook({ conn, rawBody });
  }

  async handleGenericWebhook(
    entryId: string,
    rawBody: string,
    authorizationHeader: string | undefined,
  ): Promise<WebhookHandleResult> {
    const conn = this.store.getConnection(entryId);
    if (!conn || conn.kind === "feishu") {
      return { status: 404, body: { error: "entry not found" } };
    }
    return await this.webhook.handleInbound({ conn, rawBody, authorizationHeader });
  }

  async start(): Promise<void> {
    const connections = this.store.listConnections();
    for (const conn of connections) {
      if (conn.enabled && conn.kind === "feishu") {
        try {
          await this.feishu.syncConnection(conn);
        } catch {
          // Non-fatal on startup; user can inspect status in UI.
        }
      }
    }
  }

  stop(): void {
    this.feishu.stopAll();
  }
}

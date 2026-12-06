import * as NodeCrypto from "node:crypto";
import * as NodeFS from "node:fs";
import * as NodePath from "node:path";
import * as NodeSqlite from "node:sqlite";
import type {
  EnqueueTriggerInput,
  EnqueueTriggerResult,
  EntryDelivery,
  EntryKind,
  EntryPhase,
  EntryTrigger,
  StoredEntryConnection,
} from "./types.ts";

function parseJsonObject(raw: string): Record<string, unknown> {
  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

function mapConnectionRow(row: Record<string, unknown>): StoredEntryConnection {
  return {
    id: String(row.id),
    kind: String(row.kind) as EntryKind,
    name: String(row.name),
    enabled: Number(row.enabled) === 1,
    projectId: typeof row.project_id === "string" ? row.project_id : null,
    providerInstanceId:
      typeof row.provider_instance_id === "string" ? row.provider_instance_id : null,
    model: typeof row.model === "string" ? row.model : null,
    config: parseJsonObject(String(row.config_json ?? "{}")),
    hasSecret: Number(row.has_secret) === 1,
    secretHash: String(row.secret_hash ?? ""),
    webhookUrl: String(row.webhook_url ?? ""),
    runsPerHour: Number(row.runs_per_hour ?? 20),
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at),
  };
}

function mapTriggerRow(row: Record<string, unknown>): EntryTrigger {
  return {
    id: String(row.id),
    connectionId: String(row.connection_id),
    kind: String(row.kind) as EntryKind,
    dedupKey: String(row.dedup_key),
    state: String(row.state),
    reason: typeof row.reason === "string" ? row.reason : null,
    threadId: typeof row.thread_id === "string" ? row.thread_id : null,
    runId: typeof row.run_id === "string" ? row.run_id : null,
    sourceRef: typeof row.source_ref === "string" ? row.source_ref : null,
    instruction: typeof row.instruction === "string" ? row.instruction : null,
    materials: typeof row.materials === "string" ? row.materials : null,
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at),
  };
}

function mapDeliveryRow(row: Record<string, unknown>): EntryDelivery {
  return {
    id: String(row.id),
    connectionId: String(row.connection_id),
    triggerId: String(row.trigger_id),
    phase: String(row.phase) as EntryPhase,
    state: String(row.state),
    attempts: Number(row.attempts ?? 0),
    receipt: typeof row.receipt === "string" ? row.receipt : null,
    lastError: typeof row.last_error === "string" ? row.last_error : null,
    payloadJson: typeof row.payload_json === "string" ? row.payload_json : null,
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at),
  };
}

function openDatabase(dbPath: string): NodeSqlite.DatabaseSync {
  if (dbPath !== ":memory:") {
    NodeFS.mkdirSync(NodePath.dirname(dbPath), { recursive: true, mode: 0o700 });
  }
  const db = new NodeSqlite.DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS openreins_kv (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS entry_connections (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL,
      name TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 0,
      project_id TEXT,
      provider_instance_id TEXT,
      model TEXT,
      config_json TEXT NOT NULL,
      has_secret INTEGER NOT NULL DEFAULT 0,
      secret_hash TEXT NOT NULL DEFAULT '',
      webhook_url TEXT NOT NULL DEFAULT '',
      runs_per_hour INTEGER NOT NULL DEFAULT 20,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS entry_triggers (
      id TEXT PRIMARY KEY,
      connection_id TEXT NOT NULL,
      kind TEXT NOT NULL,
      dedup_key TEXT NOT NULL,
      state TEXT NOT NULL,
      reason TEXT,
      thread_id TEXT,
      run_id TEXT,
      source_ref TEXT,
      instruction TEXT,
      materials TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      UNIQUE(connection_id, dedup_key)
    );
    CREATE INDEX IF NOT EXISTS idx_entry_triggers_conn_time
      ON entry_triggers(connection_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS entry_deliveries (
      id TEXT PRIMARY KEY,
      connection_id TEXT NOT NULL,
      trigger_id TEXT NOT NULL,
      phase TEXT NOT NULL,
      state TEXT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      receipt TEXT,
      last_error TEXT,
      payload_json TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_entry_deliveries_conn_time
      ON entry_deliveries(connection_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS feishu_sessions (
      kind TEXT NOT NULL,
      key TEXT NOT NULL,
      value_json TEXT NOT NULL,
      updated_at INTEGER NOT NULL,
      PRIMARY KEY (kind, key)
    );
    CREATE INDEX IF NOT EXISTS idx_feishu_sessions_kind_updated
      ON feishu_sessions(kind, updated_at DESC);
  `);
  return db;
}

export class SecretsStore {
  private readonly filePath: string | null;
  private cache: Record<string, string>;

  constructor(dataDir: string | null) {
    this.filePath = dataDir ? NodePath.join(dataDir, "secrets.json") : null;
    this.cache = this.loadFromDisk();
  }

  private loadFromDisk(): Record<string, string> {
    if (!this.filePath || !NodeFS.existsSync(this.filePath)) {
      return {};
    }
    try {
      const raw = NodeFS.readFileSync(this.filePath, "utf8");
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === "string") out[k] = v;
      }
      return out;
    } catch {
      return {};
    }
  }

  private saveToDisk(): void {
    if (!this.filePath) return;
    NodeFS.mkdirSync(NodePath.dirname(this.filePath), { recursive: true, mode: 0o700 });
    const tmp = `${this.filePath}.${NodeCrypto.randomUUID()}.tmp`;
    NodeFS.writeFileSync(tmp, JSON.stringify(this.cache, null, 2), { encoding: "utf8", mode: 0o600 });
    NodeFS.chmodSync(tmp, 0o600);
    NodeFS.renameSync(tmp, this.filePath);
    try {
      NodeFS.chmodSync(this.filePath, 0o600);
    } catch {
      // Ignore chmod error on non-POSIX filesystems.
    }
  }

  get(key: string): string | null {
    const val = this.cache[key];
    return typeof val === "string" && val.length > 0 ? val : null;
  }

  set(key: string, value: string): void {
    this.cache[key] = value;
    this.saveToDisk();
  }

  remove(key: string): void {
    if (key in this.cache) {
      delete this.cache[key];
      this.saveToDisk();
    }
  }
}

export class ReinsStore {
  readonly db: NodeSqlite.DatabaseSync;
  readonly secrets: SecretsStore;

  constructor(dbPath: string, secretsDir: string | null) {
    this.db = openDatabase(dbPath);
    this.secrets = new SecretsStore(secretsDir);
  }

  close(): void {
    try {
      this.db.close();
    } catch {
      // Ignore close errors.
    }
  }

  getKv<T>(key: string): T | null {
    const row = this.db.prepare("SELECT value FROM openreins_kv WHERE key = ?").get(key) as
      | { value?: string }
      | undefined;
    if (!row?.value) return null;
    try {
      return JSON.parse(row.value) as T;
    } catch {
      return null;
    }
  }

  setKv(key: string, value: unknown): void {
    this.db
      .prepare(
        "INSERT INTO openreins_kv (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
      )
      .run(key, JSON.stringify(value), Date.now());
  }

  deleteKv(key: string): void {
    this.db.prepare("DELETE FROM openreins_kv WHERE key = ?").run(key);
  }

  listConnections(): StoredEntryConnection[] {
    const rows = this.db
      .prepare("SELECT * FROM entry_connections ORDER BY created_at DESC")
      .all() as Array<Record<string, unknown>>;
    return rows.map(mapConnectionRow);
  }

  getConnection(id: string): StoredEntryConnection | null {
    const row = this.db.prepare("SELECT * FROM entry_connections WHERE id = ?").get(id) as
      | Record<string, unknown>
      | undefined;
    return row ? mapConnectionRow(row) : null;
  }

  insertConnection(conn: StoredEntryConnection): void {
    this.db
      .prepare(
        `INSERT INTO entry_connections (
          id, kind, name, enabled, project_id, provider_instance_id, model,
          config_json, has_secret, secret_hash, webhook_url, runs_per_hour, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        conn.id,
        conn.kind,
        conn.name,
        conn.enabled ? 1 : 0,
        conn.projectId,
        conn.providerInstanceId,
        conn.model,
        JSON.stringify(conn.config),
        conn.hasSecret ? 1 : 0,
        conn.secretHash,
        conn.webhookUrl,
        conn.runsPerHour,
        conn.createdAt,
        conn.updatedAt,
      );
  }

  updateConnection(conn: StoredEntryConnection): void {
    this.db
      .prepare(
        `UPDATE entry_connections SET
          name = ?, enabled = ?, project_id = ?, provider_instance_id = ?, model = ?,
          config_json = ?, has_secret = ?, secret_hash = ?, webhook_url = ?,
          runs_per_hour = ?, updated_at = ?
        WHERE id = ?`,
      )
      .run(
        conn.name,
        conn.enabled ? 1 : 0,
        conn.projectId,
        conn.providerInstanceId,
        conn.model,
        JSON.stringify(conn.config),
        conn.hasSecret ? 1 : 0,
        conn.secretHash,
        conn.webhookUrl,
        conn.runsPerHour,
        conn.updatedAt,
        conn.id,
      );
  }

  deleteConnection(id: string): boolean {
    this.db.prepare("DELETE FROM entry_deliveries WHERE connection_id = ?").run(id);
    this.db.prepare("DELETE FROM entry_triggers WHERE connection_id = ?").run(id);
    const res = this.db.prepare("DELETE FROM entry_connections WHERE id = ?").run(id);
    return Number(res.changes) > 0;
  }

  enqueueTrigger(input: EnqueueTriggerInput): EnqueueTriggerResult {
    const existing = this.db
      .prepare("SELECT * FROM entry_triggers WHERE connection_id = ? AND dedup_key = ?")
      .get(input.connectionId, input.dedupKey) as Record<string, unknown> | undefined;
    if (existing) {
      return {
        trigger: mapTriggerRow(existing),
        added: false,
        rateLimited: false,
      };
    }
    const now = Date.now();
    const oneHourAgo = now - 3600_000;
    const countRow = this.db
      .prepare(
        "SELECT COUNT(*) AS cnt FROM entry_triggers WHERE connection_id = ? AND created_at >= ? AND state != 'refused'",
      )
      .get(input.connectionId, oneHourAgo) as { cnt?: number } | undefined;
    const count = Number(countRow?.cnt ?? 0);
    const rateLimited = input.runsPerHour > 0 && count >= input.runsPerHour;
    const state = rateLimited ? "refused" : input.state;
    const reason = rateLimited ? "hourly rate limit exceeded" : input.reason;
    this.db
      .prepare(
        `INSERT INTO entry_triggers (
          id, connection_id, kind, dedup_key, state, reason, thread_id, run_id,
          source_ref, instruction, materials, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        input.id,
        input.connectionId,
        input.kind,
        input.dedupKey,
        state,
        reason,
        input.threadId,
        input.runId,
        input.sourceRef,
        input.instruction,
        input.materials,
        now,
        now,
      );
    return {
      trigger: {
        id: input.id,
        connectionId: input.connectionId,
        kind: input.kind,
        dedupKey: input.dedupKey,
        state,
        reason,
        threadId: input.threadId,
        runId: input.runId,
        sourceRef: input.sourceRef,
        instruction: input.instruction,
        materials: input.materials,
        createdAt: now,
        updatedAt: now,
      },
      added: !rateLimited,
      rateLimited,
    };
  }

  updateTriggerState(input: {
    readonly id: string;
    readonly state: string;
    readonly reason?: string | null;
    readonly threadId?: string | null;
    readonly runId?: string | null;
  }): void {
    this.db
      .prepare(
        `UPDATE entry_triggers SET
          state = ?,
          reason = COALESCE(?, reason),
          thread_id = COALESCE(?, thread_id),
          run_id = COALESCE(?, run_id),
          updated_at = ?
        WHERE id = ?`,
      )
      .run(
        input.state,
        input.reason ?? null,
        input.threadId ?? null,
        input.runId ?? null,
        Date.now(),
        input.id,
      );
  }

  recordDelivery(delivery: EntryDelivery): void {
    this.db
      .prepare(
        `INSERT INTO entry_deliveries (
          id, connection_id, trigger_id, phase, state, attempts,
          receipt, last_error, payload_json, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          state = excluded.state,
          attempts = excluded.attempts,
          receipt = excluded.receipt,
          last_error = excluded.last_error,
          payload_json = excluded.payload_json,
          updated_at = excluded.updated_at`,
      )
      .run(
        delivery.id,
        delivery.connectionId,
        delivery.triggerId,
        delivery.phase,
        delivery.state,
        delivery.attempts,
        delivery.receipt,
        delivery.lastError,
        delivery.payloadJson,
        delivery.createdAt,
        delivery.updatedAt,
      );
  }

  getDelivery(connectionId: string, deliveryId: string): EntryDelivery | null {
    const row = this.db
      .prepare("SELECT * FROM entry_deliveries WHERE connection_id = ? AND id = ?")
      .get(connectionId, deliveryId) as Record<string, unknown> | undefined;
    return row ? mapDeliveryRow(row) : null;
  }

  listTriggers(connectionId: string, limit = 30): EntryTrigger[] {
    const rows = this.db
      .prepare("SELECT * FROM entry_triggers WHERE connection_id = ? ORDER BY created_at DESC LIMIT ?")
      .all(connectionId, limit) as Array<Record<string, unknown>>;
    return rows.map(mapTriggerRow);
  }

  listDeliveries(connectionId: string, limit = 30): EntryDelivery[] {
    const rows = this.db
      .prepare(
        "SELECT * FROM entry_deliveries WHERE connection_id = ? ORDER BY created_at DESC LIMIT ?",
      )
      .all(connectionId, limit) as Array<Record<string, unknown>>;
    return rows.map(mapDeliveryRow);
  }

  getFeishuState<T>(kind: string, key: string): T | null {
    const row = this.db
      .prepare("SELECT value_json FROM feishu_sessions WHERE kind = ? AND key = ?")
      .get(kind, key) as { value_json?: string } | undefined;
    if (!row?.value_json) return null;
    try {
      return JSON.parse(row.value_json) as T;
    } catch {
      return null;
    }
  }

  setFeishuState(kind: string, key: string, value: unknown): void {
    this.db
      .prepare(
        `INSERT INTO feishu_sessions (kind, key, value_json, updated_at)
          VALUES (?, ?, ?, ?)
          ON CONFLICT(kind, key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`,
      )
      .run(kind, key, JSON.stringify(value), Date.now());
  }

  deleteFeishuState(kind: string, key: string): void {
    this.db.prepare("DELETE FROM feishu_sessions WHERE kind = ? AND key = ?").run(kind, key);
  }

  listFeishuState<T>(
    kind: string,
  ): Array<{ readonly key: string; readonly value: T; readonly updatedAt: number }> {
    const rows = this.db
      .prepare(
        "SELECT key, value_json, updated_at FROM feishu_sessions WHERE kind = ? ORDER BY updated_at DESC",
      )
      .all(kind) as Array<{ key: string; value_json: string; updated_at: number }>;
    const out: Array<{ readonly key: string; readonly value: T; readonly updatedAt: number }> = [];
    for (const row of rows) {
      try {
        out.push({
          key: row.key,
          value: JSON.parse(row.value_json) as T,
          updatedAt: Number(row.updated_at),
        });
      } catch {
        // Ignore corrupted JSON rows.
      }
    }
    return out;
  }

  pruneFeishuSeenMessages(maxAgeMs: number, maxEntries: number): void {
    const cutoff = Date.now() - maxAgeMs;
    this.db
      .prepare("DELETE FROM feishu_sessions WHERE kind = 'seen_message' AND updated_at < ?")
      .run(cutoff);
    const countRow = this.db
      .prepare("SELECT COUNT(*) AS cnt FROM feishu_sessions WHERE kind = 'seen_message'")
      .get() as { cnt?: number } | undefined;
    const count = Number(countRow?.cnt ?? 0);
    if (count > maxEntries) {
      const trimCount = count - Math.floor(maxEntries * 0.75);
      this.db
        .prepare(
          `DELETE FROM feishu_sessions WHERE kind = 'seen_message' AND key IN (
            SELECT key FROM feishu_sessions WHERE kind = 'seen_message' ORDER BY updated_at ASC LIMIT ?
          )`,
        )
        .run(trimCount);
    }
  }
}

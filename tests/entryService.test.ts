import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { EntryService } from "../src/entries/service.ts";
import { ReinsStore } from "../src/store.ts";
import type { StartOrContinueResult, T3Bridge, T3DiscoveryStatus, T3ProjectSummary, T3ProviderSummary } from "../src/types.ts";

function makeMockBridge(): { bridge: T3Bridge; launchedPrompts: string[] } {
  const launchedPrompts: string[] = [];
  const project: T3ProjectSummary = {
    projectId: "proj_1",
    title: "DemoProject",
    workspaceRoot: "/tmp/demo",
  };
  const provider: T3ProviderSummary = {
    instanceId: "codex",
    driver: "codex",
    enabled: true,
    installed: true,
    status: "ready",
    models: [{ slug: "gpt-5", name: "GPT-5", isDefault: true }],
  };
  const bridge: T3Bridge = {
    async getDiscoveryStatus(): Promise<T3DiscoveryStatus> {
      return {
        configuredOrigin: "http://127.0.0.1:3773",
        discoveredOrigin: null,
        effectiveOrigin: "http://127.0.0.1:3773",
        serverVersion: "0.0.1",
        pid: 1234,
        connected: true,
        authenticated: true,
        paired: true,
        authPolicy: "none",
        lastError: null,
        projectCount: 1,
        providerCount: 1,
      };
    },
    async listProjects() {
      return [project];
    },
    async resolveProject() {
      return project;
    },
    async listProviders() {
      return [provider];
    },
    async resolveModelSelection() {
      return { instanceId: "codex", model: "gpt-5" };
    },
    async listThreads() {
      return [];
    },
    async getThreadProjection() {
      throw new Error("not used");
    },
    async startOrContinueThread(input): Promise<StartOrContinueResult> {
      launchedPrompts.push(input.prompt);
      return {
        threadId: "thr_mock_1",
        runId: "run_mock_1",
        projectId: project.projectId,
        workspaceRoot: project.workspaceRoot,
        providerInstanceId: "codex",
        model: "gpt-5",
      };
    },
    async respondToRuntimeRequest() {},
    async dismissUserInput() {},
    async interruptThread() {},
    async forceStopThread() {},
    async watchThread() {},
    onDomainEvent() {
      return () => {};
    },
  };
  return { bridge, launchedPrompts };
}

describe("EntryService & WebhookAdapter", () => {
  const dirs: string[] = [];

  afterEach(() => {
    for (const d of dirs.splice(0)) {
      NodeFS.rmSync(d, { recursive: true, force: true });
    }
  });

  it("masks secrets, preserves masked updates, simulates routing, and enforces webhook dedup & auth", async () => {
    const dir = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-reins-ent-"));
    dirs.push(dir);
    const store = new ReinsStore(NodePath.join(dir, "state.sqlite"), dir);
    const { bridge, launchedPrompts } = makeMockBridge();
    const service = new EntryService(store, bridge);

    try {
      // Feishu secret masking & preservation
      const feishuCreated = service.create({
        kind: "feishu",
        name: "Team Feishu",
        config: { channel_mode: "webhook", app_id: "cli_abc", app_secret: "secret_123" },
      });
      expect(feishuCreated.secret).toBeNull();
      expect(feishuCreated.entry.config.app_secret).toBe("••••••••");

      await service.update({
        id: feishuCreated.entry.id,
        config: { app_id: "cli_xyz", app_secret: "••••••••" },
      });
      expect(store.getConnection(feishuCreated.entry.id)?.config.app_secret).toBe("secret_123");

      const sim = service.simulate(feishuCreated.entry.id, "/reins help");
      expect(sim.plan.action).toBe("help");
      expect(sim.card.schema).toBe("2.0");

      // Webhook CRUD + auth + dedup + external materials
      const created = service.create({
        kind: "webhook",
        name: "CI Alert",
        config: {
          instruction_template: "Diagnose {{event}} in {{source}}",
          runs_per_hour: 2,
        },
      });
      expect(created.secret).toMatch(/^t3_ek_/);
      await service.update({ id: created.entry.id, enabled: true });

      const unauth = await service.handleGenericWebhook(created.entry.id, "{}", undefined);
      expect(unauth.status).toBe(401);

      const authHeader = `Bearer ${created.secret!}`;
      const body1 = JSON.stringify({ id: "evt_1", event: "build_failed", source: "ci" });
      const res1 = await service.handleGenericWebhook(created.entry.id, body1, authHeader);
      expect(res1.status).toBe(202);
      expect(res1.body.thread_id).toBe("thr_mock_1");
      expect(launchedPrompts[0]).toContain("Diagnose build_failed in ci");
      expect(launchedPrompts[0]).toContain("<EXTERNAL_MATERIALS>");

      const dup = await service.handleGenericWebhook(created.entry.id, body1, authHeader);
      expect(dup.status).toBe(200);
      expect(dup.body.deduplicated).toBe(true);

      await service.handleGenericWebhook(
        created.entry.id,
        JSON.stringify({ id: "evt_2", event: "ok" }),
        authHeader,
      );
      const limited = await service.handleGenericWebhook(
        created.entry.id,
        JSON.stringify({ id: "evt_3", event: "overflow" }),
        authHeader,
      );
      expect(limited.status).toBe(429);
    } finally {
      service.stop();
      store.close();
    }
  });
});

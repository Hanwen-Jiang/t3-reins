import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import { DatabaseSync } from "node:sqlite";
import { afterEach, describe, expect, it } from "vitest";
import { migrateAntigravity, parseWorkspaceUris } from "../src/migrate/antigravity.ts";
import type { T3Bridge, T3ProjectSummary } from "../src/types.ts";

function createMockBridge(initialProjects: T3ProjectSummary[]): {
  bridge: T3Bridge;
  created: Array<{ title: string; workspaceRoot: string }>;
} {
  const projects = [...initialProjects];
  const created: Array<{ title: string; workspaceRoot: string }> = [];
  const bridge = {
    listProjects: async () => projects,
    createProject: async (input: { readonly title: string; readonly workspaceRoot: string }) => {
      const proj: T3ProjectSummary = {
        projectId: `prj_mock_${created.length + 1}`,
        title: input.title,
        workspaceRoot: input.workspaceRoot,
      };
      created.push({ title: input.title, workspaceRoot: input.workspaceRoot });
      projects.push(proj);
      return proj;
    },
  } as unknown as T3Bridge;
  return { bridge, created };
}

describe("Antigravity migration & archive exporter", () => {
  const tempDirs: string[] = [];

  afterEach(() => {
    for (const d of tempDirs.splice(0)) {
      NodeFS.rmSync(d, { recursive: true, force: true });
    }
  });

  it("parses file URIs, JSON arrays, and strips duplicates", () => {
    const parsed = parseWorkspaceUris(
      JSON.stringify([
        "file:///tmp/demo%20one/",
        "/tmp/demo one",
        "file:///tmp/two",
      ]),
      false,
    );
    expect(parsed).toEqual([NodePath.resolve("/tmp/demo one"), NodePath.resolve("/tmp/two")]);

    const winParsed = parseWorkspaceUris(
      JSON.stringify(["file:///C:/Users/Alice%20Smith/proj", "file://server/share/repo"]),
      true,
    );
    expect(winParsed).toEqual(["C:\\Users\\Alice Smith\\proj", "\\\\server\\share\\repo"]);
  });

  it("creates missing existing projects via RPC, skips duplicates/missing dirs, and exports clean Markdown", async () => {
    const root = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-reins-ag-"));
    tempDirs.push(root);

    const antigravityDir = NodePath.join(root, "antigravity");
    const outputDir = NodePath.join(root, "archive");
    const wsNew = NodePath.join(root, "workspaces", "alpha");
    const wsExisting = NodePath.join(root, "workspaces", "beta");
    const wsMissing = NodePath.join(root, "workspaces", "does-not-exist");

    NodeFS.mkdirSync(wsNew, { recursive: true });
    NodeFS.mkdirSync(wsExisting, { recursive: true });
    NodeFS.mkdirSync(antigravityDir, { recursive: true });

    const dbPath = NodePath.join(antigravityDir, "conversation_summaries.db");
    const db = new DatabaseSync(dbPath);
    db.exec(`
      CREATE TABLE conversation_summaries (
        conversation_id TEXT PRIMARY KEY,
        title TEXT NOT NULL DEFAULT '',
        preview TEXT NOT NULL DEFAULT '',
        step_count INTEGER NOT NULL DEFAULT 0,
        last_modified_time TEXT NOT NULL DEFAULT '',
        workspace_uris TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT '',
        source TEXT NOT NULL DEFAULT '',
        parent_conversation_id TEXT NOT NULL DEFAULT ''
      );
      CREATE TABLE conversations_fts (
        conversation_id TEXT,
        chunk_index INTEGER,
        user_body TEXT,
        agent_body TEXT
      );
    `);

    const insertSummary = db.prepare(`
      INSERT INTO conversation_summaries (
        conversation_id, title, preview, step_count, last_modified_time,
        workspace_uris, status, source, parent_conversation_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertSummary.run(
      "conv-alpha-1111",
      "Build Feature Alpha",
      "fallback preview",
      5,
      "2026-12-05 10:20:30+00:00",
      JSON.stringify([`file://${encodeURI(wsNew)}`]),
      "IDLE",
      "local",
      "",
    );
    insertSummary.run(
      "conv-beta-2222",
      "Existing Workspace Thread",
      "beta preview",
      2,
      "2026-12-04 08:00:00+00:00",
      JSON.stringify([wsExisting]),
      "IDLE",
      "local",
      "",
    );
    insertSummary.run(
      "conv-missing-3333",
      "Deleted Workspace Thread",
      "preview text for deleted",
      3,
      "2026-12-03 09:15:00+00:00",
      JSON.stringify([wsMissing]),
      "IDLE",
      "local",
      "",
    );
    insertSummary.run(
      "conv-subagent-9999",
      "Subagent Should Ignore",
      "",
      1,
      "2026-12-05 11:00:00+00:00",
      JSON.stringify([wsNew]),
      "IDLE",
      "local",
      "conv-alpha-1111",
    );

    db.prepare(
      "INSERT INTO conversations_fts (conversation_id, chunk_index, user_body, agent_body) VALUES (?, ?, ?, ?)",
    ).run("conv-missing-3333", 0, "User prompt in FTS", "Agent reply in FTS");
    db.close();

    const transcriptDir = NodePath.join(
      antigravityDir,
      "brain",
      "conv-alpha-1111",
      ".system_generated",
      "logs",
    );
    NodeFS.mkdirSync(transcriptDir, { recursive: true });
    NodeFS.writeFileSync(
      NodePath.join(transcriptDir, "transcript.jsonl"),
      [
        JSON.stringify({
          step_index: 0,
          source: "USER_EXPLICIT",
          type: "USER_INPUT",
          created_at: "2026-12-05T10:20:30Z",
          content: "<USER_REQUEST>\nPlease implement alpha\n</USER_REQUEST>",
        }),
        JSON.stringify({
          step_index: 1,
          source: "MODEL",
          type: "PLANNER_RESPONSE",
          created_at: "2026-12-05T10:20:31Z",
          thinking: "internal thoughts only",
          tool_calls: [{ name: "run_command" }],
        }),
        JSON.stringify({
          step_index: 2,
          source: "MODEL",
          type: "GENERIC",
          created_at: "2026-12-05T10:20:32Z",
          content: "RAW_NOISY_TOOL_STDOUT",
        }),
        JSON.stringify({
          step_index: 3,
          source: "MODEL",
          type: "PLANNER_RESPONSE",
          created_at: "2026-12-05T10:20:33Z",
          content: "Alpha has been implemented cleanly.",
        }),
      ].join("\n"),
      "utf8",
    );

    const { bridge, created } = createMockBridge([
      {
        projectId: "prj_existing_beta",
        title: "beta",
        workspaceRoot: wsExisting,
      },
    ]);

    const report = await migrateAntigravity({
      antigravityDir,
      outputDir,
      bridge,
    });

    expect(report.totalConversations).toBe(3);
    expect(created).toEqual([{ title: "alpha", workspaceRoot: wsNew }]);
    expect(report.createdProjects).toHaveLength(1);
    expect(report.skippedExistingProjects).toEqual([wsExisting]);
    expect(report.skippedMissingProjects).toEqual([wsMissing]);
    expect(report.exportedConversations).toBe(3);
    expect(report.transcriptConversations).toBe(1);
    expect(report.fallbackConversations).toBe(2);
    expect(report.errors).toEqual([]);
    expect(report.indexPath).toBe(NodePath.join(outputDir, "INDEX.md"));

    const indexMd = NodeFS.readFileSync(NodePath.join(outputDir, "INDEX.md"), "utf8");
    expect(indexMd).toContain("Top-Level Conversations**: 3");
    expect(indexMd).toContain("alpha");
    expect(indexMd).toContain("does-not-exist");

    const alphaFiles = NodeFS.readdirSync(NodePath.join(outputDir, "alpha"));
    const alphaConvFile = alphaFiles.find((f) => f.includes("conv-alp"));
    expect(alphaConvFile).toBeTruthy();
    const alphaMd = NodeFS.readFileSync(NodePath.join(outputDir, "alpha", alphaConvFile!), "utf8");
    expect(alphaMd).toContain("Please implement alpha");
    expect(alphaMd).toContain("Alpha has been implemented cleanly.");
    expect(alphaMd).not.toContain("<USER_REQUEST>");
    expect(alphaMd).not.toContain("RAW_NOISY_TOOL_STDOUT");
    expect(alphaMd).not.toContain("internal thoughts only");

    const missingFiles = NodeFS.readdirSync(NodePath.join(outputDir, "does-not-exist"));
    const missingConvFile = missingFiles.find((f) => f.includes("conv-mis"));
    expect(missingConvFile).toBeTruthy();
    const missingMd = NodeFS.readFileSync(
      NodePath.join(outputDir, "does-not-exist", missingConvFile!),
      "utf8",
    );
    expect(missingMd).toContain("User prompt in FTS");
    expect(missingMd).toContain("Agent reply in FTS");
  });
});

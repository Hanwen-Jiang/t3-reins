import * as NodeCrypto from "node:crypto";
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import * as NodeURL from "node:url";
import { DatabaseSync } from "node:sqlite";
import type { T3Bridge, T3ProjectSummary } from "../types.ts";

export interface AntigravityConversationRow {
  readonly conversationId: string;
  readonly title: string;
  readonly preview: string;
  readonly stepCount: number;
  readonly lastModifiedTime: string;
  readonly workspaces: ReadonlyArray<string>;
  readonly status: string;
  readonly source: string;
}

export interface AntigravityMigrationOptions {
  readonly antigravityDir?: string;
  readonly outputDir?: string;
  readonly dataDir?: string;
  readonly bridge?: T3Bridge | null;
  readonly projectsOnly?: boolean;
  readonly archiveOnly?: boolean;
  readonly dryRun?: boolean;
}

export interface AntigravityMigrationErrorItem {
  readonly workspaceRoot?: string;
  readonly conversationId?: string;
  readonly message: string;
}

export interface AntigravityMigrationReport {
  readonly antigravityDir: string;
  readonly outputDir: string | null;
  readonly dryRun: boolean;
  readonly projectsOnly: boolean;
  readonly archiveOnly: boolean;
  readonly totalConversations: number;
  readonly distinctWorkspaces: ReadonlyArray<string>;
  readonly createdProjects: ReadonlyArray<T3ProjectSummary>;
  readonly plannedProjects: ReadonlyArray<{ readonly title: string; readonly workspaceRoot: string }>;
  readonly skippedExistingProjects: ReadonlyArray<string>;
  readonly skippedMissingProjects: ReadonlyArray<string>;
  readonly exportedConversations: number;
  readonly transcriptConversations: number;
  readonly fallbackConversations: number;
  readonly indexPath: string | null;
  readonly errors: ReadonlyArray<AntigravityMigrationErrorItem>;
}

interface ParsedTurn {
  readonly role: "User" | "Assistant";
  readonly timestamp: string;
  readonly text: string;
}

interface FtsBodyRow {
  readonly user_body: string | null;
  readonly agent_body: string | null;
}

function defaultAntigravityDir(): string {
  return NodePath.join(NodeOS.homedir(), ".gemini", "antigravity");
}

function defaultOutputDir(dataDir?: string): string {
  const base = dataDir?.trim()
    ? NodePath.resolve(dataDir.trim())
    : process.env.T3_REINS_DATA_DIR?.trim()
      ? NodePath.resolve(process.env.T3_REINS_DATA_DIR.trim())
      : NodePath.join(NodeOS.homedir(), ".t3-reins");
  return NodePath.join(base, "antigravity-archive");
}

function isDirectory(dirPath: string): boolean {
  try {
    return NodeFS.statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}

export function parseWorkspaceUris(
  raw: unknown,
  isWindows = process.platform === "win32",
): string[] {
  if (!raw) return [];
  let items: string[] = [];
  if (Array.isArray(raw)) {
    items = raw.map((x) => String(x));
  } else {
    const str = String(raw).trim();
    if (!str) return [];
    try {
      const parsed = JSON.parse(str) as unknown;
      if (Array.isArray(parsed)) {
        items = parsed.map((x) => String(x));
      } else if (typeof parsed === "string") {
        items = [parsed];
      } else {
        items = str.split(/[,\n]/);
      }
    } catch {
      items = str.split(/[,\n]/);
    }
  }

  const seen = new Set<string>();
  const normalized: string[] = [];
  for (const rawItem of items) {
    let p = rawItem.trim();
    if (!p) continue;
    if (p.startsWith("file://")) {
      try {
        p = NodeURL.fileURLToPath(p, { windows: isWindows });
      } catch {
        continue;
      }
    }
    const resolved = isWindows ? NodePath.win32.normalize(p) : NodePath.resolve(p);
    if (!seen.has(resolved)) {
      seen.add(resolved);
      normalized.push(resolved);
    }
  }
  return normalized;
}

function extractDatePrefix(rawTime: string): string {
  const trimmed = rawTime.trim();
  const isoMatch = /^(\d{4}-\d{2}-\d{2})/.exec(trimmed);
  if (isoMatch) return isoMatch[1]!;
  const num = Number(trimmed);
  if (Number.isFinite(num) && num > 0) {
    const d = new Date(num > 1e12 ? num : num * 1000);
    if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
  }
  return "unknown-date";
}

function sanitizeSegment(raw: string, maxLen = 64): string {
  const cleaned = raw
    .normalize("NFKC")
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[.\-_]+|[.\-_]+$/g, "");
  if (!cleaned) return "untitled";
  return cleaned.slice(0, maxLen).replace(/[.\-_]+$/g, "") || "untitled";
}

function escapeMarkdownCell(text: string): string {
  return text.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}

function stripUserRequestWrapper(content: string): string {
  const match = /<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/i.exec(content);
  const extracted = match ? match[1]! : content;
  return extracted
    .replace(/^\s*<USER_REQUEST>\s*/i, "")
    .replace(/\s*<\/USER_REQUEST>\s*$/i, "")
    .replace(/<ADDITIONAL_METADATA>[\s\S]*?<\/ADDITIONAL_METADATA>/gi, "")
    .replace(/<USER_SETTINGS_CHANGE>[\s\S]*?<\/USER_SETTINGS_CHANGE>/gi, "")
    .trim();
}

function extractTurnsFromTranscript(transcriptPath: string): ParsedTurn[] {
  if (!NodeFS.existsSync(transcriptPath)) return [];
  const raw = NodeFS.readFileSync(transcriptPath, "utf8");
  const turns: ParsedTurn[] = [];
  for (const line of raw.split("\n")) {
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;
    let obj: Record<string, unknown>;
    try {
      obj = JSON.parse(trimmedLine) as Record<string, unknown>;
    } catch {
      continue;
    }
    const source = typeof obj.source === "string" ? obj.source : "";
    const type = typeof obj.type === "string" ? obj.type : "";
    const createdAt = typeof obj.created_at === "string" ? obj.created_at : "";

    if (source === "USER_EXPLICIT" && type === "USER_INPUT") {
      const content = typeof obj.content === "string" ? stripUserRequestWrapper(obj.content) : "";
      if (content) {
        turns.push({ role: "User", timestamp: createdAt, text: content });
      }
      continue;
    }

    if (source === "MODEL" && type === "PLANNER_RESPONSE") {
      const content = typeof obj.content === "string" ? obj.content.trim() : "";
      if (content) {
        turns.push({ role: "Assistant", timestamp: createdAt, text: content });
      }
    }
  }
  return turns;
}

function queryFtsBodies(db: DatabaseSync, conversationId: string): {
  readonly userBody: string;
  readonly agentBody: string;
} {
  try {
    const rows = db
      .prepare(
        "SELECT user_body, agent_body FROM conversations_fts WHERE conversation_id = ? ORDER BY chunk_index ASC",
      )
      .all(conversationId) as unknown as FtsBodyRow[];
    const userParts: string[] = [];
    const agentParts: string[] = [];
    for (const row of rows) {
      if (typeof row.user_body === "string" && row.user_body.trim()) {
        userParts.push(row.user_body.trim());
      }
      if (typeof row.agent_body === "string" && row.agent_body.trim()) {
        agentParts.push(row.agent_body.trim());
      }
    }
    return {
      userBody: userParts.join("\n\n").trim(),
      agentBody: agentParts.join("\n\n").trim(),
    };
  } catch {
    return { userBody: "", agentBody: "" };
  }
}

function assignWorkspaceSlug(
  workspacePath: string | null,
  existsOnDisk: boolean,
  usedSlugs: Set<string>,
): string {
  if (!workspacePath) {
    usedSlugs.add("_unassigned");
    return "_unassigned";
  }
  const base = sanitizeSegment(NodePath.basename(workspacePath) || "root", 48);
  let candidate = base;
  if (usedSlugs.has(candidate)) {
    if (!existsOnDisk && !usedSlugs.has(`${base}-missing`)) {
      candidate = `${base}-missing`;
    } else {
      const shortHash = NodeCrypto.createHash("sha1")
        .update(workspacePath)
        .digest("hex")
        .slice(0, 6);
      candidate = `${base}-${shortHash}`;
    }
  }
  usedSlugs.add(candidate);
  return candidate;
}

function renderConversationMarkdown(input: {
  readonly row: AntigravityConversationRow;
  readonly turns: ReadonlyArray<ParsedTurn>;
  readonly fallbackUserBody: string;
  readonly fallbackAgentBody: string;
  readonly usedTranscript: boolean;
}): string {
  const { row, turns, fallbackUserBody, fallbackAgentBody, usedTranscript } = input;
  const title = row.title || row.conversationId;
  const lines: string[] = [
    `# ${title}`,
    "",
    `- **Conversation ID**: \`${row.conversationId}\``,
    `- **Last Modified**: ${row.lastModifiedTime || "unknown"}`,
    `- **Steps**: ${row.stepCount}`,
    `- **Workspaces**: ${row.workspaces.length > 0 ? row.workspaces.map((w) => `\`${w}\``).join(", ") : "_unassigned_"}`,
    `- **Source**: ${usedTranscript ? "transcript.jsonl" : "conversations_fts / preview fallback"}`,
    "",
    "---",
    "",
  ];

  if (turns.length > 0) {
    for (const turn of turns) {
      const ts = turn.timestamp ? ` (${turn.timestamp})` : "";
      lines.push(`## ${turn.role}${ts}`);
      lines.push("");
      lines.push(turn.text);
      lines.push("");
    }
    return lines.join("\n");
  }

  if (fallbackUserBody || fallbackAgentBody) {
    if (fallbackUserBody) {
      lines.push("## User (FTS Archive)");
      lines.push("");
      lines.push(fallbackUserBody);
      lines.push("");
    }
    if (fallbackAgentBody) {
      lines.push("## Assistant (FTS Archive)");
      lines.push("");
      lines.push(fallbackAgentBody);
      lines.push("");
    }
    return lines.join("\n");
  }

  if (row.preview.trim()) {
    lines.push("## Preview");
    lines.push("");
    lines.push(row.preview.trim());
    lines.push("");
    return lines.join("\n");
  }

  lines.push("_No textual conversation content recorded._");
  lines.push("");
  return lines.join("\n");
}

export async function migrateAntigravity(
  options: AntigravityMigrationOptions = {},
): Promise<AntigravityMigrationReport> {
  const antigravityDir = NodePath.resolve(options.antigravityDir?.trim() || defaultAntigravityDir());
  const projectsOnly = Boolean(options.projectsOnly);
  const archiveOnly = Boolean(options.archiveOnly);
  const dryRun = Boolean(options.dryRun);
  const outputDir = projectsOnly
    ? null
    : NodePath.resolve(options.outputDir?.trim() || defaultOutputDir(options.dataDir));

  const dbPath = NodePath.join(antigravityDir, "conversation_summaries.db");
  if (!NodeFS.existsSync(dbPath)) {
    throw new Error(`未找到 Antigravity 对话索引数据库: ${dbPath}`);
  }

  const db = new DatabaseSync(dbPath, { readOnly: true });
  const errors: AntigravityMigrationErrorItem[] = [];
  const createdProjects: T3ProjectSummary[] = [];
  const plannedProjects: Array<{ title: string; workspaceRoot: string }> = [];
  const skippedExistingProjects: string[] = [];
  const skippedMissingProjects: string[] = [];

  try {
    const rawRows = db
      .prepare(
        `
        SELECT conversation_id, title, preview, step_count, last_modified_time, workspace_uris, status, source
        FROM conversation_summaries
        WHERE COALESCE(parent_conversation_id, '') = ''
        ORDER BY last_modified_time DESC
      `,
      )
      .all() as Array<Record<string, unknown>>;

    const conversations: AntigravityConversationRow[] = rawRows.map((r) => ({
      conversationId: String(r.conversation_id ?? ""),
      title: String(r.title ?? "").trim(),
      preview: String(r.preview ?? "").trim(),
      stepCount: Number(r.step_count ?? 0),
      lastModifiedTime: String(r.last_modified_time ?? ""),
      workspaces: parseWorkspaceUris(r.workspace_uris),
      status: String(r.status ?? ""),
      source: String(r.source ?? ""),
    }));

    const distinctWorkspacesSet = new Set<string>();
    for (const c of conversations) {
      for (const w of c.workspaces) {
        distinctWorkspacesSet.add(w);
      }
    }
    const distinctWorkspaces = Array.from(distinctWorkspacesSet);

    if (!archiveOnly) {
      if (!options.bridge) {
        throw new Error("未提供 T3 Code RPC 连接，无法同步项目（可使用 --archive-only 仅导出历史归档）。");
      }
      if (!options.bridge.createProject) {
        throw new Error("当前 T3Bridge 实现不支持 createProject。");
      }
      const existingProjects = await options.bridge.listProjects();
      const existingRoots = new Set(
        existingProjects
          .map((p) => p.workspaceRoot.trim())
          .filter(Boolean)
          .map((p) => NodePath.resolve(p)),
      );

      for (const wsPath of distinctWorkspaces) {
        if (existingRoots.has(wsPath)) {
          skippedExistingProjects.push(wsPath);
          continue;
        }
        if (!isDirectory(wsPath)) {
          skippedMissingProjects.push(wsPath);
          continue;
        }
        const title = NodePath.basename(wsPath) || wsPath;
        plannedProjects.push({ title, workspaceRoot: wsPath });
        if (dryRun) continue;
        try {
          const created = await options.bridge.createProject({ title, workspaceRoot: wsPath });
          createdProjects.push(created);
          existingRoots.add(NodePath.resolve(created.workspaceRoot || wsPath));
        } catch (err) {
          errors.push({
            workspaceRoot: wsPath,
            message: err instanceof Error ? err.message : String(err),
          });
        }
      }
    }

    let exportedConversations = 0;
    let transcriptConversations = 0;
    let fallbackConversations = 0;
    let indexPath: string | null = null;

    if (!projectsOnly && outputDir) {
      const grouped = new Map<string | null, AntigravityConversationRow[]>();
      for (const conv of conversations) {
        const key = conv.workspaces[0] ?? null;
        const list = grouped.get(key) ?? [];
        list.push(conv);
        grouped.set(key, list);
      }

      const usedSlugs = new Set<string>();
      const groupSummaries: Array<{
        workspacePath: string | null;
        slug: string;
        existsOnDisk: boolean;
        count: number;
      }> = [];

      if (!dryRun) {
        NodeFS.mkdirSync(outputDir, { recursive: true });
      }

      const sortedGroups = Array.from(grouped.entries()).sort((a, b) => b[1].length - a[1].length);
      for (const [workspacePath, groupConvs] of sortedGroups) {
        const existsOnDisk = workspacePath ? isDirectory(workspacePath) : false;
        const slug = assignWorkspaceSlug(workspacePath, existsOnDisk, usedSlugs);
        const groupDir = NodePath.join(outputDir, slug);
        groupSummaries.push({
          workspacePath,
          slug,
          existsOnDisk,
          count: groupConvs.length,
        });

        if (!dryRun) {
          NodeFS.mkdirSync(groupDir, { recursive: true });
        }

        const readmeRows: string[] = [];
        for (const conv of groupConvs) {
          const transcriptPath = NodePath.join(
            antigravityDir,
            "brain",
            conv.conversationId,
            ".system_generated",
            "logs",
            "transcript.jsonl",
          );
          const turns = extractTurnsFromTranscript(transcriptPath);
          const usedTranscript = turns.length > 0;
          if (usedTranscript) {
            transcriptConversations += 1;
          } else {
            fallbackConversations += 1;
          }

          let fallbackUserBody = "";
          let fallbackAgentBody = "";
          if (!usedTranscript) {
            const fts = queryFtsBodies(db, conv.conversationId);
            fallbackUserBody = fts.userBody;
            fallbackAgentBody = fts.agentBody;
          }

          const datePrefix = extractDatePrefix(conv.lastModifiedTime);
          const id8 = conv.conversationId.slice(0, 8) || "unknown";
          const safeTitle = sanitizeSegment(conv.title || conv.preview.slice(0, 48) || "conversation", 56);
          const fileName = `${datePrefix}-${id8}-${safeTitle}.md`;
          const filePath = NodePath.join(groupDir, fileName);

          if (!dryRun) {
            const md = renderConversationMarkdown({
              row: conv,
              turns,
              fallbackUserBody,
              fallbackAgentBody,
              usedTranscript,
            });
            NodeFS.writeFileSync(filePath, md, "utf8");
          }
          exportedConversations += 1;
          const displayTitle = escapeMarkdownCell(conv.title || "(untitled)");
          readmeRows.push(
            `| ${datePrefix} | [${displayTitle}](./${fileName}) | ${conv.stepCount} | \`${conv.conversationId.slice(0, 8)}\` |`,
          );
        }

        if (!dryRun) {
          const readmeContent = [
            `# Antigravity Archive — ${workspacePath ?? "Unassigned"}`,
            "",
            `- **Workspace Path**: ${workspacePath ? `\`${workspacePath}\`` : "_none_"}`,
            `- **Directory Exists On Disk**: ${workspacePath ? (existsOnDisk ? "Yes" : "No (skipped T3 Code project creation)") : "N/A"}`,
            `- **Conversations**: ${groupConvs.length}`,
            "",
            "| Date | Title | Steps | ID |",
            "| --- | --- | ---: | --- |",
            ...readmeRows,
            "",
          ].join("\n");
          NodeFS.writeFileSync(NodePath.join(groupDir, "README.md"), readmeContent, "utf8");
        }
      }

      if (!dryRun) {
        indexPath = NodePath.join(outputDir, "INDEX.md");
        const indexLines = [
          "# Antigravity → T3 Code Archive Index",
          "",
          `- **Exported At**: ${new Date().toISOString()}`,
          `- **Source Database**: \`${dbPath}\` (read-only)`,
          `- **Top-Level Conversations**: ${exportedConversations} (${transcriptConversations} full transcripts, ${fallbackConversations} FTS/preview fallback)`,
          `- **T3 Code Projects Created**: ${createdProjects.length}`,
          `- **Already in T3 Code (Skipped)**: ${skippedExistingProjects.length}`,
          `- **Missing on Disk (Skipped Project Creation)**: ${skippedMissingProjects.length}`,
          "",
          "## How to continue a past Antigravity conversation in T3 Code",
          "",
          "Open any project in T3 Code, start a new thread, and tell the agent:",
          "",
          "```text",
          `请先阅读 ${outputDir}/<project>/<conversation>.md 里的历史对话上下文，然后在此基础上继续完成任务。`,
          "```",
          "",
          "## Workspaces",
          "",
          "| Folder | Workspace Path | Exists | Conversations | Index |",
          "| --- | --- | --- | ---: | --- |",
          ...groupSummaries.map((g) => {
            const ws = g.workspacePath ? `\`${escapeMarkdownCell(g.workspacePath)}\`` : "_unassigned_";
            const existsLabel = g.workspacePath ? (g.existsOnDisk ? "Yes" : "No") : "N/A";
            return `| \`${g.slug}\` | ${ws} | ${existsLabel} | ${g.count} | [README.md](./${g.slug}/README.md) |`;
          }),
          "",
        ];
        NodeFS.writeFileSync(indexPath, indexLines.join("\n"), "utf8");
      }
    }

    return {
      antigravityDir,
      outputDir,
      dryRun,
      projectsOnly,
      archiveOnly,
      totalConversations: conversations.length,
      distinctWorkspaces,
      createdProjects,
      plannedProjects,
      skippedExistingProjects,
      skippedMissingProjects,
      exportedConversations,
      transcriptConversations,
      fallbackConversations,
      indexPath,
      errors,
    };
  } finally {
    db.close();
  }
}

// @effect-diagnostics nodeBuiltinImport:off -- workspace artifact discovery for Feishu delivery
import * as NodeFS from "node:fs";
import * as NodePath from "node:path";

import type { FeishuApiClient } from "./api.ts";
import {
  createCloudDoc,
  createCloudSheet,
  isScopeError,
  parseSheetBody,
  serializeCsvWithBom,
  type FeishuSheetInput,
} from "./docs.ts";

export interface DeliveredArtifact {
  readonly kind: "doc" | "sheet" | "file";
  readonly title: string;
  readonly url?: string;
  readonly fallbackNotice?: string;
}

const MAX_ARTIFACT_FILE_BYTES = 12 * 1024 * 1024;
const DOC_TABLE_PROMPT_RE =
  /(飞书文档|云文档|飞书表格|多维表|导出.{0,8}(?:文档|表格|csv|excel|xlsx|markdown)|生成.{0,8}(?:文档|表格|报告)|feishu\s*(?:doc|sheet)|lark\s*(?:doc|sheet))/i;

function isDocOrTablePrompt(prompt: string): boolean {
  return DOC_TABLE_PROMPT_RE.test(prompt);
}

export function injectFeishuDeliveryPrompt(prompt: string): string {
  if (!isDocOrTablePrompt(prompt)) return prompt;
  return `${prompt}\n\n<OPENREINS_FEISHU_DELIVERY>\nIf you want the system to automatically publish a native Feishu Cloud Doc or Spreadsheet, wrap the content in:\n<OPENREINS_FEISHU_DOC title="Document Title">Markdown content</OPENREINS_FEISHU_DOC>\nand/or\n<OPENREINS_FEISHU_SHEET title="Sheet Title">Markdown table, CSV, or JSON rows</OPENREINS_FEISHU_SHEET>\n</OPENREINS_FEISHU_DELIVERY>`;
}

function extractTaggedArtifacts(output: string): {
  readonly docs: Array<{ readonly title: string; readonly markdown: string }>;
  readonly sheets: Array<FeishuSheetInput>;
} {
  const docs: Array<{ readonly title: string; readonly markdown: string }> = [];
  const sheets: Array<FeishuSheetInput> = [];

  const docRe = /<OPENREINS_FEISHU_DOC\s+title="([^"]*)">([\s\S]*?)<\/OPENREINS_FEISHU_DOC>/gi;
  let m: RegExpExecArray | null;
  while ((m = docRe.exec(output)) !== null && docs.length < 3) {
    const markdown = (m[2] ?? "").trim();
    if (markdown) {
      docs.push({ title: (m[1] ?? "T3 Code Report").trim() || "T3 Code Report", markdown });
    }
  }

  const sheetRe =
    /<OPENREINS_FEISHU_SHEET\s+title="([^"]*)">([\s\S]*?)<\/OPENREINS_FEISHU_SHEET>/gi;
  while ((m = sheetRe.exec(output)) !== null && sheets.length < 3) {
    const raw = (m[2] ?? "").trim();
    if (raw) {
      const title = (m[1] ?? "T3 Code Sheet").trim() || "T3 Code Sheet";
      sheets.push(parseSheetBody(raw, title));
    }
  }

  return { docs, sheets };
}

function isWithinAllowedRoot(filePath: string, rootPath: string | null): boolean {
  if (!rootPath) return false;
  const resolvedRoot = NodePath.resolve(rootPath);
  const resolvedFile = NodePath.resolve(filePath);
  return resolvedFile === resolvedRoot || resolvedFile.startsWith(`${resolvedRoot}${NodePath.sep}`);
}

function extractWorkspaceFilePaths(text: string, workspaceRoot: string | null): string[] {
  if (!workspaceRoot) return [];
  const candidates = new Set<string>();
  const pathRe =
    /(?:`([^`]+\.(?:md|csv|tsv|xlsx|docx|pdf))`|((?:\/|\.\.?\/)[^\s"'`<>]+\.(?:md|csv|tsv|xlsx|docx|pdf)))/gi;
  let match: RegExpExecArray | null;
  while ((match = pathRe.exec(text)) !== null) {
    const raw = (match[1] ?? match[2] ?? "").trim();
    if (!raw) continue;
    const resolved = NodePath.isAbsolute(raw)
      ? NodePath.resolve(raw)
      : NodePath.resolve(workspaceRoot, raw);
    if (!isWithinAllowedRoot(resolved, workspaceRoot)) continue;
    try {
      const stat = NodeFS.statSync(resolved);
      if (stat.isFile() && stat.size > 0 && stat.size <= MAX_ARTIFACT_FILE_BYTES) {
        candidates.add(resolved);
      }
    } catch {
      // Ignore missing or unreadable paths.
    }
  }
  return [...candidates].slice(0, 6);
}

export async function publishArtifactsToFeishu(opts: {
  readonly api: FeishuApiClient;
  readonly chatIds: ReadonlyArray<string>;
  readonly userOpenId?: string | undefined;
  readonly prompt: string;
  readonly outputText: string;
  readonly workspaceRoot: string | null;
  readonly explicitTitle?: string | undefined;
  readonly forcePublish?: boolean | undefined;
}): Promise<DeliveredArtifact[]> {
  const targets = opts.chatIds.filter((id) => id.trim().length > 0);
  if (targets.length === 0) return [];
  const primaryChatId = targets[0]!;

  const tagged = extractTaggedArtifacts(opts.outputText);
  const docsToPublish = [...tagged.docs];
  const sheetsToPublish = [...tagged.sheets];

  const filePaths = extractWorkspaceFilePaths(opts.outputText, opts.workspaceRoot);
  const binaryFilesToUpload: string[] = [];

  for (const fp of filePaths) {
    const ext = NodePath.extname(fp).toLowerCase();
    const base = NodePath.basename(fp, ext);
    if (ext === ".md" && docsToPublish.length < 3) {
      const content = NodeFS.readFileSync(fp, "utf8").trim();
      if (content) docsToPublish.push({ title: base, markdown: content });
    } else if ((ext === ".csv" || ext === ".tsv") && sheetsToPublish.length < 3) {
      const content = NodeFS.readFileSync(fp, "utf8").trim();
      if (content) {
        const normalized = ext === ".tsv" ? content.replace(/\t/g, ",") : content;
        sheetsToPublish.push(parseSheetBody(normalized, base));
      }
    } else if (ext === ".xlsx" || ext === ".docx" || ext === ".pdf") {
      binaryFilesToUpload.push(fp);
    }
  }

  if (
    docsToPublish.length === 0 &&
    sheetsToPublish.length === 0 &&
    binaryFilesToUpload.length === 0 &&
    (opts.forcePublish || isDocOrTablePrompt(opts.prompt))
  ) {
    const cleanOutput = opts.outputText.trim();
    const hasMarkdownTable = /\|[^\n]+\|\n\|[\s:-]+(?:\|[\s:-]+)+\|/m.test(cleanOutput);
    if (hasMarkdownTable) {
      sheetsToPublish.push(parseSheetBody(cleanOutput, opts.explicitTitle || "T3 Code Table"));
    }
    if (cleanOutput.length >= 120 || opts.forcePublish) {
      docsToPublish.push({
        title: opts.explicitTitle || "T3 Code Output",
        markdown: cleanOutput || "(empty)",
      });
    }
  }

  const delivered: DeliveredArtifact[] = [];

  for (const doc of docsToPublish.slice(0, 3)) {
    try {
      const res = await createCloudDoc(opts.api, doc.title, doc.markdown, {
        userOpenId: opts.userOpenId,
        chatId: primaryChatId,
      });
      delivered.push({ kind: "doc", title: doc.title, url: res.url });
    } catch (error) {
      const fileName = `${doc.title.replace(/[\\/:*?"<>|]/g, "_") || "export"}.md`;
      await opts.api
        .uploadAndSendFile(primaryChatId, fileName, new TextEncoder().encode(doc.markdown))
        .catch(() => undefined);
      delivered.push({
        kind: "file",
        title: fileName,
        fallbackNotice: isScopeError(error)
          ? "缺少飞书云文档权限（请开通 `docx:document` 与 `drive:drive`），已自动降级为 Markdown 文件附件发送。"
          : `创建云文档失败，已降级为文件附件发送：${error instanceof Error ? error.message : String(error)}`,
      });
    }
  }

  for (const sheet of sheetsToPublish.slice(0, 3)) {
    try {
      const res = await createCloudSheet(opts.api, sheet, {
        userOpenId: opts.userOpenId,
        chatId: primaryChatId,
      });
      delivered.push({ kind: "sheet", title: sheet.title, url: res.url });
    } catch (error) {
      const fileName = `${sheet.title.replace(/[\\/:*?"<>|]/g, "_") || "sheet"}.csv`;
      const firstRows = sheet.sheets[0]?.rows ?? [];
      await opts.api
        .uploadAndSendFile(primaryChatId, fileName, serializeCsvWithBom(firstRows))
        .catch(() => undefined);
      delivered.push({
        kind: "file",
        title: fileName,
        fallbackNotice: isScopeError(error)
          ? "缺少飞书表格权限（请开通 `sheets:spreadsheet` 与 `drive:drive`），已自动降级为 UTF-8 CSV 附件发送。"
          : `创建飞书表格失败，已降级为 CSV 附件发送：${error instanceof Error ? error.message : String(error)}`,
      });
    }
  }

  for (const fp of binaryFilesToUpload) {
    const fileName = NodePath.basename(fp);
    const bytes = NodeFS.readFileSync(fp);
    await opts.api.uploadAndSendFile(primaryChatId, fileName, bytes).catch(() => undefined);
    delivered.push({ kind: "file", title: fileName });
  }

  return delivered;
}

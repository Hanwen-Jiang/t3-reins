// @effect-diagnostics globalDate:off -- Feishu Cloud Docs client
import type { FeishuApiClient } from "./api.ts";

export interface FeishuDocResult {
  readonly token: string;
  readonly url: string;
}

export interface FeishuSheetInput {
  readonly title: string;
  readonly sheets: ReadonlyArray<{
    readonly name: string;
    readonly rows: ReadonlyArray<ReadonlyArray<string>>;
  }>;
}

const SCOPE_ERROR_CODES = ["99991672", "99991668", "99991669", "99991401", "1061004", "1770032"];

export function isScopeError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error ?? "");
  const lower = msg.toLowerCase();
  if (lower.includes("permission") || lower.includes("scope") || lower.includes("forbidden")) {
    return true;
  }
  return SCOPE_ERROR_CODES.some((code) => msg.includes(code));
}

function truncateRunes(input: string, maxRunes: number): string {
  const arr = Array.from(input);
  return arr.length <= maxRunes ? input : arr.slice(0, maxRunes).join("");
}

function chunkRunes(input: string, maxRunes: number): string[] {
  const arr = Array.from(input);
  if (arr.length <= maxRunes) return [input];
  const out: string[] = [];
  for (let i = 0; i < arr.length; i += maxRunes) {
    out.push(arr.slice(i, i + maxRunes).join(""));
  }
  return out;
}

function parseInlineDocxElements(line: string): Record<string, unknown>[] {
  const elements: Record<string, unknown>[] = [];
  const tokenRe = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\))/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  const pushText = (content: string, style?: Record<string, unknown>) => {
    if (!content) return;
    for (const part of chunkRunes(content, 1800)) {
      elements.push({
        text_run: {
          content: part,
          ...(style ? { text_element_style: style } : {}),
        },
      });
    }
  };

  while ((match = tokenRe.exec(line)) !== null) {
    if (match.index > lastIdx) {
      pushText(line.slice(lastIdx, match.index));
    }
    const tok = match[0]!;
    if (tok.startsWith("**") && tok.endsWith("**")) {
      pushText(tok.slice(2, -2), { bold: true });
    } else if (tok.startsWith("`") && tok.endsWith("`")) {
      pushText(tok.slice(1, -1), { inline_code: true });
    } else {
      const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(tok);
      if (linkMatch) {
        pushText(linkMatch[1]!, { link: { url: encodeURIComponent(linkMatch[2]!) } });
      } else {
        pushText(tok);
      }
    }
    lastIdx = match.index + tok.length;
  }

  if (lastIdx < line.length) {
    pushText(line.slice(lastIdx));
  }
  if (elements.length === 0) {
    elements.push({ text_run: { content: " " } });
  }
  return elements;
}

function splitPipeRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  return /^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(trimmed);
}

export function markdownToDocxBlocks(markdown: string): Record<string, unknown>[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: Record<string, unknown>[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i]!;
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i]!.trim().startsWith("```")) {
        codeLines.push(lines[i]!);
        i += 1;
      }
      i += 1;
      const codeContent = codeLines.join("\n") || " ";
      for (const chunk of chunkRunes(codeContent, 1800)) {
        blocks.push({
          block_type: 14,
          code: {
            style: { language: 1, wrap: true },
            elements: [{ text_run: { content: chunk } }],
          },
        });
      }
      continue;
    }

    if (/^(?:---|\*\*\*|___)$/.test(trimmed)) {
      blocks.push({ block_type: 22, divider: {} });
      i += 1;
      continue;
    }

    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1]!.length;
      const blockType = level + 2; // 3..6
      const key = `heading${level}`;
      blocks.push({
        block_type: blockType,
        [key]: { elements: parseInlineDocxElements(headingMatch[2]!) },
      });
      i += 1;
      continue;
    }

    if (trimmed.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]!)) {
      const headers = splitPipeRow(trimmed);
      blocks.push({
        block_type: 2,
        text: {
          elements: [
            { text_run: { content: headers.join(" | "), text_element_style: { bold: true } } },
          ],
        },
      });
      i += 2;
      while (i < lines.length && lines[i]!.trim().includes("|")) {
        const vals = splitPipeRow(lines[i]!);
        const summary = headers
          .map((h, idx) => `**${h || `Col ${idx + 1}`}**: ${vals[idx] ?? ""}`)
          .join(" · ");
        blocks.push({
          block_type: 12,
          bullet: { elements: parseInlineDocxElements(summary) },
        });
        i += 1;
      }
      continue;
    }

    const bulletMatch = /^(?:[-*•])\s+(.+)$/.exec(trimmed);
    if (bulletMatch) {
      blocks.push({
        block_type: 12,
        bullet: { elements: parseInlineDocxElements(bulletMatch[1]!) },
      });
      i += 1;
      continue;
    }

    const orderedMatch = /^\d+[.)]\s+(.+)$/.exec(trimmed);
    if (orderedMatch) {
      blocks.push({
        block_type: 13,
        ordered: { elements: parseInlineDocxElements(orderedMatch[1]!) },
      });
      i += 1;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const quoteText = trimmed.replace(/^>\s?/, "");
      blocks.push({
        block_type: 2,
        text: {
          elements: [
            { text_run: { content: "▍ ", text_element_style: { bold: true } } },
            ...parseInlineDocxElements(quoteText),
          ],
        },
      });
      i += 1;
      continue;
    }

    blocks.push({
      block_type: 2,
      text: { elements: parseInlineDocxElements(trimmed) },
    });
    i += 1;
  }

  return blocks;
}

function sheetColName(zeroBasedIndex: number): string {
  let n = zeroBasedIndex + 1;
  let name = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    name = String.fromCharCode(65 + rem) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name || "A";
}

async function grantDrivePermissions(
  api: FeishuApiClient,
  token: string,
  docType: "docx" | "sheet",
  userOpenId?: string,
  chatId?: string,
): Promise<void> {
  if (userOpenId) {
    await api
      .apiJson(
        "POST",
        `/drive/v1/permissions/${encodeURIComponent(token)}/members?type=${docType}&need_notification=false`,
        { member_type: "openid", member_id: userOpenId, perm: "full_access" },
      )
      .catch(() =>
        api
          .apiJson(
            "POST",
            `/drive/v1/permissions/${encodeURIComponent(token)}/members?type=${docType}&need_notification=false`,
            { member_type: "openid", member_id: userOpenId, perm: "edit" },
          )
          .catch(() => undefined),
      );
  }
  if (chatId && chatId.startsWith("oc_")) {
    await api
      .apiJson(
        "POST",
        `/drive/v1/permissions/${encodeURIComponent(token)}/members?type=${docType}&need_notification=false`,
        { member_type: "openchat", member_id: chatId, perm: "edit" },
      )
      .catch(() => undefined);
  }
  await api
    .apiJson("PATCH", `/drive/v1/permissions/${encodeURIComponent(token)}/public?type=${docType}`, {
      external_access_entity: "open",
      security_entity: "anyone_can_view",
      link_share_entity: "tenant_editable",
    })
    .catch(() =>
      api
        .apiJson(
          "PATCH",
          `/drive/v1/permissions/${encodeURIComponent(token)}/public?type=${docType}`,
          { link_share_entity: "tenant_readable" },
        )
        .catch(() => undefined),
    );
}

async function resolveDriveUrl(
  api: FeishuApiClient,
  token: string,
  docType: "docx" | "sheet",
  fallbackUrl: string,
): Promise<string> {
  try {
    const res = await api.apiJson<{ data?: { metas?: Array<{ url?: string }> } }>(
      "POST",
      "/drive/v1/metas/batch_query",
      {
        request_docs: [{ doc_token: token, doc_type: docType }],
        with_url: true,
      },
    );
    const resolved = res.data?.metas?.[0]?.url;
    return resolved && resolved.startsWith("http") ? resolved : fallbackUrl;
  } catch {
    return fallbackUrl;
  }
}

export async function createCloudDoc(
  api: FeishuApiClient,
  title: string,
  markdown: string,
  opts?: { readonly userOpenId?: string | undefined; readonly chatId?: string | undefined },
): Promise<FeishuDocResult> {
  const safeTitle = truncateRunes(title.trim() || "T3 Code Export", 100);
  const created = await api.apiJson<{ data?: { document?: { document_id?: string } } }>(
    "POST",
    "/docx/v1/documents",
    { title: safeTitle },
  );
  const docId = created.data?.document?.document_id;
  if (!docId) {
    throw new Error("Feishu docx create returned empty document_id");
  }

  const blocks = markdownToDocxBlocks(markdown);
  for (let i = 0; i < blocks.length; i += 40) {
    const batch = blocks.slice(i, i + 40);
    try {
      await api.apiJson(
        "POST",
        `/docx/v1/documents/${encodeURIComponent(docId)}/blocks/${encodeURIComponent(docId)}/children?document_revision_id=-1`,
        { index: -1, children: batch },
      );
    } catch (error) {
      if (isScopeError(error)) throw error;
    }
  }

  await grantDrivePermissions(api, docId, "docx", opts?.userOpenId, opts?.chatId);
  const url = await resolveDriveUrl(api, docId, "docx", `https://feishu.cn/docx/${docId}`);
  return { token: docId, url };
}

export async function appendLivingDoc(
  api: FeishuApiClient,
  docToken: string,
  title: string,
  summary: string,
): Promise<void> {
  const cleanToken = docToken.trim();
  if (!cleanToken) return;
  const now = new Date();
  const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const bodyText = truncateRunes(
    `[${stamp}] ${title}\n${truncateRunes(summary.trim(), 800)}`,
    1800,
  );
  await api.apiJson(
    "POST",
    `/docx/v1/documents/${encodeURIComponent(cleanToken)}/blocks/${encodeURIComponent(cleanToken)}/children?document_revision_id=-1`,
    {
      index: -1,
      children: [
        {
          block_type: 2,
          text: { elements: [{ text_run: { content: bodyText } }] },
        },
      ],
    },
  );
}

export async function createCloudSheet(
  api: FeishuApiClient,
  input: FeishuSheetInput,
  opts?: { readonly userOpenId?: string | undefined; readonly chatId?: string | undefined },
): Promise<FeishuDocResult> {
  const safeTitle = truncateRunes(input.title.trim() || "T3 Code Sheet", 100);
  const created = await api.apiJson<{
    data?: { spreadsheet?: { spreadsheet_token?: string; url?: string } };
  }>("POST", "/sheets/v3/spreadsheets", { title: safeTitle });
  const token = created.data?.spreadsheet?.spreadsheet_token;
  if (!token) {
    throw new Error("Feishu sheets create returned empty spreadsheet_token");
  }

  const queried = await api.apiJson<{ data?: { sheets?: Array<{ sheet_id?: string }> } }>(
    "GET",
    `/sheets/v3/spreadsheets/${encodeURIComponent(token)}/sheets/query`,
  );
  const sheetIds: string[] = (queried.data?.sheets ?? [])
    .map((s) => s.sheet_id ?? "")
    .filter(Boolean);

  const tabs = input.sheets.length > 0 ? input.sheets : [{ name: "Sheet1", rows: [] }];
  if (sheetIds.length > 0) {
    const requests: Record<string, unknown>[] = [
      {
        updateSheet: {
          properties: {
            sheetId: sheetIds[0],
            title: truncateRunes(tabs[0]!.name || "Sheet1", 40),
          },
        },
      },
      ...tabs.slice(1).map((tab, idx) => ({
        addSheet: {
          properties: {
            title: truncateRunes(tab.name || `Sheet${idx + 2}`, 40),
            index: idx + 1,
          },
        },
      })),
    ];
    const batchRes = await api.apiJson<{
      data?: { replies?: Array<{ addSheet?: { properties?: { sheetId?: string } } }> };
    }>("POST", `/sheets/v2/spreadsheets/${encodeURIComponent(token)}/sheets_batch_update`, {
      requests,
    });
    for (const reply of batchRes.data?.replies ?? []) {
      const addedId = reply.addSheet?.properties?.sheetId;
      if (addedId) sheetIds.push(addedId);
    }
  }

  for (let t = 0; t < tabs.length && t < sheetIds.length; t += 1) {
    const sid = sheetIds[t]!;
    const rows = tabs[t]!.rows;
    if (rows.length === 0) continue;
    const maxCols = Math.max(1, ...rows.map((r) => r.length));

    if (rows.length > 180) {
      await api
        .apiJson("POST", `/sheets/v2/spreadsheets/${encodeURIComponent(token)}/dimension_range`, {
          dimension: {
            sheetId: sid,
            majorDimension: "ROWS",
            length: rows.length - 180 + 20,
          },
        })
        .catch(() => undefined);
    }
    if (maxCols > 18) {
      await api
        .apiJson("POST", `/sheets/v2/spreadsheets/${encodeURIComponent(token)}/dimension_range`, {
          dimension: {
            sheetId: sid,
            majorDimension: "COLUMNS",
            length: maxCols - 18 + 4,
          },
        })
        .catch(() => undefined);
    }

    const endCol = sheetColName(maxCols - 1);
    for (let start = 0; start < rows.length; start += 350) {
      const end = Math.min(rows.length, start + 350);
      const slice = rows.slice(start, end);
      await api.apiJson("PUT", `/sheets/v2/spreadsheets/${encodeURIComponent(token)}/values`, {
        valueRange: {
          range: `${sid}!A${start + 1}:${endCol}${end}`,
          values: slice,
        },
      });
    }
  }

  await grantDrivePermissions(api, token, "sheet", opts?.userOpenId, opts?.chatId);
  const url = await resolveDriveUrl(
    api,
    token,
    "sheet",
    created.data?.spreadsheet?.url || `https://feishu.cn/sheets/${token}`,
  );
  return { token, url };
}

export function parseSheetBody(rawBody: string, defaultTitle: string): FeishuSheetInput {
  const trimmed = rawBody.trim();
  const tryJson = (): FeishuSheetInput | null => {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        if (parsed.length > 0 && Array.isArray(parsed[0])) {
          return {
            title: defaultTitle,
            sheets: [
              {
                name: "Sheet1",
                rows: (parsed as unknown[][]).map((r) => r.map((c) => String(c ?? ""))),
              },
            ],
          };
        }
        return {
          title: defaultTitle,
          sheets: (parsed as Array<{ name?: string; sheet?: string; rows?: unknown[][] }>).map(
            (item, idx) => ({
              name: item.name || item.sheet || `Sheet${idx + 1}`,
              rows: (item.rows ?? []).map((r) => r.map((c) => String(c ?? ""))),
            }),
          ),
        };
      }
      if (parsed && typeof parsed === "object") {
        const obj = parsed as {
          sheets?: Array<{ name?: string; sheet?: string; rows?: unknown[][] }>;
          rows?: unknown[][];
        };
        if (Array.isArray(obj.sheets)) {
          return {
            title: defaultTitle,
            sheets: obj.sheets.map((item, idx) => ({
              name: item.name || item.sheet || `Sheet${idx + 1}`,
              rows: (item.rows ?? []).map((r) => r.map((c) => String(c ?? ""))),
            })),
          };
        }
        if (Array.isArray(obj.rows)) {
          return {
            title: defaultTitle,
            sheets: [
              {
                name: "Sheet1",
                rows: obj.rows.map((r) => r.map((c) => String(c ?? ""))),
              },
            ],
          };
        }
      }
    } catch {
      return null;
    }
    return null;
  };

  const jsonParsed = tryJson();
  if (jsonParsed) return jsonParsed;

  const lines = trimmed
    .replace(/\r\n/g, "\n")
    .split("\n")
    .filter((l) => l.trim().length > 0);
  if (lines.some((l) => l.includes("|"))) {
    const rows = lines
      .filter((l) => l.includes("|") && !isTableSeparator(l))
      .map((l) => splitPipeRow(l));
    if (rows.length > 0) {
      return { title: defaultTitle, sheets: [{ name: "Sheet1", rows }] };
    }
  }

  const csvRows = lines.map((line) => parseCsvLine(line));
  return {
    title: defaultTitle,
    sheets: [{ name: "Sheet1", rows: csvRows }],
  };
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i]!;
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      cells.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

export function serializeCsvWithBom(rows: ReadonlyArray<ReadonlyArray<string>>): Uint8Array {
  const csv = rows
    .map((r) =>
      r
        .map((cell) => {
          const needsQuote = /[",\n\r]/.test(cell);
          const escaped = cell.replace(/"/g, '""');
          return needsQuote ? `"${escaped}"` : escaped;
        })
        .join(","),
    )
    .join("\n");
  return new TextEncoder().encode(`\ufeff${csv}`);
}

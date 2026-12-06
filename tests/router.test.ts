import { describe, expect, it } from "vitest";
import { chunkMarkdownSafe } from "../src/entries/feishu/cardV2.ts";
import {
  extractIncomingContent,
  extractWorkspaceMentions,
  normalizeHarnessAlias,
  parseFreeTextQuestionAnswer,
  parseMessage,
} from "../src/entries/feishu/router.ts";

describe("feishu router & markdown chunking", () => {
  it("parses console commands and harness aliases", () => {
    expect(normalizeHarnessAlias("cc")).toBe("claudeAgent");
    expect(normalizeHarnessAlias("cx")).toBe("codex");
    expect(normalizeHarnessAlias("ag")).toBe("antigravity");

    expect(parseMessage("/reins help", null, "codex", true).action).toBe("help");
    expect(parseMessage("/reins projects", null, "codex", true).action).toBe("projects");
    expect(parseMessage("/reins sessions", null, "codex", true).action).toBe("sessions");
    expect(parseMessage("/reins models", null, "codex", true)).toMatchObject({
      action: "models",
      harness: "codex",
    });
    expect(parseMessage("/reins mode plan", null, "codex", true)).toMatchObject({
      action: "mode",
      arg: "plan",
    });
    expect(parseMessage("/reins review claude", null, "codex", true)).toMatchObject({
      action: "review_last",
      targetHarness: "claudeAgent",
    });
    expect(parseMessage("/reins doc Release Summary", null, "codex", true)).toMatchObject({
      action: "export_doc",
      arg: "Release Summary",
    });
    expect(parseMessage("/reins status", null, "codex", true).action).toBe("hosts");
    expect(parseMessage("/reins use claude", null, "codex", true)).toMatchObject({
      action: "use",
      harness: "claudeAgent",
    });
    expect(parseMessage("clear", null, "codex", true).action).toBe("clear");
  });

  it("handles all 5 session continuation modes cleanly", () => {
    const quoted = { threadId: "thr_q_1", providerInstanceId: "codex" };

    expect(parseMessage("new fix the bug", quoted, "codex", true)).toMatchObject({
      action: "run",
      mode: "new",
      explicitNew: true,
      prompt: "fix the bug",
    });

    expect(parseMessage("explain line 10", quoted, "codex", true)).toMatchObject({
      action: "run",
      mode: "continue_quoted",
      sessionId: "thr_q_1",
      prompt: "explain line 10",
    });

    expect(parseMessage("#2 check logs", null, "codex", true)).toMatchObject({
      action: "run",
      mode: "continue_index",
      sessionIndex: 2,
      prompt: "check logs",
    });

    expect(parseMessage("#thr_abcdef12 keep going", null, "codex", true)).toMatchObject({
      action: "run",
      mode: "continue_id",
      sessionId: "thr_abcdef12",
      prompt: "keep going",
    });

    expect(parseMessage("c add tests", null, "codex", true)).toMatchObject({
      action: "run",
      mode: "continue_last",
      prompt: "add tests",
    });
  });

  it("extracts @file mentions, incoming message content, and numbered question replies", () => {
    expect(extractWorkspaceMentions("Inspect @src/server.ts and @README.md please.")).toEqual([
      "src/server.ts",
      "README.md",
    ]);

    const postContent = JSON.stringify({
      zh_cn: {
        title: "Bug Report",
        content: [
          [
            { tag: "at", user_id: "ou_123", user_name: "cc" },
            { tag: "text", text: "Check " },
            { tag: "a", text: "issue", href: "https://example.com" },
          ],
          [{ tag: "img", image_key: "img_v2_abc" }],
        ],
      },
    });
    const parsed = extractIncomingContent("post", postContent);
    expect(parsed.mentioned).toBe(true);
    expect(parsed.text).toContain("Bug Report");
    expect(parsed.text).toContain("@cc");
    expect(parsed.resources).toEqual([
      { key: "img_v2_abc", type: "image", name: "feishu-image.png" },
    ]);

    expect(
      parseFreeTextQuestionAnswer(
        {
          id: "q1",
          header: "Mode",
          question: "Pick one",
          multiSelect: false,
          options: [
            { label: "Fast", description: "Quick pass" },
            { label: "Deep", description: "Thorough pass" },
          ],
        },
        "2",
      ),
    ).toBe("Deep");

    expect(
      parseFreeTextQuestionAnswer(
        {
          id: "q2",
          header: "Checks",
          question: "Select multiple",
          multiSelect: true,
          options: [
            { label: "Lint", description: "Oxlint" },
            { label: "Typecheck", description: "tsgo" },
          ],
        },
        "1,2",
      ),
    ).toEqual(["Lint", "Typecheck"]);
  });

  it("balances fenced code blocks across chunks in chunkMarkdownSafe", () => {
    const md = [
      "```ts",
      "const a = 1;",
      "const b = 2;",
      "const c = 3;",
      "const d = 4;",
      "```",
    ].join("\n");
    const chunks = chunkMarkdownSafe(md, 25);
    expect(chunks.length).toBeGreaterThan(1);
    for (const chunk of chunks) {
      const fenceCount = (chunk.match(/```/g) ?? []).length;
      expect(fenceCount % 2).toBe(0);
    }
  });
});

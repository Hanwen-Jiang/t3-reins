import * as NodeChildProcess from "node:child_process";
import type { T3ProviderSummary, T3ThreadProjection } from "../../types.ts";

export interface ReviewRecord {
  readonly reviewRunId: string;
  readonly chatId: string;
  readonly writerProvider: string;
  readonly writerThreadId: string;
  readonly reviewerProvider: string;
  readonly reviewThreadId: string;
  readonly projectId: string;
  readonly reviewOutput: string;
  readonly createdAt: number;
  readonly dismissed?: boolean;
}

export function defaultReviewerFor(
  writerProvider: string,
  availableProviders?: ReadonlyArray<T3ProviderSummary>,
): string {
  const lower = writerProvider.toLowerCase();
  const preferred = lower.includes("codex") ? "claudeAgent" : "codex";
  if (!availableProviders || availableProviders.length === 0) {
    return preferred;
  }
  const enabled = availableProviders.filter((p) => p.enabled && p.installed);
  const foundPreferred = enabled.find(
    (p) =>
      p.instanceId.toLowerCase() === preferred.toLowerCase() ||
      p.driver.toLowerCase() === preferred.toLowerCase(),
  );
  if (foundPreferred) return foundPreferred.instanceId;
  const alternative = enabled.find(
    (p) => p.instanceId.toLowerCase() !== lower && p.driver.toLowerCase() !== lower,
  );
  return alternative?.instanceId ?? enabled[0]?.instanceId ?? preferred;
}

function captureGitHandoffSummary(workspaceRoot: string): string {
  try {
    const branch = NodeChildProcess.execFileSync("git", ["rev-parse", "--abbrev-ref", "HEAD"], {
      cwd: workspaceRoot,
      encoding: "utf8",
      timeout: 4_000,
    }).trim();
    const status = NodeChildProcess.execFileSync("git", ["status", "--short"], {
      cwd: workspaceRoot,
      encoding: "utf8",
      timeout: 4_000,
    }).trim();
    const diff = NodeChildProcess.execFileSync("git", ["diff", "HEAD"], {
      cwd: workspaceRoot,
      encoding: "utf8",
      timeout: 5_000,
      maxBuffer: 256 * 1024,
    }).slice(0, 12_000);
    return [
      `Branch: ${branch || "unknown"}`,
      status ? `Status:\n${status}` : "Status: clean",
      diff ? `Diff (up to 12 KiB):\n\`\`\`diff\n${diff}\n\`\`\`` : "Diff: (none)",
    ].join("\n\n");
  } catch {
    return "(git diff unavailable)";
  }
}

export function buildReviewHandoffPrompt(opts: {
  readonly projection: T3ThreadProjection;
  readonly workspaceRoot: string;
  readonly writerProvider: string;
}): string {
  const recentMessages = opts.projection.messages
    .slice(-10)
    .map((m) => `[${m.role.toUpperCase()}]: ${m.text.slice(0, 1500)}`)
    .join("\n\n");
  const gitSummary = captureGitHandoffSummary(opts.workspaceRoot);

  return [
    "<HANDOFF_CONTEXT>",
    `Origin Provider: ${opts.writerProvider}`,
    `Origin Thread: ${opts.projection.thread.id}`,
    `Title: ${opts.projection.thread.title}`,
    "",
    "Recent Conversation:",
    recentMessages || "(no messages)",
    "",
    gitSummary,
    "</HANDOFF_CONTEXT>",
    "",
    "You are performing a strict READ-ONLY code review of the work above. Do NOT edit files.",
    "Respond using this exact markdown structure:",
    "### Verdict",
    "`PASS` or `CHANGES_REQUESTED`",
    "",
    "### Findings",
    "- `[P1]`/`[P2]`/`[P3]` with `file:line` and concrete explanation (or `None` if clean).",
    "",
    "### Verification",
    "- What checks/tests were observed or should be run.",
  ].join("\n");
}

export function buildReviewFixPrompt(reviewOutput: string, reviewerProvider: string): string {
  return [
    `<CROSS_HARNESS_REVIEW_FEEDBACK reviewer="${reviewerProvider}">`,
    reviewOutput.trim(),
    "</CROSS_HARNESS_REVIEW_FEEDBACK>",
    "",
    "Please address the valid review findings above in the workspace, re-run relevant checks, and summarize the fixes.",
  ].join("\n");
}

const ANSI_RE = /\x1b\[[0-9;]*[a-zA-Z]/g;

export const style = {
  reset: (s: string) => `${s}\x1b[0m`,
  bold: (s: string) => `\x1b[1m${s}\x1b[22m`,
  dim: (s: string) => `\x1b[2m${s}\x1b[22m`,
  inverse: (s: string) => `\x1b[7m${s}\x1b[27m`,
  cyan: (s: string) => `\x1b[36m${s}\x1b[39m`,
  green: (s: string) => `\x1b[32m${s}\x1b[39m`,
  yellow: (s: string) => `\x1b[33m${s}\x1b[39m`,
  red: (s: string) => `\x1b[31m${s}\x1b[39m`,
  blue: (s: string) => `\x1b[34m${s}\x1b[39m`,
  magenta: (s: string) => `\x1b[35m${s}\x1b[39m`,
  gray: (s: string) => `\x1b[90m${s}\x1b[39m`,
};

export function stripAnsi(text: string): string {
  return text.replace(ANSI_RE, "");
}

function isWideCodePoint(cp: number): boolean {
  if (cp < 0x1100) return false;
  return (
    (cp >= 0x1100 && cp <= 0x115f) ||
    cp === 0x2329 ||
    cp === 0x232a ||
    (cp >= 0x2e80 && cp <= 0x3247 && cp !== 0x303f) ||
    (cp >= 0x3250 && cp <= 0x4dbf) ||
    (cp >= 0x4e00 && cp <= 0xa4c6) ||
    (cp >= 0xa960 && cp <= 0xa97c) ||
    (cp >= 0xac00 && cp <= 0xd7a3) ||
    (cp >= 0xf900 && cp <= 0xfaff) ||
    (cp >= 0xfe10 && cp <= 0xfe19) ||
    (cp >= 0xfe30 && cp <= 0xfe6b) ||
    (cp >= 0xff01 && cp <= 0xff60) ||
    (cp >= 0xffe0 && cp <= 0xffe6) ||
    (cp >= 0x1f300 && cp <= 0x1faff) ||
    (cp >= 0x20000 && cp <= 0x3fffd)
  );
}

export function displayWidth(text: string): number {
  const plain = stripAnsi(text);
  let width = 0;
  for (const ch of plain) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp === 0) continue;
    width += isWideCodePoint(cp) ? 2 : 1;
  }
  return width;
}

export function truncateDisplay(text: string, maxWidth: number): string {
  if (maxWidth <= 0) return "";
  if (displayWidth(text) <= maxWidth) return text;
  const plain = stripAnsi(text);
  const limit = Math.max(0, maxWidth - 1);
  let width = 0;
  let out = "";
  for (const ch of plain) {
    const cw = isWideCodePoint(ch.codePointAt(0) ?? 0) ? 2 : 1;
    if (width + cw > limit) break;
    out += ch;
    width += cw;
  }
  return maxWidth >= 1 ? `${out}…` : out;
}

export function padEndDisplay(text: string, width: number): string {
  const truncated = truncateDisplay(text, width);
  const gap = Math.max(0, width - displayWidth(truncated));
  return `${truncated}${" ".repeat(gap)}`;
}

export function drawBox(title: string, lines: readonly string[], innerWidth: number): string[] {
  const safeInner = Math.max(24, innerWidth);
  const titleBadge = title ? ` ${title} ` : "";
  const titleLen = displayWidth(titleBadge);
  const remDash = Math.max(1, safeInner - 1 - titleLen);
  const top = style.gray("┌─") + style.bold(style.cyan(titleBadge)) + style.gray(`${"─".repeat(remDash)}┐`);
  const bottom = style.gray(`└${"─".repeat(safeInner)}┘`);
  const body = lines.map(
    (line) => `${style.gray("│")} ${padEndDisplay(line, Math.max(1, safeInner - 2))} ${style.gray("│")}`,
  );
  return [top, ...body, bottom];
}

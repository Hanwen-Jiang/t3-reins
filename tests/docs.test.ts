import { describe, expect, it } from "vitest";
import { isScopeError, markdownToDocxBlocks, parseSheetBody } from "../src/entries/feishu/docs.ts";

describe("feishu docs & spreadsheets helpers", () => {
  it("converts markdown headings, lists, quotes, code fences, and paragraphs into docx blocks", () => {
    const md = [
      "# Heading One",
      "",
      "- **Bold** bullet with `code`",
      "1. First ordered item",
      "> Quoted line",
      "---",
      "```ts",
      "const x = 1;",
      "```",
      "Plain paragraph with [link](https://example.com/path).",
    ].join("\n");

    const blocks = markdownToDocxBlocks(md);
    expect(blocks.map((b) => b.block_type)).toEqual([3, 12, 13, 2, 22, 14, 2]);
  });

  it("parses all 5 spreadsheet payload formats", () => {
    const markdownTable = parseSheetBody(
      "| Name | Score |\n| --- | --- |\n| Alice | 98 |\n| Bob | 91 |",
      "Scores",
    );
    expect(markdownTable.sheets[0]?.rows).toEqual([
      ["Name", "Score"],
      ["Alice", "98"],
      ["Bob", "91"],
    ]);

    const csv = parseSheetBody('col1,col2\n"a,b",123', "CSV");
    expect(csv.sheets[0]?.rows).toEqual([
      ["col1", "col2"],
      ["a,b", "123"],
    ]);

    const json2d = parseSheetBody('[["k","v"],["x",1]]', "2D");
    expect(json2d.sheets[0]?.rows).toEqual([
      ["k", "v"],
      ["x", "1"],
    ]);

    const jsonMultiSheet = parseSheetBody(
      JSON.stringify([
        { name: "Summary", rows: [["Total", 10]] },
        { sheet: "Details", rows: [["Item", "A"]] },
      ]),
      "Multi",
    );
    expect(jsonMultiSheet.sheets).toEqual([
      { name: "Summary", rows: [["Total", "10"]] },
      { name: "Details", rows: [["Item", "A"]] },
    ]);

    const jsonWrapper = parseSheetBody(JSON.stringify({ rows: [["h1"], ["v1"]] }), "Wrapped");
    expect(jsonWrapper.sheets[0]?.rows).toEqual([["h1"], ["v1"]]);
  });

  it("detects Feishu permission/scope errors accurately", () => {
    expect(isScopeError(new Error("Feishu API failed: 99991672"))).toBe(true);
    expect(isScopeError(new Error("Insufficient scope for docx:document"))).toBe(true);
    expect(isScopeError(new Error("Network socket reset"))).toBe(false);
  });
});

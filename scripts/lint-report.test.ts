import { describe, expect, it } from "vitest";
import { parseLintProblems, problemLine, warningSummary } from "./lint-report.ts";

function report(problems: { ruleId: string; severity: string; pointer: string }[]) {
  return JSON.stringify({
    totals: {},
    problems: problems.map((p) => ({
      ruleId: p.ruleId,
      severity: p.severity,
      message: `${p.ruleId} の内容`,
      location: [{ pointer: p.pointer }],
    })),
  });
}

describe("parseLintProblems", () => {
  it("指摘の規則・重大度・内容・場所を読む", () => {
    const problems = parseLintProblems(
      report([{ ruleId: "struct", severity: "error", pointer: "#/" }]),
    );
    expect(problems).toEqual([
      { ruleId: "struct", severity: "error", message: "struct の内容", pointer: "#/" },
    ]);
  });

  it("JSON でない出力と、problems の無い出力は読めない（undefined）", () => {
    expect(parseLintProblems("")).toBeUndefined();
    expect(parseLintProblems("{}")).toBeUndefined();
  });
});

describe("problemLine", () => {
  it("重大度・規則・場所・内容を 1 行にする", () => {
    expect(
      problemLine({ ruleId: "struct", severity: "error", message: "info が無い", pointer: "#/" }),
    ).toBe("lint の指摘: error struct #/: info が無い");
  });
});

describe("warningSummary", () => {
  it("警告を規則ごとに件数と場所でまとめ、エラーを含めない", () => {
    const problems = parseLintProblems(
      report([
        {
          ruleId: "operation-4xx-response",
          severity: "warn",
          pointer: "#/paths/~1a/get/responses",
        },
        { ruleId: "struct", severity: "error", pointer: "#/" },
        {
          ruleId: "operation-4xx-response",
          severity: "warn",
          pointer: "#/paths/~1b/get/responses",
        },
        { ruleId: "no-server-example.com", severity: "warn", pointer: "#/servers/0/url" },
      ]),
    );
    expect(warningSummary(problems)).toBe(
      "operation-4xx-response 2 件（#/paths/~1a/get/responses、#/paths/~1b/get/responses）、no-server-example.com 1 件（#/servers/0/url）",
    );
  });

  it("警告が無ければ「なし」", () => {
    expect(warningSummary([])).toBe("なし");
    expect(
      warningSummary(
        parseLintProblems(report([{ ruleId: "struct", severity: "error", pointer: "#/" }])),
      ),
    ).toBe("なし");
  });

  it("場所は規則ごとに 5 件まで挙げ、残りを「ほか n 件」にする", () => {
    const pointers = Array.from({ length: 7 }, (_, i) => `#/p${i}`);
    const problems = pointers.map((pointer) => ({
      ruleId: "r",
      severity: "warn",
      message: "",
      pointer,
    }));
    expect(warningSummary(problems)).toBe("r 7 件（#/p0、#/p1、#/p2、#/p3、#/p4、ほか 2 件）");
  });

  it("出力を読めなければ「不明」", () => {
    expect(warningSummary(undefined)).toBe("不明（lint の出力を読めない）");
  });
});

// Redocly CLI の lint の JSON の出力（--format=json）から、指摘の行と、警告の要約の行を作る

export type LintProblem = {
  ruleId: string;
  severity: string;
  message: string;
  pointer: string;
};

/** 要約で規則ごとに挙げる場所の数。超えた分は「ほか n 件」にする */
const MAX_LOCATIONS = 5;

/** lint の JSON の出力を読み、指摘の一覧を返す。読めなければ undefined */
export function parseLintProblems(stdout: string): LintProblem[] | undefined {
  let report: unknown;
  try {
    report = JSON.parse(stdout);
  } catch {
    return undefined;
  }
  const problems = (report as { problems?: unknown }).problems;
  if (!Array.isArray(problems)) {
    return undefined;
  }
  return problems.map((p) => ({
    ruleId: String(p?.ruleId ?? ""),
    severity: String(p?.severity ?? ""),
    message: String(p?.message ?? ""),
    pointer: String(p?.location?.[0]?.pointer ?? ""),
  }));
}

/** 指摘 1 件の行（「lint の指摘: <重大度> <規則> <場所>: <内容>」） */
export function problemLine(p: LintProblem): string {
  return `lint の指摘: ${p.severity} ${p.ruleId} ${p.pointer}: ${p.message}`;
}

/** 警告（severity が warn）を規則ごとにまとめた要約。警告が無ければ「なし」、読めなければ「不明（…）」 */
export function warningSummary(problems: LintProblem[] | undefined): string {
  if (problems === undefined) {
    return "不明（lint の出力を読めない）";
  }
  const byRule = new Map<string, string[]>();
  for (const p of problems) {
    if (p.severity !== "warn") continue;
    byRule.set(p.ruleId, [...(byRule.get(p.ruleId) ?? []), p.pointer]);
  }
  if (byRule.size === 0) {
    return "なし";
  }
  return [...byRule.entries()]
    .map(([rule, pointers]) => {
      const shown = pointers.slice(0, MAX_LOCATIONS).join("、");
      const rest =
        pointers.length > MAX_LOCATIONS ? `、ほか ${pointers.length - MAX_LOCATIONS} 件` : "";
      return `${rule} ${pointers.length} 件（${shown}${rest}）`;
    })
    .join("、");
}

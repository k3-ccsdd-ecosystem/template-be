// npm run contract: openapi.yaml の lint（Redocly CLI）と、モックサーバの起動を確かめ、それぞれの結果と lint の警告の要約を出す
import { existsSync } from "node:fs";
import { parseLintProblems, problemLine, warningSummary } from "./lint-report.ts";
import { OPENAPI, startMockServer } from "./mock.ts";
import { runBin } from "./run-bin.ts";

if (!existsSync(OPENAPI)) {
  console.log(`${OPENAPI} が無いため、契約を検証しない`);
  process.exit(0);
}

console.log(`lint のコマンド: redocly lint --format=json ${OPENAPI}`);
const lintRun = runBin("@redocly/cli", "redocly", ["lint", "--format=json", OPENAPI], {
  ...process.env,
  REDOCLY_TELEMETRY: "off",
  REDOCLY_SUPPRESS_UPDATE_NOTICE: "true",
});
const lint = lintRun.status === 0;
const problems = parseLintProblems(lintRun.stdout);
for (const p of problems ?? []) {
  console.log(problemLine(p));
}

console.log(
  `モックサーバのコマンド: npm run contract（@scalar/mock-server で ${OPENAPI} を空いているポートで起動し、GET /openapi.json の応答を確かめる）`,
);
let mock = false;
try {
  const server = await startMockServer(OPENAPI, 0);
  const res = await fetch(`http://localhost:${server.port}/openapi.json`);
  await server.close();
  mock = res.ok;
  if (!res.ok) {
    console.error(`モックサーバの GET /openapi.json が ${res.status} を返した`);
  }
} catch (error) {
  console.error("モックサーバを起動できない", error);
}

console.log(`lint の結果: ${lint ? "合格" : "不合格"}`);
console.log(`lint の警告: ${warningSummary(problems)}`);
console.log(`モックサーバの結果: ${mock ? "合格" : "不合格"}`);
process.exit(lint && mock ? 0 : 1);

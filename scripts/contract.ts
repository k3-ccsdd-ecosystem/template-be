// npm run contract: openapi.yaml の lint（Redocly CLI）と、モックサーバの起動を確かめ、それぞれの結果を出す
import { existsSync } from "node:fs";
import { OPENAPI, startMockServer } from "./mock.ts";
import { runBin } from "./run-bin.ts";

if (!existsSync(OPENAPI)) {
  console.log(`${OPENAPI} が無いため、契約を検証しない`);
  process.exit(0);
}

console.log(`lint のコマンド: redocly lint ${OPENAPI}`);
const lint =
  runBin("@redocly/cli", "redocly", ["lint", OPENAPI], {
    ...process.env,
    REDOCLY_TELEMETRY: "off",
    REDOCLY_SUPPRESS_UPDATE_NOTICE: "true",
  }) === 0;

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
console.log(`モックサーバの結果: ${mock ? "合格" : "不合格"}`);
process.exit(lint && mock ? 0 : 1);

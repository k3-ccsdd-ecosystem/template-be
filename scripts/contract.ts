// npm run contract: openapi.yaml の lint（Redocly CLI）と、モックサーバの起動を確かめる
import { existsSync } from "node:fs";
import { OPENAPI, startMockServer } from "./mock.ts";
import { runBin } from "./run-bin.ts";

if (!existsSync(OPENAPI)) {
  console.log(`${OPENAPI} が無いため、契約を検証しない`);
  process.exit(0);
}

console.log(`lint: redocly lint ${OPENAPI}`);
const lint = runBin("@redocly/cli", "redocly", ["lint", OPENAPI], {
  ...process.env,
  REDOCLY_TELEMETRY: "off",
  REDOCLY_SUPPRESS_UPDATE_NOTICE: "true",
});
if (lint !== 0) {
  console.error("lint が不合格");
  process.exit(1);
}

console.log(`モックサーバ: ${OPENAPI} から起動する`);
try {
  const server = await startMockServer(OPENAPI, 0);
  const res = await fetch(`http://localhost:${server.port}/openapi.json`);
  await server.close();
  if (!res.ok) {
    throw new Error(`GET /openapi.json が ${res.status} を返した`);
  }
} catch (error) {
  console.error("モックサーバを起動できない", error);
  process.exit(1);
}
console.log("契約の検証: lint とモックサーバの起動が合格");

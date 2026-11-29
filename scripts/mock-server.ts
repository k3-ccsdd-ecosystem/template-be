// npm run mock: openapi.yaml のモックサーバを、BE と同じポート（設定値 PORT）で起動する
import { existsSync } from "node:fs";
import { loadConfig } from "../src/config.ts";
import { OPENAPI, startMockServer } from "./mock.ts";

if (!existsSync(OPENAPI)) {
  console.error(`${OPENAPI} が無い`);
  process.exit(1);
}
const server = await startMockServer(OPENAPI, loadConfig().port);
console.log(`${OPENAPI} のモックサーバを http://localhost:${server.port} で起動した`);

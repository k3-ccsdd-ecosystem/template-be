import { readFileSync } from "node:fs";
import { serve } from "@hono/node-server";
import { createMockServer } from "@scalar/mock-server";

/** API 契約（段階 4 の成果物） */
export const OPENAPI = "docs/04-api/openapi.yaml";

export type MockServer = { port: number; close: () => Promise<void> };

/** openapi.yaml のモックサーバを起動する。port に 0 を渡すと空いているポートで待ち受ける */
export async function startMockServer(file: string, port: number): Promise<MockServer> {
  const app = await createMockServer({ document: readFileSync(file, "utf8") });
  return new Promise((resolve, reject) => {
    const server = serve({ fetch: app.fetch, port }, (info) => {
      resolve({
        port: info.port,
        close: () =>
          new Promise((done, fail) => server.close((error) => (error ? fail(error) : done()))),
      });
    });
    server.once("error", reject);
  });
}

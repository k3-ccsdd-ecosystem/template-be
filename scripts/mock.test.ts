import { describe, expect, it } from "vitest";
import { startMockServer } from "./mock.ts";

describe("startMockServer", () => {
  it("openapi.yaml の examples の値を返す", async () => {
    const server = await startMockServer("test/fixtures/openapi.yaml", 0);
    try {
      const res = await fetch(`http://localhost:${server.port}/todos`);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual([{ id: 1, title: "牛乳を買う", done: false }]);
    } finally {
      await server.close();
    }
  });
});

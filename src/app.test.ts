import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp } from "./app.ts";
import { openDatabase } from "./db.ts";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("未定義の経路", () => {
  it("404 とエラー規約の形の本文を返す", async () => {
    const app = createApp({ db: openDatabase(":memory:"), corsOrigins: [] });
    const requests: [string, string][] = [
      ["GET", "/undefined-path"],
      ["POST", "/health"],
      ["GET", "/health/x"],
    ];
    for (const [method, path] of requests) {
      const res = await app.request(path, { method });
      expect(res.status, `${method} ${path}`).toBe(404);
      expect(await res.json()).toEqual({
        code: "NOT_FOUND",
        message: "指定された経路はありません",
      });
    }
  });
});

describe("想定外のエラー", () => {
  it("ルートの中で投げられた例外を、500 とエラー規約の形の本文で返す", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const db = openDatabase(":memory:");
    const app = createApp({ db, corsOrigins: [] });
    db.close();
    const res = await app.request("/health");
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({
      code: "INTERNAL_ERROR",
      message: "想定外のエラーが起きました",
    });
  });

  it("例外の内容を応答に含めず、ログに出す", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const app = createApp({ db: openDatabase(":memory:"), corsOrigins: [] });
    app.get("/throw", () => {
      throw new Error("秘密の内容");
    });
    const res = await app.request("/throw");
    expect(res.status).toBe(500);
    expect(await res.text()).not.toContain("秘密の内容");
    expect(log).toHaveBeenCalledWith(expect.objectContaining({ message: "秘密の内容" }));
  });
});

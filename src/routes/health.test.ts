import { describe, expect, it } from "vitest";
import { createApp } from "../app.ts";
import { openDatabase } from "../db.ts";

const FE = "http://localhost:5173";

function app() {
  return createApp({ db: openDatabase(":memory:"), corsOrigins: [FE] });
}

describe("GET /health", () => {
  it("200 と status ok を返す", async () => {
    const res = await app().request("/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "ok" });
  });

  it("許可した送り元に CORS のヘッダを返す", async () => {
    const res = await app().request("/health", { headers: { Origin: FE } });
    expect(res.headers.get("access-control-allow-origin")).toBe(FE);
  });

  it("許可していない送り元には CORS のヘッダを返さない", async () => {
    const res = await app().request("/health", { headers: { Origin: "http://example.com" } });
    expect(res.headers.get("access-control-allow-origin")).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import { loadConfig } from "./config.ts";

describe("loadConfig", () => {
  it("設定値が無ければ既定値にする", () => {
    expect(loadConfig({})).toEqual({
      port: 3000,
      corsOrigins: ["http://localhost:5173"],
      databasePath: ":memory:",
    });
  });

  it("環境変数の値を使う。CORS_ORIGIN はカンマで分ける", () => {
    expect(
      loadConfig({
        PORT: "8080",
        CORS_ORIGIN: "http://localhost:5173, http://localhost:4173",
        DATABASE_PATH: "data/app.db",
      }),
    ).toEqual({
      port: 8080,
      corsOrigins: ["http://localhost:5173", "http://localhost:4173"],
      databasePath: "data/app.db",
    });
  });

  it("PORT が整数でなければ誤り", () => {
    expect(() => loadConfig({ PORT: "abc" })).toThrow("PORT");
    expect(() => loadConfig({ PORT: "70000" })).toThrow("PORT");
  });
});

import { describe, expect, it } from "vitest";
import { contractErrors } from "./contract.ts";

const FIXTURE = "test/fixtures/openapi.yaml";

function json(status: number, body: unknown): Response {
  return Response.json(body, { status });
}

describe("contractErrors", () => {
  it("ステータスとスキーマが合えば空", async () => {
    const res = json(200, [{ id: 1, title: "牛乳を買う", done: false }]);
    expect(await contractErrors(res, "get", "/todos", FIXTURE)).toEqual([]);
  });

  it("スキーマに合わない項目を挙げる", async () => {
    const res = json(200, [{ id: "1", title: "牛乳を買う" }]);
    const errors = await contractErrors(res, "get", "/todos", FIXTURE);
    expect(errors).toHaveLength(2);
    expect(errors.join("\n")).toContain("/0/id");
  });

  it("契約に無いステータスを挙げる", async () => {
    const res = json(404, { message: "無い" });
    expect(await contractErrors(res, "get", "/todos", FIXTURE)).toEqual([
      "GET /todos の responses にステータス 404 が無い",
    ]);
  });

  it("契約に無い操作を挙げる", async () => {
    const res = json(200, {});
    expect(await contractErrors(res, "post", "/todos", FIXTURE)).toEqual([
      "POST /todos が openapi.yaml に無い",
    ]);
  });
});

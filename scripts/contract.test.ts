import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const SCRIPT = fileURLToPath(new URL("./contract.ts", import.meta.url));
const FIXTURE = fileURLToPath(new URL("../test/fixtures/openapi.yaml", import.meta.url));

let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "be-contract-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

function contract() {
  return spawnSync(process.execPath, [SCRIPT], { cwd: root, encoding: "utf8" });
}

describe("npm run contract", () => {
  it("openapi.yaml が無ければ検証せず合格にする", () => {
    const result = contract();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("契約を検証しない");
  }, 60_000);

  it("lint とモックサーバの起動が合格する", () => {
    mkdirSync(join(root, "docs/04-api"), { recursive: true });
    copyFileSync(FIXTURE, join(root, "docs/04-api/openapi.yaml"));
    const result = contract();
    expect(result.stdout).toContain("lint の結果: 合格");
    expect(result.stdout).toContain("モックサーバの結果: 合格");
    expect(result.status).toBe(0);
  }, 60_000);

  it("lint の誤りがあれば不合格にする", () => {
    mkdirSync(join(root, "docs/04-api"), { recursive: true });
    writeFileSync(join(root, "docs/04-api/openapi.yaml"), "openapi: 3.1.0\npaths: {}\n");
    const result = contract();
    expect(result.stdout).toContain("lint の結果: 不合格");
    expect(result.status).toBe(1);
  }, 60_000);

  it("YAML の構文の誤りは lint とモックサーバの両方を不合格にする", () => {
    mkdirSync(join(root, "docs/04-api"), { recursive: true });
    writeFileSync(join(root, "docs/04-api/openapi.yaml"), "openapi: [3.1.0\n");
    const result = contract();
    expect(result.stdout).toContain("lint の結果: 不合格");
    expect(result.stdout).toContain("モックサーバの結果: 不合格");
    expect(result.status).toBe(1);
  }, 60_000);
});

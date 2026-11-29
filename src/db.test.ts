import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { openDatabase } from "./db.ts";

let dir: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "be-db-"));
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

function tables(db: ReturnType<typeof openDatabase>): string[] {
  return db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
    .all()
    .map((row) => String(row.name));
}

describe("openDatabase", () => {
  it("マイグレーションをファイル名の順に適用し、記録する", () => {
    writeFileSync(join(dir, "0002-b.sql"), "ALTER TABLE a ADD COLUMN note TEXT;");
    writeFileSync(join(dir, "0001-a.sql"), "CREATE TABLE a (id INTEGER PRIMARY KEY);");
    const db = openDatabase(":memory:", dir);
    expect(tables(db)).toEqual(["a", "schema_migrations"]);
    expect(db.prepare("SELECT name FROM schema_migrations ORDER BY name").all()).toEqual([
      { name: "0001-a.sql" },
      { name: "0002-b.sql" },
    ]);
    db.close();
  });

  it("適用済みのマイグレーションは再び適用しない", () => {
    const path = join(dir, "data", "app.db");
    writeFileSync(join(dir, "0001-a.sql"), "CREATE TABLE a (id INTEGER PRIMARY KEY);");
    openDatabase(path, dir).close();
    const db = openDatabase(path, dir);
    expect(db.prepare("SELECT count(*) AS n FROM schema_migrations").get()).toEqual({ n: 1 });
    db.close();
  });

  it("失敗したマイグレーションは取り消し、誤りにする", () => {
    writeFileSync(join(dir, "0001-a.sql"), "CREATE TABLE a (id INTEGER PRIMARY KEY); BROKEN;");
    expect(() => openDatabase(":memory:", dir)).toThrow("0001-a.sql");
  });

  it("マイグレーションの置き場が無ければ何も適用しない", () => {
    const db = openDatabase(":memory:", join(dir, "none"));
    expect(tables(db)).toEqual(["schema_migrations"]);
    db.close();
  });
});

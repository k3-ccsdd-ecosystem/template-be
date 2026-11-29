import type { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";

/** GET /health: BE とデータベースが応答するか */
export function createHealthRoutes(db: DatabaseSync) {
  return new Hono().get("/", (c) => {
    db.prepare("SELECT 1").get();
    return c.json({ status: "ok" });
  });
}

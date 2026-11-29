import type { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { createHealthRoutes } from "./routes/health.ts";

export type AppOptions = {
  db: DatabaseSync;
  corsOrigins: string[];
};

/** Hono のアプリを組み立てる（CORS、ルートの登録） */
export function createApp({ db, corsOrigins }: AppOptions) {
  const app = new Hono();
  app.use("*", cors({ origin: corsOrigins }));
  app.route("/health", createHealthRoutes(db));
  return app;
}

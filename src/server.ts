// npm start: 設定値を読み、データベースを開いて BE を起動する
import { serve } from "@hono/node-server";
import { createApp } from "./app.ts";
import { loadConfig } from "./config.ts";
import { openDatabase } from "./db.ts";

const config = loadConfig();
const db = openDatabase(config.databasePath);
const app = createApp({ db, corsOrigins: config.corsOrigins });
const server = serve({ fetch: app.fetch, port: config.port }, (info) => {
  console.log(`BE を http://localhost:${info.port} で起動した`);
});

function shutdown() {
  server.close((error) => {
    db.close();
    if (error) {
      console.error(error);
      process.exit(1);
    }
    process.exit(0);
  });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

/** 設定値。環境変数で受け取る */
export type Config = {
  /** 待ち受けるポート（PORT） */
  port: number;
  /** 要求を許可する送り元（CORS_ORIGIN。カンマ区切りで複数） */
  corsOrigins: string[];
  /** データベースのファイル（DATABASE_PATH。:memory: はメモリ上で、停止すると消える） */
  databasePath: string;
};

export function loadConfig(env: Record<string, string | undefined> = process.env): Config {
  const port = Number(env.PORT || "3000");
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error(`PORT は 0〜65535 の整数にする: ${env.PORT}`);
  }
  const corsOrigins = (env.CORS_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter((origin) => origin !== "");
  return { port, corsOrigins, databasePath: env.DATABASE_PATH || ":memory:" };
}

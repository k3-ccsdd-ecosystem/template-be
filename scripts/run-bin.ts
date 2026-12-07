import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const NODE_MODULES = fileURLToPath(new URL("../node_modules/", import.meta.url));

/**
 * node_modules のパッケージのコマンドを、シェルを通さずに Node.js で実行し、終了コードと標準出力を返す。
 * 標準エラー出力はそのまま流す
 */
export function runBin(
  pkg: string,
  bin: string,
  args: string[],
  env = process.env,
): { status: number; stdout: string } {
  const dir = join(NODE_MODULES, pkg);
  const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) as {
    bin?: string | Record<string, string>;
  };
  const path = typeof manifest.bin === "string" ? manifest.bin : manifest.bin?.[bin];
  if (path === undefined) {
    throw new Error(`${pkg} にコマンド ${bin} が無い`);
  }
  const result = spawnSync(process.execPath, [join(dir, path), ...args], {
    stdio: ["ignore", "pipe", "inherit"],
    env,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  return { status: result.status ?? 1, stdout: result.stdout ?? "" };
}

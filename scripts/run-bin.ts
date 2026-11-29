import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const NODE_MODULES = fileURLToPath(new URL("../node_modules/", import.meta.url));

/** node_modules のパッケージのコマンドを、シェルを通さずに Node.js で実行し、終了コードを返す */
export function runBin(pkg: string, bin: string, args: string[], env = process.env): number {
  const dir = join(NODE_MODULES, pkg);
  const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) as {
    bin?: string | Record<string, string>;
  };
  const path = typeof manifest.bin === "string" ? manifest.bin : manifest.bin?.[bin];
  if (path === undefined) {
    throw new Error(`${pkg} にコマンド ${bin} が無い`);
  }
  const result = spawnSync(process.execPath, [join(dir, path), ...args], { stdio: "inherit", env });
  return result.status ?? 1;
}

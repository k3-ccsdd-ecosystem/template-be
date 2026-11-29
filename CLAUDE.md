# 構成規約（be）

この be リポジトリのコードの書き方。段階 5 の実装ループと API の試験は、この規約に従う。

## 1. 技術

| 用途 | ライブラリ |
|---|---|
| HTTP | Hono 4、@hono/node-server |
| 実行 | Node.js 24（TypeScript 5.9 を型の除去で直接実行する） |
| 永続化 | `node:sqlite`（Node.js の組み込みの SQLite。`DatabaseSync`） |
| 単体試験と API の試験 | Vitest 4 |
| lint と整形 | Biome |
| OpenAPI の lint | Redocly CLI |
| モックサーバ | @scalar/mock-server |

- 使うライブラリは上の表のものだけにする。足すときは雛形（template-be）へ Issue を出す

## 2. 層とディレクトリ

| 層 | パス | 受け持つこと |
|---|---|---|
| ルート | `src/routes/<リソース>.ts` | 要求の受け取り、入力検証、応答とエラー応答 |
| サービス | `src/services/<リソース>.ts` | ドメインの規則 |
| リポジトリ | `src/repositories/<エンティティ>.ts` | 永続化の読み書き（SQL） |

| パス | 置くもの |
|---|---|
| `src/app.ts` | アプリの組み立て（CORS、ルートの登録、エラー応答） |
| `src/server.ts` | 起動（設定値の読み込み、データベースを開く、待ち受け） |
| `src/config.ts` | 設定値 |
| `src/db.ts` | データベースを開き、マイグレーションを適用する |
| `migrations/<4 桁の連番>-<名前>.sql` | マイグレーション |
| `test/api/API-<n>.test.ts` | API の試験（操作 1 つに 1 ファイル） |
| `test/contract.ts` | 応答と API 契約の照合（`contractErrors`） |

- シーケンス図（5-1）の参加者は、ルート・サービス・リポジトリの層と、データベースにする
- 成果物は `docs/`、判定記録は `gates/` に置かれる。コードは上の表の場所に置く

## 3. 書き方

- ルートは `create<リソース>Routes(deps)` の形の関数で Hono を返し、`src/app.ts` で `app.route("<パス>", …)` に登録する。データベースなどの依存は、この関数の引数で渡す
- サービスとリポジトリも、依存を引数に取る関数で書く
- openapi.yaml の `operationId` は、英語の lowerCamelCase の動詞と名詞（例: `listTodos`、`createTodo`）にし、その操作のルートとサービスの関数の名前にも使う
- スキーマ名は英語の PascalCase（例: `Todo`）。スキーマの項目の名前は、データモデル概形の属性の名前（fe の画面仕様の識別名。英語の lowerCamelCase）にそろえる
- 応答のステータスとスキーマは openapi.yaml（`docs/04-api/openapi.yaml`）に合わせる。エラー応答は認証方式・エラー規約（`docs/04-api/auth-errors.md`）の形式で、`src/app.ts` の `app.onError` と `app.notFound` からも返す
- 相対パスの import に拡張子 `.ts` を付ける（Node.js が型の除去で直接実行するため）
- 型の除去で消せる構文だけを使う（enum と namespace の代わりに、ユニオン型とオブジェクト）

## 4. 永続化

- 保存方式は SQLite（`node:sqlite`）。保存先は設定値 `DATABASE_PATH` のファイルで、既定の `:memory:` はメモリ上（停止すると消える）。ファイルにするときは `data/` の下に置く
- スキーマの変更は、`migrations/` に新しいファイル（`<4 桁の連番>-<名前>.sql`）を足して行い、適用済みのファイルは変えない
- 起動時に `openDatabase`（`src/db.ts`）が、未適用のマイグレーションをファイル名の順に適用する
- 列の型は SQLite の型（`INTEGER`、`TEXT`、`REAL`、`BLOB`）で書く。真偽値は `INTEGER`（0 / 1）、日時は ISO 8601 の `TEXT` にする
- SQL の値はプレースホルダ（`?`）で渡す

## 5. 試験

- 単体試験は、対象と同じディレクトリに `<対象のファイル名>.test.ts` で置く
- 試験のデータベースは、試験ごとに `openDatabase(":memory:")` で開く
- API の試験は `test/api/API-<n>.test.ts` に置き、試験名を `API-<n>: <確かめること>` にする。`createApp({ db, corsOrigins: [] }).request(<パス>, <要求>)` で要求し、`expect(await contractErrors(res, "<メソッド>", "<openapi.yaml の paths のキー>")).toEqual([])` で応答を契約と照らす

## 6. コマンド

| コマンド | 内容 |
|---|---|
| `npm start` | 起動 |
| `npm run dev` | 起動（ファイルの変更で再起動） |
| `npm run lint` | lint と整形の検査（Biome） |
| `npm run format` | 整形と lint の自動修正 |
| `npm run typecheck` | 型検査 |
| `npm test` | 単体試験と API の試験（試験名ごとの結果と開始時刻 `Start at` を出す） |
| `npm run build` | ビルド（`dist/`。`node dist/server.js` で起動できる） |
| `npm run contract` | 契約の検証。openapi.yaml があるとき、Redocly CLI の lint とモックサーバの起動を行い、`lint の結果:` と `モックサーバの結果:` の行に合格 / 不合格を出す |
| `npm run mock` | openapi.yaml のモックサーバの起動（ポートは設定値 `PORT`） |

- コードを変えたら、lint、typecheck、test、build を合格させてからコミットする。openapi.yaml を変えたら contract も合格させる

## 7. ローカルでの起動

依存の導入と起動は `npm ci` → `npm start`。Node.js と npm のほかに要るものは無い。fe の E2E もこの形で BE を起動する。

| 設定値 | 用途 | 既定値 |
|---|---|---|
| `PORT` | 待ち受けるポート | `3000` |
| `CORS_ORIGIN` | 要求を許可する送り元（カンマ区切りで複数） | `http://localhost:5173` |
| `DATABASE_PATH` | データベースのファイル | `:memory:` |

- ヘルスチェックは `GET /health`（200 と `{"status":"ok"}`）
- fe は http://localhost:5173 で起動し、BE の URL を設定値 `VITE_API_BASE_URL`（既定 `http://localhost:3000`）で受け取る

## 8. 雛形と core が持つファイル

依存とビルド・試験・lint の設定、契約の検証とモックサーバのコマンドは雛形が持ち、AI 設定と工程の資材は core が配る。変更は雛形（template-be）か core へ Issue で依頼する。

- 雛形: `CLAUDE.md`、`package.json`、`package-lock.json`、`tsconfig.json`、`tsconfig.build.json`、`biome.json`、`vitest.config.ts`、`scripts/`、`test/contract.ts`、`test/fixtures/`、`.github/`
- core の配布物: `.claude/`、`.ccsdd/`（`runs/` と `inputs/` を除く）、`core.lock`
- 取り出した入力: `.ccsdd/inputs/`

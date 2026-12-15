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
| APM エージェント | newrelic 14（段階 9 の計装の依頼を受けて入れる。「計装」） |

- 使うライブラリは上の表のものだけにする。足すときは雛形（template-be）へ Issue を出す

## 2. 層とディレクトリ

| 層 | パス | 受け持つこと |
|---|---|---|
| ルート | `src/routes/<リソース>.ts` | 要求の受け取り、入力検証、応答とエラー応答 |
| サービス | `src/services/<リソース>.ts` | ドメインの規則 |
| リポジトリ | `src/repositories/<エンティティ>.ts` | 永続化の読み書き（SQL） |

| パス | 置くもの |
|---|---|
| `src/app.ts` | アプリの組み立て（CORS、ルートの登録、未定義の経路と想定外のエラーのエラー応答） |
| `src/errors.ts` | エラー応答の本文（エラー規約の形式） |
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
- 応答のステータスとスキーマは openapi.yaml（`docs/04-api/openapi.yaml`）に合わせる。エラー応答は認証方式・エラー規約（`docs/04-api/auth-errors.md`）の形式で、本文を `src/errors.ts` の `errorBody` で作り、`c.json(errorBody(…), <ステータス>)` で返す。エラー応答を例外で返さない
- 未定義の経路と想定外のエラー（操作をまたぐ処理）:
  - `src/app.ts` の `app.notFound` が、未定義の経路に 404 を、`app.onError` が、ルートの中で投げられた例外に 500 を、`errorBody` の本文で返す。`app.onError` は例外をログに出し、応答に例外の内容を含めない
  - 雛形の `errorBody` の形は `code`（エラーの種別の識別子）と `message`（人が読む説明）。エラー規約の「形式」と違えば、操作をまたぐ処理を依頼した Issue（番号の最も小さい `API` の Issue）の 5-4 で、`errorBody` と、その単体試験 `src/app.test.ts` の期待を、エラー規約の形式に直す
- 相対パスの import に拡張子 `.ts` を付ける（Node.js が型の除去で直接実行するため）
- 型の除去で消せる構文だけを使う（enum と namespace の代わりに、ユニオン型とオブジェクト）

## 4. 永続化

- 保存方式は SQLite（`node:sqlite`）。保存先は設定値 `DATABASE_PATH` のファイルで、既定の `:memory:` はメモリ上（停止すると消える）。ファイルにするときは `data/` の下に置く
- スキーマの変更は、`migrations/` に新しいファイル（`<4 桁の連番>-<名前>.sql`）を足して行い、適用済みのファイルは変えない
- 起動時に `openDatabase`（`src/db.ts`）が、未適用のマイグレーションをファイル名の順に適用する
- 列の型は SQLite の型（`INTEGER`、`TEXT`、`REAL`、`BLOB`）で書く。真偽値は `INTEGER`（0 / 1）、日時は ISO 8601 の `TEXT` にする
- SQL の値はプレースホルダ（`?`）で渡す

## 5. 試験

| 試験 | 書く小項目 | 置き場 | 確かめること |
|---|---|---|---|
| 単体試験 | 5-4 | 対象と同じディレクトリの `<対象のファイル名>.test.ts` | 操作の処理（openapi.yaml が決めない値、永続化した行）と、操作をまたぐ処理 |
| API の試験 | 5-5 | `test/api/API-<n>.test.ts`（操作 1 つに 1 ファイル） | 受け入れ条件ごとの応答を、openapi.yaml のステータスとスキーマに照らす |

- 単体試験の試験名に `API-<n>` を付けない
- 未定義の経路（404）と想定外のエラー（500）は契約に無いため、API の試験で確かめず、単体試験 `src/app.test.ts` で、ステータスと `errorBody` の本文を確かめる
- 試験のデータベースは、試験ごとに `openDatabase(":memory:")` で開く
- API の試験は、試験名を `API-<n>: <確かめること>` にする。`createApp({ db, corsOrigins: [] }).request(<パス>, <要求>)` で要求し、`expect(await contractErrors(res, "<メソッド>", "<openapi.yaml の paths のキー>")).toEqual([])` で応答を契約と照らす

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
| `npm run contract` | 契約の検証。openapi.yaml があるとき、Redocly CLI の lint とモックサーバの起動を行う（出力の行は下） |
| `npm run mock` | openapi.yaml のモックサーバの起動（ポートは設定値 `PORT`） |

- コードを変えたら、lint、typecheck、test、build を合格させてからコミットする。openapi.yaml を変えたら contract も合格させる
- `npm run contract` の出力の行（openapi.yaml が無ければ、検証しない旨の 1 行だけを出し、終了コード 0）:

  | 行 | 値 |
  |---|---|
  | `lint のコマンド:` | 実行した lint のコマンド |
  | `lint の指摘:` | lint の指摘 1 件ごとに、重大度（`error` / `warn`）、規則の名前、場所（JSON Pointer）、内容 |
  | `モックサーバのコマンド:` | モックサーバの起動の確かめ方 |
  | `lint の結果:` | 合格 / 不合格（エラーの指摘があれば不合格） |
  | `lint の警告:` | 警告（`warn`）を規則ごとにまとめた「<規則> <件数> 件（<場所>、…）」。場所は規則ごとに 5 件まで挙げ、残りは「ほか n 件」。警告が無ければ「なし」、lint の出力を読めなければ「不明（…）」 |
  | `モックサーバの結果:` | 合格 / 不合格 |

  - lint とモックサーバのどちらかが不合格なら終了コード 1

## 7. ローカルでの起動

依存の導入と起動は `npm ci` → `npm start`。Node.js と npm のほかに要るものは無い。fe の E2E もこの形で BE を起動する。

| 設定値 | 用途 | 既定値 |
|---|---|---|
| `PORT` | 待ち受けるポート | `3000` |
| `CORS_ORIGIN` | 要求を許可する送り元（カンマ区切りで複数） | `http://localhost:5173` |
| `DATABASE_PATH` | データベースのファイル | `:memory:` |

- 止め方: 起動した端末で Ctrl+C（`src/server.ts` が SIGINT と SIGTERM を受けて、待ち受けとデータベースを閉じて終わる）
- 設定値の変え方: 起動のコマンドの前に `<名前>=<値>` を付ける（bash での書き方。例: `PORT=3001 npm start`。複数なら空白で区切って並べる）
- ヘルスチェック: `GET /health`。`curl -s http://localhost:3000/health` で、200 と `{"status":"ok"}` が返る
- fe は http://localhost:5173 で起動し、BE の URL を設定値 `VITE_API_BASE_URL`（既定 `http://localhost:3000`）で受け取る

## 8. 計装

New Relic の APM エージェントで BE を計測するための決まり。infra の段階 9 の計装の依頼の Issue（9-4）を受けた実装ループが入れる。依頼を受けていない製品は入れない。

| 受け持つリポジトリ | 持つこと |
|---|---|
| be | エージェント（`newrelic` 14）を実行時の依存（`dependencies`）に、版を固定して入れる（`npm install --save-exact newrelic@14`）。トランザクション名を付けるミドルウェア。ログに業務データを含めない。ライセンスキーが無い環境で、今と同じに起動して試験が合格する |
| infra | エージェントの読み込み（起動の引数 `--import newrelic/esm-loader.mjs`）、環境変数（`NEW_RELIC_LICENSE_KEY`、`NEW_RELIC_APP_NAME`、ログの転送の設定） |

- トランザクション名: `src/app.ts` で、ルートの登録より前にミドルウェアを登録し、`newrelic.setTransactionName` で、要求に当たったルートのパターン（例: `/todos/:id`）とメソッドから名前を付ける。実際のパス（ID などの値を含む）を名前に使わない
- ログ: ログ（`console` の出力）に、業務データ（例: ToDo の本文）と、要求と応答の本文を含めない
- ライセンスキーが無い環境（手元、CI の BE の起動と試験）: `npm start`、`npm test`、`npm run build` は、`NEW_RELIC_*` の環境変数が無くても、計装を入れる前と同じに動いて合格する。ミドルウェアの単体試験は `newrelic` をモック（`vi.mock`）して、付けた名前を確かめる
- エージェントの読み込みと環境変数は infra が持つ。`package.json` の `start` と `dev`、`src/config.ts` に足さず、エージェントの設定ファイル（`newrelic.js` など）を置かない
- 依存の追加: 実装ループは `package.json` と `package-lock.json` を変えず、依存を導入しない（core の L95）。所有者が、実装ループを起動する前に、上のコマンドの結果（この 2 つのファイル）を main への PR で入れる。この 2 つは雛形が持つファイルで、core への追従で雛形の版に置き換わるため、追従では `newrelic` を入れ直す（README の「core への追従」の 3 の注記）

## 9. 雛形と core が持つファイル

依存とビルド・試験・lint の設定、契約の検証とモックサーバのコマンドは雛形が持ち、AI 設定と工程の資材は core が配る。変更は雛形（template-be）か core へ Issue で依頼する。

- 雛形のリポジトリ: https://github.com/k3-ccsdd-ecosystem/template-be
- 雛形: `CLAUDE.md`、`package.json`、`package-lock.json`、`tsconfig.json`、`tsconfig.build.json`、`biome.json`、`vitest.config.ts`、`scripts/`、`test/contract.ts`、`test/contract.test.ts`、`test/fixtures/`、`.gitignore`、`.gitattributes`、`.github/`
- 雛形が骨組みを作り、実装ループが足すか直す: `src/app.ts`、`src/app.test.ts`、`src/errors.ts`、`src/server.ts`、`src/config.ts`、`src/config.test.ts`、`src/db.ts`、`src/db.test.ts`、`src/routes/health.ts`、`src/routes/health.test.ts`（core への追従の PR では写さない。取り込みは、Issue を再び開いた実装ループが行う）
- core の配布物: `.claude/`、`.ccsdd/`（`runs/` と `inputs/` を除く）、`core.lock`
- 取り出した入力: `.ccsdd/inputs/`

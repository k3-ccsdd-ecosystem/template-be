# template-be の暫定決定

template-be v0.1 の構築で、管理リポジトリの決定事項（D 系）、core の暫定決定（core の `docs/explanation/decisions-local.md`、L 系）、template-spec の暫定決定（T 系）に書かれていない部分を埋めた暫定の決定。拒否・変更の提案は、該当する番号を挙げて、改善提案として core の Issue（ラベル `backlog`。core の決定 L417）に積む。

この文書は、GitHub のテンプレートから作った製品リポジトリにもコピーされる。製品リポジトリでは消してよい。

この文書の構成:

1. 技術
2. 骨組みと書き方
3. ローカルでの起動と契約の検証
4. CI
5. ruleset
6. ライセンスと製品リポジトリの作成
7. core の配布物

表の「関連」は関係する上位の決定、「見直し」は決定を見直す時期。理由は各表の下に番号ごとに書く。

## 1. 技術

| # | 決定 | 関連 | 見直し |
|---|---|---|---|
| TB1 | BE は Hono 4 と @hono/node-server 2 で、TypeScript 5.9 を Node.js 24 の型の除去で実行する。単体試験は Vitest 4、lint と整形は Biome 2 | D13、D29 | 依存の定期更新時 |
| TB2 | 永続化は Node.js の組み込みの `node:sqlite`（SQLite）。保存先は設定値 `DATABASE_PATH`（既定 `:memory:`） | L97 | 段階 8 で本番の構成との差が問題になったとき |
| TB3 | OpenAPI の lint は Redocly CLI の recommended の規則で、テレメトリを止めて実行する | D29 | 段階 4 の縦断の後 |
| TB4 | モックサーバは Prism でなく @scalar/mock-server にする | D29 | Prism の依存の脆弱性が解消したとき |
| TB5 | API の試験は、応答を openapi.yaml のステータスとスキーマに照らす `contractErrors`（`test/contract.ts`。ajv）を使う | — | 段階 5 の縦断の後 |
| TB6 | 依存は版を固定して入れ、`package-lock.json` をコミットする | D13 | 依存の定期更新時 |
| TB32 | 計装の APM エージェント `newrelic` 14 は、雛形が実行時の依存に版を固定して持ち、製品は雛形への追従で受け取る。段階 9 の計装の依頼を受けた実装ループが書くのはコードだけ | L95、L333、L342 | 段階 9 の縦断の後 |

- TB1: 版は作成時の各ツールの最新の安定版。TypeScript と Vitest は template-fe と同じ版（template-fe の TF1）。Hono を Node.js で動かすのは、Hono の公式ドキュメントの Node.js の手順と同じ @hono/node-server の `serve`。TypeScript は Node.js の型の除去（Node.js 24 で Stable）で動かし、tsx などの実行のための依存を足さない。`npm run build` は tsc で `dist/` に出力する
- TB2: Node.js と npm のほかに要るものを置かない（L97）。`node:sqlite` は依存の導入もネイティブのビルドも要らない（better-sqlite3 はネイティブのアドオン、PGlite は 0.x の WASM の依存を足す）。Node.js 24 の安定度は 1.2（Release candidate）で、警告を出さずに動く。既定をメモリにして、E2E を起動ごとに空のデータベースで始める
- TB3: 規則の設定ファイルを置かず、recommended を使う。Redocly CLI はコマンドの引数と実行環境をテレメトリで送るため、`REDOCLY_TELEMETRY=off` で止める。recommended は `servers` が無いと誤り（`no-empty-servers`）にする
- TB4: Prism 5.16.0（最新）は、依存の postman-collection（最新の 5.3.1 も同じ）が faker 5.5.3・lodash 4.17.21・uuid 8.3.2 を固定し、`npm audit` が 8 件（high 7、moderate 1）になる。overrides で faker を上げると、postman-collection が読み込みで落ちる。@scalar/mock-server は MIT で、Hono の上に作られ、openapi.yaml の `examples` の値を返す。CLI が無いため、`scripts/mock.ts` が @hono/node-server で起動する。0.x のため版を固定する
- TB5: 応答と契約の照合は雛形が持つ（core の `docs/spec/functions.md` の F9-3）。依存の導入は AI に許可しない（L95）。ajv・ajv-formats・yaml は @scalar/mock-server の依存と同じ版で、依存の木を増やさない。スキーマの参照は `#/components/schemas/` を解決する
- TB6: 雛形から作った製品リポジトリで、CI と手元が同じ版で動く
- TB32: 実装ループは `package.json` と `package-lock.json` を編集できず、依存を導入しない（L95）。この 2 つは雛形に合わせるファイルで、core への追従で雛形の版に置き換わるため、製品で足した依存は追従で消える。依存を雛形に置けば、所有者の操作なしに、すべての製品が同じ版を持つ。エージェントの読み込みは infra の起動の引数（`--import newrelic/esm-loader.mjs`）が持つため、依存があるだけでは BE の起動と試験は変わらない

## 2. 骨組みと書き方

| # | 決定 | 関連 | 見直し |
|---|---|---|---|
| TB7 | 層はルート（`src/routes/`）、サービス（`src/services/`）、リポジトリ（`src/repositories/`）。ルートは依存を引数に取る関数で Hono を返し、`src/app.ts` で登録する | — | 段階 5 の縦断の後 |
| TB8 | マイグレーションは `migrations/<4 桁の連番>-<名前>.sql`。起動時に未適用のものをファイル名の順に適用し、`schema_migrations` に記録する | — | 段階 5 の縦断の後 |
| TB9 | ヘルスチェックは `GET /health`。データベースに問い合わせて、200 と `{"status":"ok"}` を返す | L97 | — |
| TB10 | 相対パスの import に拡張子 `.ts` を付け（Biome の `useImportExtensions`）、型の除去で消せる構文だけを使う（TypeScript の `erasableSyntaxOnly`） | — | — |
| TB24 | openapi.yaml の `operationId` は英語の lowerCamelCase の動詞と名詞、スキーマ名は英語の PascalCase、スキーマの項目の名前はデータモデル概形の属性の名前（fe の識別名）にする | — | 段階 4 の縦断の後 |
| TB25 | 列の型は SQLite の型で書き、真偽値は `INTEGER`（0 / 1）、日時は ISO 8601 の `TEXT` にする | TB2 | 段階 5 の縦断の後 |
| TB26 | 試験の出力は試験名ごと（Vitest の verbose）にする | — | — |
| TB29 | エラー応答の本文は `src/errors.ts` の `errorBody` で作る（雛形の形は `code` と `message`）。`src/app.ts` の `app.notFound` が未定義の経路に 404、`app.onError` が投げられた例外に 500 を、この本文で返し、単体試験 `src/app.test.ts` で確かめる。形がエラー規約と違えば、操作をまたぐ処理の Issue の 5-4 で直す | L156、L163 | 段階 5 のやり直しの後 |

- TB7: 5-1 のシーケンス図の参加者は構成規約の層（core の `docs/stages/stage-05.md`）。依存を引数で渡すと、試験でメモリのデータベースを渡せる
- TB8: 5-2 のマイグレーションの方針と 5-4 のマイグレーションを、ファイルの追加だけで表せる。マイグレーションのライブラリを足さない
- TB9: fe の E2E と CI の `be-start` が、起動の完了をこの応答で待つ。openapi.yaml の操作には含めない
- TB10: Node.js の型の除去は、拡張子の無い import を解決せず、enum などの構文を実行できない。build は tsc の `rewriteRelativeImportExtensions` で `.js` に書き換える
- TB24: 4-5 は `operationId` を「構成規約の命名」で付ける（core の ccsdd-api-contract skill）。fe の識別名（template-fe の TF25）からデータモデルの属性、スキーマの項目まで同じ名前を通すと、fe の生成した型と画面の項目がそのまま対応する
- TB25: 5-2 は「保存方式の型」でスキーマを書く（core の ccsdd-backend skill）。SQLite には真偽値と日時の型が無い
- TB26: 5-5 は `npm test` の出力から `API-<n>` ごとの結果と開始時刻（`Start at`）を読む（core の ccsdd-backend skill）。既定の出力は失敗した試験しか名前を出さない
- TB29: core の工程では、未定義の経路と想定外のエラーをエラー規約の形で返す処理を、番号の最も小さい `API` の Issue の 5-4 が書く（L156）。雛形に骨組みと単体試験を置くと、5-4 は形をエラー規約に合わせるだけになり、製品ごとの書き漏れ（ステータスだけの応答、Hono の既定の本文）が起きない。エラー規約の形式は製品の 4-4 が決めるため、雛形の形は既定の値で、本文を作る関数を 1 か所にして直す箇所を限る。500 と 404 は契約に無く、API の試験（契約に照らす試験）で確かめない（L163）。応答に例外の内容を含めないのは、内部の情報を外に出さないため

## 3. ローカルでの起動と契約の検証

| # | 決定 | 関連 | 見直し |
|---|---|---|---|
| TB11 | 起動は `npm ci` → `npm start`。設定値は `PORT`（既定 `3000`）、`CORS_ORIGIN`（既定 `http://localhost:5173`。カンマ区切り）、`DATABASE_PATH` | L97 | 段階 8 で本番の構成との差が問題になったとき |
| TB12 | `npm run contract` は、`docs/04-api/openapi.yaml` が無ければ検証せずに合格にする。あれば Redocly CLI の lint と、モックサーバを起動して `GET /openapi.json` が応答することを確かめる | D29 | 段階 4 の縦断の後 |
| TB13 | `npm run mock` は、モックサーバを BE と同じポート（`PORT`）で起動する | — | — |
| TB23 | `npm run contract` は、lint が不合格でもモックサーバの起動まで行い、`lint の結果:` と `モックサーバの結果:` の行に合格 / 不合格を出す。どちらかが不合格なら終了コード 1 | D29 | 段階 4 の縦断の後 |
| TB28 | `npm run contract` は、lint を JSON の出力（`--format=json`）で実行し、指摘ごとの `lint の指摘:` の行と、警告を規則ごとの件数と場所にまとめた `lint の警告:` の行（無ければ「なし」）を出す | L153、TB23 | 段階 4 のやり直しの後 |
| TB30 | 構成規約の「ローカルでの起動」に、止め方（起動した端末で Ctrl+C）、設定値の変え方（起動のコマンドの前に `<名前>=<値>` を付ける bash の書き方）、ヘルスチェックの `curl` のコマンドと期待する応答を書く | L202、TB9、TB11 | 段階 5 のやり直しの後 |

- TB11: 3000 は @hono/node-server の既定のポート、5173 は Vite の開発サーバの既定のポート。値は template-fe の構成規約と同じ（L97）
- TB12: core の `docs/reference/process/gates.md` の「PR ごとの検査」の「契約の検証: openapi.yaml があるとき、OpenAPI の lint とモックサーバの起動が合格する」。モックサーバは空いているポートで起動し、手元で BE を起動していても検証できる
- TB13: fe が BE の URL（`VITE_API_BASE_URL`）を変えずに、モックサーバで先行できる（core の `docs/stages/stage-04.md` の引き渡し物）
- TB23: 4-6 の検証結果は、lint とモックサーバの結果を別々に書く（core の ccsdd-api-contract skill）
- TB28: 4-6 の検証結果は、合格でも lint の警告の規則の名前・場所・件数を要約し、警告が無ければ「なし」と書く（core の L153）。Redocly CLI の既定の出力は、警告を色付きの複数行で出し、規則ごとの件数を出さない。JSON の出力から行を作ると、4-6 は 1 回の実行の出力の行をそのまま写せる。場所の数を規則ごとに 5 件までにして、行を短く保つ
- TB30: ローカル実行手順（5-6）は、止め方と設定値の変え方を構成規約から写し、無ければ「該当なし（構成規約に記載なし）」と書く（core の L202）。`src/server.ts` は SIGINT と SIGTERM で待ち受けとデータベースを閉じ、`src/config.ts` は設定値を環境変数で読む。書き方を bash にするのは、段階の起動（`run-stage.sh`）と同じ端末で実行するため

## 4. CI

| # | 決定 | 関連 | 見直し |
|---|---|---|---|
| TB14 | CI は workflow `ci` の job `core-lock`、`gate-check`、`stage-issues`、`code-check`、`contract`、`be-start` と、workflow `pr-body` の job `pr-body`。actions は SHA で固定する | D12、T4 | — |
| TB15 | 既定のブランチ以外へマージした PR の、本文の closing keywords の Issue を、workflow `close-issues` が閉じる | L84 | 条件付き auto-merge（D12、v0.2） |
| TB21 | `core-lock` は `sync-core.sh --check --type be`、`gate-check` は template-spec と同じ段階の決め方（T6）、`stage-issues` は判定の PR でラベル `stage-<n>` の開いている Issue を数える。checkout は認証情報を残さず、入力記録の固定先は認証情報なしで取得する | T6、T12、L89 | 製品リポジトリを非公開にするとき |
| TB22 | 実装の PR の本文の検査は、本文の編集でも動く workflow `pr-body` で行う。段階は Issue のラベル `stage-<n>` から決め、Issue は GITHUB_TOKEN（`issues: read`）の `gh issue view` で読む | L85 | — |

- TB14: job 名は ruleset の必須チェックの名前になる（TB16）。`be-start` は、TB11 の形で起動し、`GET /health` の応答と、`CORS_ORIGIN` の送り元に返す `access-control-allow-origin` を確かめる。actions は template-spec と同じ版
- TB15: template-fe の TF13 と同じ workflow。GitHub は、既定のブランチ以外へのマージでは closing keywords で Issue を閉じない
- TB21: template-fe の TF19 と同じ。段階 4 には実装の Issue が無く、`stage-issues` は 0 件で合格になる
- TB22: template-fe の TF20 と同じ workflow

## 5. ruleset

| # | 決定 | 関連 | 見直し |
|---|---|---|---|
| TB16 | `main`: 削除と force push の禁止、PR 必須（承認 0 件）、必須チェック（`core-lock`、`gate-check`、`stage-issues`、`pr-body`、`code-check`、`contract`、`be-start`）。`stage`: `stage-*` と `issue-*` の force push の禁止 | T7〜T10、L84 | 判定者が複数になったとき |

- TB16: template-spec の T7〜T10 と同じ形。実装ブランチ `issue-<n>` も force push を禁止する（L84）。ruleset の名前と定義のファイル名は template-spec と同じにし、適用の手順をそろえる
  - 必須チェックは PR で動く job のすべて。条件に当たらずに動かなかった job（skipped）は GitHub が合格として扱う（core の `docs/reference/process/gates.md` の「PR ごとの検査」）

## 6. ライセンスと製品リポジトリの作成

| # | 決定 | 関連 | 見直し |
|---|---|---|---|
| TB17 | 雛形の LICENSE は MIT（`Copyright (c) 2026 k3-ccsdd-ecosystem`）。製品リポジトリは LICENSE を置かず、作成時（4-1）に消す | D26、T11 | — |
| TB18 | 4-1 の仕上げは、リモートの main から作る作業ブランチ `init/<製品>-be` で行い、PR でマージする | D12、T13 | — |
| TB27 | 製品リポジトリの作成時（4-1）に、`core.lock` の `commit` が core の main と違えば、core の main を配り直す | T14 | core が版のタグを付けたとき |
| TB31 | README の「製品リポジトリの作り方」に、前提の確かめ方（`gh auth status`、確かめた版の Claude Code 2.1.195 と `claude --version`）と、作業ブランチのコミット・push・PR の作成・CI の確かめ方・マージのコマンドと期待する結果を書く | L199、L201 | 起動の動きに依る core の変更のとき |

- TB17: テンプレートから作ると LICENSE もコピーされる。製品リポジトリは全権利保留とする（D26）
- TB18: main は PR 必須（TB16）。`stage-<n>` と `issue-<n>` は段階の作業ブランチと実装ブランチの名前のため使わない
- TB27: template-spec の T14 と同じ。配り直した版で CI が合格することは 4-1 の PR で確かめる
- TB31: 人が README だけで 4-1 を終えられるようにする（core の L121、L201）。確かめた版は 3 つの雛形で同じ値にする（core の L199）

## 7. core の配布物

| # | 決定 | 関連 | 見直し |
|---|---|---|---|
| TB19 | 雛形の配布物は、core の main のコミットから `sync-core.sh --type be` で配る | T1、L90 | core が版のタグを付けたとき |
| TB20 | `.gitignore` のビルド出力は `/dist/`（ルートだけ）にし、Biome の対象から `.ccsdd` と `.claude` を外す | L22、L90 | — |

- TB19: template-spec の T1 と同じ。種類は `core.lock` の `type` に残り、2 回目からは省ける
- TB20: template-fe の TF18 と同じ。`dist/` は配布物の `.ccsdd/gate-checker/dist/` も git から外す

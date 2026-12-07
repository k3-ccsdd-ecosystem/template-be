# gate-checker リファレンス

gate-checker の使い方、結果の形式、完了条件の規則の書き方を示す。完了条件の設計は [gates.md](./gates.md) が正で、この文書はその実装の説明。

結論: gate-checker は、段階番号と対象のリポジトリを受け取り、`gate-checker/rules/stage-<n>.json` の規則で成果物を検査して、結果を `gates/gate-<n>.result.json` に書く。規則は宣言で書き、gate-checker のコードは段階に依存させない。

この文書の構成:

1. 使い方
2. 結果の形式
3. 規則の書き方

パスの書き方は [段階に共通の進め方](./stages/README.md) の「パスの書き方」にある。

## 1. 使い方

gate-checker の実行のしかた、オプション、終了コードを示す。

```bash
# core で
npm run gate-check -- --stage 1 --root <対象リポジトリ>

# 製品リポジトリで（配布スクリプトでコピーした実行物）
node .ccsdd/gate-checker/dist/gate-check.mjs --stage 1 --root .
```

| オプション | 内容 |
|---|---|
| `--stage <n>` | 段階番号（必須） |
| `--root <path>` | 対象リポジトリのルート（既定: カレントディレクトリ） |
| `--rules-dir <dir>` | 規則のディレクトリ（既定: CLI の位置から見た `../rules`） |
| `--record` | 判定記録も検査する（人の判定の記入後に CI で使う） |
| `--subitem <ID>` | 小項目の機械チェック（[gates.md](./gates.md) の「全段階に共通の検査」の「小項目の機械チェック」）を行う |
| `--no-write` | 結果 JSON を書かない |
| `--json` | 結果 JSON を標準出力に出す |
| `--export-inputs <dir>` | 段階の入力記録の固定先を `<dir>` に取り出す。検査はしない |
| `--pr-body <file>`、`--issue <file>` | 実装の PR の本文の検査（[gates.md](./gates.md) の「PR ごとの検査」の「実装の PR の本文の検査」）を行う。成果物は検査しない |
| `-h`、`--help` | 使い方を表示する |
| `-v`、`--version` | バージョンを表示する |

- `--pr-body`、`--export-inputs`、`--record`、`--subitem` は同時に指定できない
- `--subitem` では結果 JSON を書かない。各小項目の skill が自分の成果物を確かめるのに使う
- `--issue` の `<file>` は、`gh issue view <番号> --json number,title,body` の出力

### 終了コード

| 終了コード | 検査（`--export-inputs` 以外） | `--export-inputs` |
|---|---|---|
| 0 | 合格 | すべて取り出せた |
| 1 | 不合格 | 取り出せない固定先がある |
| 2 | 引数・規則の誤り | 引数・規則の誤り（段階の規則に入力記録が無いときを含む） |

- 取り出せない固定先: 入力記録が無い、行の形が正しくない、コミットを取得できない、パスが無い

### 固定先の取得と取り出し

- 入力記録のある段階（3〜6）では、固定先のコミットが手元の git に無ければ `git fetch https://github.com/<リポジトリ>.git <コミット>` で取得する
- 固定先の更新を検知するため、固定先のリポジトリの main も取得する
- 取得元の URL の先頭は、環境変数 `CCSDD_INPUTS_BASE_URL` で差し替えられる。試験で使う
- `--export-inputs <dir>` は、固定先を `<dir>/<入力記録の段階番号 2 桁>/<組織名を除いたリポジトリ名>/<パス>` に取り出す。書く前に、リポジトリごとの置き場（`<dir>/<段階番号 2 桁>/<リポジトリ名>`）を空にする
- 雛形の E2E と API クライアントの生成、判定の skill（AI レビューの前）が、`.ccsdd/inputs/` に取り出すのに使う

## 2. 結果の形式

gate-checker が書く結果 JSON（`gates/gate-<n>.result.json`）のフィールドを示す。判定記録の「機械チェック結果」の生データになる。

| フィールド | 内容 |
|---|---|
| `schemaVersion` | 形式の版（1） |
| `tool` | `name` と `version` |
| `stage` / `gate` / `title` | 段階番号、判定記録の ID、判定名 |
| `mode` | `artifacts`（成果物のみ）、`record`（判定記録も検査）、`pr-body`（PR の本文の検査） |
| `checkedAt` | 実行日時（ISO 8601、UTC） |
| `commit` / `dirty` | 対象リポジトリの HEAD と、未コミットの変更の有無（git の管理外なら `null`） |
| `rules` | 使った規則のファイル名 |
| `subitem` | `--subitem` で絞った小項目（指定したときだけ） |
| `passed` | 合否 |
| `artifactsPassed` | 判定記録を除く検査の合否 |
| `decision` | 判定記録の判定の値（`record` で読めたときだけ。それ以外は `null`） |
| `summary` | 検査数、不合格数、対象外数、エラー数、警告数 |
| `checks` | 検査ごとの結果 |
| `ids` | このリポジトリで定義された ID の一覧（種類ごと。入力記録の固定先の定義は含めない） |

- `pr-body` の結果は、標準出力にだけ出し、ファイルに書かない
- `passed` は、`artifacts` では不合格の検査が 1 つも無ければ `true`。`record` では、判定記録が合格で、判定が Go・条件付き Go なら成果物も合格のとき `true`
- `checks` の各要素は、`id`、`title`、`subitem`（成果物と判定記録の検査だけ）、`target`、`status`（`pass` / `fail` / `skip`）、`reason`、`findings`（`code`、`severity`、`message`、`file`、`line`）を持つ

## 3. 規則の書き方

完了条件の規則（`gate-checker/rules/stage-<n>.json`）のキーを示す。型の正は `gate-checker/src/types.ts`。

### 段階 1・2 から使うキー

| キー | 内容 |
|---|---|
| `stage` / `gate` / `title` | 段階番号、判定記録の ID、判定名 |
| `scan` | ID を検出するファイルの glob |
| `artifacts[]` | Markdown の成果物 |
| `gherkin[]` | `.feature` の検査 |
| `definitions[]` | ID の種類と、それを定義する文書の glob |
| `consistency[]` | 表の行ごとの ID の整合 |
| `coverage[]` | ID の対応 |
| `record` | 判定記録の検査（`--record` のとき） |

- `artifacts[]` の項目
  - `path`、`template`、`subitem`
  - `required` または `requiredWhen`（別ファイルの `- キー: 値` が一致するときだけ必須）
  - `sections`（必須節）
  - `tables`（節、必須列、空欄を許さない列、最小行数、列の値の網羅、列ごとに許す値）
  - `fields`（`- キー: 値` の値の候補と形式）
  - `sourceSection`（パスの存在を検査する節）
- `gherkin[]` の項目: `files`、Feature と Scenario で定義する ID の種類、ファイル名との一致、最小の Scenario 数、必要なステップの種類
- `consistency[]` の項目: `file` の節 `section` の表の各行で、`keyColumn` の ID の定義範囲に、`valueColumn` の `valueKind` の ID が書かれていること。`subitem` は、`--subitem` で絞るときの小項目
- `coverage[]` の項目: `each`（対象の種類）に対し、`referencedIn` と `inSection`（どこかで参照されている）か、`contextReferences`（定義の範囲に別の種類の参照がある）。`severity` で警告にできる
- `record` の項目: `artifacts[]` と同じ項目と、`decisionKey`、機械チェックの合格を前提とする判定の値

### 段階 3〜6 で足したキー

[gates.md](./gates.md) の「段階 3〜6 に共通の検査」と段階 3〜6 の完了条件を、宣言で表すためのキー。

| キー | 内容 |
|---|---|
| `inputs[]` | 段階が使う入力記録 |
| `definitions[].from` | `"inputs"` なら、`files` の glob を入力記録の固定先の中で探して、定義と参照を読む |
| `scopes` | 名前付きの ID の集合 |
| `coverage[].scope` | `each` の ID を、`scopes` の集合に絞る |
| `coverage[].files` | 各 ID に、名前がその ID のファイル（例: `docs/03-ui/screens/SCR-<n>.md`）があること |
| `coverage[].inColumn` | `referencedIn` の参照を、その列（Markdown の表の見出し）のセルの中に限る |
| `artifacts[].files` | ID ごとに分けた Markdown の成果物（glob）。各ファイルに同じ検査を行い、ファイル名の ID が定義されていることを検査する |
| `artifacts[].blocks` | 節ごとに要るコードブロック |
| `tables[].kinds` | 列ごとに、値に含まれるべき ID の種類（例: 「出所」に `US` か `US-AC`） |
| `tables[].kindsOrValues` | 列ごとに、`kinds` の ID の代わりに書いてよい値（セル全体が一致すること。例: 「core の既定」） |
| `tables[].none` | 表を置かず、節の本文をこれらの語のどれかで始めてよい（[gates.md](./gates.md) の「表を置かない節」） |
| `tables[].perSubsection`、`blocks[].perSubsection` | `section` の直下の各節に、それぞれ表・コードブロックがあること |
| `json[]` | JSON の成果物 |
| `tokens[]` | デザイントークン（Design Tokens Community Group の Format Module 2025.10 の JSON） |
| `tables[].rowValues` | 列の値で選んだ行の、別の列の値の候補と、始めてはいけない語 |
| `tables[].rowsFrom` | 表の行の数を、別ファイルの表のセルの数とそろえる |
| `tables[].paths` | 列の値（インラインコードで書いたものを含む）のパスが存在すること |
| `fields[].inColumn` | フィールドの値が、同じ文書の節の表の列の値のどれかであること |
| `openapi[]` | OpenAPI の YAML |
| `gateOnly` | 判定でだけ行い、`--subitem` では行わない |

- `inputs[]` の項目: `path`、宣言した小項目 `subitem`、必須の入力 `required`（「入力」の値）。固定先を取得し、入力記録の検査を行う
- `scopes` の作り方
  - 表から集める: `file`、`section`、`column`（`from` が `"inputs"` なら固定先の文書）
  - 行の値で絞る: `where`（列 `column` の値が `equals` の行だけ。例: MVP スライスの「MVP」が「含む」の行の `US`）
  - 行の参照で絞る: `referencing`（列 `column` に集合 `scope` の ID がある行だけ。例: MVP のストーリーを参照する行の `SCR`）
  - 子の ID: `childrenOf`（集合の各 ID の子。例: `US` の `US-<n>-AC<m>`）
  - どの作り方でも、集める ID の種類を `kind` に書く
- `artifacts[].blocks` の項目: `section`、`language`（言語）、`firstWord`（最初の語）、`perSubsection`（例: シーケンスの各節に `mermaid` の `sequenceDiagram`）
- `json[]` の項目
  - `files`（glob）、`minFiles`（既定 1）
  - `nameKey`（値をファイル名と一致させるキー）
  - `pathKeys`（値のパスの存在を検査するキー）
  - `keysMatch`（オブジェクトのキーの集合を、表の列の値とそろえる。`key`、`file`（`{id}` はファイル名の ID）、`section`、`column`）
  - `valuesMatch`（オブジェクトの各値のキーの集合を、表の列の値（`<名前>[].<項目>` は `<名前>`）とそろえる。`<名前>[].<項目>` を持つ名前の値は、各要素のキーの集合がその項目の集合と同じ配列であること。`key`、`file`、`section`、`column` は `keysMatch` と同じ）
- `tables[].rowValues` の項目: `key`（対象の行。列 `column` の値が `equals` の行）、`column`（検査する列）、`oneOf`（値の候補）、`notStartsWith`（始めてはいけない語）
- `tables[].rowsFrom` の項目: `file`、`section`、`key`（列 `column` の値が `equals` の行）、`column`（数を書いた列）。数が読めなければ検査しない
- `tokens[]` の項目
  - `files`（必須のファイル）、`listedIn`（この表の列に書いたパスのファイルも検査する。`file`、`section`、`column`）、`template`、`darkTemplate`
  - `required`（必須の名前 `name`（例: `color.background`）と型 `type`）、`contrast`（配色の組。`foreground`、`background`、比の基準 `min`。基準以上で合格）
  - `dark`（暗い配色のファイル。`suffix`（`.dtcg.json` を置き換える名前の末尾）、`when`（`rowsFrom` と同じ形のセルと、要るときの値 `equals`）、`required`（必須の名前））
  - 検査: JSON の構文、トークンとグループの名前、型（トークンか親のグループの `$type`。参照なら参照先の型）と値の形、参照（`{グループ.トークン}` と、同じファイルの `$ref` の JSON Pointer）の解決と循環、必須の名前と型、配色の組のコントラスト比（WCAG 2.2 の相対輝度。丸めない）
  - 比を計算できる色空間は `srgb`、`srgb-linear`、`hsl`、`hwb`。ほかの色空間と alpha が 1 未満の色は、理由を書いて不合格にする。グループの `$extends` には対応せず、不合格にする
- `openapi[]` の項目: `path`、`idKind`（操作の `x-ccsdd-id` の ID の種類。全操作にちょうど 1 つ）、`refKinds`（`x-ccsdd-refs` に 1 つ以上要る ID の種類）、`requiredResponses`（全操作の `responses` に要るステータス。例: `"500"`）。`x-ccsdd-id` を定義、`x-ccsdd-refs` を参照として読み、操作が定義の範囲になる（`consistency[]` で使う）
- `gateOnly` を付けられるのは、`artifacts[]`、`tables[]`、`fields[]`、`coverage[]`、`consistency[]`

### 規則を変えるとき

1. [gates.md](./gates.md) の完了条件を、設計 PR で直す
2. 規則と、対応するテンプレート（`templates/`）を、実装 PR で合わせて直す

- テンプレートと規則のずれは `gate-checker/test/templates.test.ts` が検出する

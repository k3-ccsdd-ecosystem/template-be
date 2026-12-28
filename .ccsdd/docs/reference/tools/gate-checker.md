# gate-checker リファレンス

gate-checker の使い方、結果の形式、完了条件の規則の書き方を示す。完了条件の設計は [gates.md](../process/gates.md) が正で、この文書はその実装の説明。

結論: gate-checker は、段階番号と対象のリポジトリを受け取り、`gate-checker/rules/stage-<n>.json` の規則で成果物を検査して、結果を `gates/gate-<n>.result.json` に書く。規則は宣言で書き、gate-checker のコードは段階に依存させない。

この文書の構成:

1. 使い方
2. 結果の形式
3. 規則の書き方

パスの書き方は [段階に共通の進め方](../process/common.md) の「パスの書き方」にある。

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
| `--record-state` | 判定記録の状態を 1 語で出す（[common.md](../process/common.md) の「判定記録が既にあるとき」）。検査はしない |
| `--subitem <ID>` | 小項目の機械チェック（[gates.md](../process/gates.md) の「全段階に共通の検査」の「小項目の機械チェック」）を行う |
| `--no-write` | 結果 JSON を書かない |
| `--json` | 結果 JSON を標準出力に出す |
| `--export-inputs <dir>` | 段階の入力記録の固定先を `<dir>` に取り出す。検査はしない |
| `--pr-body <file>`、`--issue <file>` | 実装の PR の本文の検査（[gates.md](../process/gates.md) の「PR ごとの検査」の「実装の PR の本文の検査」）を行う。成果物は検査しない |
| `--request-issues <file>` | `--pr-body` で、Issue のコメントの取り込みの行が指す依頼の Issue を渡す（gates.md の「実装の PR の本文の検査」の「依頼の取り込みの読み方」） |
| `--defs-root <path>` | `--pr-body` で、ID の解決に `<path>` の成果物の定義（入力記録の固定先を含む）も使う。`--root` と `<path>` のどちらかで定義されていれば解決とする。`<path>` は作業ブランチ `stage-<n>` の取り出し先（gates.md の「実装の PR の本文の検査」の本文の読み方） |
| `--defs-ref <ref>` | `--pr-body` で、ID の解決に、`--root` のリポジトリの git の ref `<ref>` の木の成果物の定義（入力記録の固定先を含む）も使う。`--root` と `<ref>` のどちらかで定義されていれば解決とする。`<ref>` は `git fetch` の後のリモートの作業ブランチ（例: `origin/stage-<n>`）。実装ループの skill が PR を出す前の検査に使う（L399） |
| `--pr-check` | PR ごとの成果物と判定記録の検査と、判定の後の成果物の変更の検査を行う（下の「PR ごとの検査」）。`--stage` は要らない |
| `--base <rev>` | `--pr-check` の差分の起点。PR では base の先端（`refs/pull/<n>/merge` の checkout では `HEAD^1`）、main への push では push の前のコミット |
| `--branch <name>` | `--pr-check` で、PR を出すブランチ（`stage-<n>` ならその段階も検査する） |
| `--main` | `--pr-check` で、main への PR（判定の後の成果物の変更を検査する） |
| `--github` | `--pr-check` で、GitHub Actions の注釈（`::warning::`、`::error::`）を出し、環境変数 `GITHUB_STEP_SUMMARY` のファイルに要約を足す |
| `-h`、`--help` | 使い方を表示する |
| `-v`、`--version` | バージョンを表示する |

- `--pr-body`、`--export-inputs`、`--record`、`--subitem` は同時に指定できない
- `--defs-root`、`--defs-ref`、`--request-issues` は `--pr-body` とだけ使う。`--defs-root` と `--defs-ref` は同時に指定できない。`<path>` がディレクトリでないときと、`<ref>` のコミットを読めないとき（`--root` が git の作業ツリーでないときを含む）は終了コード 2
- `--defs-ref` は、`<ref>` の木を一時ディレクトリに取り出して定義を読み、検査の後に消す。作業ツリーとブランチは変えない
- `--pr-check` は `--base` が必須で、`--stage`、`--record`、`--subitem`、`--no-write`、`--export-inputs`、`--pr-body`、`--issue`、`--request-issues`、`--defs-root`、`--defs-ref` と同時に指定できない。`--base`、`--branch`、`--main`、`--github` は `--pr-check` とだけ使う
- `--subitem` では結果 JSON を書かない。各小項目の skill が自分の成果物を確かめるのに使う
- `--record-state` は `--stage` と `--root` とだけ使う。`origin/main` と `HEAD` の `gates/gate-<n>.md` を比べ、`none`（どちらにも無い）、`merged`（`origin/main` にあり、`HEAD` と同じ）、`changed`（`HEAD` にあり、`origin/main` に無いか違う）、`removed`（`origin/main` にあり、`HEAD` に無い）のどれかを出す。取得はしない
- `--issue` の `<file>` は、`gh issue view <番号> --json number,title,body` の出力。`comments` も足した出力（`--json number,title,body,comments`）なら、依頼の取り込みの行も検査する
- `--request-issues` の `<file>` は、依頼の Issue ごとの `gh issue view <番号> --json number,title,state,url` の出力の配列。取り込みの行の無いときは `[]`。`--issue` のコメントに取り込みの行があって `--request-issues` が無いときは、行の指す依頼の Issue を解決できずに不合格になる。配列でない、項目が足りないときは終了コード 2

### 終了コード

| 終了コード | 検査（`--export-inputs` 以外） | `--export-inputs` |
|---|---|---|
| 0 | 合格 | すべて取り出せた |
| 1 | 不合格 | 取り出せない固定先がある |
| 2 | 引数・規則の誤り | 引数・規則の誤り（段階の規則に入力記録が無いときを含む） |

- 取り出せない固定先: 入力記録が無い、行の形が正しくない、コミットを取得できない、パスが無い
- `--pr-check` は、失敗にする段階か判定の後の成果物の変更があれば 1、警告（再判定が要る段階）だけなら 0、git のリポジトリでない・`--base` が無いなどは 2
- `--record-state` は、状態を出せれば 0、git のリポジトリでない・`origin/main` が無いなどは 2

### PR ごとの検査

`--pr-check` は、[gates.md](../process/gates.md) の「PR ごとの検査」の成果物と判定記録の検査と、判定の後の成果物の変更の検査を行う。雛形の CI は、差分の起点、PR を出すブランチ、main への PR かを渡して呼ぶ。

```bash
# PR（actions/checkout は refs/pull/<n>/merge を取り出し、HEAD^1 が base の先端。履歴が要るので fetch-depth: 0）
node .ccsdd/gate-checker/dist/gate-check.mjs --pr-check --base HEAD^1 --branch "$HEAD_REF" --main --github --root .
# main への push
node .ccsdd/gate-checker/dist/gate-check.mjs --pr-check --base "$BEFORE" --github --root .
```

1. 検査する段階: 作業ツリーに判定記録 `gates/gate-<n>.md` がある段階と、`--branch` が `stage-<n>` ならその段階
2. 変えた段階: `--base` と HEAD の分岐点から HEAD までの差分に、`docs/<段階番号 2 桁>-<英名>/` か `gates/gate-<n>.md`・`gates/gate-<n>.result.json` のファイルがある段階
3. 検査する段階ごとに `--record` と同じ検査を行い、不合格なら、変えた段階と `--branch` の段階は失敗、ほかは警告（再判定が要る段階）にする。完了条件の規則が無い段階は失敗
4. `--main` では、分岐点に判定記録がある段階の `docs/<段階番号 2 桁>-<英名>/` を変え、`gates/gate-<n>.md` を変えていなければ失敗（指摘のコード `pr.rejudge.required`）。規則が `afterGate` で宣言した判定の後に作る成果物（12-3 リリース記録）の変更は数えない

- 結果は標準出力に出し、ファイルに書かない（`--json` では段階ごとの結果を含む JSON）
- `--github` の注釈: 警告は `::warning title=再判定が要る段階: GATE-<n>::…`、失敗は `::error title=GATE-<n> が不合格::…`、判定の後の成果物の変更は変えたファイルを `file` にした `::error`。不合格の段階の検査の詳細は `::group::` でまとめる。注釈はチェックの結果に含まれ、ワークフローの実行の要約と PR の Checks に出る。要約（`GITHUB_STEP_SUMMARY`）は、ワークフローの実行の要約のページに段階ごとの表で出る

### 固定先の取得と取り出し

- 入力記録のある段階（3〜7）では、固定先のコミットが手元の git に無ければ `git fetch https://github.com/<リポジトリ>.git <コミット>` で取得する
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
- 判定が「省略」（規則の `record.decisionsOmitted`）の `record` では、`checks` は判定記録の検査だけで、`artifactsPassed` は `true`、`passed` は判定記録の検査の合否、`ids` は空
- `checks` の各要素は、`id`、`title`、`subitem`（成果物と判定記録の検査だけ）、`target`、`status`（`pass` / `fail` / `skip`）、`reason`、`findings`（`code`、`severity`、`message`、`file`、`line`）を持つ

## 3. 規則の書き方

完了条件の規則（`gate-checker/rules/stage-<n>.json`）のキーを示す。型の正は `gate-checker/src/types.ts`。

- 種類 app のリポジトリにだけ配る段階 6・7・12 の規則（app 用の規則）は、`gate-checker/rules-app/stage-<n>.json` に、全種類の規則と同じ名前で置く。段階 6・7 のキーは全種類の規則と同じで、検査を外すだけ。段階 12 は、計画とリリース記録の表が違うため、キーの一部を差し替える。外す検査は [gates.md](../process/gates.md) の「段階 3〜7 に共通の検査」の「種類 app の規則」に、段階 12 で差し替える検査は同じ文書の「段階 12 の完了条件」の「種類 app の完了条件」にある。差し替えるキーの名前は、core の試験 `gate-checker/test/rules-app.test.ts` の `REPLACED` にある。製品リポジトリでは、全種類の規則と同じ `.ccsdd/gate-checker/rules/` に配られる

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
- `record` の項目: `artifacts[]` と同じ項目と、`decisionKey`、機械チェックの合格を前提とする判定の値、`decisionsOmitted`（段階を行わない判定の値の配列。例: `["省略"]`）、`handoff`（「引き渡し物」に要るパス。段階の文書の「判定と引き渡し物」の表と同じ並び。app 用の規則では、段階の文書の「アプリのリポジトリでの読み替え」に引き渡し物の表があれば、その表と同じ並び。試験が、全種類の規則と app 用の規則のどちらも、表との一致を確かめる）
- `record` の判定記録の判定が `decisionsOmitted` の値のとき（[gates.md](../process/gates.md) の「判定記録」の「省略の判定記録」）、`--record` と `--pr-check` は、判定記録の記入欄の残り、ツール呼び出しの記法のタグだけの行、題、`fields`、`decisionKey` の箇条の数（下の項目）だけを検査し、`sections`、`tables`、引き渡し物の網羅と「対象」のコミット（下の項目）、段階の成果物・入力記録・ID の検査、`previous` を行わない。判定記録の検査の ID とタイトルは、ほかの値のときと同じ
- `record` の検査は、規則の項目のほかに次を確かめる（[gates.md](../process/gates.md) の「判定記録」）
  - `decisionKey` の箇条（`- 判定: <値>` の行）が判定記録の中に 2 つ以上あれば `record.decision.multiple`（エラー）。コードブロックの中と HTML コメントの中は数えない。判定の値は最初の箇条で読む。判定の値によらず確かめる
  - 「引き渡し物」の「パス」の列に `handoff` のパスがすべてある（`record.handoff.missing`。末尾の `/` と `` ` `` の有無は問わない）
  - 「対象」の「コミット」の列のコミットが HEAD の履歴にあり（`record.target.commit`）、そのコミットと作業ツリー（未追跡のファイルを含む）の間で `docs/<段階番号 2 桁>-<英名>/` に差が無い（`record.target.changed`）。`--root` が git の作業ツリーのトップでないとき（git の管理外、別のリポジトリの中のディレクトリ）と、コミットが 1 つも無いリポジトリでは確かめない

### 段階 3〜6 で足したキー

[gates.md](../process/gates.md) の「段階 3〜7 に共通の検査」と段階 3〜6 の完了条件を、宣言で表すためのキー。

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
| `tables[].kindsOrPatterns` | 列ごとに、`kinds` の ID の代わりに、値に含まれていればよい形（正規表現。セルの一部に一致すればよい。例: 画面仕様の「状態ごとの見え方」の「出所」の `人の指示（#[1-9][0-9]*）`） |
| `tables[].none` | 表を置かず、節の本文をこれらの語のどれかで始めてよい（[gates.md](../process/gates.md) の「表を置かない節」） |
| `tables[].perSubsection`、`blocks[].perSubsection` | `section` の直下の各節に、それぞれ表・コードブロックがあること |
| `json[]` | JSON の成果物 |
| `tokens[]` | デザイントークン（Design Tokens Community Group の Format Module 2025.10 の JSON） |
| `tables[].patterns` | 列ごとに、値が合うべき形（正規表現。どれか 1 つに合えばよい。例: 評価結果の修正点の「Issue」の `#<番号>` か Issue の URL） |
| `tables[].rowValues` | 列の値で選んだ行の、別の列の値の候補と形、始めてはいけない語 |
| `tables[].warnRows` | 列の値で選んだ行ごとに、別の列の値を添えて警告を出す（例: 評価結果の見送った修正点） |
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
- `tables[].rowValues` の項目: `key`（対象の行。列 `column` の値が `equals` の行）、`column`（検査する列）、`oneOf`（値の候補）、`notStartsWith`（始めてはいけない語）、`pattern`（値が合うべき形。正規表現）
- `tables[].warnRows` の項目: `key`（対象の行。列 `column` の値が `equals` の行）、`columns`（警告に添える列）、`message`（警告の見出し）。指摘のコードは `table.row.warning`、重大度は警告
- `tables[].rowsFrom` の項目: `file`、`section`、`key`（列 `column` の値が `equals` の行）、`column`（数を書いた列）。数が読めなければ検査しない
- `tokens[]` の項目
  - `files`（必須のファイル）、`listedIn`（この表の列に書いたパスのファイルも検査する。`file`、`section`、`column`）、`template`、`darkTemplate`
  - `required`（必須の名前 `name`（例: `color.background`）と型 `type`）、`contrast`（配色の組。`foreground`、`background`、比の基準 `min`。基準以上で合格）
  - `dark`（ダークモードのファイル。`suffix`（`.dtcg.json` を置き換える名前の末尾）、`when`（`rowsFrom` と同じ形のセルと、要るときの値 `equals`）、`required`（必須の名前））
  - 検査: JSON の構文、トークンとグループの名前、型（トークンか親のグループの `$type`。参照なら参照先の型）と値の形、参照（`{グループ.トークン}` と、同じファイルの `$ref` の JSON Pointer）の解決と循環、必須の名前と型、配色の組のコントラスト比（WCAG 2.2 の相対輝度。丸めない）
  - 比を計算できる色空間は `srgb`、`srgb-linear`、`hsl`、`hwb`。ほかの色空間と alpha が 1 未満の色は、理由を書いて不合格にする。グループの `$extends` には対応せず、不合格にする
- `openapi[]` の項目: `path`、`idKind`（操作の `x-ccsdd-id` の ID の種類。全操作にちょうど 1 つ）、`refKinds`（`x-ccsdd-refs` に 1 つ以上要る ID の種類）、`requiredResponses`（全操作の `responses` に要るステータス。例: `"500"`）。`x-ccsdd-id` を定義、`x-ccsdd-refs` を参照として読み、操作が定義の範囲になる（`consistency[]` で使う）
- `gateOnly` を付けられるのは、`artifacts[]`、`tables[]`、`fields[]`、`coverage[]`、`consistency[]`、`generated[]`

### 段階 7 で足したキー

[gates.md](../process/gates.md) の「段階 7 の完了条件」を、宣言で表すためのキー。

| キー | 内容 |
|---|---|
| `tables[].ears` | 列ごとに、値が EARS の型（gates.md の「EARS の型」）に合うこと。合わない値は `table.cell.ears`（エラー）で、合わない理由を添える。空欄と記入欄の残りは、この検査では報告しない |
| `tables[].pending` | `none` と同じく、表を置かず節の本文をこれらの語のどれかで始めてよい。`--subitem` では受け付け、判定では `table.pending`（エラー）にする（例: 非機能要件書の「未決定」） |

- 表を置かない節の判定でだけの不合格を `pending` で表すのは、`gateOnly` の表の規則が表の無い節を検査しない（表の欠落は通常の検査が報告する）ため。`perSubsection` と合わせると、`none` と `pending` は直下の各節で見る

### 段階 8 で足したキー

[gates.md](../process/gates.md) の「段階 8 の完了条件」を、宣言で表すためのキー。

| キー | 内容 |
|---|---|
| `tables[].valuesFrom` | 列 `column` の値として、別ファイルの表の列（`from` の `file`、`section`、`column`）の全値（前後の `` ` `` を外したもの）が現れること。無い値は `table.coverage.missing`（エラー） |
| `tables[].dirs` | 列 `column` の値（`<parent>/<名前>/`。前後の `` ` `` は外す）と、リポジトリの `parent` の直下のディレクトリ（`.` で始まるものを除く）をそろえる。値のディレクトリが無ければ `table.dir.missing`、値に無いディレクトリは `table.dir.unlisted`（ともにエラー） |
| `tables[].rowValues[].input` | 行の値（前後の `` ` `` を外したもの）が、入力記録の「入力」がこの名前の行のコミットと同じこと。違えば `table.cell.input`（エラー）。`inputs` の無い段階では使えない |
| `coverage[].inBlock` | `referencedIn` の参照を、コードブロックの中に限る |
| `coverage[].definedIn` | 逆向きの検査。`referencedIn`（`inSection`・`inColumn`・`inBlock` で絞る）にある `each` の参照のそれぞれが、`definedIn` の `file` の節 `section` で定義されていること。無ければ `id.coverage`（エラー）。`referencedIn` と合わせて使う |

- `dirs` はリポジトリのディレクトリを読むため、成果物だけで合否を決める `--subitem` では、`gateOnly` を付けて判定でだけ行う（例: 段階 8 の「全モジュールが一覧にある」「一覧のモジュールがある」）

### 段階 1〜8 の縦断で足したキー

段階 1〜8 の縦断で直した完了条件（[decisions-local.md](../../explanation/decisions-local.md) の L313、L318、L321）を、宣言で表すためのキー。

| キー | 内容 |
|---|---|
| `fields[].input` | フィールドの値（前後の `` ` `` を外したもの）が、入力記録の「入力」がこの名前の行のコミットと同じこと。違えば `field.input`（エラー）。`inputs` の無い段階では使えない（例: 段階 6 の「E2E の be が固定先」） |
| `generated[]` | 生成物の先頭の `生成元: <リポジトリ> <コミット> <パス>` の行が、入力記録の「入力」が `input` の行のリポジトリ、コミット、パスと同じこと（例: 段階 6 の「API の型の生成元が固定先」） |

- `generated[]` の項目: `id`、`title`、`subitem`（生成物を作る小項目。`--subitem` で選べる小項目にはならない）、`path`（生成物）、`input`（入力記録の「入力」）、`gateOnly`。`inputs` の無い段階では使えない
- `generated[]` の指摘（すべてエラー）: 生成物が無い（`generated.missing`）、先頭の 20 行に `生成元:` の行が無い（`generated.source.missing`）、生成元が入力記録の行と違う（`generated.source.mismatch`）。入力記録に `input` の行が無ければ検査しない（入力記録の検査が報告する）
- 判定記録の「判定者」の GitHub アカウントの形（[gates.md](../process/gates.md) の「判定記録」）は、`record.fields` の `pattern` で表す。合わなければ `field.invalid`

### 段階 9 で足したキー

[gates.md](../process/gates.md) の「段階 9 の完了条件」を、宣言で表すためのキー。

| キー | 内容 |
|---|---|
| `previous` | 同じリポジトリの前の段階の検査（判定でだけ行う。検査の ID は `previous`）。`record`（`stage`、`decisions`）は、判定記録 `gates/gate-<stage>.md` があり判定が `decisions` のどれかであること。無ければ `previous.record.missing`、違えば `previous.record.decision`。`passing`（段階番号の配列）は、各段階の完了条件の検査（判定記録を含む。PR ごとの検査と同じ形）が合格であること。不合格なら `previous.failed`（すべてエラー）。この段階より前の段階だけを書ける |
| `tables[].dirs.alsoListedIn` | `dirs` の「各ディレクトリが値にある」の検査で、別ファイルの表の列（`file`、`section`、`column` の配列）の値も一覧とみなす（例: 監視のモジュールは SLI 定義かアラート一覧にあればよい） |
| `tables[].dirs.unlisted` | `false` なら、`dirs` の「各ディレクトリが値にある」の検査をせず、値のディレクトリがあることだけを見る（既定は `true`） |
| `artifacts[].headings` | 節 `section` の直下に、見出しが `pattern`（正規表現）に合う節が 1 つ以上あること。無ければ `section.heading.missing`（エラー） |
| `coverage[].inHeading` | `referencedIn` の参照を、この正規表現に合う見出しの行に限る。最初の捕捉グループがその ID であること（例: Runbook の `初動: ALT-<n>`） |

- `previous` は前の段階の検査をすべて動かすため、`--subitem` では行わない

### 段階 10 で足したキー

[gates.md](../process/gates.md) の「段階 10 の完了条件」を、宣言で表すためのキー。

| キー | 内容 |
|---|---|
| `tables[].noneKinds` | `none` の語で始めた節の本文に、これらの種類の ID が 1 つ以上あること。無ければ `table.none.kind`（エラー）。`none` と合わせて使う（例: 連携先の「なし（理由）」の根拠の `CST`） |
| `tables[].lookup` | 列 `column` の値（前後の `` ` `` を外したもの。`skip` の値の行を除く）が、同じ文書の節 `section` の表の列 `key` にあること。無ければ `table.lookup.missing`（エラー）。`inputs`（引いた行の列 → 入力記録の「入力」）があれば、引いた行のその列の値が入力記録の行のコミットと同じこと。違えば `table.cell.input`（エラー） |
| `artifacts[].companions` | 成果物と一緒に要るファイル（`path`）。`section` と `column` があれば、`path` の `{id}` を、その節の表の列の各値に置き換えたパスのそれぞれ。無ければ `file.companion.missing`（エラー。例: 負荷試験のシナリオごとのスクリプト） |
| `scopes[].emptyWithoutTable` | 表から作る集合で、節に列のそろった表が無ければ（「該当なし」「なし（理由）」など）空の集合にする。文書か節が無いときは集合を決められない（`childrenOf` とは合わせられない） |
| `coverage[].inRow` | `referencedIn` の参照を、表の列 `column` の値（前後の `` ` `` を外したもの）が `equals` の行に限る（例: 解消した不具合のシナリオに、結果が合格の行がある） |

- `gateOnly` の表の規則の `patterns` に合わない値も、`allowedValues` と同じく `table.cell.gate`（エラー）にする。判定でだけ求める形（例: 上限に「未決定」が無い）を、`--subitem` で受け付ける形と分けて表すため
- `gateOnly` の表の規則の `lookup` は、引けない値を報告しない（判定でない規則が報告する）。`inputs` の照合だけを行う

### 段階 11 で足したキー

[gates.md](../process/gates.md) の「段階 11 の完了条件」を、宣言で表すためのキー。

| キー | 内容 |
|---|---|
| `tables[].inBlock` | 列 `columns` の値（前後の `` ` `` を外したもの）が、同じ文書の節 `section` のコードブロックの中にあること。無ければ `table.block.missing`（エラー。例: 要素の名前がデータフロー図にある） |
| `tables[].memberOf` | 列 `column` の値が、`from` のどれかの表（`file` を省くと同じ文書）の列の値にあること。無ければ `table.cell.unknown`（エラー。例: 送り手が「要素」にある） |
| `tables[].uniqueRows` | 列 `columns` の値の組が表の中で重ならないこと。重なれば `table.row.duplicate`（エラー） |
| `tables[].expectedRows` | `from` の表の各行の列 `column` の値と、その行の列 `by` の値ごとの `values` の各値の組が、この表の列 `columns` の行にあること。無ければ `table.row.missing`（エラー。例: 要素の種類ごとに検討する STRIDE の種類） |
| `tables[].refRows` | 列 `column` の `idKind` の ID ごとに、別の表の列 `key` でその ID の行を引き、`same`（この表の列 → 引いた行の列）の値が同じこと。違えば `table.cell.mismatch`（エラー）。引けない ID は飛ばす |
| `tables[].lookup.after` | 引いた行の列 `column` の日時（`YYYY-MM-DD HH:MM`）が、同じ文書の節 `section` の表の列 `of` の日時のどれよりも後であること。違えば `table.cell.order`（エラー。例: 再試験の実行が対策の適用の後） |
| `tables[].rowValues[].sameAs` | 行の値が、別ファイルの表のセルの値と同じこと。違えば `table.cell.mismatch`（エラー）。セルが無ければ、元の文書の検査が報告する |
| `coverage[].inColumn`（配列） | `referencedIn` の参照を、配列のどれかの列のセルに限る |
| `countermeasures` | 対策の案の選択と置き場。`choice`（小項目 11-4）は、判断が `chosen` の行の案が案の表の同じ脅威にあり（`choice.missing`）、置き場が `unselectable` でない（`choice.unselectable`）こと。`report`（11-8）は、選んだ案の置き場が `exempt` でない行の `links` の列が正規表現に合う（`choice.link`）こと。`modules`（判定でだけ）は、選んだ案と `places` の置き場のディレクトリがあり（`module.missing`）、`unlisted` の直下のディレクトリがそのどれかで（`module.unlisted`）、`resource.in` の置き場に `resource.type` のリソースがある（`module.resource`）こと。どれもエラー |
| `ignoreFile` | 脆弱性スキャンの除外のファイル（`.trivyignore.yaml`）。YAML として読め、種類が `misconfigurations` か `vulnerabilities` で、各項目に `id` があり、`expired_at` が引用符なし（`ignore.format`）、`statement` が `idKind` の ID で始まり（`ignore.statement`）、その ID の判断が `allowed` のどれかで（`ignore.decision`）、`expired_at` が `expiry` のセルと同じ（`ignore.expiry`）こと。どれもエラー。ファイルが無ければ検査しない（`skip`） |

- `countermeasures` の検査の ID は `countermeasures:choice`、`countermeasures:report`、`countermeasures:modules`、`ignoreFile` の検査の ID は `ignore:<id>`。`--subitem` では、その小項目の検査だけを行う（`countermeasures:modules` は行わない）

### 段階 12 で足したキー

[gates.md](../process/gates.md) の「段階 12 の完了条件」を、宣言で表すためのキー。

| キー | 内容 |
|---|---|
| `artifacts[].afterGate` | 判定の後に作る成果物（`path` の 1 ファイル。例: 12-3 リリース記録）。ファイルが無ければ検査しない。判定記録の「対象」との差（`record.target.changed`）と、PR ごとの判定の後の成果物の変更（`pr.rejudge.required`）に数えない（L377） |
| `tables[].rowValues[].inColumn` | 値（前後の `` ` `` を外したもの）が、表の列（`file` を省くと同じ文書）の値のどれかであること。無ければ `table.cell.unknown`（エラー。例: 環境が 8-2 の「環境」にある） |
| `tables[].rowValues[].dir` | 値で `{value}` を置き換えたディレクトリがあること。無ければ `table.dir.missing`（エラー。例: `envs/{value}/`） |
| `tables[].rowValues[].history` | 値が、入力記録 `file` の「更新履歴」で「入力」に `input` を含む最後の行の旧コミットと同じこと（旧コミットが 40 桁でなければ「—（初回）」）。違えば `table.cell.history`（エラー。例: 前の版に戻すの fe と be） |
| `tables[].rowValues[].exempt` | `inColumn`、`dir`、`history`、`sameAs` を確かめない値（例: 「未決定」） |
| `tables[].rowValues[].severity` | `oneOf` と `pattern` に合わないときの重大度。`warning` なら `table.cell.warning`（警告。合否を変えない。例: 実施の結果が不合格） |
| `scopes[].where.startsWith` | 列 `column` の値がこの語で始まる行だけを範囲にする（`equals` と同じく `where` の中に書く。例: 「段階 12（」） |
| `previous.pinned` | 入力記録 `file` の「入力」が `rows[].input` の行の固定先のコミットに、`rows[].stages` の各段階の `gates/gate-<n>.md` があり、判定が `decisions` のどれかであること。無ければ `previous.pinned.missing`、取得できなければ `previous.pinned.unavailable`、違えば `previous.pinned.decision`（どれもエラー。例: 段階 12 の段階 1〜6。L376） |
| `workflow` | 手順とデプロイの workflow の整合（L375）。`file` の節 `section` の表の行を列 `operation` の値で起動・承認・疎通に分け、`workflowFrom` の列の値の中の `….yml` を YAML として読み、起動の行の入力の名前の集まりが `on.workflow_dispatch.inputs` と同じ（`workflow.inputs`）、承認の行の job の集まりが `environment` を持つ job と同じ（`workflow.approvals`）、疎通の行の job がある（`workflow.job.missing`）こと。`environment` は、起動の行のその入力の値が範囲の環境のセルと同じこと（`workflow.environment`） |
| `release` | 判定の後の実施の記録（L377、L378）。`file` が無ければ検査しない。表の `commit` の行のコミットが HEAD の履歴にあり（`release.commit`）、そのコミットの `record` の判定が `decisions` のどれかで（`release.record.missing`、`release.record.decision`）、`same` と `inputs` の各行がそのコミットの文書のセルと同じ（`release.mismatch`。セルが無ければ `release.source.missing`）こと。`runUrl` の行の URL は、origin が GitHub ならそのリポジトリの実行の URL であること（`release.run.repo`） |

- `workflow` の検査の ID は `workflow:<id>`、`release` の検査の ID は `release:<id>`。どちらも宣言した `subitem` の `--subitem` で行う
- `workflow` の指摘はほかに、workflow のパスの誤り（`workflow.path`、`workflow.missing`）、YAML の誤り（`workflow.parse`）、`workflow_dispatch` が無い（`workflow.dispatch`）、手順の行が無い（`workflow.step.missing`）
- `previous.pinned` は `previous` と同じく判定でだけ行う。`previous.passing` の段階の検査の結果は、1 回の検査（`--pr-check` の段階ごとの検査を含む）の中で段階ごとに 1 回だけ求めて使い回す

### 段階 9〜12 の縦断で足したキー

[gates.md](../process/gates.md) の完了条件のうち、段階 9〜12 の縦断で足した検査（[decisions-local.md](../../explanation/decisions-local.md) の L404、L406、L410、L412、L414）を、宣言で表すためのキー。

| キー | 内容 |
|---|---|
| `tables[].rowValues[].extract` | 値から、この正規表現の最初の捕捉グループ（前後の `` ` `` を外したもの）を取り出し、`inColumn`、`dir`、`history`、`sameAs`、`input`、`exempt` の値にする。合わなければ `table.cell.invalid`（エラー。例: ping の SLI の「計測方法」の `宛先: <確認>` が 8-2 の「疎通の確認」の「確認」にある。L406） |
| `artifacts[].noneTogether` | 節 `section` の本文が `none` の語のどれかで始まるとき、`sections` の各節の本文もその語で始まること。始まらなければ `table.none.required`（エラー）。そのとき `sections` の節の表の規則は行わない（例: 再試験結果の「対策の適用」が「なし（理由）」。L412） |
| `coverage[].skipWhenNone` | `file` の節 `section` の本文が `none` の語のどれかで始まるとき、その対応の検査を行わない（`skip`。例: 再試験をしないときの「全シナリオに再試験」。L412） |
| `coverage[].subitem` | その対応の検査を、小項目 `subitem` の機械チェック（`--subitem`）でも行う。使う成果物が、その小項目の成果物と判定済みの前の段階の成果物だけの検査に限る（gates.md の「小項目の機械チェック」の例外。例: 11-3 の「全コスト上限に比較」。L414）。`gateOnly` と併せて使えない |
| `countermeasures.finding` | 案の指摘の検査（小項目 `subitem`。L410）。案の表の列 `column` の値が、脅威が `scan` の表の列にあれば `found` のどれか、無ければ `other` であること。違えば `countermeasure.finding`（エラー）。`scan` の節が表でなければ（「なし（理由）」）、どの脅威も無いとみなす。列 `column` が無い古い成果物と、`scan` の文書・節が無いときは検査しない。`found`・`other` のどれでもない値は、表の `allowedValues` が報告する |
| `countermeasures.choice.unselectableFindings` | 判断が `chosen` の行の案の、`finding.column` の値がこれらのどれかなら `choice.finding`（エラー。例: 指摘が「残る」の案。L410）。`finding` と併せて使う |

- `countermeasures.finding` の検査の ID は `countermeasures:finding`
- 規則のキーを持たない成果物に共通の検査として、Markdown の成果物のコードブロックの外に、ツール呼び出しの記法のタグだけの行があれば `toolcall.remaining`（エラー。L404）。対象は、前後の空白のほかにタグ 1 つだけを持つ行で、タグの名前（`:` の前の接頭辞を除く）が `invoke`、`parameter`、`content`、`function_calls` のどれかの開きか閉じのタグ。HTML コメントの中は見ない

### 規則を変えるとき

1. [gates.md](../process/gates.md) の完了条件を、設計 PR で直す
2. 規則と、対応するテンプレート（`templates/`）を、実装 PR で合わせて直す

- テンプレートと規則のずれは `gate-checker/test/templates.test.ts` が検出する

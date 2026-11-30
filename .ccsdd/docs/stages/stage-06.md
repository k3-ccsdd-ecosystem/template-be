# 段階 6: FE 接続・結合

リポジトリ: fe。判定: GATE-6 結合完了。引き渡し物: ローカルで動く FE + BE。

この文書の構成:

1. 小項目の対応表（インプット、アウトプット、skill、機械チェック）と書く範囲
2. 作業の進め方
3. 判定と引き渡し物

パスの書き方は [gates.md](../gates.md) の冒頭と同じ（テンプレートは core の `templates/`、製品リポジトリでは `.ccsdd/templates/`）。

## 1. 小項目の対応表

「機械チェック」は判定 6-5 で gate-checker が行う検査（詳細は [gates.md](../gates.md) の 11 節）。段階 6 は新規・既存とも全小項目を行う。扱うのは段階 3 と同じ MVP の範囲。

| ID | 中項目 | 小項目 | インプット | アウトプット（置き場） | テンプレート | skill | agent | 機械チェック |
|---|---|---|---|---|---|---|---|---|
| 6-1 | 準備 | 入力の固定 | 5-8 判定記録、4-5 openapi.yaml、5-6 ローカル実行手順、5-4 実装済みコード（be） | 入力記録（`docs/06-integration/inputs.md`） | `common/inputs.md` | `ccsdd-inputs` | fe-developer | 入力記録の検査（必須の入力、固定先、参照する ID） |
| 6-2 | 作成 | 接続タスクの分解と Issue 起票 | 6-1 入力記録、3-7 動くモック | Issue（MVP の画面ごとに 1 件。題 `SCR-<n>: <要約>`、ラベル `stage-6`） | `common/issue.md` | `ccsdd-issues` | fe-developer | —（判定の PR で CI が段階の Issue の完了を検査） |
| 6-3 | 作成 | 実装ループ（API クライアントの生成とモックの置き換え） | 6-2 Issue | 接続済み FE（ソースコード。置き場は構成規約）、実装の PR（Issue ごと） | `common/pr.md` | `ccsdd-implement` | fe-developer | —（実装の PR ごとに CI がコードと PR 本文を検査） |
| 6-4 | 確認 | E2E 試験（受け入れ条件の自動化） | 6-3 接続済み FE、5-4 実装済みコード（6-1 の固定先）、2-2 ストーリー群（3-2 の固定先） | E2E 結果（`docs/06-integration/e2e-results.md`。ID: `E2E`）、E2E のステップの定義 | `fe/06-integration/e2e-results.md` | `ccsdd-integration` | fe-developer | 必須節、コマンド・対象コミット・実行日時、全 MVP 受け入れ条件に結果、結果の値、`E2E` の形式・重複・参照 |
| 6-5 | 判定 | 結合完了 | 6-4 E2E 結果 | 判定記録（`gates/gate-6.md`、`gates/gate-6.result.json`） | `common/gate.md` | `ccsdd-gate` | reviewer | 上記すべてと、MVP の全受け入れ条件の E2E が合格。CI では判定記録（`--record`）、コードの検査、E2E、段階の Issue の完了も |

- 6-1 の固定先（be）の読み方は段階 3 と同じ（[stage-03.md](./stage-03.md) の 1 節の注記）。5-4 実装済みコードのパスはリポジトリ全体（`.`）
- 2-2 ストーリー群は、段階 6 の入力記録に固定し直さず、段階 3 の入力記録（`docs/03-ui/inputs.md`）の固定先を使う

### 書く範囲

各小項目の成果物に書くこと・書かないこと。共通の原則は core の `claude/rules/documents.md` の「書く範囲」。どの小項目も MVP の範囲の外を書かない。入力から書けない節と表の欄は「該当なし（理由）」と書く。入力の語（ストーリー、画面名、項目名、操作の名前）はそのまま使い、括弧の言い換えや説明を足さない（L100）。

#### 6-1 入力記録

- 書くこと: be の GATE-5 の後の main のコミットで、4-5・5-4・5-6 の固定先（同じコミット）と、段階 6 で参照する ID（`API`）
- 書かないこと: 入力の内容の要約と転記

#### 6-2 Issue

- 書くこと: 画面ごとの依頼内容（その画面のデータ要求を、`x-ccsdd-refs` でそのデータ要求を参照する操作で満たす）、参照（リポジトリ、パス、コミット）、完了の条件（その画面がモックデータの代わりに API の応答を表示する、コードの検査の合格）、`Refs:`（`SCR`、`DRQ`、`API`）
- 書かないこと: 実装の方法の指定、他の画面の作業

#### 6-3 接続済み FE

- 書くこと: 固定した openapi.yaml から生成した API クライアント、その画面のモックデータの読み込みを API の呼び出しに置き換えるコード、応答とエラー応答（エラー規約の形）の表示、単体試験
- 書かないこと: openapi.yaml に無い呼び出し、BE のコード、他の画面、画面仕様に無い表示、依存とビルド・試験の設定、CI、成果物（`docs/`）

#### 6-4 E2E 結果

- 書くこと: MVP の受け入れ条件のステップの定義（`.feature` の文のとおりに画面を操作し、Then を確かめる）、実行したコマンド・fe と be のコミット・実行日時・受け入れ条件ごとの結果
- 書かないこと: `.feature` の変更と、受け入れ条件に無いシナリオ・確認、不合格の原因の推測（原因が分からなければ報告する）

## 2. 作業の進め方

段階 6 は be の GATE-5 の PR がマージされてから始める。fe リポジトリのルートで:

```bash
bash .ccsdd/scripts/run-stage.sh 6 6-1 "<組織>/<製品>-be"
bash .ccsdd/scripts/run-stage.sh 6 6-2
bash .ccsdd/scripts/run-stage.sh 6 6-3 "#<Issue 番号>"   # Issue ごとに 1 回。PR のマージの後に次の Issue
bash .ccsdd/scripts/run-stage.sh 6 6-4
bash .ccsdd/scripts/run-stage.sh 6 6-5
```

- 作業ブランチ: skill は `stage-6` に成果物を書き、小項目ごとにコミットして push する。始める前に、リモートに `stage-6` があれば取り込む
- 段階の開始: 6-1 は、fe の `git show origin/main:gates/gate-3.md` で GATE-3 の判定が、be の固定先のコミットで GATE-5 の判定が、Go か条件付き Go であることを確かめる。6-2 以降の skill は、作業ブランチに段階 6 の入力記録があることを確かめてから始める
- 6-2、6-3: Issue の起票と実装ループの進め方は段階 3 の 3-5、3-7 と同じ（ラベル `stage-6`、実装ブランチ `issue-<Issue 番号>`、`stage-6` への PR、1 つの PR をマージしてから次の Issue）
- 6-3: API クライアントは、雛形の `npm run generate:api` で 6-1 の固定先の openapi.yaml から生成する（openapi-typescript。D29）。生成物が無いか、生成物の元のコミットが固定先と違うときだけ生成する
- 6-4: 雛形の `npm run e2e` が、入力記録の固定先を `.ccsdd/inputs/` に取り出し（3-2 の `.feature`、6-1 の be）、be の依存を入れて BE と FE を起動し、試験を実行する（Playwright と playwright-bdd。D29）。ブラウザは 3-1 で入れてある
- 6-4 の不合格の対応: 原因が FE なら、skill がその画面の Issue を再び開き、6-3 で直す。原因が BE なら、skill が be のその操作の Issue（ラベル `stage-5`、題が `API-<n>:` で始まる）を `gh issue reopen --repo <be のリポジトリ> <番号> --comment "<不合格の受け入れ条件と、確かめた事実>"` で再び開く（新しい Issue を作らない。L106）。be の修正がマージされたら、6-1 に理由（Issue の URL）を渡して再び起動して固定先を更新し、6-4 をやり直す
- 6-4 の「実行日時」の形と取り方は [gates.md](../gates.md) の 10 節
- 6-4 を再び起動すると、skill は現在のインプットから E2E 結果を作り直して上書きする。同じ受け入れ条件には既存と同じ `E2E` の ID を使う。差分があればコミットし、無ければ「変更なし」と報告する（L107）

## 3. 判定と引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| ローカルで動く FE + BE（fe の実装済みコード） | `.` | 7-1 infra リポジトリの作成 |
| 入力記録（段階 6。結合した be のコミット） | `docs/06-integration/inputs.md` | 7-1 infra リポジトリの作成 |
| E2E 結果 | `docs/06-integration/e2e-results.md` | 10-2 外部結合試験シナリオの作成 |

- 受け取る infra のリポジトリは、これらをコピーせず入力記録にパスと GATE-6 のマージ後のコミットを固定して参照する

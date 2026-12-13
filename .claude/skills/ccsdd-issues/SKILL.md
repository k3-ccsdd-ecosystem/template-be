---
name: ccsdd-issues
description: 段階 3・5・6 の中項目「作成」の Issue の起票を行う。小項目 3-5 モック実装タスクの分解と Issue 起票（MVP の画面ごと、SCR-n、ラベル stage-3）、5-3 実装タスクの分解と Issue 起票（API の操作ごと、API-n、ラベル stage-5）、6-2 接続タスクの分解と Issue 起票（MVP の画面ごと、SCR-n、ラベル stage-6）。同じ ID の Issue があれば作らない。実装の Issue の起票を頼まれたときに使う。
argument-hint: "<小項目 ID: 3-5 | 5-3 | 6-2>"
metadata:
  ccsdd-stage: "3 5 6"
  ccsdd-subitems: "3-5 5-3 6-2"
---

# 実装の Issue の起票（小項目 3-5、5-3、6-2）

## 入力

- 引数: `$ARGUMENTS`。最初の語が小項目 ID。段階番号 n は小項目 ID の前半
- 対応表と書く範囲: `.ccsdd/docs/reference/process/stages/stage-<n を 2 桁>.md`。Issue の題・ラベル・本文の形: `.claude/rules/git-issue-pr.md` の「実装の Issue と実装の PR」
- テンプレート: `.ccsdd/templates/common/issue.md` → Issue の本文（`.ccsdd/runs/issue-body-stage-<n>-<ID>.md`。fe は 3-5 と 6-2 で同じ `SCR-<n>` の Issue を作るため、名前に段階を入れる。コミットしない）
- 守る規約: `.claude/rules/`（特に commands.md、ids.md、git-issue-pr.md、security.md）

## 書く範囲

- 3-5
  - 書くこと: 画面ごとの依頼内容、参照（リポジトリ、パス、コミット）、完了の条件（その画面の受け入れ条件がモックで再現すること、コードの検査の合格）、`Refs:`（`SCR`、`US`、`US-<n>-AC<m>`）
  - 書かないこと: 実装の方法の指定、他の画面の作業
- 5-3
  - 書くこと: 操作ごとの依頼内容、参照（openapi.yaml の操作、シーケンス、永続化設計のリポジトリ・パス・コミット）、完了の条件（応答が openapi.yaml のステータス・スキーマ・エラー応答に合う、シーケンスの順序で処理する、コードの検査の合格）、`Refs:`（`API`、`SEQ`、`ENT`）
  - 操作をまたぐ処理: 構成規約が求める、操作をまたぐ処理（例: 未定義の経路と想定外のエラーを、エラー規約の形で返す処理）の依頼と完了の条件（下の「対象をまたぐコード」）
  - 書かないこと: 実装の方法の指定、他の操作の作業
- 6-2
  - 書くこと: 画面ごとの依頼内容（その画面のデータ要求を、`x-ccsdd-refs` でそのデータ要求を参照する操作で満たす）、参照（リポジトリ、パス、コミット）、完了の条件（API に接続した起動でその画面が API の応答を表示し、モックの起動ではモックデータで動く、コードの検査の合格）、`Refs:`（`SCR`、`DRQ`、`API`）
  - 書かないこと: 実装の方法の指定、他の画面の作業

## 小項目ごとの対象

| 小項目 | 対象（1 件の Issue） | 題 | `Refs:` | 参照 |
|---|---|---|---|---|
| 3-5 | MVP の画面（`docs/03-ui/screens/SCR-<n>.md` ごと） | `SCR-<n>: <画面名> のモック` | その `SCR`、画面仕様の「出所」の `US-<n>-AC<m>` と、その `US-<n>` | 画面仕様、コンポーネント一覧 |
| 5-3 | openapi.yaml の操作（`x-ccsdd-id` ごと） | `API-<n>: <操作の summary>` | その `API`、その API を参照するシーケンスの `SEQ`、そのデータフローの `ENT` | openapi.yaml、シーケンス図・データフロー、永続化設計 |
| 6-2 | MVP の画面（`docs/03-ui/screens/SCR-<n>.md` ごと） | `SCR-<n>: <画面名> の API への接続` | その `SCR`、データ要求一覧で「画面」がその画面の `DRQ`、`x-ccsdd-refs` にその `DRQ` を持つ操作の `API` | 画面仕様、データ要求一覧、モックデータ、openapi.yaml（段階 6 の入力記録の be の固定先） |

- 依頼内容と完了の条件
  - 3-5: その画面を、コンポーネント一覧の分け方とモックデータで再現する動くモック。完了の条件は、その画面の受け入れ条件（`Refs:` の `US-<n>-AC<m>`）がモックで再現すること、コードの検査（lint、型検査、試験、ビルド）の合格
  - 5-3: その操作（メソッドとパス）を、シーケンスと永続化設計のとおりに実装する。完了の条件は、応答が openapi.yaml のステータス・スキーマ・エラー応答に合うこと、シーケンスの順序で処理すること、コードの検査の合格
  - 6-2: その画面のデータ要求を、`x-ccsdd-refs` でそのデータ要求を参照する操作で満たす。完了の条件は、API に接続した起動でその画面が API の応答を表示し、モックの起動ではモックデータで動くこと、コードの検査の合格
- 対象をまたぐコード: 構成規約が求める、対象をまたぐコード（例: be の未定義の経路と想定外のエラーのエラー応答）は、番号の最も小さい ID の対象（例: `API-1`）の Issue の依頼内容と完了の条件に入れる。対象をまたぐコードだけの Issue は作らない
  - 5-3: 依頼内容に「未定義の経路と想定外のエラーを、エラー規約の形で返す処理（構成規約の置き場）」、完了の条件に「単体試験で、500 と 404 がエラー規約の形で返ることを確かめる」を足す
  - 構成規約を読み、ほかに対象をまたぐコードがあれば同じ Issue に入れる
- 参照のリポジトリとコミット: fe・be の成果物は、このリポジトリ（`gh repo view --json nameWithOwner` の `nameWithOwner`）と push 済みの作業ブランチのコミット（`git rev-parse HEAD`）。他リポジトリの成果物は、入力記録の固定先のリポジトリとコミット

## 手順

1. 作業ブランチを用意し、段階の開始を確かめる（`git-issue-pr.md` の「段階 3〜6 の作業ブランチ」）
2. `git status --porcelain` で未コミットの変更が無いことを確かめる。あれば作業せず報告する。`git rev-parse HEAD` と `git rev-parse origin/stage-<n>` が違えば、`git push -u origin stage-<n>` を実行する（参照が push 済みのコミットを指すため）
3. 上の表の対象を、ID の連番の順に洗い出す
4. ラベルを確かめる: `gh label list --search stage-<n> --json name` に `stage-<n>` が無ければ、`gh label create stage-<n> --description "段階 <n> の実装の Issue"` で作る
5. 既存の Issue を確かめる: `gh issue list --label stage-<n> --state all --limit 500 --json number,title,state`。題が「`<ID>:`」で始まる Issue がある対象は作らない（閉じた Issue を含む）
6. 残りの対象ごとに、テンプレートの構成で本文を `.ccsdd/runs/issue-body-stage-<n>-<ID>.md` に書き、`gh issue create --title "<題>" --label stage-<n> --body-file .ccsdd/runs/issue-body-stage-<n>-<ID>.md` を実行する。番号の最も小さい ID の対象の Issue が既にあって作らないときは、対象をまたぐコードを足さずに報告に書く
7. 報告する: 作った Issue（番号、題、URL）、既にあったため作らなかった Issue（番号、題）、ラベルを作ったか、次に行うこと（実装ループ 3-7・5-4・6-3 を Issue ごとに起動する）

## セルフレビューの観点

- 対象がすべて 1 件ずつあり、同じ ID の Issue が 2 件無い
- 題が「`<ID>: <要約>`」で、ラベルが `stage-<n>`
- `Refs:` に表の ID がそろい、範囲の表記を使っていない
- 参照のコミットが push 済みか固定先のコミット（40 桁）で、本文に実装の方法の指定と他の対象の作業が無い（対象をまたぐコードは、番号の最も小さい ID の対象の Issue だけにある）

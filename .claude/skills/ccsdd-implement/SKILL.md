---
name: ccsdd-implement
description: 段階 3・5・6 の中項目「作成」の実装ループを行う。小項目 3-7 実装ループ（モック）、5-4 実装ループ（実装計画 → 実装 → 単体試験 → セルフレビュー → PR）、6-3 実装ループ（API クライアントの生成とモックの置き換え）。1 回の起動で 1 つの Issue を、実装ブランチ issue-<番号> で実装し、作業ブランチ stage-<n> への PR にする。実装の Issue の実装・修正を頼まれたときに使う。
argument-hint: "<小項目 ID: 3-7 | 5-4 | 6-3> [#<Issue 番号>]"
metadata:
  ccsdd-stage: "3 5 6"
  ccsdd-subitems: "3-7 5-4 6-3"
  ccsdd-max-turns: "120"
---

# 実装ループ（小項目 3-7、5-4、6-3）

## 入力

- 引数: `$ARGUMENTS`。最初の語が小項目 ID、次の語が Issue 番号（`#12` か `12`）。段階番号 n は小項目 ID の前半。Issue 番号が無ければ、ラベル `stage-<n>` の開いている Issue のうち、開いている PR の無い最も小さい番号を行う
- 対応表と書く範囲: `.ccsdd/docs/stages/stage-<n を 2 桁>.md`。実装ブランチと PR の形: `.claude/rules/git-issue-pr.md` の「実装の Issue と実装の PR」
- 構成規約: ルートの `CLAUDE.md`（コードの置き場、層、命名、試験の書き方）
- テンプレート: `.ccsdd/templates/common/pr.md` → PR の本文（`.ccsdd/runs/pr-body-issue-<番号>.md`。コミットしない）
- 守る規約: `.claude/rules/`（特に commands.md、git-issue-pr.md、security.md、delegation.md）

## 書く範囲（共通）

Issue の依頼内容の範囲だけを変える。他の画面・操作、成果物（`docs/`）、依存とビルド・試験の設定（`package.json`、`package-lock.json`、`tsconfig*.json`、`biome.json`、`vite.config.*`、`vitest.config.*`、`playwright.config.*`）、構成規約が雛形の部品とするファイル（構成規約の「雛形と core が持つファイル」と、モックの状態の選択の部品）、CI を変えない。範囲の外の変更が要るときは、変えずに報告する。

## ターンの使い方

上限のターン数（run-stage.sh の既定は 120）の中で 14 の報告まで終えるため、次のように進める。

- TodoWrite を使わない。進み具合は手順の番号で追う
- 5 の実装計画で変えるファイルを決めてから書き始め、各ファイルは 1 回の Write で書く。同じファイルを書き直すのは、7 の検査か 9 のレビューの指摘を直すときだけにする
- 読んだファイルは読み直さない。検査の出力は、不合格の箇所だけを直して、その検査から再実行する
- `.ccsdd/runs/` のファイル（Issue の JSON、PR の本文）は 1 回だけ書く

## 手順

1. `git fetch --prune origin`
2. Issue を決める
   - 番号があれば `gh issue view <番号> --json number,title,body,state,labels`。ラベルが `stage-<n>` でないか、Issue が閉じていれば、作業せず報告する
   - 番号が無ければ `gh issue list --label stage-<n> --state open --json number,title` と `gh pr list --state open --json number,headRefName` で、`issue-<番号>` の PR が無い最も小さい番号を選ぶ。無ければ作業せず報告する
   - `gh issue view <番号> --json number,title,body` を実行し、標準出力の JSON をそのまま Write で `.ccsdd/runs/issue-<番号>.json` に書く（9 のレビューと 11 の検査に使う）。リダイレクト（`>`）でファイルに書かない（`commands.md`）
3. base を決める: `git rev-parse --verify --quiet origin/stage-<n>` が成功すれば `stage-<n>`、失敗すれば `main`（段階の判定の後に再び開かれた Issue）
4. 実装ブランチを用意する
   - `gh pr list --head issue-<番号> --state open --json number,url,baseRefName` に PR があるか、`git rev-parse --verify --quiet origin/issue-<番号>` が成功すれば、`git switch issue-<番号>` と `git pull --ff-only origin issue-<番号>` を実行し、そのブランチで直す
   - どちらも無ければ `git switch --no-track -C issue-<番号> origin/<base>` を実行する（手元に古い同名のブランチがあれば作り直す）
5. 実装計画を立てる: Issue の依頼内容・参照・完了の条件と、下の「小項目ごとの手順」のインプットを読み、変えるファイルと、受け入れ条件または操作ごとの試験を決める
6. 構成規約に従ってコードと単体試験を書く（小項目ごとの手順）
7. `npm run lint`、`npm run typecheck`、`npm test`、`npm run build` を 1 つずつ実行し、すべて合格させる。不合格なら Issue の範囲の中で直す。設定や依存を変えないと合格しないときは、変えずに報告して止める
8. 変えたファイルだけを `git add` し、`feat: <Issue の題の ID> <要約>` でコミットする
9. AI レビュー: reviewer エージェントに、変えたファイルのパス（`git diff --name-only origin/<base>...HEAD`）、`.ccsdd/runs/issue-<番号>.json`、「実装ループのコードを reviewer のコードの観点でレビューする」ことだけを伝える。作成者の意図と期待する結論は渡さない。所見のうち Issue の範囲の中のものを直し、7 を合格させてから `fix: <ID> <要約>` でコミットする
10. `git push -u origin issue-<番号>`
11. PR の本文を、テンプレートの構成で `.ccsdd/runs/pr-body-issue-<番号>.md` に書く（実装計画、確かめたこと（7 のコマンドと結果）、AI レビューの所見と対応、Issue の `Refs:` の ID をすべて並べた `Refs:`、`Closes #<番号>`）。`node .ccsdd/gate-checker/dist/gate-check.mjs --stage <n> --pr-body .ccsdd/runs/pr-body-issue-<番号>.md --issue .ccsdd/runs/issue-<番号>.json` の終了コード 0 を確かめる。不合格なら本文を直して再実行する
12. PR を作る: 4 で PR があれば作らない（push で PR が更新される）。無ければ `gh pr create --base <base> --head issue-<番号> --title "<Issue の題>" --body-file .ccsdd/runs/pr-body-issue-<番号>.md`
13. `gh pr checks issue-<番号>` で CI の状況を確かめる（実行中ならそのまま報告する）
14. 報告する: PR の URL、7 の結果、AI レビューの主な所見と対応、CI の状況、範囲の外で要る変更、暫定で決めたことと理由、人に頼むこと（CI の合格を確かめて PR をマージする。マージの後に次の Issue を起動する）

## 小項目ごとの手順

### 3-7 動くモック

- インプット: Issue、`docs/03-ui/screens/SCR-<n>.md`、`docs/03-ui/components.md`、`docs/03-ui/mock-data/SCR-<n>.json`、入力記録 `docs/03-ui/inputs.md` の 2-2 ストーリー群（その画面の受け入れ条件。`git show` で読む）
- 書くこと: Issue の画面を、コンポーネント一覧の分け方とモックデータで再現するコード。受け入れ条件ごとの単体試験（試験名に `US-<n>-AC<m>`）
  - 評価者がモックデータの状態を選ぶと、その状態の表示データで画面を表示する
  - 画面の操作（追加・完了・削除など）は、表示している値を画面の中で変える。件数の変わる操作もこの形で再現し、状態の選択とモックデータは変えない
- 書かないこと: API の呼び出し、他の画面、モックの状態の選択の部品（構成規約の雛形の部品）の変更、依存とビルド・試験の設定、CI、成果物（`docs/`）
- 手順:
  1. コンポーネント一覧で「画面」にその画面があるコンポーネントを、構成規約の置き場に作る。他の画面の Issue で作った共有のコンポーネントがあれば使い、変えない
  2. モックデータの JSON を構成規約の読み込み方で読み、評価者が `states` の状態を選べるようにする。選んだ状態の値（表示データの識別名ごとの値。行の並びは行の配列）を画面の表示の初期値にする
  3. 受け入れ条件の When の操作は、表示している値を画面の中で変えて Then の見え方にする（例: 追加の操作で行の並びに 1 行を足す）。状態の選択を操作の結果で切り替えない
  4. モックの部品の型や関数が画面のモックデータに合わないときは、部品を変えずに報告する
  5. 受け入れ条件ごとに単体試験を書き、試験名に `US-<n>-AC<m>` を入れる

### 5-4 実装済みコード

- インプット: Issue、`docs/04-api/openapi.yaml` のその操作、`docs/04-api/auth-errors.md`、`docs/05-backend/sequences.md` のその操作のシーケンス、`docs/05-backend/persistence.md`
- 書くこと: Issue の操作を、シーケンスと永続化設計のとおりに実装するコードと単体試験。その操作が使う保存先のマイグレーション
- 書かないこと: 他の操作、openapi.yaml に無い振る舞い、依存とビルド・試験の設定、CI、成果物（`docs/`）
- 手順:
  1. シーケンスの順序（要求の受け取り、認証、入力検証、ドメインの規則、永続化の読み書き、応答とエラー）で、構成規約の層ごとにコードを書く
  2. その操作が使う保存先のマイグレーションが無ければ、永続化設計のスキーマのとおりに構成規約の仕組みで作る
  3. 応答のステータス・スキーマ・エラー応答を、openapi.yaml とエラー規約に合わせる
  4. 単体試験を書き、試験名に `API-<n>` を入れる

### 6-3 接続済み FE

- インプット: Issue、段階 6 の入力記録 `docs/06-integration/inputs.md` の 4-5 openapi.yaml（`git show` で読む）、`docs/03-ui/screens/SCR-<n>.md`、`docs/03-ui/data-requirements.md`、その画面の動くモック
- 書くこと: 固定した openapi.yaml から生成した API クライアント、その画面のモックデータの読み込みを API の呼び出しに置き換えるコード、応答とエラー応答（エラー規約の形）の表示、単体試験
- 書かないこと: openapi.yaml に無い呼び出し、BE のコード、他の画面、画面仕様に無い表示、依存とビルド・試験の設定、CI、成果物（`docs/`）
- 手順:
  1. API クライアントが無いか、生成物の元のコミット（確かめ方は構成規約）が入力記録の 4-5 のコミットと違うときだけ、`npm run generate:api` で生成する。生成物を手で直さない
  2. その画面のモックデータの読み込みを、Issue の `Refs:` の `API` の操作の呼び出しに置き換える
  3. 応答とエラー応答の表示を、画面仕様の状態と入力検証の表示に合わせる。画面仕様に無い表示を足さない
  4. 単体試験を書く。API の呼び出しは、構成規約の書き方で試験の中で置き換える

## セルフレビューの観点

- Issue の範囲の外のファイル（他の画面・操作、`docs/`、依存とビルド・試験の設定、雛形の部品、CI）を変えていない
- 構成規約の置き場・層・命名・試験の書き方に従っている
- 受け入れ条件（3-7）・操作（5-4）・API の呼び出しとエラー応答の表示（6-3）ごとに試験があり、試験名に ID がある
- コード・試験・PR の本文に秘密情報の値が無い
- PR の `Refs:` に Issue の `Refs:` の ID がすべてあり、`Closes #<番号>` が Issue の番号と同じ

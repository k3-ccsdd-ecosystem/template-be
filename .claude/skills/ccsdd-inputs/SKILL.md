---
name: ccsdd-inputs
description: 段階 3・4・6・7・10 の中項目「準備」の入力の固定を行う。小項目 3-2（spec を固定）、4-2（fe と spec を固定）、6-1（be を固定）、7-2（fe と be と spec を固定）、10-1（試験対象の fe と be と spec を、同じ infra リポジトリの 7-2 の固定先から固定）。前段階の判定記録を確かめ、入力の成果物のリポジトリ・パス・コミットを入力記録 docs/<段階>/inputs.md に固定する。理由（変更の理由が分かる URL。Issue か PR）を渡されたときは固定先を更新する。入力の固定、入力記録の作成・更新を頼まれたときに使う。
argument-hint: "<小項目 ID: 3-2 | 4-2 | 6-1 | 7-2 | 10-1> <前段階のリポジトリ（組織/リポジトリ。10-1 では渡さない）> [更新の理由（変更の理由が分かる URL。Issue か PR）]"
metadata:
  ccsdd-stage: "3 4 6 7 10"
  ccsdd-subitems: "3-2 4-2 6-1 7-2 10-1"
---

# 入力の固定（小項目 3-2、4-2、6-1、7-2、10-1）

## 入力

- 引数: `$ARGUMENTS`。最初の語が小項目 ID、次の語が前段階のリポジトリ（`<組織>/<リポジトリ>`）、残りが固定先を更新する理由（変更の理由が分かる URL。変更を依頼した Issue があればその Issue、Issue の無い再判定（core への追従の後の再判定など）なら前段階の再判定の PR。L209）。段階番号 n は小項目 ID の前半。前段階のリポジトリが無ければ、作業せず報告で求める
  - 10-1 は前段階のリポジトリを渡さない（固定先を同じリポジトリの 7-2 から決める。L344）。最初の語の後は、すべて更新の理由
- 対応表と書く範囲: `.ccsdd/docs/reference/process/stages/stage-<n を 2 桁>.md`。入力記録の検査: `.ccsdd/docs/reference/process/gates.md` の「段階 3〜7 に共通の検査」の「入力記録」
- テンプレート: `.ccsdd/templates/common/inputs.md` → 出力: 3-2 は `docs/03-ui/inputs.md`、4-2 は `docs/04-api/inputs.md`、6-1 は `docs/06-integration/inputs.md`、7-2 は `docs/07-nfr/inputs.md`、10-1 は `docs/10-system-test/inputs.md`
- 題の段階名: 3 は「UI 設計・モック」、4 は「API 契約」、6 は「FE 接続・結合」、7 は「非機能要件」、10 は「実環境試験」
- 守る規約: `.claude/rules/`（特に documents.md、commands.md、ids.md、git-issue-pr.md）

## 書く範囲

- 書くこと: 前段階の判定の後の main のコミットで、段階の必須の入力ごとのリポジトリ・パス・コミット・判定記録と、段階で参照する ID。更新履歴
- 書かないこと: 入力の内容の要約と転記、固定先の定義に無い ID

## 手順

1. 作業ブランチを用意する（`git-issue-pr.md` の「段階 3〜12 の作業ブランチ」の 1〜3）
2. 入力記録の有無と引数で、行うことを 1 つ決める
   - 入力記録が無い: 3 以降で作る
   - 入力記録があり、更新の理由がある: 3 以降で、前段階のリポジトリの行のコミットと参照する ID を新しくし、「更新履歴」に変わった入力ごとに 1 行足す（理由に渡された URL）。更新で入力の行が増えたとき（段階の必須の入力が増えた）は、増えた入力の行の旧コミットに「追加」と書く（L209）。増えた入力の行の理由には、渡された理由ではなく、製品に core の版を入れた追従の PR の URL を書く（L228）: `git log -1 --format=%H origin/main -- core.lock` でコミットを求め、`gh pr list --state merged --search <コミット> --json url --jq '.[0].url'` で PR の URL を引く。引けなければ `https://github.com/<組織>/<リポジトリ>/commit/<コミット>`（組織とリポジトリは `gh repo view --json nameWithOwner --jq .nameWithOwner`）を書く
   - 入力記録があり、更新の理由が無い: 作業せず、固定先の更新には理由（変更の理由が分かる URL。Issue か PR）が要ることを報告する
3. 前段階のリポジトリの main の最新のコミットを得る: `git fetch https://github.com/<組織>/<リポジトリ>.git main` の後に `git rev-parse FETCH_HEAD`（40 桁）。10-1 は代わりに下の「10-1」の 1〜2 を行う
4. 判定記録を確かめる: 下の「小項目ごとの入力」の判定記録を `git show <コミット>:gates/gate-<m>.md` で読み、判定が Go か条件付き Go で、「引き渡し物」にその入力のパスがあること。満たさなければ作業せず報告する
5. 入力のパスがそのコミットにあることを `git ls-tree -r --name-only <コミット> -- <パス>` で確かめる（パスが `.` のときは確かめない）
6. 参照する ID を、固定先の定義する文書から `git show` で読んで集める（下の表）。固定先の定義に無い ID を書かない
7. テンプレートの構成で入力記録を書く。「固定する参照先」は入力ごとに 1 行（同じリポジトリの行は同じコミット）。初回の「更新履歴」は入力ごとに 1 行（旧コミット「—」、理由「初回」、日付は今日）
8. セルフレビューし、`node .ccsdd/gate-checker/dist/gate-check.mjs --stage <n> --subitem <小項目 ID>` の終了コード 0 を確かめる。不合格なら指摘を直して再実行する
9. 入力記録だけを `git add` し、`docs: <小項目 ID> 入力記録` でコミットして、`git push -u origin stage-<n>` を実行する
10. 報告する: 固定したリポジトリとコミット、確かめた判定記録の判定、参照する ID、gate-checker の結果、暫定で決めたことと理由。10-1 は、8-8 のデプロイとの比べた結果も書く

## 小項目ごとの入力

### 3-2（spec を固定する）

- 書くこと: spec の GATE-2 の後の main のコミットで、2-2・2-3・2-4・1-6・1-4・2-1 の固定先（リポジトリ、パス、コミット、判定記録）と、段階 3 で参照する ID

| 入力 | パス | 判定記録 | 参照する ID |
|---|---|---|---|
| 2-2 ストーリー群 | `docs/02-ux/stories/` | GATE-2 | MVP のストーリーの `US` と、その `.feature` の `US-<n>-AC<m>` |
| 2-3 画面遷移 | `docs/02-ux/screens.md` | GATE-2 | 「画面一覧」で MVP のストーリーを参照する行の `SCR` |
| 2-4 MVP スライス | `docs/02-ux/mvp.md` | GATE-2 | なし |
| 1-6 制約一覧 | `docs/01-planning/constraints.md` | GATE-1 | なし |
| 1-4 企画書 | `docs/01-planning/concept.md` | GATE-1 | なし |
| 2-1 ペルソナ | `docs/02-ux/personas.md` | GATE-2 | なし |

- MVP のストーリー: `docs/02-ux/mvp.md` の「スライス」で、MVP が「含む」の行の `US`
- GATE-2 と GATE-1 は、同じ spec のコミットで読む

### 4-2（fe と spec を固定する）

- 書くこと: fe の GATE-3 の後の main のコミットで 3-3・3-9 の固定先、spec の 1-6 の固定先（fe の段階 3 の入力記録が固定した spec のコミット）、段階 4 で参照する ID

| 入力 | リポジトリ | パス | 判定記録 | 参照する ID |
|---|---|---|---|---|
| 3-3 画面仕様 | fe | `docs/03-ui/screens/` | GATE-3 | なし |
| 3-9 データ要求一覧 | fe | `docs/03-ui/data-requirements.md` | GATE-3 | 「データ要求一覧」のすべての `DRQ` |
| 1-6 制約一覧 | spec | `docs/01-planning/constraints.md` | GATE-1 | 「制約一覧」の「認証方式」の行の `CST` |

- spec のリポジトリとコミットは、fe の固定先のコミットの段階 3 の入力記録（`git show <fe のコミット>:docs/03-ui/inputs.md`）の 1-6 の行と同じにする。spec の main の最新を使わない
- spec のコミットが手元に無ければ `git fetch https://github.com/<spec のリポジトリ>.git <spec のコミット>` で取得し、`gates/gate-1.md` を 4 で確かめる
- 更新で fe の段階 3 の入力記録の spec のコミットが変わっていれば、spec の行も同じコミットに更新する

### 6-1（be を固定する）

- 書くこと: be の GATE-5 の後の main のコミットで、4-5・5-4・5-6 の固定先（同じコミット）と、段階 6 で参照する ID（`API`）

| 入力 | パス | 判定記録 | 参照する ID |
|---|---|---|---|
| 4-5 openapi.yaml | `docs/04-api/openapi.yaml` | GATE-4 | openapi.yaml のすべての `x-ccsdd-id` の `API` |
| 5-4 実装済みコード | `.` | GATE-5 | なし |
| 5-6 ローカル実行手順 | `docs/05-backend/local-run.md` | GATE-5 | なし |

- 4 の前に、同じ fe の段階 3 の判定を `git show origin/main:gates/gate-3.md` で確かめる（Go か条件付き Go）
- GATE-5 と GATE-4 は、同じ be のコミットで読む
- 2-2 ストーリー群は固定し直さない（6-4 は段階 3 の入力記録の固定先を使う）
- 更新で 4-5 openapi.yaml の行が変わったら、API の型の生成元を確かめる（L313）: `src/api/schema.d.ts` の先頭のコメントの `生成元: <リポジトリ> <コミット> <パス>` を、更新した 4-5 の行のリポジトリ、コミット、パスと比べる。食い違うとき（生成物が無いときを除く）は、10 の報告に「API の型の作り直しが要る」ことと、再び開く Issue（`gh issue list --label stage-6 --state all --json number --jq 'map(.number) | min'` の番号）を書く。Issue は開かない（人が開いて 6-3 で作り直し、6-4 をやり直す。GATE-6 の判定の検査は、生成元が固定先と違うと不合格になる）

### 7-2（fe と be と spec を固定する）

- 書くこと: fe の GATE-6 の後の main のコミットで 6-3 の固定先、be の 5-7・5-1 の固定先（fe の段階 6 の入力記録が固定した be のコミット）、spec の 1-6・2-2 の固定先（fe の段階 3 の入力記録が固定した spec のコミット）、段階 7 で参照する ID
- 前段階のリポジトリとして渡されるのは fe。3 の「前段階のリポジトリの main の最新のコミット」は fe のもの

| 入力 | リポジトリ | パス | 判定記録 | 参照する ID |
|---|---|---|---|---|
| 6-3 接続済み FE | fe | `.` | GATE-6 | なし |
| 5-7 実行環境要件 | be | `docs/05-backend/runtime-requirements.md` | GATE-5 | なし |
| 5-1 シーケンス図・データフロー | be | `docs/05-backend/sequences.md` | GATE-5 | なし |
| 1-6 制約一覧 | spec | `docs/01-planning/constraints.md` | GATE-1 | 「制約一覧」のすべての `CST` |
| 2-2 ストーリー群 | spec | `docs/02-ux/stories/` | GATE-2 | なし |

- be のリポジトリとコミットは、fe の固定先のコミットの段階 6 の入力記録（`git show <fe のコミット>:docs/06-integration/inputs.md`）の be の行と同じにする。spec のリポジトリとコミットは、同じ fe のコミットの段階 3 の入力記録（`git show <fe のコミット>:docs/03-ui/inputs.md`）の spec の行と同じにする。be と spec の main の最新を使わない
- be と spec のコミットが手元に無ければ `git fetch https://github.com/<リポジトリ>.git <コミット>` で取得し、`gates/gate-5.md`（be）と `gates/gate-1.md`・`gates/gate-2.md`（spec）を 4 で確かめる。GATE-1 と GATE-2 は、同じ spec のコミットで読む
- 更新では、fe の新しいコミットから 3 つとも決め直し、変わった入力ごとに「更新履歴」に行を足す（L276）。be か spec の変更は、fe が固定先を更新して段階 6 を再判定した後に受け取る

### 10-1（試験対象の fe と be と spec を固定する）

- 書くこと: 同じ infra リポジトリのリモートの main の 7-2 の入力記録の固定先と同じコミットで、fe の 6-4、be の 4-5、spec の 1-6・2-2・2-4 の固定先と、段階 10 で参照する ID。同じリポジトリの成果物（7-3、8-8、9-2）の行と、稼働環境の URL は書かない（作業ツリーで読む）
- 前段階のリポジトリの引数は無い。手順の 3 の代わりに次を行う
  1. 段階 9 の判定記録を `git show origin/main:gates/gate-9.md` で読み、判定が Go か条件付き Go であることを確かめる。無いか違えば、作業せず報告する
  2. `git show origin/main:docs/07-nfr/inputs.md` を読み、fe は「6-3 接続済み FE」、be は「5-7 実行環境要件」、spec は「1-6 制約一覧」の行のリポジトリとコミットを使う。各リポジトリの main の最新を使わない。手元に無いコミットは `git fetch https://github.com/<リポジトリ>.git <コミット>` で取得する
- 4 の判定記録は下の表の判定記録を、その行のリポジトリのコミットで読む（GATE-1 と GATE-2 は同じ spec のコミット）

| 入力 | リポジトリ | パス | 判定記録 | 参照する ID |
|---|---|---|---|---|
| 6-4 E2E 結果 | fe | `docs/06-integration/e2e-results.md` | GATE-6 | なし |
| 4-5 openapi.yaml | be | `docs/04-api/openapi.yaml` | GATE-4 | openapi.yaml のすべての `x-ccsdd-id` の `API` |
| 1-6 制約一覧 | spec | `docs/01-planning/constraints.md` | GATE-1 | 「制約一覧」の「外部連携先と試験環境の有無」の行の `CST` |
| 2-2 ストーリー群 | spec | `docs/02-ux/stories/` | GATE-2 | MVP のストーリーの `US` と、その `.feature` の `US-<n>-AC<m>` |
| 2-4 MVP スライス | spec | `docs/02-ux/mvp.md` | GATE-2 | なし |

- MVP のストーリー: `docs/02-ux/mvp.md` の「スライス」で、MVP が「含む」の行の `US`（3-2 と同じ）
- 書いた後、固定した fe と be のコミットを、`git show origin/main:docs/08-infra/operation.md` の「デプロイ」の fe と be の行のコミットと比べる。違えば、入力記録は 7-2 の固定先のまま書いてコミットし、報告に「8-8 のデプロイが 7-2 の固定先と違う。デプロイをやり直してから試験する（段階 8 の 8-7 → デプロイの承認 → 8-8 → 8-9）」と書く。違うまま試験の workflow の起動を案内しない（判定の機械チェックが同じ一致を確かめる。`stage-10.md` の「10-1 で固定するコミット」）
- 更新では、リモートの main の 7-2 の入力記録から 3 つとも決め直し、変わった入力ごとに「更新履歴」に行を足す。fe・be の不具合の修正は、7-2 の更新と段階 7・8 の再判定が main に入った後に受け取る（`stage-10.md` の「不具合の依頼と再試験」）

## セルフレビューの観点

- 段階の必須の入力（`gates.md` の「入力記録」の表）がすべて行にあり、「入力」が「<小項目 ID> <成果物名>」の形
- コミットが 40 桁で、同じリポジトリの行で同じ。4-2 の spec のコミットが段階 3 の入力記録と同じ。7-2 の be と spec のコミットが、fe の固定先のコミットの段階 6 と段階 3 の入力記録と同じ。10-1 の fe・be・spec のコミットが、リモートの main の 7-2 の入力記録の固定先と同じ
- パスの書き方（ディレクトリは末尾 `/`、リポジトリ全体は `.`）と判定記録が上の表どおり
- 参照する ID が固定先の定義にあり、入力の内容の要約や転記が無い
- 更新のとき、「更新履歴」に変わった入力ごとの行と理由（渡された URL）がある。増えた入力の行の旧コミットが「追加」で、理由が追従の PR かそのコミットの URL（渡された URL ではない。L228）

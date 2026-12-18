---
name: ccsdd-issues
description: 段階 3・5・6・8・9・11 の中項目「作成」の Issue の起票を行う。小項目 3-5 モック実装タスクの分解と Issue 起票（MVP の画面ごと、SCR-n、ラベル stage-3）、5-3 実装タスクの分解と Issue 起票（API の操作ごと、API-n、ラベル stage-5）、6-2 接続タスクの分解と Issue 起票（MVP の画面ごと、SCR-n、ラベル stage-6）、8-4 IaC の実装タスクの分解と Issue 起票（モジュールごと、RES-n、ラベル stage-8）、9-5 監視設定の実装タスクの分解と Issue 起票（監視のモジュールごと、SLI-n か ALT-n、ラベル stage-9）、11-5 対策の Issue 起票（対策のモジュールごと、THR-n か NFR-n、ラベル stage-11。fe・be への対策の依頼の Issue と依頼の一覧 docs/11-security-cost/requests.md も）。同じ ID の Issue があれば作らない。実装の Issue の起票を頼まれたときに使う。
argument-hint: "<小項目 ID: 3-5 | 5-3 | 6-2 | 8-4 | 9-5 | 11-5>"
metadata:
  ccsdd-stage: "3 5 6 8 9 11"
  ccsdd-subitems: "3-5 5-3 6-2 8-4 9-5 11-5"
---

# 実装の Issue の起票（小項目 3-5、5-3、6-2、8-4、9-5、11-5）

## 入力

- 引数: `$ARGUMENTS`。最初の語が小項目 ID。段階番号 n は小項目 ID の前半
- 対応表と書く範囲: `.ccsdd/docs/reference/process/stages/stage-<n を 2 桁>.md`。Issue の題・ラベル・本文の形: `.claude/rules/git-issue-pr.md` の「実装の Issue と実装の PR」
- テンプレート: `.ccsdd/templates/common/issue.md` → Issue の本文（`.ccsdd/runs/issue-body-stage-<n>-<ID>.md`。fe は 3-5 と 6-2 で同じ `SCR-<n>` の Issue を作るため、名前に段階を入れる。コミットしない）。11-5 はほかに `.ccsdd/templates/infra/11-security-cost/requests.md` → `docs/11-security-cost/requests.md`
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
- 8-4
  - 書くこと: モジュールごとの依頼内容、参照（構成図とリソース一覧、環境とデプロイ方式のリポジトリ・パス・コミット）、完了の条件（そのモジュールの `RES` のリソースを定義する、IaC の検査と plan の合格）、`Refs:`（そのモジュールの `RES` と、関係する `NFR`）
  - 書かないこと: 実装の方法の指定、他のモジュールの作業、秘密の値、アカウント ID、ロールの ARN、バケット名
- 9-5
  - 書くこと: モジュールごとの依頼内容、参照（SLI 定義、アラート一覧のリポジトリ・パス・コミット）、完了の条件（そのモジュールの `SLI` の計測元と `ALT` の条件を定義する、IaC の検査と plan の合格）、`Refs:`（そのモジュールの `SLI` と `ALT`、根拠の `NFR`、変える段階 8 のモジュールの `RES`）
  - 書かないこと: 実装の方法の指定、他のモジュールの作業、秘密の値、キーの値、通知先のメールアドレス、New Relic のアカウント ID と画面の URL
- 11-5
  - 書くこと: モジュールごとの依頼内容（判断が対策の案の対策と、予算アラート）、参照（判断記録、対策一覧、コスト見積のリポジトリ・パス・コミット）、完了の条件（対策を定義する、IaC の検査と plan の合格、その `THR` を表すスキャンの指摘が CI の結果の行から消える）、`Refs:`（そのモジュールの `THR`、根拠の `NFR`、変える `RES`）。依頼の一覧（`docs/11-security-cost/requests.md`）と、fe・be への依頼の Issue
  - 書かないこと: 実装の方法の指定、be・fe のコードの書き方の指定、判断が対策でない脅威の作業、秘密の値、通知先のメールアドレス、アカウント ID

## 小項目ごとの対象

| 小項目 | 対象（1 件の Issue） | 題 | `Refs:` | 参照 |
|---|---|---|---|---|
| 3-5 | MVP の画面（`docs/03-ui/screens/SCR-<n>.md` ごと） | `SCR-<n>: <画面名> のモック` | その `SCR`、画面仕様の「出所」の `US-<n>-AC<m>` と、その `US-<n>` | 画面仕様、コンポーネント一覧 |
| 5-3 | openapi.yaml の操作（`x-ccsdd-id` ごと） | `API-<n>: <操作の summary>` | その `API`、その API を参照するシーケンスの `SEQ`、そのデータフローの `ENT` | openapi.yaml、シーケンス図・データフロー、永続化設計 |
| 6-2 | MVP の画面（`docs/03-ui/screens/SCR-<n>.md` ごと） | `SCR-<n>: <画面名> の API への接続` | その `SCR`、データ要求一覧で「画面」がその画面の `DRQ`、`x-ccsdd-refs` にその `DRQ` を持つ操作の `API` | 画面仕様、データ要求一覧、モックデータ、openapi.yaml（段階 6 の入力記録の be の固定先） |
| 8-4 | 構成図とリソース一覧の「モジュール」（`modules/<モジュール>/` ごと） | `RES-<n>: <モジュール> の IaC`（`RES-<n>` はそのモジュールの最も小さい `RES`） | そのモジュールの全 `RES`、構成図とリソース一覧の「出所」と「非機能要件との対応」でその `RES` に関係する `NFR` | 構成図とリソース一覧、環境とデプロイ方式 |
| 9-5 | SLI 定義とアラート一覧の「モジュール」（`observability/<モジュール>/` か `modules/<モジュール>/` ごと） | `SLI-<n>: <モジュール> の監視`（`SLI-<n>` はそのモジュールの最も小さい `SLI`。`SLI` が無ければ最も小さい `ALT-<n>`） | そのモジュールの全 `SLI` と全 `ALT`、その `SLI` の「根拠」の `NFR`、変える段階 8 のモジュール（`modules/<モジュール>/`）の全 `RES` | SLI 定義、アラート一覧（段階 8 のモジュールを変えるときは構成図とリソース一覧も） |
| 11-5 | 判断記録で判断が対策の案のうち置き場が `modules/<モジュール>/`・`observability/<モジュール>/`・`controls/<モジュール>/` のものと、コスト見積の「予算アラート」で置き場が `controls/<モジュール>/` の行を、置き場（モジュール）ごと | `THR-<n>: <モジュール> の対策`（`THR-<n>` はそのモジュールの最も小さい `THR`。`THR` の無い予算アラートだけのモジュールは `NFR-<n>: <モジュール> の予算アラート`） | そのモジュールの全 `THR`、予算アラートの「根拠」の `NFR`、変える段階 8 のモジュールの `RES`（脅威一覧の「構成要素」） | 判断記録、対策一覧、コスト見積 |

- 依頼内容と完了の条件
  - 3-5: その画面を、コンポーネント一覧の分け方とモックデータで再現する動くモック。完了の条件は、その画面の受け入れ条件（`Refs:` の `US-<n>-AC<m>`）がモックで再現すること、コードの検査（lint、型検査、試験、ビルド）の合格
  - 5-3: その操作（メソッドとパス）を、シーケンスと永続化設計のとおりに実装する。完了の条件は、応答が openapi.yaml のステータス・スキーマ・エラー応答に合うこと、シーケンスの順序で処理すること、コードの検査の合格
  - 6-2: その画面のデータ要求を、`x-ccsdd-refs` でそのデータ要求を参照する操作で満たす。完了の条件は、API に接続した起動でその画面が API の応答を表示し、モックの起動ではモックデータで動くこと、コードの検査の合格
  - 8-4: そのモジュールの `RES` のリソースを `modules/<モジュール>/` に定義し、環境（`envs/<環境>/`）から呼び出す。完了の条件は、そのモジュールの全 `RES` のリソースがコードにあること、IaC の検査（`terraform fmt`、backend なしの `init` と `validate`、tflint）と plan の合格
  - 9-5: そのモジュールの `SLI` の計測元と `ALT` の条件を、`observability/<モジュール>/`（段階 8 のモジュールなら `modules/<モジュール>/` の計装の分）に定義し、環境（`envs/<環境>/`）から呼び出す。完了の条件は、そのモジュールの全 `SLI` の計測元と全 `ALT` の条件がコードにあること、IaC の検査と plan の合格。BE のホストのユーザーデータを変える Issue（BE の起動の形の変更 `--import newrelic/esm-loader.mjs -r newrelic` を含む）は、完了の条件に「8-8 の稼働記録のデプロイの be のコミットが、計装の取り込みを含む」と、順（be の取り込みのデプロイ（8-8）→ Issue の PR のマージと apply → 8-8 の稼働記録のデプロイの実行の再実行 → 疎通（再実行の job `smoke` の成功））を足す（`stage-09.md` の「計装の分担」。L333、L385）
  - 11-5: そのモジュールの対策（対策一覧の「対策」）と予算アラート（コスト見積の「予算アラート」の上限と通知の条件。通知先の値は書かない）を、置き場のディレクトリに定義し、新しいモジュール（`controls/<モジュール>/`）なら環境（`envs/<環境>/`）から呼び出す。完了の条件は、対策と予算アラートのリソースがコードにあること、IaC の検査と plan の合格、そのモジュールの `THR` を表すスキャンの指摘（脅威一覧の「スキャンの指摘」）が main の CI の結果の行から消えること（指摘が無い `THR` はこの条件を書かない）
- 対象をまたぐコード: 構成規約が求める、対象をまたぐコード（例: be の未定義の経路と想定外のエラーのエラー応答）は、番号の最も小さい ID の対象（例: `API-1`）の Issue の依頼内容と完了の条件に入れる。対象をまたぐコードだけの Issue は作らない
  - 5-3: 依頼内容に「未定義の経路と想定外のエラーを、エラー規約の形で返す処理（構成規約の置き場）」、完了の条件に「単体試験で、500 と 404 がエラー規約の形で返ることを確かめる」を足す
  - 8-4: 依頼内容に「環境の骨組み（`envs/<環境>/` の backend、provider、版の制約、lock ファイル）と、デプロイの workflow が読む IaC の出力（構成規約の名前）」を足す
  - 9-5: 番号の最も小さい `SLI` の Issue の依頼内容に「環境の provider・版の制約・lock ファイルの New Relic の分、通知の設定（通知先、通知の経路、workflow）、ダッシュボード、試験のしきい値の変数 `alert_test_thresholds`」を足す。ログの転送は、APM エージェントを計測元に持つ `SLI` の Issue に入れる（BE の起動の形の環境変数で設定する。`stage-09.md` の「9-5 の Issue の単位」。L334）
  - 構成規約を読み、ほかに対象をまたぐコードがあれば同じ Issue に入れる
- 8-4、9-5、11-5 の実装の PR は main に出す（`git-issue-pr.md` の「実装の Issue と実装の PR」）。Issue の本文の参照は、push 済みの `stage-8`・`stage-9`・`stage-11` のコミットを指す
- 11-5 の対象にしないもの: 置き場が `運用` の対策（Issue を作らず、11-8 の評価レポートに要約を書き、判定者が判定の前に確かめる）、置き場が `なし` の案、判断が対策でない脅威、置き場が `bootstrap/budget.tf` の予算アラート（既存の予算。11-6 で足さない）
- 参照のリポジトリとコミット: fe・be・infra の成果物は、このリポジトリ（`gh repo view --json nameWithOwner` の `nameWithOwner`）と push 済みの作業ブランチのコミット（`git rev-parse HEAD`）。他リポジトリの成果物は、入力記録の固定先のリポジトリとコミット

## 手順

1. 作業ブランチを用意し、段階の開始を確かめる（`git-issue-pr.md` の「段階 3〜12 の作業ブランチ」）
2. `git status --porcelain` で未コミットの変更が無いことを確かめる。あれば作業せず報告する。`git rev-parse HEAD` と `git rev-parse origin/stage-<n>` が違えば、`git push -u origin stage-<n>` を実行する（参照が push 済みのコミットを指すため）
3. 上の表の対象を、ID の連番の順に洗い出す
4. ラベルを確かめる: `gh label list --search stage-<n> --json name` に `stage-<n>` が無ければ、`gh label create stage-<n> --description "段階 <n> の実装の Issue"` で作る
5. 既存の Issue を確かめる: `gh issue list --label stage-<n> --state all --limit 500 --json number,title,state`。題が「`<ID>:`」で始まる Issue がある対象は作らない（閉じた Issue を含む）
6. 残りの対象ごとに、テンプレートの構成で本文を `.ccsdd/runs/issue-body-stage-<n>-<ID>.md` に書き、`gh issue create --title "<題>" --label stage-<n> --body-file .ccsdd/runs/issue-body-stage-<n>-<ID>.md` を実行する。番号の最も小さい ID の対象の Issue が既にあって作らないときは、対象をまたぐコードを足さずに報告に書く
7. 11-5 では、続けて下の「11-5 の依頼と依頼の一覧」を行う。判断を対策から受容か見送りに変えて起動し直したときは、下の「11-5 の判断の変更（対策から受容か見送り）」も行う
8. 報告する: 作った Issue（番号、題、URL）、既にあったため作らなかった Issue（番号、題）、ラベルを作ったか、次に行うこと（実装ループ 3-7・5-4・6-3・8-6・9-6・11-6 を Issue ごとに起動する。9-6 の前に、所有者が段階 9 の手順の「New Relic の準備」を行う）。11-5 では、作った依頼の Issue、依頼の一覧の各行の状態、取り込みの順（`stage-11.md` の「Issue と実装」）のうち次に行うこと。判断の変更を扱ったら、閉じた Issue と、閉じずに残したモジュールの Issue と範囲から外れた `THR`、調べた PR と依頼の Issue

## 11-5 の依頼と依頼の一覧

判断が対策で、置き場が `fe` か `be` の案を、依頼先ごとに 1 件の依頼の Issue にし、`docs/11-security-cost/requests.md` に記録する（`stage-11.md` の「11-5 依頼の一覧と Issue」）。

1. 判断記録（`docs/11-security-cost/decisions.md`）の判断が対策の行の案を、対策一覧（`docs/11-security-cost/countermeasures.md`）の同じ脅威と案の行で引き、置き場が `fe`・`be` の案を依頼先ごとにまとめる
2. 依頼先のリポジトリは、7-2 の入力記録（`docs/07-nfr/inputs.md`）の fe（6-3 接続済み FE）と be（5-7 実行環境要件）の行の「リポジトリ」
3. 既存の依頼の Issue を確かめる: `gh issue list --repo <依頼先> --state all --search "<THR-n>" --json number,title,state,url`。題が根拠の最も小さい「`THR-<n>:`」で始まる Issue があれば作らない
4. 無ければ、本文（依頼内容、根拠の `THR` と対策一覧の案、参照のリポジトリ・パス・コミット）を `.ccsdd/runs/issue-body-request-11-5-<THR-n>.md` に書き、`gh issue create --repo <依頼先> --title "<THR-n>: <要約>" --body-file .ccsdd/runs/issue-body-request-11-5-<THR-n>.md` で作る。段階のラベルを付けない。依存の脆弱性の修正は、依頼内容に「依存を持つ雛形（template-fe・template-be）の更新と、core への追従で直す」と書く（製品の実装ループは依存を変えない）
5. 依頼の一覧を書く（テンプレートの構成。HTML コメントは消す）。依頼先ごとに 1 行（依頼先、Issue の URL、内容、根拠の `THR`、状態）。依頼が無ければ、表を置かず「なし（<理由>）」
6. 状態: 依頼の Issue が開いていれば「依頼中」。閉じていて、7-2 と 10-1 の入力記録の固定先の更新と段階 7・8・10 の再判定が main に入っていれば（`git log origin/main -- gates/gate-7.md gates/gate-8.md gates/gate-10.md docs/07-nfr/inputs.md docs/10-system-test/inputs.md` で、Issue が閉じた後の変更を確かめる）「取り込み済み」。閉じているが取り込みが main に無ければ「依頼中」のまま、取り込みの順の次の手を報告する
7. `node .ccsdd/gate-checker/dist/gate-check.mjs --stage 11 --subitem 11-5` で機械チェックし、不合格なら直す
8. `docs/11-security-cost/requests.md` だけを `git add` し、`docs: 11-5 依頼の一覧` でコミットして `git push -u origin stage-11` で push する
9. 依頼の取り込みの後に起動し直したときは、1〜8 を同じく行い、状態だけを更新する（作った Issue を作り直さない）

## 11-5 の判断の変更（対策から受容か見送り）

判断を対策から受容か見送りに変えて 11-5 を起動し直したときは、手順の 5 の後に次を行う（`stage-11.md` の「Issue と実装」）。

1. 手順の 5 の一覧（`gh issue list --label stage-11 --state all --limit 500 --json number,title,state`）の開いている Issue を、題のモジュールで上の表の対象と突き合わせる
2. 対策の案と予算アラートが無くなったモジュールの Issue を、`gh issue close <番号> --reason "not planned" --comment "<理由>"` で閉じる（この形のまま。`commands.md`）。理由は、変わった判断（`THR-<n>` と判断）と、判断記録のコミット（`git log -1 --format=%H -- docs/11-security-cost/decisions.md`）
3. ほかの対策か予算アラートが残るモジュールの Issue は閉じない。題の ID が変わっても、そのモジュールの Issue を作り直さない
4. 次を調べ、閉じずに報告する。PR を閉じること、マージ済みの実装を戻すこと、依頼の Issue の扱いは人が決める
   - 閉じた Issue の開いている実装の PR: `gh pr list --head issue-<番号> --state open --json number,url`
   - 判断を変えた脅威のマージ済みの実装の PR: `gh pr list --state merged --search "THR-<n>" --json number,title,url`
   - 判断を変えた脅威の依頼の Issue（fe・be）: 手順の 3 の `gh issue list --repo <依頼先> …`

## セルフレビューの観点

- 対象がすべて 1 件ずつあり、同じ ID の Issue が 2 件無い
- 題が「`<ID>: <要約>`」で、ラベルが `stage-<n>`
- `Refs:` に表の ID がそろい、範囲の表記を使っていない
- 参照のコミットが push 済みか固定先のコミット（40 桁）で、本文に実装の方法の指定と他の対象の作業が無い（対象をまたぐコードは、番号の最も小さい ID の対象の Issue だけにある）
- 11-5: 置き場が運用・なしの案と、`bootstrap/budget.tf` の予算アラートの Issue を作っていない。依頼の一覧の各行の Issue が依頼先のリポジトリにあり、状態を Issue と main の取り込みで確かめている

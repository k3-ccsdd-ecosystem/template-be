# 段階 8: インフラ設計・構築

段階 8 で人が行う操作を、行う順に示す。小項目ごとの成果物と決まりは [段階 8 の文書](../../reference/process/stages/stage-08.md) にある。

結論: infra リポジトリで 8-1〜8-9 を手順の表の順に行う。AWS 側の最初の準備の apply、GitHub の設定、apply とデプロイの承認は所有者が行い、Claude は行わない。判定の PR のマージで段階 8 を終える。

この文書の構成（上から順に読む）:

1. 始める条件
2. 手順の表
3. 対話と所有者の操作の手順
4. うまくいかないとき

## 1. 始める条件

段階 8 は、GATE-7 の PR がマージされてから始める。infra リポジトリのルートで起動する。

- infra リポジトリが、段階 8 の分を持つ雛形（`bootstrap/`、plan / apply とデプロイの workflow）に追従していること。段階 7 の時点の雛形から作ったリポジトリは、template-infra の README の「core への追従」で雛形のファイルを写す
- 所有者が、AWS のアカウントの管理者の認証情報（手元の aws CLI の設定）と、Terraform（template-infra の README の前提の版）を持っていること

## 2. 手順の表

| 順 | 小項目 | 行う人 | コマンド・操作 | 終わりの目印 | 次 |
|---|---|---|---|---|---|
| 1 | 8-1 構成図とリソース一覧の設計 | 人が起動 | `bash .ccsdd/scripts/run-stage.sh 8 8-1` | 終了コード 0 | 2 |
| 2 | 8-2 環境とデプロイ方式の設計 | 人が起動 | `bash .ccsdd/scripts/run-stage.sh 8 8-2` | 終了コード 0 | 3 |
| 3 | 8-3 be / fe への実装依頼 | 人が起動 | `bash .ccsdd/scripts/run-stage.sh 8 8-3` | 終了コード 0。依頼があれば be と fe に依頼の Issue ができる | 依頼があれば 4、無ければ 5 |
| 4 | 8-3 be / fe への実装依頼 | 所有者 | 依頼の Issue を受けた be と fe で取り込む（[3 の「依頼の取り込み」](#依頼の取り込み)）。待つ間に 5〜15 を進める | 7-2 の固定先の更新と段階 7 の再判定がマージ済み | 16 の前に 3 を起動し直す |
| 5 | 8-4 IaC の実装タスクの分解と Issue 起票 | 人が起動 | `bash .ccsdd/scripts/run-stage.sh 8 8-4` | 終了コード 0。モジュールごとの Issue（`stage-8`）ができる | 6 |
| 6 | 8-5 plan / apply パイプラインの構築 | 所有者 | AWS 側の最初の準備を apply する（[3 の「AWS 側の最初の準備」](#aws-側の最初の準備)） | `Apply complete!` と、state を S3 へ移した後の plan の `No changes.` | 7 |
| 7 | 8-5 plan / apply パイプラインの構築 | 所有者 | GitHub に environment、secret、変数、外部の貢献者の承認を設定する（[3 の「GitHub の設定」](#github-の設定)） | 設定のコマンドがエラーなく終わる | 8 |
| 8 | 8-5 plan / apply パイプラインの構築 | 人が起動 | `bash .ccsdd/scripts/run-stage.sh 8 8-5` | 終了コード 0。連携の確認記録の全行が合格 | 9 |
| 9 | 8-6 実装ループ（IaC） | 人が起動 | `bash .ccsdd/scripts/run-stage.sh 8 8-6 "#<Issue 番号>"` | 終了コード 0。main への実装の PR ができ、PR に plan の結果が出る | 10 |
| 10 | 8-6 実装ループ（IaC） | 人 | PR の CI（IaC の検査、plan）の合格と plan の結果を確かめ、スカッシュでマージする | CI が Issue を閉じ、apply の job が承認待ちになる | 11 |
| 11 | 8-8 apply | 所有者 | apply の job の承認待ちを開き、plan の結果を確かめて承認する（[3 の「apply とデプロイの承認」](#apply-とデプロイの承認)） | apply の job が成功する | 開いた Issue があれば 9、無ければ 12。失敗したら 4 の「apply の job が失敗した」 |
| 12 | 8-7 CD パイプラインの構築 | 人が起動 | `bash .ccsdd/scripts/run-stage.sh 8 8-7` | 終了コード 0 | 13 |
| 13 | 8-8 デプロイ | 所有者 | デプロイの workflow を起動し、承認する（[3 の「apply とデプロイの承認」](#apply-とデプロイの承認)） | デプロイと疎通の job が成功する | 14 |
| 14 | 8-8 疎通確認 | 人が起動 | `bash .ccsdd/scripts/run-stage.sh 8 8-8` | 終了コード 0。稼働記録の疎通が全行合格 | 15 |
| 15 | 8-3 be / fe への実装依頼 | 人が起動 | 4 をした後だけ: `bash .ccsdd/scripts/run-stage.sh 8 8-3` で依頼の状態を更新し、13・14 をやり直す | 依頼の状態がすべて「取り込み済み」 | 16 |
| 16 | 8-9 構築完了 | 人が起動 | `bash .ccsdd/scripts/run-stage.sh 8 8-9` | 判定の PR ができる（終了コード 0） | 17 |
| 17 | 8-9 構築完了 | 判定者（対話） | 稼働環境の URL を開いて代表画面を確かめ、`/ccsdd-gate 8-9 判定を伝える` | skill が転記と push を報告 | 18 |
| 18 | 8-9 構築完了 | 判定者 | 判定の PR の CI の合格を確かめ、マージコミットでマージする | 判定の PR がマージ済み | [段階 9](./stage-09.md) |

- 「人が起動」の行は、[段階に共通の操作](../common.md) の「ヘッドレスの起動」で起動する。「対話」の行は、同じく「対話の始め方」で対話を始めて、入口の行を入力する
- 「所有者」の行は、Claude に代わりに行わせない。apply、保留中のデプロイの承認、secret・変数・environment の設定は、配布する settings が Claude に許可しない
- 判定の行（判定を伝える、判定の PR のマージ）の進め方は、[段階に共通の操作](../common.md) の「人の判定の受け渡し」にある

## 3. 対話と所有者の操作の手順

### 依頼の取り込み

8-3 の依頼の Issue を受けた be と fe で、所有者が行う。決まりは [段階 8 の文書](../../reference/process/stages/stage-08.md) の「8-3 の依頼の受け取り」にある。

1. 依頼の Issue に `所有者の決定: <取り込む変更>` のコメントを書く
2. be は段階 5 の番号の最も小さい `API` の Issue を、fe は段階 6 の番号の最も小さい `SCR` の Issue を再び開く: `gh issue reopen <番号> --comment "インフラの依頼の取り込み: #<依頼の Issue 番号>"`
3. その Issue の番号を渡して実装ループ（be の 5-4、fe の 6-3）を起動し、main への実装の PR をマージして、依頼の Issue を閉じる: `gh issue close <依頼の Issue 番号> --comment "取り込み済み: <マージした実装の PR の URL>"`
4. 変わった成果物があれば作り直して再判定する。be が変わったら、fe の 6-1（理由: 依頼の Issue の URL）→ 6-4 → 6-5 の再判定、infra の 7-2（理由: fe の再判定の PR の URL）→ 7-4 の再判定の順に行う。6-1 の報告に「API の型の作り直しが要る」とあれば、6-4 の前に、報告にある段階 6 の Issue を再び開いて 6-3 で作り直し、実装の PR をマージする（[段階に共通の操作](../common.md) の「前段階の成果物の変更」の 3 の注記）

- 2: そのリポジトリが受けた依頼が複数あれば、1 回のコマンドで、コメントに番号を空白で区切って並べる（例: `"インフラの依頼の取り込み: #27 #30"`）。`gh issue reopen` は、既に開いている Issue にはコメントを書かない（出力に `is already open` と出る）ので、その Issue が別の直しで開いているときは、その実装の PR のマージを待ってから 2 を行う
- 3: 実装の PR の本文には、skill が `依頼の取り込み: <依頼の Issue の題の ID> <依頼の Issue の URL>` の行を書き、CI の `pr-body` がその行を検査する。マージは [段階に共通の操作](../common.md) の「実装ループ」の 2 と同じく、CI の合格を確かめてから行う

### AWS 側の最初の準備

所有者が、infra リポジトリの `bootstrap/` で行う。手順の正は template-infra の README の「AWS と GitHub の連携の準備」で、ここには順だけを示す。

1. `bootstrap/terraform.tfvars.example` を `terraform.tfvars` に写し、組織、リポジトリ、environment、接頭辞、予算の通知先を書く
2. `terraform init` → `terraform plan` → `terraform apply`
3. state を作ったバケットへ移す（`terraform init -migrate-state`）。移した後の `terraform plan` が `No changes.` になることを確かめる

- GitHub Actions 用の OIDC プロバイダがアカウントに無いときだけ、`create_oidc_provider = true` で作る。あれば参照するだけにする（同じ URL のプロバイダは 1 つのアカウントに 1 つ）
- apply の前に名前の衝突（既にあるバケット、ロール、予算）を確かめる。衝突のエラーと対処は README にある

### GitHub の設定

所有者が、`bootstrap/` の `terraform output` の値を GitHub へ渡す。値は画面に出さずにコマンドで直接渡す。コマンドは template-infra の README の「AWS と GitHub の連携の準備」にある。

1. environment（8-2 の「環境」）を作り、承認者を所有者にし、デプロイできるブランチを main に限る
2. plan 用のロールの ARN と state のバケットをリポジトリの secret に、apply 用のロールの ARN を environment の secret に、リージョンをリポジトリの変数に入れる
3. 外部の貢献者の workflow の実行に、承認を求める設定（Require approval for all external contributors）にする

### apply とデプロイの承認

- apply: IaC の実装の PR を main にマージすると、apply の job が environment の承認待ちになる。所有者が、その実行の job `plan` の Summary（件数、操作、アドレス、置き換えの理由の属性の名前）を確かめてから、実行の画面（Review deployments）で承認する
  - 属性の値の差分は、マージした PR のコードの差分で確かめる。実行のログには、Terraform の出力と値が出ない
  - 承認待ちになるのは 1 つの実行だけ。承認待ちの間に次の PR をマージすると、その実行は待機（Pending）になり、前の実行が終わってから plan を出して承認待ちになる。承認待ちの実行から順に、それぞれの plan を確かめて承認する
  - 待機は 1 つだけ。さらに次の PR をマージすると、待機中の実行は取り消され、最後の実行に置き換わる。最後の実行は取り消された実行の変更を含むため、再実行しない
  - plan にリソースと出力の変更が無い環境では、apply の job は動かず、承認待ちにならない（例: `.gitkeep` だけを変えたマージ）。承認するものは無い
- デプロイ: 所有者が、デプロイの workflow を起動する（`gh workflow run deploy.yml --ref main -f environment=<環境>`。`<環境>` は 8-2 の「環境」）。ビルドの job（`build-fe`、`build-be`）が終わると、配る job（`deploy-fe`、`deploy-be`）が承認待ちになり、所有者が承認する。7-2 の固定先が変わったときも同じ
- ロールバック: 所有者が、前に成功したデプロイの実行を再実行（Re-run all jobs）し、承認する。30 日を過ぎた実行は再実行できないため、7-2 の固定先を戻す
- 承認の前に、その実行が main のコミットから動いていることを確かめる。environment のデプロイできるブランチが main に限られていれば、他のブランチの実行は承認待ちにならない

### 判定を伝える（8-9）

- 進め方と代行は [段階に共通の操作](../common.md) の「人の判定の受け渡し」にある

## 4. うまくいかないとき

- 起動スクリプトが終了コード 3 で止まった: 対話の入口の語を引数に渡した。表示された入口の行を、[段階に共通の操作](../common.md) の「対話の始め方」で始めた対話に入力する
- 起動スクリプトが終了コード 2 で止まった: 引数の誤りか、機械チェックを実行できない。表示された理由を読み、手順の表のコマンドと照らす
- 終了コード 4: 小項目の機械チェックが不合格。表示された不合格の検査を読み、その小項目を起動し直す
- 終了コード 1 か、上に無い終了コード: [段階に共通の操作](../common.md) の「ヘッドレスの起動」の確かめ方
- 8-5 が設定の不足を報告した: 報告の足りない設定を、3 の「GitHub の設定」で足してから 8-5 を起動し直す
- 8-6 が、PR の CI の plan の認証か backend の失敗を報告した: 3 の「GitHub の設定」の secret と変数の名前、`bootstrap/` の `github_repo` と environment の名前が合っているかを確かめる。plan が `Not authorized to perform sts:AssumeRoleWithWebIdentity` で失敗したなら、`bootstrap/` の `oidc_subject_prefix` が `gh api repos/<組織>/<リポジトリ>/actions/oidc/customization/sub --jq .sub_claim_prefix` の値と同じかも確かめ、違えば `terraform.tfvars` を直して `bootstrap/` を apply し直す（template-infra の README の「AWS と GitHub の連携の準備」）。直したら、PR の CI を再実行する
- 8-6 の PR の `pr-body` が「`Refs:` の ID `RES-<n>` が定義されていません」で不合格になった: 8-1 の成果物を作業ブランチ `stage-8` に push 済みかを確かめる。push したら、PR の CI を再実行する
- 8-6 の PR の CI（IaC の検査、plan）がリソースの定義の誤りで不合格になった: 同じ Issue 番号で 9 を起動し直す
- 段階 8 の skill が、リモートの main の取り込みの競合を報告した: 手元の `stage-8` で競合を解いてマージコミットを作り、`git push origin stage-8` してから同じ行を起動し直す
- apply の job が承認待ちにならない: plan に変更が無ければ、apply の job は動かない（3 の「apply とデプロイの承認」）。変更があるなら、environment のデプロイできるブランチと、実行のブランチが main かを確かめる。前の apply の実行が承認待ちなら、待機している
- PR の plan か、apply の workflow の plan か apply が、state のロック（`Error acquiring the state lock`）で失敗した: 別の実行が 5 分より長くロックを持っていた。所有者が、ロックを持つ実行（同じリポジトリの PR の CI か apply の workflow）が終わった後に、失敗した実行を再実行する（Re-run failed jobs）。apply の workflow の実行は、承認待ちにならずに失敗しているため、再実行しないとマージした変更が適用されない
- apply の job が失敗した: 人が、原因のモジュールの Issue を再び開き（`gh issue reopen <番号> --comment "apply の失敗: <実行の URL> <エラーの要点>"`）、同じ番号で 9 を起動する。PR の plan を確かめてマージし、11 で新しい apply の実行を承認する。失敗の前に作られたリソースは state に残り、新しい plan はそれとの差分を出す。エラーの要点は、job `apply` のログの `エラー:` で始まる行（診断の要約、アドレス、場所）から取る。原因のモジュールが分からなければ、その行のアドレス（`module.<モジュール>.…`）で決める
- ユーザーデータを変えていない apply の job `plan` の Summary で、BE のインスタンスが置き換えの行にあり、理由の属性が `ami`: BE のホストのモジュールに構成規約の `lifecycle { ignore_changes = [ami] }` が無い。承認せずに却下（Reject）し、人が BE のホストのモジュールの Issue を再び開き（`gh issue reopen <番号> --comment "AMI の変化での入れ替え: <実行の URL>"`）、同じ番号で 9 を起動する。PR の plan の要約の置き換えの行に BE のインスタンスが無いことを確かめてマージし、11 で新しい apply の実行を承認する
- PR の plan の要約か、apply の job `plan` の Summary の置き換えの行に、BE のデータ用のボリューム（`aws_ebs_volume`）がある: BE のホストのモジュールが、ボリュームの `availability_zone` を構成規約のとおりに BE のサブネットの AZ から取っていない。PR ならマージせず、apply の承認待ちなら承認せずに却下（Reject）する。人が BE のホストのモジュールの Issue を再び開き（`gh issue reopen <番号> --comment "データ用のボリュームの置き換え: <PR か実行の URL>"`）、同じ番号で 9 を起動する。PR の plan の要約の置き換えの行にボリュームが無いことを確かめてマージし、11 で新しい apply の実行を承認する
- 8-8 がデプロイか疎通の不合格を報告した: 報告の事実を読み、原因のモジュールの Issue（skill が再び開いたもの）を 8-6 で直す。原因が be か fe のコードなら、3 の「依頼の取り込み」と同じ道で依頼する
- 判定が保留か No-Go になった: 次の操作は [段階に共通の操作](../common.md) の「人の判定の受け渡し」の 6 にある
- 判定の後に成果物を変える: [段階に共通の操作](../common.md) の「再判定」

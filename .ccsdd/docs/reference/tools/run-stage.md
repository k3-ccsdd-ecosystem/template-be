# run-stage リファレンス

起動スクリプト（`.ccsdd/scripts/run-stage.sh`）の使い方、入力、出力と終了コードを示す。

結論: 起動スクリプトは、段階番号と小項目 ID（か skill 名）を受け取り、小項目の skill をヘッドレスの Claude Code で 1 回起動して、結果 JSON を `.ccsdd/runs/` に保存し、成果物の小項目なら小項目の機械チェックの結果を終了コードで返す。

この文書の構成（呼び出しから結果への順に読む）:

1. 使い方
2. 入力
3. 出力と終了コード

## 1. 使い方

製品リポジトリのルートで、段階の小項目を skill としてヘッドレス起動する。

```bash
bash .ccsdd/scripts/run-stage.sh <段階番号> <小項目 ID | skill 名> [プロンプト]
bash .ccsdd/scripts/run-stage.sh 1 1-3
bash .ccsdd/scripts/run-stage.sh 3 3-7 "#12"            # 実装ループは 1 回の起動で 1 つの Issue
CCSDD_DRY_RUN=1 bash .ccsdd/scripts/run-stage.sh 1 1-3   # 起動せずにコマンドを表示
```

## 2. 入力

- 実行するコマンド: `claude -p "/<skill> <小項目 ID> <プロンプト>" --model opus --setting-sources project --settings .claude/settings.json --output-format json --max-turns 50 --append-system-prompt "<ヘッドレス実行の通知>"`（`CCSDD_MODEL`、`CCSDD_MAX_TURNS` で変更できる）
  - `--max-turns` の既定は、skill の SKILL.md に `metadata.ccsdd-max-turns` があればその値（実装ループの `ccsdd-implement` は 120）、無ければ 50
  - ヘッドレス実行であること（人に質問できない、止まるときは理由を報告する）は、skill の引数に混ぜずにシステムプロンプトへの追記で伝える

## 3. 出力と終了コード

- 結果 JSON を `.ccsdd/runs/<日時>-<段階>-<小項目 ID>.json` に保存し、`permission_denials`（件数と内容）と `total_cost_usd`（参考値）を要約して表示する。`.ccsdd/runs/` はコミットしない（雛形の `.gitignore` に入れる）
- claude が成功し、小項目が成果物の小項目なら、`gate-check --stage <n> --subitem <小項目 ID>` で小項目の機械チェックを行い、結果を表示する

| 終了コード | 意味 |
|---|---|
| 0 | claude が成功し、小項目の機械チェックが合格。成果物を持たない小項目（判定の小項目など）、機械チェックを行わない引数の起動、skill 名での起動は、claude が成功すれば 0。`CCSDD_DRY_RUN=1` は claude を起動せずに 0 |
| 1 | claude は 0 で終わったが、上限のターン数に達した（結果の種類が `error_max_turns`）か、結果 JSON の `is_error` が true か、出力が JSON でない |
| 2 | 引数か実行環境の誤り（git リポジトリの外、`.claude/settings.json` か skill が無い、`claude` か `node` が無い、上限のターン数が正の整数でない、表示中のブランチがリモートの main に含まれ `core.lock` がリモートの main と違う）、または機械チェックを実行できない |
| 3 | 引数が対話の入口の語のため、claude を起動する前に止まった（入口の行を表示する） |
| 4 | claude は成功したが、小項目の機械チェックが不合格 |
| その他 | claude の終了コード（claude が失敗した） |

- 起動の前に、`git fetch origin main` で取得し、手元の `core.lock` と `origin/main` の `core.lock` を比べる。違うとき、表示中のブランチが `origin/main` に含まれれば（`git merge-base --is-ancestor HEAD origin/main`）、main に切り替えて最新にするコマンドを表示して終了コード 2 で止まる。含まれなければ、作業ブランチに main を取り込むよう警告して起動を続ける。取得に失敗したときは、警告して起動を続ける。`CCSDD_DRY_RUN=1` では比べない
- 結果 JSON の `is_error` が true（利用量の上限などで作業せずに終わった起動を含む）なら、結果の種類によらず終了コード 1 で終わり、機械チェックを行わない
- 起動が上限のターン数に達したかは、起動スクリプトが表示する結果の種類で読む。上限に達した起動は、結果の種類が `error_max_turns` になり、0 以外の終了コードで終わる。表示されるターン数は参考値で、上限と比べて判断しない
- 6-4 にブランチを渡す起動（[stage-06.md](../process/stages/stage-06.md) の「段階 3 のやり直しでのステップの定義の修正」）では、起動スクリプトは小項目の機械チェックを行わず、「機械チェック: 対象外」と表示する。この起動は E2E 結果を書かないため
  - 小項目の機械チェック: 起動スクリプトも skill も行わない。この起動は E2E 結果を書かないため。完了は、skill が報告する `npm run e2e` の合格と、PR の `e2e` の検査で確かめる
- 起動スクリプトは、判定の小項目を段階の最後の小項目とみなさない。段階 12 の 12-3（判定の後の実施）も成果物の小項目として `gate-check --subitem 12-3` を行う。リリース記録が無い間は、検査がすべて対象外になり合格（終了コード 0）
- 起動スクリプトに入口の語を渡すと（例: `run-stage.sh 3 3-8 "結果を伝える"`）、起動スクリプトは skill を起動せずに、入口の行を表示して終了コード 3 で終わる。小項目の機械チェックと実行の記録は行わない
- `permission_denials` は終了コードに含めない。拒否があっても成果物ができたかは機械チェックで分かる。Read / Edit の deny で止めた操作は `permission_denials` に載らない
- trust dialog を承認していないディレクトリでは、起動のたびに `Ignoring <件数> permissions.allow entries from .claude/settings.json: this workspace has not been trusted.` で始まる警告が出る。警告が出ても、`--settings .claude/settings.json` で渡した allow は効く（skill の commit、push、PR の作成は拒否されない）

# 段階 4: API 契約

リポジトリ: be。判定: GATE-4 契約承認。引き渡し物: openapi.yaml（fe はモックサーバで先行できる）。

この文書の構成:

1. 小項目の対応表（インプット、アウトプット、skill、機械チェック）と書く範囲
2. 作業の進め方
3. 判定と引き渡し物

パスの書き方は [gates.md](../gates.md) の冒頭と同じ（テンプレートは core の `templates/`、製品リポジトリでは `.ccsdd/templates/`）。

## 1. 小項目の対応表

「機械チェック」は判定 4-7 で gate-checker が行う検査（詳細は [gates.md](../gates.md) の 9 節）。段階 4 は新規・既存とも全小項目を行う。

| ID | 中項目 | 小項目 | インプット | アウトプット（置き場） | テンプレート | skill | agent | 機械チェック |
|---|---|---|---|---|---|---|---|---|
| 4-1 | 準備 | be リポジトリの作成と雛形適用（CI を含む） | 3-10 判定記録（fe） | be リポジトリ（構成規約 `CLAUDE.md`、アプリの骨組み、CI、AI 設定 `.claude/`、core の配布物 `.ccsdd/` と `core.lock`、成果物ディレクトリ） | — | —（人が実施。2 節） | — | — |
| 4-2 | 準備 | 入力の固定 | 4-1 be リポジトリ、3-9 データ要求一覧、3-3 画面仕様（fe）、1-6 制約一覧（spec） | 入力記録（`docs/04-api/inputs.md`） | `common/inputs.md` | `ccsdd-inputs` | api-designer | 入力記録の検査（必須の入力、固定先、参照する ID） |
| 4-3 | 設計 | データモデル概形の作成 | 4-2 入力記録 | データモデル概形（`docs/04-api/data-model.md`。ID: `ENT`） | `be/04-api/data-model.md` | `ccsdd-api-contract` | api-designer | 必須節、表、全データ要求にエンティティ、`ENT` の形式・重複・参照 |
| 4-4 | 設計 | 認証方式とエラー規約の定義 | 4-2 入力記録（制約一覧の認証方式） | 認証方式・エラー規約（`docs/04-api/auth-errors.md`） | `be/04-api/auth-errors.md` | `ccsdd-api-contract` | api-designer | 必須節、方式の値、根拠の制約、表 |
| 4-5 | 作成 | OpenAPI の作成 | 4-3 データモデル概形、4-4 認証方式・エラー規約、4-2 入力記録 | openapi.yaml（`docs/04-api/openapi.yaml`。ID: `API`） | `be/04-api/openapi.yaml` | `ccsdd-api-contract` | api-designer | YAML の構文、全操作に API ID、全操作がデータ要求を参照、全データ要求に API、`API` の形式・重複・参照 |
| 4-6 | 確認 | 契約の検証 | 4-5 openapi.yaml、3-9 データ要求一覧（4-2 の固定先） | 検証結果（`docs/04-api/contract-check.md`） | `be/04-api/contract-check.md` | `ccsdd-api-contract` | api-designer | 必須節、結果の値、対象コミット、対応表と openapi.yaml の参照の一致、全データ要求が対応表にある |
| 4-7 | 判定 | 契約承認 | 4-5 openapi.yaml、4-6 検証結果 | 判定記録（`gates/gate-4.md`、`gates/gate-4.result.json`） | `common/gate.md` | `ccsdd-gate` | reviewer | 上記すべてと、lint とモックサーバの結果が合格。CI では判定記録（`--record`）、コードの検査、契約の検証も |

- 4-2 の固定先（fe、spec）の読み方は段階 3 と同じ（[stage-03.md](./stage-03.md) の 1 節の注記）。「参照元」の書き方も同じ
- 契約の検証のコマンドは雛形の `npm run contract`（OpenAPI の lint に Redocly CLI、モックサーバに Prism を使う。D29）

### 書く範囲

各小項目の成果物に書くこと・書かないこと。共通の原則は core の `claude/rules/documents.md` の「書く範囲」。入力から書けない節と表の欄は「該当なし（理由）」と書く。入力の語（ストーリー、画面名、項目名、操作の名前）はそのまま使い、括弧の言い換えや説明を足さない（L100）。

#### 4-2 入力記録

- 書くこと: fe の GATE-3 の後の main のコミットで 3-3・3-9 の固定先、spec の 1-6 の固定先（fe の段階 3 の入力記録が固定した spec のコミット）、段階 4 で参照する ID
- 書かないこと: 入力の内容の要約と転記

#### 4-3 データモデル概形

- 書くこと: データ要求の「データ」と「項目」から導くエンティティ（名前、属性と論理型、必須か）、エンティティの間の関係と多重度、データ要求とエンティティの対応。更新・削除の対象を特定する識別子は、データ要求に無くても属性に置く
- 書かないこと: テーブル・列の型・索引の物理設計、API のパスとスキーマ、データ要求に無いエンティティと属性

#### 4-4 認証方式・エラー規約

- 書くこと: 制約一覧の認証方式（`CST`）から選んだ方式（テンプレートの選択肢から 1 つ）と、適用する操作の範囲。全操作に共通のエラー応答の形式と、状況（入力検証の違反、対象が無い、認証の失敗）ごとのステータスと出所
- 書かないこと: 鍵・トークン・パスワードの値と保管方法、利用者の管理の機能、個々の操作のエラー（4-5 に書く）、実装のライブラリ

#### 4-5 openapi.yaml

- 書くこと: データ要求ごとの操作（パス、メソッド、パラメータ、要求と応答のスキーマ、エラー応答）、認証方式の適用（`security`）、モックサーバが返す例（`examples`）、各操作の `x-ccsdd-id` と `x-ccsdd-refs`（[ids.md](../ids.md) の 3 節）。スキーマの項目はデータモデル概形の属性にそろえる
- 書かないこと: データ要求に無い操作、`servers` の本番の URL、実装（データベース、フレームワーク）、性能とレート制限

#### 4-6 検証結果

- 書くこと: 検証のコマンドと結果（lint、モックサーバの起動）、検証したコミット、不合格なら指摘の要約、データ要求・画面・API の対応表（openapi.yaml の `x-ccsdd-refs` から作る）
- 書かないこと: 結果の解釈と改善の提案、コマンドの出力の全文

## 2. 作業の進め方

段階 4 は fe の GATE-3 の PR がマージされてから始める。

4-1 は人が行う。手順とコマンドは template-be の README の「製品リポジトリの作り方」で、段階 3 の 3-1 と同じ流れ（テンプレートからの作成、ruleset とブランチの自動削除の適用、仕上げの作業ブランチ `init/<製品>-be`、`sync-core.sh --type be`、`npm ci`、PR のマージ）。

4-2〜4-7 は、be リポジトリのルートで `bash .ccsdd/scripts/run-stage.sh` で skill を起動する:

```bash
bash .ccsdd/scripts/run-stage.sh 4 4-2 "<組織>/<製品>-fe"
bash .ccsdd/scripts/run-stage.sh 4 4-3
bash .ccsdd/scripts/run-stage.sh 4 4-4
bash .ccsdd/scripts/run-stage.sh 4 4-5
bash .ccsdd/scripts/run-stage.sh 4 4-6
bash .ccsdd/scripts/run-stage.sh 4 4-7
```

- 作業ブランチ: skill は `stage-4` に成果物を書き、小項目ごとにコミットして push する。始める前に、リモートに `stage-4` があれば取り込む
- 段階の開始: 4-2 は fe の固定先のコミットで GATE-3 の判定が Go か条件付き Go であることを確かめる。spec の固定先は、fe の段階 3 の入力記録（fe の固定先のコミットの `docs/03-ui/inputs.md`）にある spec のコミットにする。4-3 以降の skill は、作業ブランチに入力記録があることを確かめてから始める
- 4-5 を直したら 4-6 をやり直す
- 前段階の変更: fe や spec の成果物の変更が要るときは、そのリポジトリへ Issue を出す。変更がマージされたら、4-2 に理由（Issue の URL）を渡して再び起動し、固定先を更新する

## 3. 判定と引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| openapi.yaml | `docs/04-api/openapi.yaml` | 5-1、5-5、6-1 入力の固定 |
| データモデル概形 | `docs/04-api/data-model.md` | 5-1、5-2 |

- 段階 5 は同じ be リポジトリで受け取る。段階 6 の fe リポジトリは、入力記録にパスとコミットを固定して参照する

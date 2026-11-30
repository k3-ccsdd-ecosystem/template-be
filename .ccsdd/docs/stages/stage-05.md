# 段階 5: BE 設計・実装

リポジトリ: be。判定: GATE-5 BE 完了。引き渡し物: 動く BE、実行環境要件（ランタイム、ミドルウェア、設定値・秘密情報、データ管理要件）。

この文書の構成:

1. 小項目の対応表（インプット、アウトプット、skill、機械チェック）と書く範囲
2. 作業の進め方
3. 判定と引き渡し物

パスの書き方は [gates.md](../gates.md) の冒頭と同じ（テンプレートは core の `templates/`、製品リポジトリでは `.ccsdd/templates/`）。

## 1. 小項目の対応表

「機械チェック」は判定 5-8 で gate-checker が行う検査（詳細は [gates.md](../gates.md) の 10 節）。段階 5 は新規・既存とも全小項目を行う。

| ID | 中項目 | 小項目 | インプット | アウトプット（置き場） | テンプレート | skill | agent | 機械チェック |
|---|---|---|---|---|---|---|---|---|
| 5-1 | 設計 | API ごとのデータフローとシーケンスの設計 | 4-7 判定記録、4-5 openapi.yaml、4-3 データモデル概形 | シーケンス図・データフロー（`docs/05-backend/sequences.md`。ID: `SEQ`） | `be/05-backend/sequences.md` | `ccsdd-backend` | be-developer | 必須節、全 API にシーケンス、全シーケンスが API を参照、`SEQ` の形式・重複・参照 |
| 5-2 | 設計 | 永続化の設計 | 4-3 データモデル概形、5-1 シーケンス図 | 永続化設計（`docs/05-backend/persistence.md`） | `be/05-backend/persistence.md` | `ccsdd-backend` | be-developer | 必須節、表、全エンティティにスキーマ |
| 5-3 | 作成 | 実装タスクの分解と Issue 起票 | 5-1 シーケンス図、5-2 永続化設計 | Issue（API の操作ごとに 1 件。題 `API-<n>: <要約>`、ラベル `stage-5`） | `common/issue.md` | `ccsdd-issues` | be-developer | —（判定の PR で CI が段階の Issue の完了を検査） |
| 5-4 | 作成 | 実装ループ（実装計画 → 実装 → 単体試験 → セルフレビュー → PR） | 5-3 Issue | 実装済みコード（置き場は構成規約）、実装の PR（Issue ごと） | `common/pr.md` | `ccsdd-implement` | be-developer | —（実装の PR ごとに CI がコードと PR 本文を検査） |
| 5-5 | 確認 | API テスト（契約に対する自動試験） | 5-4 実装済みコード、4-5 openapi.yaml | API テスト結果（`docs/05-backend/api-test-results.md`）、API の試験のコード | `be/05-backend/api-test-results.md` | `ccsdd-backend` | be-developer | 必須節、コマンド・対象コミット・実行日時、全 API に結果、結果の値 |
| 5-6 | 確認 | ローカル実行手順の整備 | 5-4 実装済みコード | ローカル実行手順（`docs/05-backend/local-run.md`） | `be/05-backend/local-run.md` | `ccsdd-backend` | be-developer | 必須節、表、秘密情報の値 |
| 5-7 | 確認 | 実行環境要件の整理 | 5-4 実装済みコード、5-2 永続化設計 | 実行環境要件（`docs/05-backend/runtime-requirements.md`） | `be/05-backend/runtime-requirements.md` | `ccsdd-backend` | be-developer | 必須節、4 項目の網羅、表の全列 |
| 5-8 | 判定 | BE 完了 | 5-5 API テスト結果、5-6 ローカル実行手順、5-7 実行環境要件 | 判定記録（`gates/gate-5.md`、`gates/gate-5.result.json`） | `common/gate.md` | `ccsdd-gate` | reviewer | 上記すべてと、全 API の試験が合格。CI では判定記録（`--record`）、コードの検査（API の試験を含む）、BE の起動、段階の Issue の完了も |

- 構成規約（層、コードの置き場、試験の書き方、永続化の依存）は be リポジトリのルートの `CLAUDE.md`（雛形が持つ）

### 書く範囲

各小項目の成果物に書くこと・書かないこと。共通の原則は core の `claude/rules/documents.md` の「書く範囲」。入力から書けない節と表の欄は「該当なし（理由）」と書く。入力の語（ストーリー、画面名、項目名、操作の名前）はそのまま使い、括弧の言い換えや説明を足さない（L100）。

#### 5-1 シーケンス図・データフロー

- 書くこと: openapi.yaml の操作ごとの処理の順序（要求の受け取り、認証、入力検証、ドメインの規則、永続化の読み書き、応答とエラー）を Mermaid の `sequenceDiagram` で、読み書きするエンティティと操作（作成 / 読み取り / 更新 / 削除）をデータフローの表で。参加者は構成規約の層
- 書かないこと: テーブル・列・問い合わせ（5-2）、コード、インフラの構成要素、性能と可用性の対策、openapi.yaml に無い処理

#### 5-2 永続化設計

- 書くこと: 保存方式（構成規約にある方式から選ぶ）、エンティティごとの保存先・項目・型・制約、マイグレーションの方針（スキーマの変更の作り方と適用の時機）
- 書かないこと: クラウドのサービスとリージョン、バックアップと保持期間、接続先の値と秘密情報、データモデル概形に無い項目

#### 5-3 Issue

- 書くこと: 操作ごとの依頼内容、参照（openapi.yaml の操作、シーケンス、永続化設計のリポジトリ・パス・コミット）、完了の条件（応答が openapi.yaml のステータス・スキーマ・エラー応答に合う、シーケンスの順序で処理する、コードの検査の合格）、`Refs:`（`API`、`SEQ`、`ENT`）
- 書かないこと: 実装の方法の指定、他の操作の作業

#### 5-4 実装済みコード

- 書くこと: Issue の操作を、シーケンスと永続化設計のとおりに実装するコードと単体試験。その操作が使う保存先のマイグレーション
- 書かないこと: 他の操作、openapi.yaml に無い振る舞い、依存とビルド・試験の設定、CI、成果物（`docs/`）

#### 5-5 API テスト結果

- 書くこと: 操作ごとの試験（試験名に `API-<n>`。応答のステータスとスキーマが openapi.yaml に合い、エラー応答がエラー規約に合うことを確かめる）、実行したコマンド・対象コミット・実行日時・操作ごとの結果
- 書かないこと: openapi.yaml に無い振る舞いの試験、性能の試験、結果の解釈

#### 5-6 ローカル実行手順

- 書くこと: 前提（ランタイムと版）、依存の導入と起動のコマンド、待ち受けるポート、設定値（名前、用途、既定値、秘密情報か）、依存するミドルウェア
- 書かないこと: 秘密情報の値、クラウドでの手順、コードに無い設定値

#### 5-7 実行環境要件

- 書くこと: コードと設定（依存の定義、設定値の読み込み、永続化設計）から読み取れるランタイム、ミドルウェア、設定値・秘密情報、データ管理の要件と、根拠（ファイルのパス）
- 書かないこと: 性能・可用性・復旧の目標、クラウドのサービスと構成、秘密情報の値、根拠の無い要件

## 2. 作業の進め方

段階 5 は GATE-4 の PR をマージしてから始める。be リポジトリのルートで:

```bash
bash .ccsdd/scripts/run-stage.sh 5 5-1
bash .ccsdd/scripts/run-stage.sh 5 5-2
bash .ccsdd/scripts/run-stage.sh 5 5-3
bash .ccsdd/scripts/run-stage.sh 5 5-4 "#<Issue 番号>"   # Issue ごとに 1 回。PR のマージの後に次の Issue
bash .ccsdd/scripts/run-stage.sh 5 5-5
bash .ccsdd/scripts/run-stage.sh 5 5-6
bash .ccsdd/scripts/run-stage.sh 5 5-7
bash .ccsdd/scripts/run-stage.sh 5 5-8
```

- 作業ブランチ: skill は `stage-5` に成果物を書き、小項目ごとにコミットして push する。始める前に、リモートに `stage-5` があれば取り込む
- 段階の開始: 各 skill は `git show origin/main:gates/gate-4.md` で GATE-4 の判定が Go か条件付き Go であることを確かめる
- 5-3、5-4: Issue の起票と実装ループの進め方は段階 3 の 3-5、3-7 と同じ（ラベル `stage-5`、実装ブランチ `issue-<Issue 番号>`、`stage-5` への PR、1 つの PR をマージしてから次の Issue）
- 5-5: 不合格の操作があれば、skill がその操作の Issue を再び開く（コメントに不合格の試験）。5-4 で直してから 5-5 をやり直す。「実行日時」の形と取り方は [gates.md](../gates.md) の 10 節
- 5-6: 依存の導入と起動のコマンド、ポートと許可する送り元の設定値は、雛形の形（構成規約）に従う。段階 6 の E2E はこの形で BE を起動する
- 成果物の小項目（5-1、5-2、5-5〜5-7）を再び起動すると、skill は現在のインプットから作り直して上書きする。同じ対象には既存と同じ ID（`SEQ`）を使う。差分があればコミットし、無ければ「変更なし」と報告する（L107）
- 段階 5 の判定の後に fe が 6-4 で再び開いた Issue（ラベル `stage-5`。L106）は、5-4 に Issue 番号を渡して起動し、main への PR で直す

## 3. 判定と引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| 動く BE（実装済みコード） | `.` | 6-1 入力の固定 |
| ローカル実行手順 | `docs/05-backend/local-run.md` | 6-1 入力の固定 |
| 実行環境要件 | `docs/05-backend/runtime-requirements.md` | 7-2 入力の固定 |
| シーケンス図・データフロー | `docs/05-backend/sequences.md` | 7-2 入力の固定 |

- openapi.yaml は GATE-4 の引き渡し物で、6-1 は GATE-5 の後のコミットで固定する
- 受け取る fe・infra のリポジトリは、これらをコピーせず入力記録にパスと GATE-5 のマージ後のコミットを固定して参照する

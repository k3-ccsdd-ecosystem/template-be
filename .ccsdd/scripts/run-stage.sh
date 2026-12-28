#!/usr/bin/env bash
# 製品リポジトリで段階の skill をヘッドレス起動し、結果 JSON を記録する（D23）。
#
# 使い方: run-stage.sh <段階番号> <小項目 ID | skill 名> [プロンプト...]
#   例: run-stage.sh 1 1-3
#       run-stage.sh 1 1-2 "着想メモ: <メモの本文、またはファイルのパス>"
#       run-stage.sh 1 1-8 "判定: Go 判定者: <GitHub アカウント> 日付: <YYYY-MM-DD> 条件: なし 理由: <理由>"
#
# 小項目 ID を渡すと、.claude/skills/*/SKILL.md の metadata.ccsdd-subitems からその小項目の skill を探し、
# 「/<skill> <小項目 ID> <プロンプト>」で起動する。skill 名を渡すと「/<skill> <プロンプト>」で起動する。
#
# 実行するコマンド（製品リポジトリのルートで）:
#   claude -p <プロンプト> --model opus --setting-sources project --settings .claude/settings.json \
#     --output-format json --max-turns <n> --append-system-prompt <ヘッドレス実行の通知>
# ヘッドレス実行であること（人に質問できない、止まるときは理由を報告する）は、skill の引数に混ぜずに
# システムプロンプトへの追記で伝える（L109）。
# 結果 JSON は .ccsdd/runs/<日時>-<段階>-<小項目 ID または skill 名>.json に保存し、
# permission_denials（件数と内容）と total_cost_usd（参考値）を標準出力に要約する。
# claude が成功し、小項目が成果物の小項目なら、その小項目の機械チェック（gate-check --subitem）を実行する。
#
# 環境変数: CCSDD_MAX_TURNS（既定は skill の SKILL.md の metadata.ccsdd-max-turns、無ければ 50）、
#   CCSDD_MODEL（既定 opus）、CCSDD_DRY_RUN=1（起動せずにコマンドを表示）
# 引数が対話の入口なら（skill の SKILL.md の metadata.ccsdd-dialog-entries に宣言した「<小項目 ID>:<入口の語>」と、
# 小項目 ID とその後の引数全体が一致するとき）、claude を起動せずに、対話で入力する入口の行を表示して止まる。
# 小項目の機械チェックと結果 JSON の記録は行わない（L205、L206）。
# 成果物を書かない起動の引数（skill の SKILL.md の metadata.ccsdd-unchecked-args に宣言した
# 「<小項目 ID>:<小項目 ID の後の引数の最初の語>」と一致するとき。例: 6-4:ブランチ:）では、小項目の機械チェックを
# 行わず「機械チェック: 対象外」と表示する（L226）。
# 起動の前に git fetch origin main を行い、手元の core.lock を origin/main の core.lock と比べる（L317）。違うとき、
# 表示中のブランチが origin/main に含まれれば、main に切り替えて最新にするコマンドを表示して 2 で止まる。含まれなければ
# 警告して起動を続ける。取得に失敗したときも警告して続ける。CCSDD_DRY_RUN=1 では比べない。
# 終了コード:
#   0   claude が成功し、小項目の機械チェックが合格（判定の小項目、skill 名での起動、機械チェックを行わない引数の
#       起動は claude の成功だけ）
#   2   引数の誤り、表示中のブランチが origin/main に含まれ core.lock が origin/main と違う、
#       または機械チェックを実行できない
#   3   引数が対話の入口のため、claude を起動せずに止まった（入口の行を表示する）
#   4   claude は成功したが、小項目の機械チェックが不合格
#   他  claude の終了コード（claude が失敗した）。上限のターン数に達した起動（結果の種類が error_max_turns）と、
#       結果 JSON の is_error が true の起動も失敗で、claude が 0 で終わっていれば 1（L162、L320）
#   permission_denials は終了コードに含めない（成果物ができたかは機械チェックで判断する）
set -euo pipefail

die() {
  echo "run-stage: $*" >&2
  exit 2
}

usage() {
  sed -n '2,41p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//' >&2
  exit 2
}

[ $# -ge 2 ] || usage
stage="$1"
target="$2"
shift 2
extra="$*"

[[ "$stage" =~ ^([1-9]|1[0-2])$ ]] || die "段階番号は 1〜12 の整数で指定してください: $stage"
model="${CCSDD_MODEL:-opus}"

root="$(git rev-parse --show-toplevel 2>/dev/null)" || die "git リポジトリの中で実行してください"
cd "$root"
settings=".claude/settings.json"
[ -f "$settings" ] || die "$settings がありません（core の scripts/sync-core.sh で配布してください）"

if [[ "$target" =~ ^[0-9]+-[0-9]+$ ]]; then
  subitem="$target"
  [ "${subitem%%-*}" = "$stage" ] || die "小項目 $subitem は段階 $stage のものではありません"
  skill=""
  for f in .claude/skills/*/SKILL.md; do
    [ -f "$f" ] || continue
    if grep -Eq "^[[:space:]]*ccsdd-subitems:.*[\" ]${subitem}([\" ]|$)" "$f"; then
      skill="$(basename "$(dirname "$f")")"
      break
    fi
  done
  [ -n "$skill" ] || die "小項目 $subitem を扱う skill が .claude/skills にありません"
  args="$subitem${extra:+ $extra}"
  label="$subitem"
else
  subitem=""
  skill="$target"
  [ -f ".claude/skills/$skill/SKILL.md" ] || die "skill $skill が .claude/skills にありません"
  args="$extra"
  label="$skill"
fi
prompt="/$skill${args:+ $args}"

# 対話の入口（L205、L206）: 最初の語（小項目 ID）と残りの全体が、skill の宣言した入口と一致すれば claude を起動しない
entries="$(grep -E -m 1 '^[[:space:]]*ccsdd-dialog-entries:' ".claude/skills/$skill/SKILL.md" | sed -E 's/^[^:]*:[[:space:]]*"?([^"]*)"?.*$/\1/' || true)"
if [ -n "$entries" ] && [[ "$args" == *" "* ]]; then
  entry_id="${args%% *}"
  entry_word="${args#* }"
  for entry in $entries; do
    if [ "$entry" = "$entry_id:$entry_word" ]; then
      echo "run-stage: 「$entry_word」は対話の入口で、人に尋ねられないヘッドレスの起動では行わない。claude を起動せずに止まる（L205）"
      echo "製品リポジトリのクローンのルートで Claude Code を対話で始め、メッセージの行頭に次の行を入力する:"
      echo "/$skill $entry_id $entry_word"
      exit 3
    fi
  done
fi

# 機械チェックを行わない引数（L226）: 小項目 ID と、その後の引数の最初の語が、skill の宣言と一致するとき
unchecked=""
unchecked_decl="$(grep -E -m 1 '^[[:space:]]*ccsdd-unchecked-args:' ".claude/skills/$skill/SKILL.md" | sed -E 's/^[^:]*:[[:space:]]*"?([^"]*)"?.*$/\1/' || true)"
if [ -n "$subitem" ] && [ -n "$unchecked_decl" ] && [ -n "$extra" ]; then
  first_word="${extra%% *}"
  for decl in $unchecked_decl; do
    if [ "${decl%%:*}" = "$subitem" ] && [ "${decl#*:}" = "$first_word" ]; then
      unchecked="$first_word"
      break
    fi
  done
fi

# 上限のターン数: CCSDD_MAX_TURNS、無ければ skill の metadata.ccsdd-max-turns、無ければ 50（L30）
skill_turns="$(grep -E -m 1 '^[[:space:]]*ccsdd-max-turns:' ".claude/skills/$skill/SKILL.md" | sed -E 's/^[^:]*:[[:space:]]*"?([^"[:space:]]*)"?.*$/\1/' || true)"
if [ -n "${CCSDD_MAX_TURNS:-}" ]; then
  max_turns="$CCSDD_MAX_TURNS"
  [[ "$max_turns" =~ ^[1-9][0-9]*$ ]] || die "CCSDD_MAX_TURNS は正の整数で指定してください: $max_turns"
else
  max_turns="${skill_turns:-50}"
  [[ "$max_turns" =~ ^[1-9][0-9]*$ ]] || die "skill $skill の metadata.ccsdd-max-turns が正の整数ではありません: $max_turns"
fi

# ヘッドレス実行の通知（システムプロンプトへの追記。L109）
headless='この起動は run-stage.sh によるヘッドレス実行（claude -p）である。人に質問できず、応答を待てない。判断に迷う事項は入力の範囲で暫定で決め、最後の報告に理由と並べる（.claude/rules/delegation.md の「ヘッドレス実行」）。作業を止めるときは、止めた理由と要る入力を報告する。'

if [ "${CCSDD_DRY_RUN:-}" = "1" ]; then
  printf 'claude -p "%s" --model %s --setting-sources project --settings %s --output-format json --max-turns %s --append-system-prompt "%s"\n' \
    "$prompt" "$model" "$settings" "$max_turns" "$headless"
  exit 0
fi

command -v claude >/dev/null 2>&1 || die "claude コマンドがありません"
command -v node >/dev/null 2>&1 || die "node がありません"

# core の版（L317）: 手元の core.lock を origin/main の core.lock と比べる。表示中のブランチが origin/main に
# 含まれて core.lock が違えば、マージ済みの古いブランチのため止まる。含まれなければ警告して続ける
if GIT_TERMINAL_PROMPT=0 git fetch --quiet origin main >/dev/null 2>&1; then
  local_lock=""
  [ -f core.lock ] && local_lock="$(tr -d '\r' <core.lock)"
  remote_lock="$(git show origin/main:core.lock 2>/dev/null | tr -d '\r' || true)"
  if [ "$local_lock" != "$remote_lock" ]; then
    if git merge-base --is-ancestor HEAD origin/main 2>/dev/null; then
      {
        echo "run-stage: 手元の core.lock がリモートの main と違う。表示中のブランチはリモートの main に含まれ、古い（L317）"
        echo "次のコマンドで main に切り替えて最新にしてから、同じコマンドで起動し直す:"
        echo "git switch main"
        echo "git pull --ff-only origin main"
      } >&2
      exit 2
    fi
    echo "run-stage: 警告: 手元の core.lock がリモートの main と違う。表示中のブランチはリモートの main に含まれない作業ブランチで、main の core を取り込んでいない。段階の作業ブランチなら、core への追従の 5 で main を取り込んでから起動し直す（L317）。起動は続ける" >&2
  fi
else
  echo "run-stage: 警告: git fetch origin main に失敗した。core.lock をリモートの main と比べずに起動を続ける（L317）" >&2
fi

mkdir -p .ccsdd/runs
out=".ccsdd/runs/$(date +%Y%m%d-%H%M%S)-${stage}-${label}.json"

echo "run-stage: $prompt（model: $model、max-turns: $max_turns）" >&2
set +e
# Git Bash（Windows）で「/」始まりの引数がパスに変換されないようにする
MSYS_NO_PATHCONV=1 MSYS2_ARG_CONV_EXCL='*' claude -p "$prompt" \
  --model "$model" \
  --setting-sources project \
  --settings "$settings" \
  --output-format json \
  --max-turns "$max_turns" \
  --append-system-prompt "$headless" >"$out"
code=$?
set -e

node - "$out" "$code" "$stage" "$subitem" "$max_turns" "$unchecked" <<'JS'
const fs = require("node:fs");
const { spawnSync } = require("node:child_process");
const [file, code, stage, subitem, maxTurns, unchecked] = process.argv.slice(2);
const text = fs.readFileSync(file, "utf8");
let r;
try {
  r = JSON.parse(text);
} catch {
  console.log(`結果: JSON ではない出力（claude の終了コード ${code}）`);
  console.log(text.slice(0, 2000));
  process.exit(Number(code) || 1);
}
const denials = Array.isArray(r.permission_denials) ? r.permission_denials : [];
// 上限に達したかは結果の種類で読み、ターン数（num_turns）を上限と比べない（L162）
const maxTurnsHit = r.subtype === "error_max_turns";
console.log(`結果: ${r.subtype ?? "?"}${r.is_error ? "（エラー）" : ""}`);
if (maxTurnsHit) {
  console.log(`上限のターン数（${maxTurns}）に達して止まった。作業は途中で、最後の報告は無い`);
}
console.log(`ターン数（参考値）: ${r.num_turns ?? "?"}、所要: ${r.duration_ms != null ? Math.round(r.duration_ms / 1000) : "?"} 秒`);
console.log(`total_cost_usd（参考値）: ${r.total_cost_usd ?? "?"}`);
console.log(`permission_denials: ${denials.length}`);
for (const d of denials) {
  const input = d.tool_input ?? {};
  const what = input.command ?? input.file_path ?? input.url ?? JSON.stringify(input);
  console.log(`  - ${d.tool_name}: ${String(what).slice(0, 200)}`);
}
console.log(`記録: ${file}`);
if (Number(code) !== 0) process.exit(Number(code));
if (maxTurnsHit) process.exit(1);
// is_error が true の起動（利用量の上限などで作業せずに終わったものを含む）は、結果の種類によらず失敗（L320）
if (r.is_error === true) {
  console.log("起動がエラーで終わった（結果 JSON の is_error が true）。機械チェックは行わない。表示の原因が解けてから同じコマンドで起動し直す");
  process.exit(1);
}

// 小項目の機械チェック（成果物の小項目だけ）
if (!subitem) {
  console.log("機械チェック: 対象外（skill 名で起動）");
  process.exit(0);
}
if (unchecked) {
  console.log(`機械チェック: 対象外（引数「${unchecked}」の ${subitem} は成果物を書かない起動。L226）`);
  process.exit(0);
}
const rulesFile = `.ccsdd/gate-checker/rules/stage-${stage}.json`;
let rules;
try {
  rules = JSON.parse(fs.readFileSync(rulesFile, "utf8"));
} catch (e) {
  console.log(`機械チェック: ${rulesFile} を読めない（${e.message}）`);
  process.exit(2);
}
// 成果物を持つ小項目（gate-checker の --subitem が受け付ける小項目と同じキー）
const artifactSubitems = ["artifacts", "gherkin", "json", "openapi", "inputs"]
  .flatMap((key) => rules[key] ?? [])
  .map((a) => a.subitem);
if (!artifactSubitems.includes(subitem)) {
  console.log(`機械チェック: 対象外（${subitem} は成果物の小項目ではない）`);
  process.exit(0);
}
const check = spawnSync(
  process.execPath,
  [".ccsdd/gate-checker/dist/gate-check.mjs", "--stage", stage, "--subitem", subitem, "--json"],
  { encoding: "utf8" },
);
let result;
try {
  result = JSON.parse(check.stdout);
} catch {
  console.log(`機械チェック: 実行できない（終了コード ${check.status}）`);
  console.log(String(check.stderr).slice(0, 2000));
  process.exit(2);
}
const label = { pass: "合格", fail: "不合格", skip: "対象外" };
console.log(`機械チェック（gate-check --stage ${stage} --subitem ${subitem}）: ${result.passed ? "合格" : "不合格"}`);
for (const c of result.checks) {
  const errors = c.findings.filter((f) => f.severity === "error");
  console.log(`  [${label[c.status] ?? c.status}] ${c.title}${errors.length > 0 ? `（エラー ${errors.length}）` : ""}`);
  for (const f of errors.slice(0, 10)) console.log(`    - ${f.code} ${f.file ?? ""}${f.line ? `:${f.line}` : ""} ${f.message}`);
}
process.exit(result.passed ? 0 : 4);
JS

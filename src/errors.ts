/**
 * エラー応答の本文。形は認証方式・エラー規約（docs/04-api/auth-errors.md）の「形式」に合わせる。
 * 雛形の形は code（エラーの種別の識別子）と message（人が読む説明）
 */
export type ErrorBody = { code: string; message: string };

/** エラー応答の本文を作る。ルートと app.onError・app.notFound が使う */
export function errorBody(code: string, message: string): ErrorBody {
  return { code, message };
}

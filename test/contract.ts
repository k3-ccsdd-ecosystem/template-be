// API の試験で、応答が API 契約（docs/04-api/openapi.yaml）のステータスとスキーマに合うかを確かめる
import { readFileSync } from "node:fs";
import { Ajv2020 } from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { parse } from "yaml";

export const OPENAPI = "docs/04-api/openapi.yaml";

export type Method = "get" | "put" | "post" | "delete" | "patch";

type Json = Record<string, unknown>;

function resolveRef(doc: Json, value: unknown): Json {
  const ref = (value as Json | undefined)?.$ref;
  if (typeof ref !== "string") {
    return (value ?? {}) as Json;
  }
  const parts = ref.replace(/^#\//, "").split("/");
  const target = parts.reduce<unknown>(
    (node, part) => (node as Json | undefined)?.[part.replaceAll("~1", "/").replaceAll("~0", "~")],
    doc,
  );
  if (target === undefined) {
    throw new Error(`${ref} が openapi.yaml に無い`);
  }
  return target as Json;
}

/** スキーマの中の #/components/schemas/<名前> を、同梱する $defs への参照に書き換える */
function toDefs(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(toDefs);
  }
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) =>
        key === "$ref" && typeof item === "string"
          ? [key, item.replace("#/components/schemas/", "#/$defs/")]
          : [key, toDefs(item)],
      ),
    );
  }
  return value;
}

/**
 * 応答が契約に合わない点を返す（合えば空の配列）。
 * path は openapi.yaml の paths のキー（例: /todos/{id}）
 */
export async function contractErrors(
  response: Response,
  method: Method,
  path: string,
  file = OPENAPI,
): Promise<string[]> {
  const doc = parse(readFileSync(file, "utf8")) as Json;
  const operation = (resolveRef(doc, (doc.paths as Json | undefined)?.[path]) as Json)[method] as
    | Json
    | undefined;
  const name = `${method.toUpperCase()} ${path}`;
  if (operation === undefined) {
    return [`${name} が openapi.yaml に無い`];
  }
  const responses = (operation.responses ?? {}) as Json;
  const status = String(response.status);
  const key = [status, `${status[0]}XX`, "default"].find((candidate) => candidate in responses);
  if (key === undefined) {
    return [`${name} の responses にステータス ${status} が無い`];
  }
  const content = resolveRef(doc, responses[key]).content as Json | undefined;
  const schema = (content?.["application/json"] as Json | undefined)?.schema;
  if (schema === undefined) {
    return [];
  }
  const ajv = new Ajv2020({ strict: false, allErrors: true });
  addFormats.default(ajv);
  const validate = ajv.compile({
    ...(toDefs(schema) as Json),
    $defs: toDefs(((doc.components as Json | undefined)?.schemas ?? {}) as Json),
  });
  const body: unknown = await response.clone().json();
  if (validate(body)) {
    return [];
  }
  return (validate.errors ?? []).map(
    (error) => `${name} ${status} の応答の ${error.instancePath || "/"} が ${error.message}`,
  );
}

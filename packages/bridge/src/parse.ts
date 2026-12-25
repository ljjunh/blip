import { isRecord } from "./guards";
import type { NativeToWebMessage, WebToNativeMessage } from "./messages";

function parseJson(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * 앱이 받은 글자를 메시지로 바꾼다. 모르는 이름도
 * 통과시킨다. 번호를 알아야 "모른다"고 답할 수 있다
 */
export function parseWebToNativeMessage(
  raw: string
): WebToNativeMessage | null {
  const data = parseJson(raw);
  if (!isRecord(data)) {
    return null;
  }
  if (data.kind === "ready") {
    return { kind: "ready" };
  }
  if (data.kind !== "request") {
    return null;
  }

  const { id, name } = data;
  if (typeof id !== "string" || typeof name !== "string") {
    return null;
  }
  return { kind: "request", id, name, payload: data.payload ?? null };
}

// 웹이 받은 글자를 메시지로 바꾼다
export function parseNativeToWebMessage(
  raw: string
): NativeToWebMessage | null {
  const data = parseJson(raw);
  if (!isRecord(data)) {
    return null;
  }

  // 모르는 이름의 event도 통과시킨다. 무시할지는 받는 쪽이 이름을 보고 정한다
  if (data.kind === "event") {
    return typeof data.name === "string"
      ? { kind: "event", name: data.name, payload: data.payload ?? null }
      : null;
  }

  if (data.kind !== "response" || typeof data.id !== "string") {
    return null;
  }

  if (data.ok === true) {
    return {
      kind: "response",
      id: data.id,
      ok: true,
      result: data.result ?? null,
    };
  }
  if (data.ok === false) {
    return {
      kind: "response",
      id: data.id,
      ok: false,
      error: data.error === "unsupported" ? "unsupported" : "failed",
    };
  }
  return null;
}

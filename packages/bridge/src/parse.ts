import type { NativeToWebMessage, WebToNativeMessage } from "./messages";

function parseJson(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseWebToNativeMessage(
  raw: string
): WebToNativeMessage | null {
  const data = parseJson(raw);
  if (!isRecord(data)) return null;

  if (data.type === "ready") return { type: "ready" };

  return null;
}

export function parseNativeToWebMessage(
  raw: string
): NativeToWebMessage | null {
  const data = parseJson(raw);
  if (!isRecord(data)) return null;

  if (data.type === "safeArea" && isRecord(data.payload)) {
    const { top, bottom } = data.payload;
    if (typeof top === "number" && typeof bottom === "number") {
      return { type: "safeArea", payload: { top, bottom } };
    }
  }
  return null;
}

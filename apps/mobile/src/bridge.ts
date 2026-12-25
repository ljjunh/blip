import {
  isEventPayload,
  isRequestName,
  parseWebToNativeMessage,
} from "@blip/bridge";
import type {
  BridgeEventName,
  BridgeRequestName,
  EventPayload,
  NativeToWebMessage,
  RequestPayload,
  RequestResult,
} from "@blip/bridge";
import Constants from "expo-constants";
import { Linking, Platform } from "react-native";
import {
  getNotificationPermission,
  requestNotificationPermission,
} from "./notifications";

// app.json에 적힌 앱 version
export const APP_VERSION = Constants.expoConfig?.version ?? "0.0.0";

const handlers: {
  [N in BridgeRequestName]: (
    payload: RequestPayload<N>
  ) => RequestResult<N> | Promise<RequestResult<N>>;
} = {
  "app.info": () => ({
    platform: Platform.OS === "ios" ? "ios" : "android",
    version: APP_VERSION,
  }),
  "app.openSettings": async () => {
    await Linking.openSettings();
    return null;
  },
  "notification.status": getNotificationPermission,
  "notification.request": requestNotificationPermission,
};

// 웹이 보낸 글자를 처리하고 돌려줄 답을 만든다. 답할 것이 없으면 null.
// 웹이 "들을 준비가 됐다"고 알린 경우에는 onReady를 부른다
export async function handleMessage(
  raw: string,
  onReady: () => void
): Promise<NativeToWebMessage | null> {
  const message = parseWebToNativeMessage(raw);
  if (!message) {
    return null;
  }
  if (message.kind === "ready") {
    onReady();
    return null;
  }

  const { id, name } = message;
  if (!isRequestName(name)) {
    return { kind: "response", id, ok: false, error: "unsupported" };
  }

  try {
    const result = await handlers[name](null);
    return { kind: "response", id, ok: true, result };
  } catch {
    return { kind: "response", id, ok: false, error: "failed" };
  }
}

export function toInjectedScript(message: NativeToWebMessage): string {
  const data = JSON.stringify(JSON.stringify(message));
  return `window.dispatchEvent(new MessageEvent("message", { data: ${data} })); true;`;
}

// 웹에 먼저 알릴 메시지를 만든다. 약속한 모양이 아니면 null
export function createEvent<N extends BridgeEventName>(
  name: N,
  payload: EventPayload<N>
): NativeToWebMessage | null {
  return isEventPayload(name, payload) ? { kind: "event", name, payload } : null;
}

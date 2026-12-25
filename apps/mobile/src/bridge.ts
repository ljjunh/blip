import { isRequestName, parseWebToNativeMessage } from "@blip/bridge";
import type {
  BridgeRequestName,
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

const handlers: {
  [N in BridgeRequestName]: (
    payload: RequestPayload<N>
  ) => RequestResult<N> | Promise<RequestResult<N>>;
} = {
  "app.info": () => ({
    platform: Platform.OS === "ios" ? "ios" : "android",
    version: Constants.expoConfig?.version ?? "0.0.0",
  }),
  "app.openSettings": async () => {
    await Linking.openSettings();
    return null;
  },
  "notification.status": getNotificationPermission,
  "notification.request": requestNotificationPermission,
};

export async function handleMessage(
  raw: string
): Promise<NativeToWebMessage | null> {
  const message = parseWebToNativeMessage(raw);
  if (!message || message.kind !== "request") {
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

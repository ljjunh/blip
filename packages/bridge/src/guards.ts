import type {
  BridgeRequestName,
  NotificationPermission,
  RequestResult,
} from "./messages";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNotificationPermission(
  value: unknown
): value is NotificationPermission {
  if (!isRecord(value)) {
    return false;
  }
  if (value.status === "granted") {
    return typeof value.token === "string";
  }
  return value.status === "askable" || value.status === "blocked";
}

// 요청마다, 돌려받은 값이 약속한 모양인지 확인하는 함수
const RESULT_GUARDS: {
  [N in BridgeRequestName]: (value: unknown) => value is RequestResult<N>;
} = {
  "app.info": (value): value is RequestResult<"app.info"> =>
    isRecord(value) &&
    (value.platform === "ios" || value.platform === "android") &&
    typeof value.version === "string",
  "app.openSettings": (value): value is null => value === null,
  "notification.status": isNotificationPermission,
  "notification.request": isNotificationPermission,
};

export function isRequestName(value: string): value is BridgeRequestName {
  return Object.hasOwn(RESULT_GUARDS, value);
}

export function isRequestResult<N extends BridgeRequestName>(
  name: N,
  value: unknown
): value is RequestResult<N> {
  return RESULT_GUARDS[name](value);
}

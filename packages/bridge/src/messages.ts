export type NotificationPermission =
  | { status: "granted"; token: string }
  // 아직 OS의 권한 창을 띄울 수 있는 상태
  | { status: "askable" }
  // 사용자가 거절해서 앱이 다시 물어볼 수 없다. 기기 설정에서만 켤 수 있는 상태
  | { status: "blocked" };

/**
 * 웹이 앱에 부탁할 수 있는 일의 목록
 * 이름마다 보내는 payload와 돌려 받는 result가 정해져 있다
 * 웹은 배포하면 바로 바뀌고 앱은 업데이트해야 바뀐다.
 */
export type BridgeRequests = {
  "app.info": {
    payload: null;
    result: { platform: "ios" | "android"; version: string };
  };
  // 기기의 앱 설정 화면 열기
  "app.openSettings": { payload: null; result: null };
  // 알림 권한 상태 확인. 권한창 띄우는건 아님
  "notification.status": { payload: null; result: NotificationPermission };
  // 물어볼 수 있으면 OS의 권한 창을 띄우고, 그 뒤의 상태를 돌려준다
  "notification.request": { payload: null; result: NotificationPermission };
};

export type BridgeRequestName = keyof BridgeRequests;

export type RequestPayload<N extends BridgeRequestName> =
  BridgeRequests[N]["payload"];

export type RequestResult<N extends BridgeRequestName> =
  BridgeRequests[N]["result"];

export type BridgeErrorCode = "unsupported" | "failed";

/*
 * 앱이 웹에 먼저 알리는 일의 목록. 웹이 묻지 않았는데 앱 쪽에서 일이 생겼을 때 쓴다.
 * 요청과 같이, 있는 항목의 모양은 바꾸지 않고 새 항목을 더하기만 한다.
 */
export type BridgeEvents = {
  // 이 화면으로 가라. 사용자가 알림을 눌렀을 때 보낸다
  navigate: { path: string };
};

export type BridgeEventName = keyof BridgeEvents;

export type EventPayload<N extends BridgeEventName> = BridgeEvents[N];

// 웹이 앱에 보내는 메시지
export type WebToNativeMessage =
  // 들을 준비가 됐다. 앱은 이것을 받은 뒤에만 event를 보낸다
  | { kind: "ready" }
  | { kind: "request"; id: string; name: string; payload: unknown };

// 앱이 웹에 보내는 메시지
export type NativeToWebMessage =
  | { kind: "response"; id: string; ok: true; result: unknown }
  | { kind: "response"; id: string; ok: false; error: BridgeErrorCode }
  | { kind: "event"; name: string; payload: unknown };

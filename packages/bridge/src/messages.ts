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
};

export type BridgeRequestName = keyof BridgeRequests;

export type RequestPayload<N extends BridgeRequestName> =
  BridgeRequests[N]["payload"];

export type RequestResult<N extends BridgeRequestName> =
  BridgeRequests[N]["result"];

export type BridgeErrorCode = "unsupported" | "failed";

// 웹이 앱에 보내는 메시지
export type WebToNativeMessage = {
  kind: "request";
  id: string;
  name: string;
  payload: unknown;
};

// 앱이 웹에 보내는 메시지
export type NativeToWebMessage =
  | { kind: "response"; id: string; ok: true; result: unknown }
  | { kind: "response"; id: string; ok: false; error: BridgeErrorCode };

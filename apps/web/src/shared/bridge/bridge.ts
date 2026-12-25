import {
  isEventPayload,
  isRequestResult,
  parseNativeToWebMessage,
} from "@blip/bridge";
import type {
  BridgeErrorCode,
  BridgeEventName,
  BridgeRequestName,
  EventPayload,
  RequestPayload,
  RequestResult,
  WebToNativeMessage,
} from "@blip/bridge";

declare global {
  interface Window {
    ReactNativeWebView?: { postMessage: (message: string) => void };
  }
}

// 앱이 혼자 답할 수 있는 요청을 기다리는 시간
const DEFAULT_TIMEOUT_MS = 5000;

// 사용자가 OS의 창을 보고 고를 때까지 기다려야 하는 요청에 쓴다
export const PROMPT_TIMEOUT_MS = 60_000;

type BridgeFailure = BridgeErrorCode | "unavailable" | "timeout";

export class BridgeError extends Error {
  constructor(readonly code: BridgeFailure) {
    super(`bridge 요청 실패: ${code}`);
  }
}

type Pending = {
  resolve: (result: unknown) => void;
  reject: (error: BridgeError) => void;
};

// 답을 기다리는 요청들
const pending = new Map<string, Pending>();

// page를 다시 열면 번호가 1부터 시작한다. 전 page의 답과 섞이지 않게 시각을 붙인다
const prefix = Date.now().toString(36);
let count = 0;

// 앱이 먼저 알리는 일을 듣는 함수들. key는 event 이름
const eventHandlers = new Map<string, (payload: unknown) => void>();

let listening = false;

function listen() {
  if (listening) {
    return;
  }
  listening = true;

  window.addEventListener("message", (event) => {
    if (typeof event.data !== "string") {
      return;
    }
    const message = parseNativeToWebMessage(event.data);
    if (!message) {
      return;
    }

    // 앱이 먼저 알린 일. 듣는 곳이 없는 이름은 버린다
    if (message.kind === "event") {
      eventHandlers.get(message.name)?.(message.payload);
      return;
    }

    // 요청에 대한 답. 번호로 기다리던 요청을 찾는다
    const entry = pending.get(message.id);
    if (!entry) {
      return;
    }

    pending.delete(message.id);
    if (message.ok) {
      entry.resolve(message.result);
    } else {
      entry.reject(new BridgeError(message.error));
    }
  });
}

export function isInApp(): boolean {
  return (
    typeof window !== "undefined" && window.ReactNativeWebView !== undefined
  );
}

export function request<N extends BridgeRequestName>(
  name: N,
  payload: RequestPayload<N>,
  timeoutMs: number = DEFAULT_TIMEOUT_MS
): Promise<RequestResult<N>> {
  const native = window.ReactNativeWebView;
  if (!native) {
    return Promise.reject(new BridgeError("unavailable"));
  }
  listen();

  count += 1;
  const id = `${prefix}-${count}`;

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new BridgeError("timeout"));
    }, timeoutMs);

    pending.set(id, {
      resolve: (result) => {
        clearTimeout(timer);
        if (isRequestResult(name, result)) {
          resolve(result);
        } else {
          reject(new BridgeError("failed"));
        }
      },
      reject: (error) => {
        clearTimeout(timer);
        reject(error);
      },
    });

    const message: WebToNativeMessage = {
      kind: "request",
      id,
      name,
      payload,
    };
    native.postMessage(JSON.stringify(message));
  });
}

// 앱이 먼저 알리는 일을 듣는다. 돌려주는 함수를 부르면 그만 듣는다
export function onEvent<N extends BridgeEventName>(
  name: N,
  handler: (payload: EventPayload<N>) => void
): () => void {
  listen();

  const guarded = (payload: unknown) => {
    // 약속한 모양이 아니면 버린다
    if (isEventPayload(name, payload)) {
      handler(payload);
    }
  };
  eventHandlers.set(name, guarded);

  return () => {
    if (eventHandlers.get(name) === guarded) {
      eventHandlers.delete(name);
    }
  };
}

// 들을 준비가 됐다고 앱에 알린다. 앱은 이것을 받은 뒤에만 event를 보낸다
export function announceReady(): void {
  const message: WebToNativeMessage = { kind: "ready" };
  window.ReactNativeWebView?.postMessage(JSON.stringify(message));
}

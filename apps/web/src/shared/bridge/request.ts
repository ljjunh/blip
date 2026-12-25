import { isRequestResult, parseNativeToWebMessage } from "@blip/bridge";
import type {
  BridgeErrorCode,
  BridgeRequestName,
  RequestPayload,
  RequestResult,
  WebToNativeMessage,
} from "@blip/bridge";

declare global {
  interface Window {
    ReactNativeWebView?: { postMessage: (message: string) => void };
  }
}

const TIMEOUT_MS = 5000;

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
    const entry = message && pending.get(message.id);
    if (!message || !entry) {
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
  payload: RequestPayload<N>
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
    }, TIMEOUT_MS);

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

// 개발 중에 기기의 웹뷰 console에서 직접 불러 볼 수 있게
if (process.env.NODE_ENV !== "production" && typeof window !== "undefined") {
  Object.assign(window, { __blipBridge: { request } });
}

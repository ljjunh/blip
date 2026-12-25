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
    if (!message || message.kind !== "response") {
      return;
    }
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

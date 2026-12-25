import { describe, expect, it } from "vitest";
import { isRequestName, isRequestResult } from "./guards";
import { parseNativeToWebMessage, parseWebToNativeMessage } from "./parse";

describe("parseWebToNativeMessage", () => {
  it("요청을 읽는다", () => {
    expect(
      parseWebToNativeMessage(
        '{"kind":"request","id":"1","name":"app.info","payload":null}'
      )
    ).toEqual({ kind: "request", id: "1", name: "app.info", payload: null });
  });

  it("모르는 이름의 요청도 읽는다", () => {
    expect(
      parseWebToNativeMessage('{"kind":"request","id":"2","name":"future"}')
    ).toEqual({ kind: "request", id: "2", name: "future", payload: null });
  });

  it("번호나 이름이 없으면 null", () => {
    expect(
      parseWebToNativeMessage('{"kind":"request","name":"app.info"}')
    ).toBeNull();
    expect(parseWebToNativeMessage('{"kind":"request","id":"1"}')).toBeNull();
  });

  it("JSON이 아니거나 객체가 아니면 null", () => {
    expect(parseWebToNativeMessage("hello")).toBeNull();
    expect(parseWebToNativeMessage("null")).toBeNull();
    expect(parseWebToNativeMessage("42")).toBeNull();
  });
});

describe("parseNativeToWebMessage", () => {
  it("성공한 응답을 읽는다", () => {
    expect(
      parseNativeToWebMessage(
        '{"kind":"response","id":"1","ok":true,"result":{"version":"1.0.0"}}'
      )
    ).toEqual({
      kind: "response",
      id: "1",
      ok: true,
      result: { version: "1.0.0" },
    });
  });

  it("실패한 응답을 읽는다", () => {
    expect(
      parseNativeToWebMessage(
        '{"kind":"response","id":"1","ok":false,"error":"unsupported"}'
      )
    ).toEqual({ kind: "response", id: "1", ok: false, error: "unsupported" });
  });

  it("모르는 실패 이유는 failed로 본다", () => {
    expect(
      parseNativeToWebMessage(
        '{"kind":"response","id":"1","ok":false,"error":"new-reason"}'
      )
    ).toEqual({ kind: "response", id: "1", ok: false, error: "failed" });
  });

  it("번호가 없거나 ok가 없으면 null", () => {
    expect(parseNativeToWebMessage('{"kind":"response","ok":true}')).toBeNull();
    expect(parseNativeToWebMessage('{"kind":"response","id":"1"}')).toBeNull();
  });
});

describe("isRequestName", () => {
  it("목록에 있는 이름만 통과시킨다", () => {
    expect(isRequestName("app.info")).toBe(true);
    expect(isRequestName("future")).toBe(false);
    expect(isRequestName("toString")).toBe(false);
  });
});

describe("isRequestResult", () => {
  it("app.info의 결과 모양을 확인한다", () => {
    expect(
      isRequestResult("app.info", { platform: "ios", version: "1.0.0" })
    ).toBe(true);
    expect(
      isRequestResult("app.info", { platform: "web", version: "1.0.0" })
    ).toBe(false);
    expect(isRequestResult("app.info", { platform: "ios" })).toBe(false);
    expect(isRequestResult("app.info", null)).toBe(false);
  });

  it("알림 권한의 결과 모양을 확인한다", () => {
    expect(
      isRequestResult("notification.request", {
        status: "granted",
        token: "ExponentPushToken[abc]",
      })
    ).toBe(true);
    expect(isRequestResult("notification.status", { status: "askable" })).toBe(
      true
    );
    expect(isRequestResult("notification.status", { status: "blocked" })).toBe(
      true
    );
  });

  it("허용됐는데 token이 없으면 통과시키지 않는다", () => {
    expect(isRequestResult("notification.request", { status: "granted" })).toBe(
      false
    );
    expect(isRequestResult("notification.status", { status: "unknown" })).toBe(
      false
    );
  });
});

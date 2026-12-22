import { describe, expect, it } from "vitest";
import { parseNativeToWebMessage, parseWebToNativeMessage } from "./parse";

describe("parseWebToNativeMessage", () => {
  it("ready 메시지를 읽는다", () => {
    expect(parseWebToNativeMessage('{"type":"ready"}')).toEqual({
      type: "ready",
    });
  });

  it("모르는 type이면 null", () => {
    expect(parseWebToNativeMessage('{"type":"unknown"}')).toBeNull();
  });

  it("JSON이 아니면 null", () => {
    expect(parseWebToNativeMessage("hello")).toBeNull();
  });

  it("객체가 아니면 null", () => {
    expect(parseWebToNativeMessage("null")).toBeNull();
    expect(parseWebToNativeMessage("42")).toBeNull();
  });
});

describe("parseNativeToWebMessage", () => {
  it("safeArea 메시지를 읽는다", () => {
    expect(
      parseNativeToWebMessage(
        '{"type":"safeArea","payload":{"top":59,"bottom":34}}'
      )
    ).toEqual({ type: "safeArea", payload: { top: 59, bottom: 34 } });
  });

  it("payload의 값이 숫자가 아니면 null", () => {
    expect(
      parseNativeToWebMessage(
        '{"type":"safeArea","payload":{"top":"59","bottom":34}}'
      )
    ).toBeNull();
  });

  it("payload가 없으면 null", () => {
    expect(parseNativeToWebMessage('{"type":"safeArea"}')).toBeNull();
  });

  it("정의에 없는 field는 버린다", () => {
    expect(
      parseNativeToWebMessage(
        '{"type":"safeArea","payload":{"top":59,"bottom":34,"left":1}}'
      )
    ).toEqual({ type: "safeArea", payload: { top: 59, bottom: 34 } });
  });
});

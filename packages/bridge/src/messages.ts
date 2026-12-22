/** web이 native에 보내는 메시지 */
export type WebToNativeMessage = { type: "ready" };

/** native가 web에 보내는 메시지 */
export type NativeToWebMessage = {
  type: "safeArea";
  payload: { top: number; bottom: number };
};

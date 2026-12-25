import "server-only";
import { headers } from "next/headers";

// 앱의 웹뷰는 User-Agent 끝에 "Blip/<version>"을 붙여서 자기를 밝힌다
const APP_USER_AGENT = /\bBlip\/\d/;

// 이 요청이 앱의 웹뷰에서 왔는지. 화면을 만들 때 알아야 문구가 뜬 뒤에 바뀌지 않는다
export async function readInApp(): Promise<boolean> {
  const userAgent = (await headers()).get("user-agent") ?? "";
  return APP_USER_AGENT.test(userAgent);
}

import "server-only";
import { headers } from "next/headers";

// 앱의 웹뷰는 User-Agent 끝에 "Blip/<version>"을 붙여서 자기를 밝힌다
const APP_USER_AGENT = /\bBlip\/(\d+(?:\.\d+)*)/;

// 이 요청을 보낸 앱의 version. 앱의 웹뷰에서 온 요청이 아니면 null
export async function readAppVersion(): Promise<string | null> {
  const userAgent = (await headers()).get("user-agent") ?? "";
  return APP_USER_AGENT.exec(userAgent)?.[1] ?? null;
}

// 이 요청이 앱의 웹뷰에서 왔는지. 화면을 만들 때 알아야 문구가 뜬 뒤에 바뀌지 않는다
export async function readInApp(): Promise<boolean> {
  return (await readAppVersion()) !== null;
}

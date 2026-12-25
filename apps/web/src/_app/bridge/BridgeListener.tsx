"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { announceReady, onEvent } from "@/shared/bridge/bridge";

// 앱이 먼저 알리는 일을 듣는다. 화면에는 아무것도 그리지 않는다
export function BridgeListener() {
  const router = useRouter();

  useEffect(() => {
    // 사용자가 알림을 누르면 앱이 갈 화면을 알려 준다
    const stop = onEvent("navigate", ({ path }) => router.push(path));
    // 듣기 시작한 뒤에 알린다. 순서가 바뀌면 그 사이에 온 것을 놓친다
    announceReady();
    return stop;
  }, [router]);

  return null;
}

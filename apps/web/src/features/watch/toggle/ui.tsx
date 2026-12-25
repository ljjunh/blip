"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@blip/ui";
import { isInApp, request } from "@/shared/bridge/request";
import { subscribe, unsubscribe } from "./action/watch";

type WatchToggleProps = {
  stockCode: string;
  watching: boolean;
};

export function WatchToggle({ stockCode, watching }: WatchToggleProps) {
  const router = useRouter();

  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  // 알림을 켠다. 앱에서는 알림 권한이 있어야 켤 수 있다
  async function enable() {
    if (!isInApp()) {
      await subscribe(stockCode);
      return;
    }

    const permission = await request("notification.status", null);
    if (permission.status === "granted") {
      await subscribe(stockCode, permission.token);
      return;
    }
    // 권한을 물어야 하거나 기기에서 꺼 둔 경우. 안내 화면에서 이어 간다
    router.push(`/stocks/${stockCode}/alert`);
  }

  function handleClick() {
    startTransition(async () => {
      try {
        await (watching ? unsubscribe(stockCode) : enable());
        setFailed(false);
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <div className="flex flex-col gap-2">
      {failed && (
        <p role="alert" className="text-center text-t7 text-secondary">
          {watching
            ? "알림을 끄지 못했어요. 다시 눌러 주세요."
            : "알림을 켜지 못했어요. 다시 눌러 주세요."}
        </p>
      )}
      <Button
        variant={watching ? "secondary" : "primary"}
        disabled={pending}
        onClick={handleClick}
      >
        {watching ? "알림 받는 중" : "큰손이 움직이면 알림 받기"}
      </Button>
    </div>
  );
}

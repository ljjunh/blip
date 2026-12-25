"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@blip/ui";
import { watchText } from "@/entities/watch/index.client";
import { request } from "@/shared/bridge/bridge";
import { subscribe, unsubscribe } from "./action/watch";

type WatchToggleProps = {
  stockCode: string;
  watching: boolean;
  // 앱에서 열렸는지. 브라우저에서는 알림을 약속하지 않고 담기만 한다
  inApp: boolean;
};

export function WatchToggle({ stockCode, watching, inApp }: WatchToggleProps) {
  const router = useRouter();
  const text = watchText(inApp);

  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  // 켠다. 브라우저에서는 담기만 하고, 앱에서는 알림 권한이 있어야 켤 수 있다
  async function enable() {
    if (!inApp) {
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
          {watching ? text.turnOffFailed : text.turnOnFailed}
        </p>
      )}
      <Button
        variant={watching ? "secondary" : "primary"}
        disabled={pending}
        onClick={handleClick}
      >
        {watching ? text.on : text.turnOn}
      </Button>
    </div>
  );
}

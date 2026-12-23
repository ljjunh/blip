"use client";

import { useState, useTransition } from "react";
import { Button } from "@blip/ui";
import { subscribe, unsubscribe } from "./action/watch";

type WatchToggleProps = {
  stockCode: string;
  watching: boolean;
};

export function WatchToggle({ stockCode, watching }: WatchToggleProps) {
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  function handleClick() {
    startTransition(async () => {
      try {
        await (watching ? unsubscribe(stockCode) : subscribe(stockCode));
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
        {watching ? "알림 그만 받기" : "큰손이 움직이면 알림 받기"}
      </Button>
    </div>
  );
}

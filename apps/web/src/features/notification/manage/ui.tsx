"use client";

import { useEffect, useEffectEvent, useState } from "react";
import type { NotificationPermission } from "@blip/bridge";
import { Card, DataRow, DataRowSkeleton, LinkRow } from "@blip/ui";
import { request } from "@/shared/bridge/bridge";

// on: 기기에서 알림이 켜져 있음, off: 꺼져 있음, unknown: 앱이 답하지 않음
type Status = "on" | "off" | "unknown";

const STATUS_LABEL: Record<Status, string> = {
  on: "켜짐",
  off: "꺼짐",
  unknown: "확인할 수 없어요",
};

// 기기의 알림이 켜져 있는지 보여 주고, 바꿀 수 있는 기기 설정으로 보낸다.
// 실제 스위치는 기기의 설정에 있다. 앱 안에 스위치를 두면 기기 설정과 어긋날 수 있다
export function NotificationSettings() {
  const [status, setStatus] = useState<Status | null>(null);

  const show = useEffectEvent((permission: NotificationPermission) => {
    setStatus(permission.status === "granted" ? "on" : "off");
  });
  const fail = useEffectEvent(() => setStatus("unknown"));

  useEffect(() => {
    function check() {
      request("notification.status", null).then(show, fail);
    }
    // 기기 설정에 다녀오면 다시 확인한다
    function onVisible() {
      if (document.visibilityState === "visible") {
        check();
      }
    }

    check();
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  function openSettings() {
    // 앱이 뒤로 가면 답이 늦게 온다. 기다리지 않는다
    request("app.openSettings", null).catch(() => {});
  }

  return (
    <Card>
      {status ? (
        <DataRow label="기기의 알림" value={STATUS_LABEL[status]} />
      ) : (
        <DataRowSkeleton />
      )}
      <button
        type="button"
        onClick={openSettings}
        className="block w-full text-left"
      >
        <LinkRow>기기 설정에서 바꾸기</LinkRow>
      </button>
      <p className="pt-2 text-t7 text-tertiary">광고 알림은 보내지 않아요.</p>
    </Card>
  );
}

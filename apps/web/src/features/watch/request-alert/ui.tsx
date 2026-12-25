"use client";

import { useEffect, useEffectEvent, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { NotificationPermission } from "@blip/bridge";
import {
  Button,
  CheckList,
  FixedBottomCTA,
  NotificationPreview,
  StepList,
  TextButton,
} from "@blip/ui";
import { PROMPT_TIMEOUT_MS, request } from "@/shared/bridge/request";
import { subscribe } from "../toggle/action/watch";
import { alertExample, alertTitle } from "./model/alert-text";

type AlertRequestProps = {
  stockCode: string;
  companyName: string;
};

// checking: 권한 상태를 확인하는 중, askable: 알림을 켤 수 있음, blocked: 기기 설정에서만 켤 수 있음
type Step = "checking" | "askable" | "blocked";

export function AlertRequest({ stockCode, companyName }: AlertRequestProps) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("checking");
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  function close() {
    if (window.history.length > 1) router.back();
    else router.replace(`/stocks/${stockCode}`);
  }

  // 권한 상태를 읽어 어느 안내를 보여 줄지만 정한다. 알림을 켜는 일은 버튼을 눌렀을 때만 한다
  const showStep = useEffectEvent((permission: NotificationPermission) => {
    setStep(permission.status === "blocked" ? "blocked" : "askable");
  });

  // 앱 밖이거나 앱이 답하지 않으면 이 화면에서 할 수 있는 일이 없다
  const leave = useEffectEvent(close);

  // 들어오자마자 권한 상태를 확인한다
  useEffect(() => {
    request("notification.status", null).then(showStep, leave);
  }, []);

  // 기기 설정에 다녀오면 다시 확인한다
  useEffect(() => {
    if (step !== "blocked") {
      return;
    }
    function onVisible() {
      if (document.visibilityState === "visible") {
        request("notification.status", null).then(showStep, leave);
      }
    }
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [step]);

  // 권한을 얻고, 얻었으면 알림을 켜고 닫는다. 이미 허용돼 있으면 OS의 창 없이 바로 켜진다
  function enable() {
    startTransition(async () => {
      try {
        const permission = await request(
          "notification.request",
          null,
          PROMPT_TIMEOUT_MS
        );
        if (permission.status !== "granted") {
          setStep(permission.status);
          return;
        }
        await subscribe(stockCode, permission.token);
        close();
      } catch {
        setFailed(true);
      }
    });
  }

  function openSettings() {
    // 앱이 뒤로 가면 답이 늦게 온다. 기다리지 않는다
    request("app.openSettings", null).catch(() => setFailed(true));
  }

  if (step === "checking") {
    return null;
  }

  const blocked = step === "blocked";
  const example = alertExample(companyName);

  return (
    <>
      <main
        className={`mx-auto flex max-w-140 flex-col px-6 pt-4 pb-40 ${
          blocked ? "gap-8" : "gap-6"
        }`}
      >
        <header className="flex flex-col gap-2">
          <h1 className="text-t2 font-bold whitespace-pre-line">
            {blocked
              ? "기기 설정에서 알림을 켜면\n받을 수 있어요"
              : alertTitle(companyName)}
          </h1>
          <p className="text-t5 text-secondary">
            {blocked
              ? "지금은 기기에서 Blip 알림이 꺼져 있어요."
              : "5% 넘게 가진 주주가 지분을 바꿨다고 신고하면 그날 알림을 보내요."}
          </p>
        </header>
        {blocked ? (
          <StepList
            steps={[
              "아래 버튼을 눌러 기기 설정을 열어요",
              "'알림 허용'을 켜요",
              "Blip으로 돌아와 '알림 받기'를 눌러요",
            ]}
          />
        ) : (
          <>
            <NotificationPreview app="Blip" time="예시" {...example} />
            <CheckList
              items={[
                "공시가 올라온 날에만 보내요",
                "광고 알림은 보내지 않아요",
                "종목 화면에서 언제든 끌 수 있어요",
              ]}
            />
          </>
        )}
      </main>
      <FixedBottomCTA
        secondary={<TextButton onClick={close}>다음에 할게요</TextButton>}
      >
        <div className="flex flex-col gap-2">
          {failed && (
            <p role="alert" className="text-center text-t7 text-secondary">
              알림을 켜지 못했어요. 다시 눌러 주세요.
            </p>
          )}
          {blocked ? (
            <Button onClick={openSettings}>기기 설정 열기</Button>
          ) : (
            <Button disabled={pending} onClick={enable}>
              알림 받기
            </Button>
          )}
        </div>
      </FixedBottomCTA>
    </>
  );
}

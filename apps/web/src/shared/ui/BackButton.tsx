"use client";

import { useRouter } from "next/navigation";
import { BackIcon, CloseIcon } from "@blip/ui";

type BackButtonProps = {
  // 아래에서 올라온 화면처럼 "닫는다"는 느낌이 맞을 때는 close
  icon?: "back" | "close";
};

export function BackButton({ icon = "back" }: BackButtonProps) {
  const router = useRouter();

  function goBack() {
    // 공유받은 링크로 바로 들어오면 돌아갈 기록이 없다. 그때는 홈으로 보낸다
    if (window.history.length > 1) router.back();
    else router.replace("/");
  }

  return (
    <button
      type="button"
      aria-label={icon === "close" ? "닫기" : "뒤로 가기"}
      onClick={goBack}
      className="-m-2 p-2"
    >
      {icon === "close" ? <CloseIcon /> : <BackIcon />}
    </button>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { BackIcon } from "@blip/ui";

export function BackButton() {
  const router = useRouter();

  function goBack() {
    // 공유받은 링크로 바로 들어오면 돌아갈 기록이 없다. 그때는 홈으로 보낸다
    if (window.history.length > 1) router.back();
    else router.replace("/");
  }

  return (
    <button
      type="button"
      aria-label="뒤로 가기"
      onClick={goBack}
      className="-m-2 p-2"
    >
      <BackIcon />
    </button>
  );
}

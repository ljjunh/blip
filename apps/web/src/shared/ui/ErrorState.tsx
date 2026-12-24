"use client";

import { Button, StateMessage } from "@blip/ui";

type ErrorStateProps = {
  retry: () => void;
};

// 불러오지 못했을 때 보여 주는 안내와 다시 시도 버튼
export function ErrorState({ retry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <StateMessage
        title="지금은 정보를 불러올 수 없어요"
        description="인터넷 연결을 확인한 뒤 다시 시도해 볼 수 있어요."
      />
      <Button variant="secondary" display="inline" onClick={() => retry()}>
        다시 시도
      </Button>
    </div>
  );
}

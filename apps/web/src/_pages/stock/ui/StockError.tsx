"use client";

import { Button, StateMessage } from "@blip/ui";

type StockErrorProps = {
  error: unknown;
  retry: () => void;
};

export function StockError({ retry }: StockErrorProps) {
  return (
    <main className="mx-auto flex max-w-140 flex-col items-center gap-2 px-4 pt-2 pb-6">
      <StateMessage
        title="지금은 정보를 불러올 수 없어요"
        description="인터넷 연결을 확인한 뒤 다시 시도해 볼 수 있어요."
      />
      <Button variant="secondary" display="inline" onClick={() => retry()}>
        다시 시도
      </Button>
    </main>
  );
}

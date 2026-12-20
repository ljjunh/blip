"use client";

import { catchError, type ErrorInfo } from "next/error";
import { Button, Card, SectionHeader } from "@blip/ui";

type CardErrorProps = {
  eyebrow: string;
};

function CardError({ eyebrow }: CardErrorProps, { retry }: ErrorInfo) {
  return (
    <Card>
      <SectionHeader
        eyebrow={eyebrow}
        title={"이 정보는 지금\n불러올 수 없어요"}
      />
      <p className="text-t6 text-secondary">
        나머지 정보는 그대로 볼 수 있어요.
      </p>
      <div className="pt-4">
        <Button variant="secondary" display="inline" onClick={() => retry()}>
          다시 시도
        </Button>
      </div>
    </Card>
  );
}

export const CardErrorBoundary = catchError(CardError);

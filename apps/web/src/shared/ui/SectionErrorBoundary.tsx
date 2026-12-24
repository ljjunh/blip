"use client";

import { useEffect, useState } from "react";
import { catchError, type ErrorInfo } from "next/error";
import { ErrorState } from "./ErrorState";

type SectionErrorProps = {
  // 이 값이 바뀌면 실패 안내를 지우고 다시 시도한다
  resetKey?: string;
};

function SectionError({ resetKey }: SectionErrorProps, { retry }: ErrorInfo) {
  return <SectionErrorView resetKey={resetKey} retry={retry} />;
}

function SectionErrorView({
  resetKey,
  retry,
}: SectionErrorProps & Pick<ErrorInfo, "retry">) {
  // 실패했을 때의 값을 기억해 둔다
  const [failedKey] = useState(resetKey);

  useEffect(() => {
    if (resetKey !== failedKey) {
      retry();
    }
  }, [resetKey, failedKey, retry]);

  return <ErrorState retry={retry} />;
}

// 화면의 한 부분만 실패했을 때 그 자리에 안내를 보여 준다
export const SectionErrorBoundary = catchError(SectionError);

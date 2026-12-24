import Link from "next/link";
import { buttonClass, StateMessage } from "@blip/ui";

export function StockNotFound() {
  return (
    <main className="mx-auto flex max-w-140 flex-col items-center gap-2 px-4 pt-2 pb-6">
      <StateMessage
        title="이 종목을 찾지 못했어요"
        description={"종목코드를 다시 확인하거나\n이름으로 찾아볼 수 있어요."}
      />
      <Link
        href="/search"
        className={buttonClass({ variant: "secondary", display: "inline" })}
      >
        종목 찾기
      </Link>
    </main>
  );
}

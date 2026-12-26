import Link from "next/link";
import { buttonClass, StateMessage } from "@blip/ui";

// 어느 화면에도 해당하지 않는 주소로 들어왔을 때 보여 준다
export function PageNotFound() {
  return (
    <main className="mx-auto flex max-w-140 flex-col items-center gap-2 px-4 pt-16 pb-6">
      <StateMessage
        title="화면을 찾지 못했어요"
        description={"주소가 바뀌었거나\n없는 화면이에요."}
      />
      <Link
        href="/"
        className={buttonClass({ variant: "secondary", display: "inline" })}
      >
        홈으로 가기
      </Link>
    </main>
  );
}

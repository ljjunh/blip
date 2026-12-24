import Link from "next/link";
import { buttonClass } from "@blip/ui";

export function HomePage() {
  return (
    <main className="mx-auto flex max-w-140 flex-col gap-4 p-4">
      <div>
        <h1 className="text-t1 font-bold">Blip</h1>
        <p className="text-t5 text-secondary">
          종목 이름을 치면 한 화면으로 정리해 줍니다.
        </p>
      </div>
      <Link href="/search" className={buttonClass()}>
        종목 찾기
      </Link>
    </main>
  );
}

import Link from "next/link";
import { buttonClass, Navigator } from "@blip/ui";

export function HomePage() {
  return (
    <>
      <Navigator title="Blip" />
      <main className="mx-auto flex max-w-140 flex-col gap-4 px-4 pt-2 pb-6">
        <p className="text-t5 text-secondary">
          종목 이름을 치면 한 화면으로 정리해 줍니다.
        </p>
        <Link href="/search" className={buttonClass()}>
          종목 찾기
        </Link>
      </main>
    </>
  );
}

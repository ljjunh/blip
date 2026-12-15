import Link from "next/link";

export function HomePage() {
  return (
    <main className="mx-auto max-w-140 p-4">
      <h1 className="text-t1 font-bold">Blip</h1>
      <p className="text-t5 text-secondary">
        종목 이름을 치면 한 화면으로 정리해 줍니다.
      </p>
      <ul className="mt-4 flex flex-col gap-2">
        <li>
          <Link href="/stocks/005930" className="text-t5 text-brand">
            삼성전자
          </Link>
        </li>
        <li>
          <Link href="/stocks/000660" className="text-t5 text-brand">
            SK하이닉스
          </Link>
        </li>
        <li>
          <Link href="/stocks/999999" className="text-t5 text-brand">
            없는 종목
          </Link>
        </li>
      </ul>
    </main>
  );
}

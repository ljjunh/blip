export function HomePage() {
  return (
    <main className="mx-auto max-w-140 p-4">
      <h1 className="text-t1 font-bold">Blip</h1>
      <p className="text-t5 text-secondary">
        종목 이름을 치면 한 화면으로 정리해 줍니다.
      </p>
      <p className="text-t6 text-up">+2.4%</p>
      <p className="text-t6 text-down">-1.1%</p>
      <div className="mt-4 rounded-lg bg-layered p-4">
        <p className="text-t5 text-brand">큰손 움직임</p>
        <p className="text-t7 text-tertiary">가장 작은 설명 글자</p>
      </div>
    </main>
  );
}

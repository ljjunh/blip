export function HomePage() {
  return (
    <main className="mx-auto max-w-140 p-4">
      <h1 className="text-t1 font-bold">Blip</h1>
      <p className="text-t5 text-secondary">
        종목 이름을 치면 한 화면으로 정리해 줍니다.
      </p>
      <div className="mt-4 rounded-lg bg-layered p-4">
        <p className="text-t4 font-light">삼성전자 Light 300</p>
        <p className="text-t4 font-normal">삼성전자 Regular 400</p>
        <p className="text-t4 font-medium">삼성전자 Medium 500</p>
        <p className="text-t4 font-semibold">삼성전자 Semibold 600</p>
        <p className="text-t4 font-bold">삼성전자 Bold 700</p>
      </div>
    </main>
  );
}

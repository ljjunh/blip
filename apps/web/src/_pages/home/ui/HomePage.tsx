import { getCompany } from "@/entities/company";

export async function HomePage() {
  const company = await getCompany("005930");

  return (
    <main className="mx-auto max-w-140 p-4">
      <h1 className="text-t1 font-bold">Blip</h1>
      <p className="text-t5 text-secondary">
        종목 이름을 치면 한 화면으로 정리해 줍니다.
      </p>
      <div className="mt-4 rounded-lg bg-layered p-4">
        {company ? (
          <>
            <p className="text-t4 font-semibold">{company.name}</p>
            <p className="text-t6 text-secondary">
              {company.stock_code} · {company.market}
            </p>
          </>
        ) : (
          <p className="text-t5 text-secondary">회사를 찾지 못했습니다.</p>
        )}
      </div>
    </main>
  );
}

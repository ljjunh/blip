import { notFound } from "next/navigation";
import { Card } from "@blip/ui";
import { CompanyIntro, getCompany } from "@/entities/company";
import { getFinancials } from "@/entities/financial";

type StockPageProps = {
  params: Promise<{ stockCode: string }>;
};

export async function StockPage({ params }: StockPageProps) {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);
  if (!company) {
    notFound();
  }

  const financials = await getFinancials(company.corp_code);

  return (
    <main className="mx-auto flex max-w-140 flex-col gap-3 px-4 pt-2 pb-6">
      <CompanyIntro
        name={company.name}
        stockCode={company.stock_code}
        market={company.market}
      />
      {/* 임시: 데이터가 오는지 확인하는 용도. 다음 단계에서 재무 카드로 바꾼다 */}
      <Card>
        {financials.map((financial) => (
          <p key={financial.fiscal_year} className="text-t6">
            {financial.fiscal_year}년 매출 {financial.revenue} / 영업이익{" "}
            {financial.operating_profit}
          </p>
        ))}
      </Card>
    </main>
  );
}

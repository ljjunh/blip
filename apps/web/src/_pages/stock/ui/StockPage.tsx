import { notFound } from "next/navigation";
import { formatKrw } from "@blip/domain";
import { Card } from "@blip/ui";
import { CompanyIntro, getCompany } from "@/entities/company";
import {
  getFinancials,
  revenueChange,
  revenueHeadline,
} from "@/entities/financial";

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
  const latest = financials[0];

  return (
    <main className="mx-auto flex max-w-140 flex-col gap-3 px-4 pt-2 pb-6">
      <CompanyIntro
        name={company.name}
        stockCode={company.stock_code}
        market={company.market}
      />
      {/* 임시: 문구가 맞게 나오는지 확인하는 용도. 다음 단계에서 재무 카드로 바꾼다 */}
      <Card className="flex flex-col gap-1">
        <p className="text-t5 font-bold">
          {revenueHeadline(financials) ?? "(추세 문구 없음)"}
        </p>
        {latest && (
          <p className="text-t6">
            {latest.fiscal_year}년 매출{" "}
            {latest.revenue === null ? "(값 없음)" : formatKrw(latest.revenue)}
          </p>
        )}
        <p className="text-t7 text-secondary">
          {revenueChange(financials) ?? "(비교 문구 없음)"}
        </p>
      </Card>
    </main>
  );
}

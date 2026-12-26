import type { Metadata } from "next";
import { getCompany } from "@/entities/company";
import { filingsTitle } from "@/entities/move";

type StockMetadataProps = {
  params: Promise<{ stockCode: string }>;
};

export async function generateStockMetadata({
  params,
}: StockMetadataProps): Promise<Metadata> {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);
  if (!company) {
    return { title: "종목을 찾지 못했어요" };
  }

  return {
    title: company.name,
    description: `${company.name}(${company.stockCode})의 공시를 한 화면으로 정리했습니다.`,
  };
}

export async function generateStockFilingsMetadata({
  params,
}: StockMetadataProps): Promise<Metadata> {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);
  if (!company) {
    return { title: "종목을 찾지 못했어요" };
  }

  return { title: filingsTitle(company.name) };
}

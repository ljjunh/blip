import { notFound } from "next/navigation";
import { getCompany } from "@/entities/company";
import { AlertRequest } from "@/features/watch/index.client";

type StockAlertPageProps = {
  params: Promise<{ stockCode: string }>;
};

export async function StockAlertPage({ params }: StockAlertPageProps) {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);
  if (!company) {
    notFound();
  }

  return (
    <AlertRequest stockCode={company.stockCode} companyName={company.name} />
  );
}

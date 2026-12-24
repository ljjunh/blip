import { notFound } from "next/navigation";
import { FilingDetail, getFiling } from "@/entities/move";

type FilingPageProps = {
  params: Promise<{ rceptNo: string }>;
};

export async function FilingPage({ params }: FilingPageProps) {
  const { rceptNo } = await params;
  const filing = await getFiling(rceptNo);
  if (!filing) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-140 px-4 pt-2 pb-8">
      <FilingDetail filing={filing} />
    </main>
  );
}

import { Suspense } from "react";
import type { ReactNode } from "react";
import { Navigator } from "@blip/ui";
import { getCompany } from "@/entities/company";
import { filingsTitle } from "@/entities/move";
import { BackButton } from "@/shared/ui/BackButton";

type FilingsLayoutProps = {
  children: ReactNode;
  params: Promise<{ stockCode: string }>;
};

export function FilingsLayout({ children, params }: FilingsLayoutProps) {
  return (
    <>
      <Suspense fallback={<Navigator leading={<BackButton />} />}>
        <FilingsNavigator params={params} />
      </Suspense>
      {children}
    </>
  );
}

// 회사 이름을 알아야 제목을 쓸 수 있다. 없는 종목이면 제목 없이 뒤로 가기만 둔다
async function FilingsNavigator({
  params,
}: Pick<FilingsLayoutProps, "params">) {
  const { stockCode } = await params;
  const company = await getCompany(stockCode);

  return (
    <Navigator
      leading={<BackButton />}
      title={company ? filingsTitle(company.name) : undefined}
    />
  );
}

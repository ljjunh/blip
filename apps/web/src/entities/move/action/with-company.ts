type CompanyRow = {
  rcept_no: string;
  companies: { name: string; stock_code: string };
};

// 공시 번호로 짝을 찾아 회사 이름과 종목 코드를 붙인다
export function withCompany<T extends { rceptNo: string }>(
  items: T[],
  rows: CompanyRow[]
): (T & { companyName: string; stockCode: string })[] {
  const companies = new Map(rows.map((row) => [row.rcept_no, row.companies]));

  return items.flatMap((item) => {
    const company = companies.get(item.rceptNo);
    return company
      ? [{ ...item, companyName: company.name, stockCode: company.stock_code }]
      : [];
  });
}

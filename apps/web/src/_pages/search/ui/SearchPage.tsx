import { Suspense } from "react";
import { Navigator } from "@blip/ui";
import { BackButton } from "@/shared/ui/BackButton";
import {
  CompanySearchResult,
  SEARCH_PLACEHOLDER,
  searchCompanies,
} from "@/entities/company";
import { CompanySearchField } from "@/features/company/index.client";

type SearchPageProps = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <>
      <Navigator leading={<BackButton />} />
      <main className="mx-auto flex max-w-140 flex-col gap-5 px-4 pt-2 pb-6">
        <Suspense fallback={null}>
          <SearchContent searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}

async function SearchContent({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const keyword = typeof q === "string" ? q : "";

  return (
    <>
      <CompanySearchField
        initialKeyword={keyword}
        placeholder={SEARCH_PLACEHOLDER}
      />
      {keyword.trim() !== "" && (
        <Suspense fallback={null}>
          <SearchResultSection keyword={keyword} />
        </Suspense>
      )}
    </>
  );
}

async function SearchResultSection({ keyword }: { keyword: string }) {
  return (
    <CompanySearchResult
      keyword={keyword}
      companies={await searchCompanies(keyword)}
    />
  );
}

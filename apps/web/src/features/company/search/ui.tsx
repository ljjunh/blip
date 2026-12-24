"use client";

import { useEffect, useRef, useState } from "react";
import type { SubmitEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SearchField } from "@blip/ui";

const DEBOUNCE_MS = 300;

type CompanySearchFieldProps = {
  // 주소에 이미 있는 검색어. 뒤로 가기로 돌아왔을 때 입력창을 채운다
  initialKeyword: string;
  placeholder: string;
};

// 새로 들어오면 입력창을 비우고, 뒤로 가기로 돌아오면 그대로 둔다
export function CompanySearchField(props: CompanySearchFieldProps) {
  const { bfcacheId } = useRouter();
  return <SearchForm key={bfcacheId} {...props} />;
}

function SearchForm({ initialKeyword, placeholder }: CompanySearchFieldProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [keyword, setKeyword] = useState(initialKeyword);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // 화면을 떠날 때 기다리던 요청을 취소한다
  useEffect(() => () => clearTimeout(timer.current), []);

  // 입력창은 바로 바꾸고, 주소는 delay 뒤에 바꾼다
  function update(next: string, delay: number) {
    setKeyword(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const q = next.trim();
      router.replace(q ? `${pathname}?q=${encodeURIComponent(q)}` : pathname);
    }, delay);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    update(keyword, 0);
  }

  return (
    <form role="search" onSubmit={handleSubmit}>
      <SearchField
        value={keyword}
        placeholder={placeholder}
        aria-label="종목 찾기"
        autoFocus
        onChange={(event) => update(event.target.value, DEBOUNCE_MS)}
        onClear={() => update("", 0)}
      />
    </form>
  );
}

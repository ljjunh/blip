-- 회사의 한 해 제무. row 하나가 "회사의 한 사업 연도"
create table public.financials (
  corp_code         text not null references public.companies (corp_code),
  fiscal_year       integer not null check (fiscal_year between 2000 and 2100),
  is_consolidated   boolean not null,
  revenue           bigint,
  operating_profit  bigint,
  net_income        bigint,
  total_assets      bigint,
  total_liabilities bigint,
  total_equity      bigint,
  updated_at        timestamptz not null default now(),
  primary key (corp_code, fiscal_year)
);

-- 회사의 한 해 배당(보통주 기준)
create table public.dividends (
  corp_code   text not null references public.companies (corp_code),
  fiscal_year integer not null check (fiscal_year between 2000 and 2100),
  per_share   numeric(12, 2),
  yield_pct   numeric(6, 2),
  payout_pct  numeric(8, 2),
  updated_at  timestamptz not null default now(),
  primary key (corp_code, fiscal_year)
);

comment on table public.financials is '사업보고서의 주요 재무 항목. DART fnlttSinglAcnt/fnlttMultiAcnt API가 원천이다. 금액 단위는 원.';
comment on column public.financials.is_consolidated is 'true면 연결재무제표, false면 별도재무제표 값이다. 연결이 있으면 연결을 쓴다.';
comment on table public.dividends is '사업보고서의 배당에 관한 사항. DART alotMatter API가 원천이다.';
comment on column public.dividends.per_share is '주당 현금배당금(원). NULL이면 그 해에 배당하지 않았다.';
comment on column public.dividends.yield_pct is '현금배당수익률(%)';
comment on column public.dividends.payout_pct is '연결 현금배당성향(%)';

-- 서버(secret key)만 접근
alter table public.financials enable row level security;
alter table public.dividends enable row level security;

grant select, insert, update, delete on public.financials to service_role;
grant select, insert, update, delete on public.dividends to service_role;
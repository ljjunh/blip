create table public.companies (
    corp_code text primary key check (corp_code ~ '^[0-9]{8}$'),
    stock_code text not null unique check (char_length(stock_code) = 6),
    name text not null,
    market text check (market in ('KOSPI', 'KOSDAQ', 'KONEX', 'OTHER')),
    updated_at timestamptz not null default now()
);

comment on table public.companies is '상장사. DART 회사 목록에서 종목 코드가 있는 회사만 넣는다.';
comment on column public.companies.corp_code is 'DART 고유번호 (8자리 숫자)';
comment on column public.companies.stock_code is '종목 코드 (6자리, 영문이 섞일 수 있음)';
comment on column public.companies.market is '상장 시장. 회사 개요 API로 채우기 전에는 NULL';

-- 서버(secret key)만 접근한다. 공개 key로는 아무것도 할 수 없다.
alter table public.companies enable row level security;
grant select, insert, update, delete on public.companies to service_role;
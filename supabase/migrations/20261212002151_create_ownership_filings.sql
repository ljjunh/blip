-- 정리된 투자자. 공시의 원본 이름 여러 개를 하나로 묶은 것
create table public.investors(
    id bigint generated always as identity primary key,
    name text not null unique,
    created_at timestamptz not null default now()
);

-- 공시에 적힌 원본 이름. 어느 투자자인지는 어드민에서 연결
create table public.investor_aliases(
    raw_name text primary key,
    investor_id bigint references public.investors (id) on delete set null,
    created_at timestamptz not null default now()
);

create index investor_aliases_investor_id_idx on
public.investor_aliases (investor_id);

-- 5% 대량보유 공시. row 하나가 공시 한 건
create table public.ownership_filings(
    rcept_no text primary key check(rcept_no ~ '^[0-9]{14}$'),
    corp_code text not null references public.companies(corp_code),
    reporter_name text not null references public.investor_aliases(raw_name),
    received_on date not null,
    report_type text not null check(report_type in ('일반', '약식')),
    shares bigint not null,
    shares_change bigint not null,
    ratio numeric(5, 2) not null,
    ratio_change numeric(5, 2) not null,
    reason text,
    created_at timestamptz not null default now()
);

create index ownership_filings_corp_code_idx on public.ownership_filings (corp_code, received_on desc);
create index ownership_filings_reporter_name_idx on public.ownership_filings (reporter_name, received_on desc);
create index ownership_filings_received_on_idx on public.ownership_filings (received_on desc);

comment on table public.investors is '정리된 투자자. 관리자가 만든다.';
comment on table public.investor_aliases is '공시에 적힌 원본 보고자 이름. investor_id가 NULL이면 아직 연결되지 않은 이름이다.';
comment on table public.ownership_filings is '주식등의 대량보유상황보고(5% 공시). DART majorstock API가 원천이다.';
comment on column public.ownership_filings.report_type is '일반 또는 약식. 큰손 판정은 저장하지 않고 packages/domain에서 계산한다.';
comment on column public.ownership_filings.ratio is '보유 비율(%)';

-- 서버(secret key)만 접근한다.
alter table public.investors enable row level security;
alter table public.investor_aliases enable row level security;
alter table public.ownership_filings enable row level security;

grant select, insert, update, delete on public.investors to service_role;
grant select, insert, update, delete on public.investor_aliases to service_role;
grant select, insert, update, delete on public.ownership_filings to service_role;
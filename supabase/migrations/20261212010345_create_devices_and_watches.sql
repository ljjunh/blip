-- 앱이 설치된 기기. 로그인이 없어서 기기가 사용자 역할
create table public.devices (
    id uuid primary key,
    push_token text unique,
    platform text not null check (platform in ('ios', 'android')),
    created_at timestamptz not null default now()
);

-- 기기가 알림을 켠 회사. 기기와 회사의 N:M 관계를 잇는 junction table
create table public.watched_companies (
  device_id  uuid not null references public.devices (id) on delete cascade,
  corp_code  text not null references public.companies (corp_code),
  created_at timestamptz not null default now(),
  primary key (device_id, corp_code)
);

create index watched_companies_corp_code_idx on public.watched_companies (corp_code);

-- 기기가 알림을 켠 투자자.
create table public.watched_investors (
  device_id   uuid not null references public.devices (id) on delete cascade,
  investor_id bigint not null references public.investors (id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (device_id, investor_id)
);

create index watched_investors_investor_id_idx on public.watched_investors (investor_id);

comment on table public.devices is '앱이 설치된 기기. id는 네이티브 셸이 만들어 보관하는 익명 식별자다.';
comment on column public.devices.push_token is 'Expo 푸시 토큰. 알림을 허용하기 전에는 NULL';
comment on table public.watched_companies is '기기가 알림을 켠 회사';
comment on table public.watched_investors is '기기가 알림을 켠 투자자';

-- 서버(secret key)만 접근한다.
alter table public.devices enable row level security;
alter table public.watched_companies enable row level security;
alter table public.watched_investors enable row level security;

grant select, insert, update, delete on public.devices to service_role;
grant select, insert, update, delete on public.watched_companies to service_role;
grant select, insert, update, delete on public.watched_investors to service_role;
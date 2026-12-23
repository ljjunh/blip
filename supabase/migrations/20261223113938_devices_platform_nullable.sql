-- 기기 row는 서버가 만든다. platform은 push token을 등록할 때 알게 된다
alter table public.devices alter column platform drop not null;

comment on table public.devices is '앱이 설치된 기기. id는 서버가 만들어 cookie로 보관하는 익명 식별자다.';
comment on column public.devices.platform is 'push token을 등록할 때 native가 알려 준다. 그 전에는 NULL';